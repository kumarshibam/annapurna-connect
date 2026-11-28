import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { FundDonation, Campaign, PublicFeed } from "@/models";

/**
 * GET /api/donations
 * Fetch all monetary disaster relief donations from MongoDB.
 */
export async function GET() {
  try {
    await connectDB();
    const donations = await FundDonation.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(donations);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/donations
 * Record a new INR (₹) contribution, increment the campaign's raisedInr & donorsCount,
 * and append an audited entry to the Live Public Feed.
 */
export async function POST(request) {
  try {
    await connectDB();
    const {
      donorName = "Generous Citizen",
      donorPan = "",
      campaignId,
      amountInr,
      paymentMethod = "UPI (GPay / PhonePe / Paytm)",
      tax80G = true,
    } = await request.json();

    const campaign = await Campaign.findOne({ id: campaignId });
    const randomNum = Math.floor(100 + Math.random() * 899);
    const trackId = `AC-FUND-2026-${randomNum}`;
    const todayStr = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const donation = await FundDonation.create({
      id: trackId,
      donorName,
      donorPan,
      campaignId: campaign?.id || campaignId,
      campaignTitle: campaign?.title || "Annapurna India Relief Escrow",
      amountInr: Number(amountInr),
      paymentMethod,
      tax80G,
      date: todayStr,
      status: "Escrow Verified",
      timeline: [
        {
          step: `₹${Number(amountInr).toLocaleString("en-IN")} Received via ${paymentMethod} & 80G Bill Issued`,
          time: "Just Now",
          done: true,
        },
        {
          step: `Allocated to ${campaign?.partnerNgo || "Verified Relief Partner"}`,
          time: "Verified",
          done: true,
        },
        {
          step: "Disbursement to District Relief Camp",
          time: "In Progress",
          done: false,
        },
        {
          step: "Field Utilization Proof Published",
          time: "Pending",
          done: false,
        },
      ],
    });

    let updatedCampaign = null;
    if (campaign) {
      campaign.raisedInr += Number(amountInr);
      campaign.donorsCount += 1;
      await campaign.save();
      updatedCampaign = campaign;
    }

    const feedEntry = await PublicFeed.create({
      trackId,
      cause: campaign?.title || "Annapurna Relief Contribution",
      authority: campaign?.partnerNgo || "Annapurna Escrow Desk",
      amountInr: Number(amountInr),
      stage: "Escrow Verified",
      stageStyle: "bg-amber-50 text-amber-800 border-amber-200",
      proofType: "Receipt",
      auditNote: `Section 80G receipt issued to ${donorName}. Funds ring-fenced for ${
        campaign?.districts || "India Relief Operations"
      }.`,
    });

    return NextResponse.json(
      { donation, campaign: updatedCampaign, feedEntry },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

/**
 * PATCH /api/donations
 * Advances a monetary contribution through:
 *  - action: "disburse" -> Marks funds disbursed to the district relief camp
 *  - action: "proof"    -> Marks field utilization proof published & completes all 4 steps
 */
export async function PATCH(request) {
  try {
    await connectDB();
    const { id, action, proofNote } = await request.json();

    const donation = await FundDonation.findOne({ id });
    if (!donation) {
      return NextResponse.json({ error: "Donation record not found" }, { status: 404 });
    }

    const step0 = donation.timeline?.[0] || {
      step: `₹${Number(donation.amountInr).toLocaleString("en-IN")} Received & 80G Bill Issued`,
      time: donation.date || "Verified",
      done: true,
    };
    const step1 = donation.timeline?.[1] || {
      step: "Allocated to Verified Relief Partner",
      time: "Verified",
      done: true,
    };

    let updatedFeed = null;

    if (action === "disburse") {
      donation.status = "Disbursed to Relief Camp";
      donation.timeline = [
        { step: step0.step, time: step0.time, done: true },
        { step: step1.step, time: step1.time, done: true },
        {
          step: `Disbursed to District Relief Camp (${donation.campaignTitle})`,
          time: "Just Now",
          done: true,
        },
        {
          step: "Field Utilization Proof Published",
          time: "In Progress",
          done: false,
        },
      ];

      updatedFeed = await PublicFeed.findOneAndUpdate(
        { trackId: id },
        {
          $set: {
            stage: "Disbursed to Relief Camp",
            stageStyle: "bg-sky-50 text-sky-700 border-sky-200",
            proofType: "Voucher",
            auditNote: `Bank/UPI escrow transfer verified for ${donation.campaignTitle}. District relief kitchen procurement underway.`,
          },
        },
        { new: true }
      );
    } else if (action === "proof") {
      const cleanNote =
        String(proofNote || "").trim() ||
        `Field utilization voucher & ration distribution log verified for ₹${Number(
          donation.amountInr
        ).toLocaleString("en-IN")} under ${donation.campaignTitle}.`;

      donation.status = "Field Proof Published";
      donation.timeline = [
        { step: step0.step, time: step0.time, done: true },
        { step: step1.step, time: step1.time, done: true },
        {
          step: `Disbursed to District Relief Camp (${donation.campaignTitle})`,
          time: "Verified",
          done: true,
        },
        {
          step: `Field Utilization Proof Published: ${cleanNote}`,
          time: "Just Now",
          done: true,
        },
      ];

      updatedFeed = await PublicFeed.findOneAndUpdate(
        { trackId: id },
        {
          $set: {
            stage: "Field Proof Published",
            stageStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
            proofType: "Voucher",
            auditNote: cleanNote,
          },
        },
        { new: true }
      );
    } else {
      return NextResponse.json({ error: "Invalid donation action" }, { status: 400 });
    }

    await donation.save();
    return NextResponse.json({ donation, feedEntry: updatedFeed });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}