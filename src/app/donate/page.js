"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Utensils,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  MapPin,
  IndianRupee,
  Clock,
  Copy,
  Check,
  User,
  Truck,
  Shield,
  Leaf,
} from "lucide-react";
import { useApp, INDIAN_STATES } from "@/context/AppContext";

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

function DonatePageContent() {
  const searchParams = useSearchParams();
  const { foodListings, campaigns, addFoodListing, setActiveDonationCampaign } = useApp();

  const initialTab = searchParams.get("tab") === "relief" ? "relief" : "food";
  const [activeTab, setActiveTab] = useState(initialTab);

  // Keep tab synced if user clicks a Footer/Navbar link with ?tab=food or ?tab=relief
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "relief" || tabParam === "food") {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // Pure Veg Surplus Food Form State
  const [donorName, setDonorName] = useState("");
  const [donorType, setDonorType] = useState("Restaurant");
  const [foodItem, setFoodItem] = useState("");
  const [servings, setServings] = useState("50");
  const [weightKg, setWeightKg] = useState("18");
  const [preparedTime, setPreparedTime] = useState("1:30 PM Today");
  const [safeUntil, setSafeUntil] = useState("7:30 PM Today");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Sambalpur");
  const [state, setState] = useState("Odisha");
  const [pincode, setPincode] = useState("768001");
  const [fssaiCertified, setFssaiCertified] = useState(true);
  const [createdFoodId, setCreatedFoodId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  // Saves new Pure Veg surplus food listing to MongoDB via /api/food
  const handleFoodSubmit = async (e) => {
    e.preventDefault();
    if (!donorName || !foodItem || !address || submitting) return;
    setSubmitting(true);
    try {
      const id = await addFoodListing({
        donorName,
        donorType,
        foodItem,
        servings: Number(servings),
        weightKg: Number(weightKg),
        preparedTime,
        safeUntil,
        address,
        city,
        state,
        pincode,
        fssaiCertified,
      });
      setCreatedFoodId(id);
      setDonorName("");
      setFoodItem("");
      setAddress("");
    } catch (err) {
      console.error("Failed to save food listing:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const copyTrackingId = (id) => {
    if (navigator.clipboard) navigator.clipboard.writeText(id).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10">
      {/* Header + Segmented Switcher */}
      <motion.div
        {...revealProps(0)}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
            <Leaf className="w-3.5 h-3.5" /> 100% Pure Veg Food Grid &amp; Relief Funds
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Share Pure Veg Surplus or Fund Disaster Relief
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            No login required to donate. Every Pure Veg food listing and INR relief contribution generates an instant Track ID.
          </p>
        </div>

        <div className="inline-flex p-1.5 rounded-2xl glass-card self-start gap-1">
          <button
            onClick={() => setActiveTab("food")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
              activeTab === "food"
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/60"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Utensils className="w-4 h-4 text-orange-600" /> Donate Surplus Food (Pure Veg)
          </button>

          <button
            onClick={() => setActiveTab("relief")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
              activeTab === "relief"
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/60"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-emerald-600" /> Disaster Relief Funds (₹)
          </button>
        </div>
      </motion.div>

      {/* QUICK WORKSPACE ACCESS BAR (DONOR / NGO / ADMIN) */}
      <motion.div
        {...revealProps(0.03)}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
      >
        {[
          {
            role: "donor",
            title: "Donor Portal",
            desc: "Track your listings & download 80G receipts",
            icon: User,
            iconStyle: "bg-orange-50 text-orange-600 border-orange-200/70",
            hoverBorder: "hover:border-orange-300/80",
          },
          {
            role: "ngo",
            title: "NGO Pickup Desk",
            desc: "Claim nearby Pure Veg pickups & update delivery",
            icon: Truck,
            iconStyle: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
            hoverBorder: "hover:border-emerald-300/80",
          },
          {
            role: "admin",
            title: "Admin Control Center",
            desc: "Approve NGO Darpan IDs & launch relief drives",
            icon: Shield,
            iconStyle: "bg-slate-100 text-slate-700 border-slate-200/80",
            hoverBorder: "hover:border-slate-300",
          },
        ].map((portal) => (
          <Link
            key={portal.role}
            href={portal.role === "admin" ? "/admin" : `/portal?role=${portal.role}`}
            className={`glass-card ${portal.hoverBorder} rounded-2xl p-4 flex items-center justify-between gap-3 text-left hover:bg-white/95 hover:-translate-y-0.5 transition-all group`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${portal.iconStyle}`}
              >
                <portal.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{portal.title}</p>
                <p className="text-xs text-slate-500 truncate">{portal.desc}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>
        ))}
      </motion.div>

      {/* TAB A: STRICTLY PURE VEG SURPLUS FOOD */}
      {activeTab === "food" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.form
            {...revealProps(0.05)}
            onSubmit={handleFoodSubmit}
            className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900">List Pure Veg Surplus Food</h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <Leaf className="w-3.5 h-3.5" /> Strictly 100% Pure Veg
              </span>
            </div>

            {createdFoodId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-2xl bg-emerald-50/90 border border-emerald-200 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Submitted for Admin Location &amp; NGO Approval!
                  </span>
                  <button
                    type="button"
                    onClick={() => copyTrackingId(createdFoodId)}
                    className="text-xs font-bold text-emerald-800 inline-flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-emerald-200"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {createdFoodId}
                  </button>
                </div>
                <p className="text-xs text-emerald-800">
                  Admin reviews location coverage first; track status anytime on{" "}
                  <Link
                    href={`/track?id=${encodeURIComponent(createdFoodId)}`}
                    className="underline font-bold"
                  >
                    Track Donation
                  </Link>{" "}
                  or{" "}
                  <Link href="/portal?role=donor" className="underline font-bold">
                    Donor Portal
                  </Link>
                  .
                </p>
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Donor / Organization Name *
                </label>
                <input
                  required
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="e.g., Hotel Mayfair / Rajesh Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Donor Category</label>
                <select
                  value={donorType}
                  onChange={(e) => setDonorType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                >
                  <option>Restaurant</option>
                  <option>Individual</option>
                  <option>Event / Banquet</option>
                  <option>Temple / Langar</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pure Veg Food Items *
              </label>
              <input
                required
                type="text"
                value={foodItem}
                onChange={(e) => setFoodItem(e.target.value)}
                placeholder="e.g., Jeera Rice, Dal Fry, Paneer Curry & Roti"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Estimated Servings
                </label>
                <input
                  type="number"
                  min="5"
                  value={servings}
                  onChange={(e) => setServings(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Approx. Weight (kg)
                </label>
                <input
                  type="number"
                  min="1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Prepared Time</label>
                <input
                  type="text"
                  value={preparedTime}
                  onChange={(e) => setPreparedTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Safe Consumption Window
                </label>
                <input
                  type="text"
                  value={safeUntil}
                  onChange={(e) => setSafeUntil(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Street Pickup Address *
              </label>
              <input
                required
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Landmark, Area / Sector"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">State (India)</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">PIN Code</label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={fssaiCertified}
                onChange={(e) => setFssaiCertified(e.target.checked)}
                required
                className="mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
              />
              <span>
                I confirm this food is <strong>100% Pure Vegetarian</strong>, freshly prepared, hygienically stored, and safe under FSSAI surplus food guidelines.
              </span>
            </label>

            <motion.button
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-2xl bg-orange-600 text-white font-bold text-sm hover:bg-orange-500 transition shadow-sm disabled:opacity-60"
            >
              {submitting ? "Saving to MongoDB..." : "Submit Pure Veg Food for Admin Approval"}
            </motion.button>
          </motion.form>

          {/* Live Pure Veg Feed */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Live Pure Veg Rescue Feed (India)</h2>
              <span className="text-xs font-semibold text-slate-500">
                {foodListings.length} Listings
              </span>
            </div>

            <div className="space-y-4">
              {foodListings.map((item, idx) => (
                <motion.div
                  key={item.id}
                  {...revealProps(idx * 0.06)}
                  whileHover={{ y: -3 }}
                  className="glass-card rounded-2xl p-5 space-y-3 hover:bg-white/95 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Leaf className="w-3 h-3" /> 100% Pure Veg
                      </span>
                      <span className="text-xs font-mono text-slate-500">{item.id}</span>
                    </div>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        item.status === "Available"
                          ? "bg-orange-50 text-orange-700 border border-orange-200"
                          : item.status === "Pending Admin Approval"
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : item.status === "Cancelled by Admin"
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : item.status === "Claimed by NGO"
                          ? "bg-sky-50 text-sky-700 border border-sky-200"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">{item.foodItem}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      By <strong>{item.donorName}</strong> ({item.donorType}) • {item.servings} Servings ({item.weightKg} kg)
                    </p>
                    {item.status === "Cancelled by Admin" && item.cancelReason && (
                      <p className="text-xs text-rose-700 bg-rose-50/90 border border-rose-200/80 rounded-xl px-3 py-2 mt-2">
                        <strong>Cancellation Reason:</strong> {item.cancelReason}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/60 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      {item.city}, {item.state} - {item.pincode}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> Safe until {item.safeUntil}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* TAB B: DISASTER RELIEF & DAILY CAMPAIGNS */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((camp, idx) => {
            const pct = Math.min(100, Math.round((camp.raisedInr / camp.goalInr) * 100));
            return (
              <motion.div
                key={camp.id}
                {...revealProps(idx * 0.06)}
                whileHover={{ y: -5 }}
                className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-slate-900 overflow-hidden">
                    <img src={camp.imageUrl} alt={camp.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent" />
                    <span
                      className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full text-white ${
                        camp.urgent ? "bg-red-600" : "bg-emerald-600"
                      }`}
                    >
                      {camp.badgeText}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-white font-bold text-base leading-snug">{camp.title}</h3>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <p className="text-xs font-semibold text-emerald-700">
                      Executing Partner: {camp.partnerNgo} ({camp.state})
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{camp.summary}</p>

                    <div className="p-3 rounded-2xl bg-slate-50/90 border border-slate-200/70 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Transparent Fund Allocation
                      </p>
                      {camp.utilization.map((u) => (
                        <div key={u.label} className="flex items-center justify-between text-xs text-slate-700">
                          <span>{u.label}</span>
                          <span className="font-bold">{u.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 space-y-3">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-900">₹{camp.raisedInr.toLocaleString("en-IN")}</span>
                    <span className="text-slate-500">
                      Goal: ₹{camp.goalInr.toLocaleString("en-IN")} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <button
                    onClick={() => setActiveDonationCampaign(camp)}
                    className="w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition flex items-center justify-center gap-1.5"
                  >
                    <IndianRupee className="w-4 h-4" /> Contribute via UPI / Card
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function DonatePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
          Loading Donate Hub...
        </div>
      }
    >
      <DonatePageContent />
    </Suspense>
  );
}