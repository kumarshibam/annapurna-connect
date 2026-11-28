import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Ngo } from "@/models";

/**
 * GET /api/ngos
 * Fetch all Indian NGO partners from MongoDB.
 */
export async function GET() {
  try {
    await connectDB();
    const ngos = await Ngo.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(ngos);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/ngos
 * Register a new NGO partner (starts as Pending Verification).
 */
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const created = await Ngo.create({
      ...body,
      id: `NGO-${Math.floor(100 + Math.random() * 899)}`,
      verified: false,
      status: "Pending Verification",
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

/**
 * PATCH /api/ngos
 * Approve or update verification status of an NGO from the Admin Dashboard.
 */
export async function PATCH(request) {
  try {
    await connectDB();
    const { id, verified = true } = await request.json();
    const updated = await Ngo.findOneAndUpdate(
      { id },
      {
        verified,
        status: verified ? "Approved" : "Pending Verification",
      },
      { new: true }
    );
    if (!updated) {
      return NextResponse.json({ error: "NGO not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}