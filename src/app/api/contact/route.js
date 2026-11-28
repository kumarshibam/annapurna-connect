import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactMessage } from "@/models";

/**
 * GET /api/contact
 * Fetch all Contact Us & 24/7 Helpline inquiries for the Admin Inbox.
 */
export async function GET() {
  try {
    await connectDB();
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/contact
 * Save a new Contact Us inquiry into MongoDB.
 */
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const created = await ContactMessage.create({
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      category: body.category || "General Inquiry",
      message: body.message,
      status: "Open",
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

/**
 * PATCH /api/contact
 * Mark a support inquiry as Resolved from the Admin Dashboard.
 */
export async function PATCH(request) {
  try {
    await connectDB();
    const { id, status = "Resolved" } = await request.json();
    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}