import mongoose from "mongoose";

const TimelineStepSchema = new mongoose.Schema(
  {
    step: { type: String, required: true },
    time: { type: String, required: true },
    done: { type: Boolean, default: false },
  },
  { _id: false }
);

/* 1. User Model (Donor, NGO, Admin) */
const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["donor", "ngo", "admin"], default: "donor" },
  },
  { timestamps: true }
);

/* 2. Pure Veg Surplus Food Listing Model */
const FoodListingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    donorName: { type: String, required: true },
    donorEmail: { type: String, default: "", lowercase: true, trim: true },
    donorType: { type: String, default: "Restaurant" },
    foodItem: { type: String, required: true },
    dietType: { type: String, default: "100% Pure Veg" },
    servings: { type: Number, required: true },
    weightKg: { type: Number, required: true },
    preparedTime: { type: String, default: "Today" },
    safeUntil: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    fssaiCertified: { type: Boolean, default: true },
    approvedByAdmin: { type: Boolean, default: false },
    cancelReason: { type: String, default: "" },
    status: {
      type: String,
      enum: [
        "Pending Admin Approval",
        "Available",
        "Claimed by NGO",
        "Delivered",
        "Cancelled by Admin",
      ],
      default: "Pending Admin Approval",
    },
    claimedBy: { type: String, default: null },
    timeline: [TimelineStepSchema],
  },
  { timestamps: true }
);

/* 3. Disaster Relief & Daily Giving Campaign Model */
const CampaignSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    programType: { type: String, enum: ["disaster", "daily"], default: "disaster" },
    badgeText: { type: String, default: "CRITICAL RELIEF" },
    partnerTag: { type: String, default: "ADMIN VERIFIED" },
    partnerTagColor: { type: String, default: "bg-rose-600/95 text-white" },
    title: { type: String, required: true },
    category: { type: String, default: "Natural Disaster Relief" },
    urgent: { type: Boolean, default: true },
    state: { type: String, required: true },
    districts: { type: String, required: true },
    daysActive: { type: String, default: "1d" },
    partnerNgo: { type: String, required: true },
    darpanId: { type: String, default: "OR/2021/0284910" },
    raisedInr: { type: Number, default: 0 },
    goalInr: { type: Number, required: true },
    donorsCount: { type: Number, default: 0 },
    metric1Label: { type: String, default: "Target Reach" },
    metric1Value: { type: String, default: "5,000+ People" },
    metric2Label: { type: String, default: "Lead Partner" },
    metric2Value: { type: String, default: "Verified NGO" },
    imageUrl: { type: String, required: true },
    summary: { type: String, required: true },
    utilization: [
      {
        label: String,
        pct: Number,
      },
    ],
  },
  { timestamps: true }
);

/* 4. Verified Indian NGO Model */
const NgoSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    darpanId: { type: String, required: true },
    focus: { type: String, required: true },
    dailyCapacity: { type: String, default: "1,000 Pure Veg Meals/Day" },
    mealsDelivered: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["Approved", "Pending Verification"],
      default: "Pending Verification",
    },
  },
  { timestamps: true }
);

/* 5. Monetary Donation & 80G Record Model */
const FundDonationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    donorName: { type: String, required: true },
    donorPan: { type: String, default: "" },
    campaignId: { type: String },
    campaignTitle: { type: String, required: true },
    amountInr: { type: Number, required: true },
    paymentMethod: { type: String, default: "UPI (GPay / PhonePe / Paytm)" },
    tax80G: { type: Boolean, default: true },
    date: { type: String, required: true },
    status: { type: String, default: "Escrow Verified" },
    timeline: [TimelineStepSchema],
  },
  { timestamps: true }
);

/* 6. Live Public Audit Feed Model */
const PublicFeedSchema = new mongoose.Schema(
  {
    trackId: { type: String, required: true, unique: true },
    cause: { type: String, required: true },
    authority: { type: String, required: true },
    amountInr: { type: Number, required: true },
    stage: { type: String, required: true },
    stageStyle: {
      type: String,
      default: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    proofType: { type: String, default: "Receipt" },
    auditNote: { type: String, required: true },
  },
  { timestamps: true }
);

/* 7. Contact & 24/7 Helpline Message Model */
const ContactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    category: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ["Open", "Resolved"], default: "Open" },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", UserSchema);
if (mongoose.models.FoodListing) {
  delete mongoose.models.FoodListing;
}
export const FoodListing = mongoose.model("FoodListing", FoodListingSchema);
export const Campaign =
  mongoose.models.Campaign || mongoose.model("Campaign", CampaignSchema);
export const Ngo = mongoose.models.Ngo || mongoose.model("Ngo", NgoSchema);
export const FundDonation =
  mongoose.models.FundDonation || mongoose.model("FundDonation", FundDonationSchema);
export const PublicFeed =
  mongoose.models.PublicFeed || mongoose.model("PublicFeed", PublicFeedSchema);
export const ContactMessage =
  mongoose.models.ContactMessage ||
  mongoose.model("ContactMessage", ContactMessageSchema);