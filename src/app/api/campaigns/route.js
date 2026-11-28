import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Campaign } from "@/models";

/**
 * GET /api/campaigns
 * Fetch all active disaster relief and daily giving campaigns from MongoDB.
 */
export async function GET() {
  try {
    await connectDB();
    const campaigns = await Campaign.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(campaigns);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/campaigns
 * Launch a new disaster relief or daily giving campaign from the Admin Dashboard,
 * or restore a previously deleted campaign via `restoreCampaign`.
 */
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    if (body.restoreCampaign && typeof body.restoreCampaign === "object") {
      const src = body.restoreCampaign;
      const { _id, __v, createdAt, updatedAt, ...restorable } = src;
      const campaignId = restorable.id || `CAMP-IN-${Math.floor(100 + Math.random() * 899)}`;

      const restored = await Campaign.findOneAndUpdate(
        { id: campaignId },
        {
          $set: {
            ...restorable,
            id: campaignId,
            programType: restorable.programType || "disaster",
            badgeText: restorable.badgeText || "CRITICAL RELIEF",
            partnerTag: restorable.partnerTag || "ADMIN VERIFIED",
            partnerTagColor: restorable.partnerTagColor || "bg-rose-600/95 text-white",
            daysActive: restorable.daysActive || "1d",
            raisedInr: Number(restorable.raisedInr || 0),
            goalInr: Number(restorable.goalInr || 1500000),
            donorsCount: Number(restorable.donorsCount || 0),
            metric1Label: restorable.metric1Label || "Target Reach",
            metric1Value: restorable.metric1Value || "5,000+ People",
            metric2Label: restorable.metric2Label || "Lead Partner",
            metric2Value: restorable.metric2Value || restorable.partnerNgo || "Verified Partner",
            imageUrl:
              restorable.imageUrl ||
              "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1000&q=80",
            summary:
              restorable.summary ||
              "Emergency Pure Veg food packets, clean water, and shelter kitchen support.",
            utilization:
              Array.isArray(restorable.utilization) && restorable.utilization.length > 0
                ? restorable.utilization
                : [
                    { label: "Pure Veg Emergency Rations", pct: 70 },
                    { label: "Clean Water & Hygiene", pct: 20 },
                    { label: "Last-Mile Relief Logistics", pct: 10 },
                  ],
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );

      return NextResponse.json(restored, { status: 201 });
    }

    const created = await Campaign.create({
      ...body,
      id: `CAMP-IN-${Math.floor(100 + Math.random() * 899)}`,
      programType: body.programType || "disaster",
      badgeText: body.badgeText || "CRITICAL RELIEF",
      partnerTag: "ADMIN VERIFIED",
      partnerTagColor: "bg-rose-600/95 text-white",
      daysActive: "1d",
      raisedInr: 0,
      donorsCount: 0,
      metric1Label: "Target Reach",
      metric1Value: "5,000+ People",
      metric2Label: "Lead Partner",
      metric2Value: body.partnerNgo || "Verified Partner",
      imageUrl:
        body.imageUrl ||
        "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1000&q=80",
      utilization: [
        { label: "Pure Veg Emergency Rations", pct: 70 },
        { label: "Clean Water & Hygiene", pct: 20 },
        { label: "Last-Mile Relief Logistics", pct: 10 },
      ],
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

/**
 * DELETE /api/campaigns?id=CAMP-IN-123
 * Remove a campaign by its custom campaign ID.
 */
export async function DELETE(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Campaign ID required" }, { status: 400 });
    }
    await Campaign.deleteOne({ id });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}