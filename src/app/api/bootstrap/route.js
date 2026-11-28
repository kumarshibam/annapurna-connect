import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { seedDatabaseIfEmpty } from "@/lib/seedData";
import {
  FoodListing,
  Campaign,
  Ngo,
  FundDonation,
  PublicFeed,
  ContactMessage,
  User,
} from "@/models";

/**
 * GET /api/bootstrap
 * Connects to MongoDB, auto-seeds initial records if collections are empty,
 * and returns all application collections in a single payload.
 */
export async function GET() {
  try {
    await connectDB();
    await seedDatabaseIfEmpty();

    const [
      foodListings,
      campaigns,
      ngos,
      fundDonations,
      publicFeed,
      contactMessages,
      users,
    ] = await Promise.all([
      FoodListing.find().sort({ createdAt: -1 }).lean(),
      Campaign.find().sort({ createdAt: -1 }).lean(),
      Ngo.find().sort({ createdAt: -1 }).lean(),
      FundDonation.find().sort({ createdAt: -1 }).lean(),
      PublicFeed.find().sort({ createdAt: -1 }).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).lean(),
      User.find({}, { passwordHash: 0 }).sort({ createdAt: -1 }).lean(),
    ]);

    return NextResponse.json({
      connected: true,
      foodListings,
      campaigns,
      ngos,
      fundDonations,
      publicFeed,
      contactMessages,
      users: (users || []).map((u) => ({
        id: u._id?.toString(),
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
      })),
    });
  } catch (error) {
    console.error("GET /api/bootstrap error:", error.message);
    return NextResponse.json(
      { connected: false, error: error.message },
      { status: 500 }
    );
  }
}