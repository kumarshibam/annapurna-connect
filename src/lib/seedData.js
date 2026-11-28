import bcrypt from "bcryptjs";
import {
  FoodListing,
  Campaign,
  Ngo,
  FundDonation,
  PublicFeed,
  User,
} from "@/models";

export const INITIAL_FOOD_LISTINGS = [
  {
    id: "AC-FOOD-2026-842",
    donorName: "Annapurna Pure Veg Bhojanalaya",
    donorType: "Restaurant",
    foodItem: "Dalma, Santula, Steamed Rice & Pure Veg Thali",
    dietType: "100% Pure Veg",
    servings: 85,
    weightKg: 32,
    preparedTime: "12:30 PM Today",
    safeUntil: "6:30 PM Today",
    address: "Kachery Chowk, Near Golbazar",
    city: "Sambalpur",
    state: "Odisha",
    pincode: "768001",
    fssaiCertified: true,
    approvedByAdmin: true,
    cancelReason: "",
    status: "Available",
    claimedBy: null,
    timeline: [
      { step: "Pure Veg Surplus Listed & FSSAI Hygiene Checked", time: "12:40 PM", done: true },
      { step: "Approved by Admin — Open for Verified NGO Pickup", time: "12:45 PM", done: true },
      { step: "Volunteer En Route to Pickup Point", time: "Pending", done: false },
      { step: "Delivered to Community Shelter", time: "Pending", done: false },
    ],
  },
  {
    id: "AC-FOOD-2026-841",
    donorName: "Surya Veg Banquet & Hall",
    donorType: "Event / Banquet",
    foodItem: "Paneer Butter Masala, Veg Pulao, Roti & Kheer",
    dietType: "100% Pure Veg",
    servings: 140,
    weightKg: 54,
    preparedTime: "1:00 PM Today",
    safeUntil: "7:00 PM Today",
    address: "Saheed Nagar, Janpath",
    city: "Bhubaneswar",
    state: "Odisha",
    pincode: "751007",
    fssaiCertified: true,
    approvedByAdmin: true,
    cancelReason: "",
    status: "Claimed by NGO",
    claimedBy: "Utkal Seva Foundation",
    timeline: [
      { step: "Pure Veg Surplus Listed & FSSAI Hygiene Checked", time: "1:10 PM", done: true },
      { step: "Claimed by Utkal Seva Foundation", time: "1:22 PM", done: true },
      { step: "Volunteer Dispatched for Pickup", time: "1:35 PM", done: true },
      { step: "Delivered to Community Shelter", time: "In Progress", done: false },
    ],
  },
  {
    id: "AC-FOOD-2026-839",
    donorName: "Sri Jagannath Annakshetra Trust",
    donorType: "Temple / Langar",
    foodItem: "Pure Veg Khichdi, Mixed Veg & Suji Halwa Prasad",
    dietType: "100% Pure Veg",
    servings: 220,
    weightKg: 78,
    preparedTime: "11:15 AM Today",
    safeUntil: "5:30 PM Today",
    address: "Grand Road, Bada Danda",
    city: "Puri",
    state: "Odisha",
    pincode: "752001",
    fssaiCertified: true,
    approvedByAdmin: true,
    cancelReason: "",
    status: "Delivered",
    claimedBy: "Kalinga Relief & Nutrition",
    timeline: [
      { step: "Pure Veg Surplus Listed & FSSAI Hygiene Checked", time: "11:20 AM", done: true },
      { step: "Claimed by Kalinga Relief & Nutrition", time: "11:30 AM", done: true },
      { step: "Picked Up in Insulated Pure Veg Van", time: "11:50 AM", done: true },
      { step: "Delivered to Shelter & Photo Proof Logged", time: "12:35 PM", done: true },
    ],
  },
];

export const INITIAL_CAMPAIGNS = [
  {
    id: "CAMP-OD-ARNAV",
    programType: "disaster",
    badgeText: "CRITICAL RELIEF",
    partnerTag: "PARTNERED WITH OSDMA",
    partnerTagColor: "bg-amber-600/95 text-white",
    title: "Cyclone Arnav Emergency Community Kitchens",
    category: "Natural Disaster Relief",
    urgent: true,
    state: "Odisha",
    districts: "Puri, Balasore & Jagatsinghpur, Odisha",
    daysActive: "3d",
    partnerNgo: "OSDMA District Desk",
    darpanId: "OR/2019/0241109",
    raisedInr: 1890000,
    goalInr: 4000000,
    donorsCount: 1680,
    metric1Label: "Meals Served",
    metric1Value: "18,500 Cooked",
    metric2Label: "Authority Node",
    metric2Value: "OSDMA District Desk",
    imageUrl:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80",
    summary:
      "Power grid disruption and coastal winds stranded 24 fishing hamlets. Running 14 mobile Pure Veg community kitchens delivering hot khichdi, chuda-jaggery kits, and drinking water.",
    utilization: [
      { label: "Hot Pure Veg Meals & Dry Rations", pct: 68 },
      { label: "Clean Drinking Water & ORS", pct: 20 },
      { label: "Coastal Relief Van Logistics", pct: 12 },
    ],
  },
  {
    id: "CAMP-TN-MONSOON",
    programType: "disaster",
    badgeText: "RAPID RECOVERY",
    partnerTag: "COORDINATED WITH TNSDMA",
    partnerTagColor: "bg-rose-600/95 text-white",
    title: "South India Monsoon Flood & Rations Mission",
    category: "Natural Disaster Relief",
    urgent: true,
    state: "Tamil Nadu",
    districts: "Chennai, Cuddalore & Nellore, TN & AP",
    daysActive: "6d",
    partnerNgo: "Dakshin Seva Sangha",
    darpanId: "TN/2018/0198421",
    raisedInr: 3245000,
    goalInr: 5000000,
    donorsCount: 2140,
    metric1Label: "Kits Dispatched",
    metric1Value: "5,400 Food Units",
    metric2Label: "Verified Partner",
    metric2Value: "Dakshin Seva Sangha",
    imageUrl: "/images/flood-street.jpg",
    summary:
      "Severe urban waterlogging and river overflow displaced 38,000+ residents. Distributing dry ration packs (rice, toor dal, sambar mix, chlorine tablets) via rescue boats.",
    utilization: [
      { label: "Dry Ration & Pure Veg Meal Kits", pct: 65 },
      { label: "Water Purification & Infant Aid", pct: 23 },
      { label: "Boat & Last-Mile Dispatch", pct: 12 },
    ],
  },
  {
    id: "CAMP-KL-WAYANAD",
    programType: "disaster",
    badgeText: "REHAB ACTIVE",
    partnerTag: "KERALA RELIEF CELL",
    partnerTagColor: "bg-slate-800/90 text-white",
    title: "Wayanad & Idukki Landslide Rehabilitation Kits",
    category: "Natural Disaster Relief",
    urgent: true,
    state: "Kerala",
    districts: "Wayanad District, Kerala",
    daysActive: "14d",
    partnerNgo: "Kerala Voluntary Force",
    darpanId: "KL/2019/0221045",
    raisedInr: 2810000,
    goalInr: 3000000,
    donorsCount: 1940,
    metric1Label: "Kits Delivered",
    metric1Value: "1,940 Families",
    metric2Label: "Field Partner",
    metric2Value: "Kerala Voluntary Force",
    imageUrl:
      "/images/landslide.jpg",
    summary:
      "Supplying secondary phase rehabilitation packages including family Pure Veg grocery kits, portable stoves, water filtration units, and solar lanterns.",
    utilization: [
      { label: "Monthly Family Ration Kits", pct: 60 },
      { label: "Water Filters & Portable Stoves", pct: 28 },
      { label: "Hill-Terrain Logistics", pct: 12 },
    ],
  },
  {
    id: "CAMP-DAILY-01",
    programType: "daily",
    badgeText: "DAILY PURE VEG",
    partnerTag: "ODISHA SEVA GRID",
    partnerTagColor: "bg-emerald-600/95 text-white",
    title: "Sambalpur & Bhubaneswar Hospital Attendant Meals",
    category: "Daily Giving",
    urgent: false,
    state: "Odisha",
    districts: "VIMSAR Burla & Capital Hospital, Odisha",
    daysActive: "Daily",
    partnerNgo: "Utkal Seva Foundation",
    darpanId: "OR/2021/0284910",
    raisedInr: 640000,
    goalInr: 800000,
    donorsCount: 540,
    metric1Label: "Daily Thalis",
    metric1Value: "650 Pure Veg/Day",
    metric2Label: "Verified Partner",
    metric2Value: "Utkal Seva Foundation",
    imageUrl:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80",
    summary:
      "Serving warm, hygienic Pure Veg evening thalis to patient attendants outside VIMSAR Burla and Bhubaneswar government hospitals.",
    utilization: [
      { label: "Fresh Vegetables, Rice & Dal", pct: 76 },
      { label: "Eco-Friendly Serving Plates", pct: 14 },
      { label: "Kitchen & Fuel Ops", pct: 10 },
    ],
  },
];

export const INITIAL_NGOS = [
  {
    id: "NGO-101",
    name: "Utkal Seva Foundation",
    city: "Sambalpur & Bhubaneswar",
    state: "Odisha",
    darpanId: "OR/2021/0284910",
    focus: "Pure Veg Food Rescue & Hospital Langar",
    dailyCapacity: "1,800 Pure Veg Meals/Day",
    mealsDelivered: 142500,
    verified: true,
    status: "Approved",
  },
  {
    id: "NGO-102",
    name: "Dakshin Seva Sangha",
    city: "Chennai",
    state: "Tamil Nadu",
    darpanId: "TN/2018/0198421",
    focus: "Flood Relief Rations & Community Kitchens",
    dailyCapacity: "3,200 Pure Veg Meals/Day",
    mealsDelivered: 268000,
    verified: true,
    status: "Approved",
  },
  {
    id: "NGO-103",
    name: "Sahyadri Annapurna Mission",
    city: "Pune & Mumbai",
    state: "Maharashtra",
    darpanId: "MH/2020/0256312",
    focus: "Zero-Waste Banquet Pure Veg Rescue",
    dailyCapacity: "2,400 Pure Veg Meals/Day",
    mealsDelivered: 194200,
    verified: true,
    status: "Approved",
  },
  {
    id: "NGO-104",
    name: "Narmada Gramin Sahayata Samiti",
    city: "Bhopal",
    state: "Madhya Pradesh",
    darpanId: "MP/2023/0341208",
    focus: "Rural Nutrition & Monsoon Relief",
    dailyCapacity: "950 Pure Veg Meals/Day",
    mealsDelivered: 38400,
    verified: false,
    status: "Pending Verification",
  },
];

export const INITIAL_DONATIONS = [
  {
    id: "AC-RELIEF-9821",
    donorName: "Ananya Chatterjee",
    donorPan: "ABCDE1234F",
    campaignId: "CAMP-OD-ARNAV",
    campaignTitle: "Cyclone Arnav Emergency Community Kitchens",
    amountInr: 2500,
    paymentMethod: "UPI (GPay)",
    tax80G: true,
    date: "27 Nov 2026, 11:20 AM",
    status: "Disbursed to Field Kitchen",
    timeline: [
      { step: "₹2,500 Received via UPI & 80G Bill Issued", time: "11:20 AM", done: true },
      { step: "Escrow Verified by Annapurna Audit Desk", time: "11:24 AM", done: true },
      { step: "Disbursed to OSDMA District Kitchen (Puri)", time: "12:05 PM", done: true },
      { step: "250 Pure Veg Relief Meals Served & Logged", time: "01:40 PM", done: true },
    ],
  },
];

export const INITIAL_PUBLIC_FEED = [
  {
    trackId: "AC-RELIEF-9821",
    cause: "Cyclone Arnav Emergency Community Kitchens",
    authority: "OSDMA District Desk",
    amountInr: 2500,
    stage: "Disbursed to Field Kitchen",
    stageStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
    proofType: "Voucher",
    auditNote:
      "Verified batch disbursement voucher #OSDMA-PURI-409 covering Pure Veg khichdi ingredients and drinking water.",
  },
  {
    trackId: "AC-FOOD-2026-839",
    cause: "Sri Jagannath Annakshetra Trust (220 Pure Veg Meals)",
    authority: "Kalinga Relief & Nutrition",
    amountInr: 11000,
    stage: "Delivered to Shelter",
    stageStyle: "bg-sky-50 text-sky-700 border-sky-200",
    proofType: "Receipt",
    auditNote:
      "Hygiene checklist and shelter receipt logged for 220 Pure Veg meals distributed in Puri.",
  },
];

/**
 * Seeds MongoDB collections with initial Indian datasets only when empty.
 * Also ensures a default Admin account exists for easy first-time testing.
 */
export async function seedDatabaseIfEmpty() {
  const [foodCount, campCount, ngoCount, donCount, feedCount, adminCount] =
    await Promise.all([
      FoodListing.countDocuments(),
      Campaign.countDocuments(),
      Ngo.countDocuments(),
      FundDonation.countDocuments(),
      PublicFeed.countDocuments(),
      User.countDocuments({ role: "admin" }),
    ]);

  if (foodCount === 0) {
    await FoodListing.insertMany(INITIAL_FOOD_LISTINGS);
  }
  if (campCount === 0) {
    await Campaign.insertMany(INITIAL_CAMPAIGNS);
  }
  if (ngoCount === 0) {
    await Ngo.insertMany(INITIAL_NGOS);
  }
  if (donCount === 0) {
    await FundDonation.insertMany(INITIAL_DONATIONS);
  }
  if (feedCount === 0) {
    await PublicFeed.insertMany(INITIAL_PUBLIC_FEED);
  }
  if (adminCount === 0) {
    const defaultHash = await bcrypt.hash("admin123", 10);
    await User.create({
      name: "Annapurna Admin",
      email: "admin@annapurna.in",
      passwordHash: defaultHash,
      role: "admin",
    });
  }
}