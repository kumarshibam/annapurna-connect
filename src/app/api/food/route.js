import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { FoodListing } from "@/models";

/**
 * GET /api/food
 * Fetch all Pure Veg food rescue listings from MongoDB.
 */
export async function GET() {
  try {
    await connectDB();
    const items = await FoodListing.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/food
 * Create a new 100% Pure Veg surplus food listing in "Pending Admin Approval" state
 * so an admin can verify local NGO/contact availability before opening NGO pickup.
 */
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const randomNum = Math.floor(850 + Math.random() * 140);
    const trackingId = `AC-FOOD-2026-${randomNum}`;

    const created = await FoodListing.create({
      ...body,
      donorEmail: String(body.donorEmail || "").toLowerCase().trim(),
      id: trackingId,
      dietType: "100% Pure Veg",
      approvedByAdmin: false,
      cancelReason: "",
      status: "Pending Admin Approval",
      claimedBy: null,
      timeline: [
        { step: "Pure Veg Surplus Listed & FSSAI Hygiene Checked", time: "Just Now", done: true },
        { step: "Awaiting Admin Location & NGO Coverage Approval", time: "In Progress", done: false },
        { step: "Volunteer En Route to Pickup Point", time: "Pending", done: false },
        { step: "Delivered to Community Shelter", time: "Pending", done: false },
      ],
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

/**
 * PATCH /api/food
 * Handles Admin approval/cancellation (with reason) and NGO pickup claim/delivery.
 */
export async function PATCH(request) {
  try {
    await connectDB();
    const {
      id,
      action,
      ngoName = "Utkal Seva Foundation",
      cancelReason = "",
    } = await request.json();

    const listing = await FoodListing.findOne({ id });
    if (!listing) {
      return NextResponse.json({ error: "Food listing not found" }, { status: 404 });
    }

    if (action === "approve") {
      listing.approvedByAdmin = true;
      listing.cancelReason = "";
      listing.status = "Available";
      listing.timeline = [
        listing.timeline[0],
        {
          step: `Approved by Admin — Open for Verified NGO Pickup (${listing.city}, ${listing.state})`,
          time: "Just Now",
          done: true,
        },
        { step: "Volunteer En Route to Pickup Point", time: "Pending", done: false },
        { step: "Delivered to Community Shelter", time: "Pending", done: false },
      ];
    } else if (action === "cancel") {
      const cleanReason =
        String(cancelReason || "").trim() ||
        "No verified NGO or pickup contact available for this location. Please arrange local/alternative donation.";
      listing.approvedByAdmin = false;
      listing.cancelReason = cleanReason;
      listing.status = "Cancelled by Admin";
      listing.claimedBy = null;
      listing.timeline = [
        listing.timeline[0],
        {
          step: `Cancelled by Admin: ${cleanReason}`,
          time: "Just Now",
          done: true,
        },
      ];
    } else if (action === "claim") {
      if (listing.status === "Cancelled by Admin") {
        return NextResponse.json(
          { error: "Cannot claim a listing cancelled by admin." },
          { status: 400 }
        );
      }
      listing.approvedByAdmin = true;
      listing.status = "Claimed by NGO";
      listing.claimedBy = ngoName;
      listing.timeline = [
        listing.timeline[0],
        { step: `Claimed by ${ngoName}`, time: "Just Now", done: true },
        { step: "Volunteer Dispatched for Pickup", time: "In Progress", done: false },
        { step: "Delivered to Community Shelter", time: "Pending", done: false },
      ];
    } else if (action === "deliver") {
      listing.status = "Delivered";
      listing.timeline = listing.timeline.map((t, idx) =>
        idx === 3
          ? { step: "Delivered to Shelter & Photo Proof Logged", time: "Just Now", done: true }
          : { step: t.step, time: t.time, done: true }
      );
    }

    await listing.save();
    return NextResponse.json(listing);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

/**
 * DELETE /api/food?id=AC-FOOD-2026-841
 * Allows only the owning donor (matching email or name) or an admin to delete a food listing.
 */
export async function DELETE(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const requesterRole = String(searchParams.get("role") || "").toLowerCase();
    const requesterEmail = String(searchParams.get("email") || "").toLowerCase().trim();
    const requesterName = String(searchParams.get("name") || "").toLowerCase().trim();

    if (!id) {
      return NextResponse.json({ error: "Food listing ID is required" }, { status: 400 });
    }

    const listing = await FoodListing.findOne({ id });
    if (!listing) {
      return NextResponse.json({ error: "Food listing not found" }, { status: 404 });
    }

    const isAdmin = requesterRole === "admin";
    const ownerEmail = String(listing.donorEmail || "").toLowerCase().trim();
    const ownerName = String(listing.donorName || "").toLowerCase().trim();
    const isOwner =
      (ownerEmail && requesterEmail && ownerEmail === requesterEmail) ||
      (ownerName && requesterName && ownerName === requesterName);

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        { error: "You can only remove Pure Veg food listings created by your own account." },
        { status: 403 }
      );
    }

    await FoodListing.deleteOne({ id });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}