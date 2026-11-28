"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Database,
  IndianRupee,
  Utensils,
  Building2,
  Mail,
  CheckCircle2,
  PlusCircle,
  Trash2,
  RefreshCw,
  Lock,
  LogOut,
  Users,
  Undo2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AdminDashboardPage() {
  const {
    dbConnected,
    dbError,
    refreshAllData,
    currentUser,
    setCurrentUser,
    foodListings,
    campaigns,
    ngos,
    fundDonations,
    contactMessages,
    users,
    approveNgo,
    approveFoodListing,
    cancelFoodListing,
    claimFoodPickup,
    markFoodDelivered,
    updateFundDonationStage,
    addCampaign,
    deleteCampaign,
    restoreCampaign,
    deleteFoodListing,
    resolveContactMessage,
  } = useApp();

  const [activeTab, setActiveTab] = useState("ngos");
  const [campTitle, setCampTitle] = useState("");
  const [campState, setCampState] = useState("Odisha");
  const [campDistricts, setCampDistricts] = useState("");
  const [campNgo, setCampNgo] = useState("Utkal Seva Foundation");
  const [campGoal, setCampGoal] = useState("1500000");
  const [campSummary, setCampSummary] = useState("");
  const [toast, setToast] = useState("");
  const [errorToast, setErrorToast] = useState("");
  const [deletedCampaignSnapshot, setDeletedCampaignSnapshot] = useState(null);
  const [undoingCampaign, setUndoingCampaign] = useState(false);
  const [cancellingFoodId, setCancellingFoodId] = useState("");
  const [cancelReasonInput, setCancelReasonInput] = useState("");

  // Admin gate login state
  const [loginEmail, setLoginEmail] = useState("admin@annapurna.in");
  const [loginPassword, setLoginPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const isAdminAuthenticated = currentUser?.role === "admin";

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "signin",
          email: loginEmail,
          password: loginPassword,
          role: "admin",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid admin credentials.");
        return;
      }
      if (data.user?.role !== "admin") {
        setAuthError("This account does not have Admin privileges.");
        return;
      }
      setCurrentUser(data.user);
      setLoginPassword("");
    } catch {
      setAuthError("Unable to reach authentication server.");
    } finally {
      setAuthLoading(false);
    }
  };

  const totalRaised = campaigns.reduce((sum, c) => sum + (c.raisedInr || 0), 0);
  const totalMeals = foodListings.reduce((sum, f) => sum + (f.servings || 0), 0);
  const verifiedNgos = ngos.filter((n) => n.verified).length;
  const openTickets = contactMessages.filter((m) => m.status !== "Resolved").length;

  // Aggregate per-donor total INR contributed across all donations
  const donorTotals = fundDonations.reduce((acc, don) => {
    const key = (don.donorName || "Generous Citizen").trim();
    if (!acc[key]) {
      acc[key] = {
        donorName: key,
        totalInr: 0,
        donationsCount: 0,
        lastCampaign: don.campaignTitle,
        lastDate: don.date,
      };
    }
    acc[key].totalInr += Number(don.amountInr || 0);
    acc[key].donationsCount += 1;
    return acc;
  }, {});
  const donorSummaryList = Object.values(donorTotals).sort(
    (a, b) => b.totalInr - a.totalInr
  );

  const showToast = (msg) => {
    setErrorToast("");
    setToast(msg);
  };

  const showError = (msg) => {
    setToast("");
    setErrorToast(msg);
  };

  const handleCreateCampaign = async (e) => {
    e.preventDefault();
    if (!campTitle.trim() || !campDistricts.trim()) return;
    await addCampaign({
      title: campTitle.trim(),
      state: campState.trim() || "Odisha",
      districts: campDistricts.trim(),
      partnerNgo: campNgo.trim() || "Utkal Seva Foundation",
      goalInr: Number(campGoal) || 1500000,
      summary:
        campSummary.trim() ||
        "Emergency Pure Veg food packets, clean water, and shelter kitchen support.",
    });
    setCampTitle("");
    setCampDistricts("");
    setCampSummary("");
    showToast("New campaign published to MongoDB!");
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 pt-12 sm:pt-20 pb-12">
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5 text-orange-400" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">Admin Security Gate</h1>
            <p className="text-xs text-slate-600">
              Sign in with your administrator credentials to access the Admin Control Dashboard.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {authError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Admin Email</label>
              <input
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <input
                required
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition disabled:opacity-60"
            >
              {authLoading ? "Verifying Admin..." : "Unlock Admin Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
      {/* Top Header & MongoDB Connection Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-600">
            <Shield className="w-3.5 h-3.5 text-orange-600" /> Dedicated Governance Console •{" "}
            {currentUser?.name}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Admin Control Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start">
          <span
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border ${
              dbConnected
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-rose-50 text-rose-700 border-rose-200"
            }`}
            title={dbError || "Connected"}
          >
            <Database className="w-3.5 h-3.5" />
            {dbConnected ? "MongoDB Connected" : "MongoDB Disconnected (.env.local)"}
          </span>
          <button
            onClick={refreshAllData}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            title="Sync with MongoDB"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentUser(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
            title="Lock Admin Dashboard"
          >
            <LogOut className="w-3.5 h-3.5" /> Lock
          </button>
        </div>
      </div>

      {!dbConnected && dbError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
          <strong>MongoDB Connection Error:</strong> {dbError}
        </div>
      )}

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center justify-between gap-2"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {toast}
          </span>
          <button
            type="button"
            onClick={() => setToast("")}
            className="text-[11px] underline text-emerald-900"
          >
            Hide
          </button>
        </motion.div>
      )}

      {errorToast && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800 flex items-center justify-between gap-2"
        >
          <span>{errorToast}</span>
          <button
            type="button"
            onClick={() => setErrorToast("")}
            className="text-[11px] underline text-rose-900"
          >
            Hide
          </button>
        </motion.div>
      )}

      {/* 4 Real-Time KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Relief Raised",
            value: `₹${totalRaised.toLocaleString("en-IN")}`,
            icon: IndianRupee,
            color: "text-emerald-600 bg-emerald-50",
          },
          {
            label: "Pure Veg Meals Logged",
            value: `${totalMeals} Servings`,
            icon: Utensils,
            color: "text-orange-600 bg-orange-50",
          },
          {
            label: "Verified NGOs",
            value: `${verifiedNgos} / ${ngos.length}`,
            icon: Building2,
            color: "text-sky-600 bg-sky-50",
          },
          {
            label: "Open Support Tickets",
            value: `${openTickets} Pending`,
            icon: Mail,
            color: "text-rose-600 bg-rose-50",
          },
        ].map((kpi) => (
          <div key={kpi.label} className="glass-card rounded-2xl p-5 space-y-2">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${kpi.color}`}>
              <kpi.icon className="w-4 h-4" />
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{kpi.value}</p>
            <p className="text-xs font-semibold text-slate-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Dashboard Navigation Tabs */}
      <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl glass-card">
        {[
          { id: "ngos", label: `NGO Approvals (${ngos.length})` },
          {
            id: "food-approvals",
            label: `Food Approvals (${
              foodListings.filter((f) => f.status === "Pending Admin Approval").length
            })`,
          },
          { id: "users", label: `Users & Logins (${users.length})` },
          { id: "campaigns", label: `Campaigns (${campaigns.length})` },
          { id: "inbox", label: `Contact Inbox (${contactMessages.length})` },
          { id: "ledger", label: `Donations & Food (${fundDonations.length + foodListings.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === t.id
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/70"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: NGO DARPAN APPROVALS */}
      {activeTab === "ngos" && (
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">NGO Darpan Verification Queue</h2>
          <div className="space-y-3">
            {ngos.map((ngo) => (
              <div
                key={ngo.id}
                className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-sm text-slate-900">{ngo.name}</p>
                  <p className="text-xs text-slate-600">
                    {ngo.city}, {ngo.state} • DARPAN:{" "}
                    <span className="font-mono">{ngo.darpanId}</span> • {ngo.dailyCapacity}
                  </p>
                </div>
                {ngo.verified ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 self-start">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                  </span>
                ) : (
                  <button
                    onClick={async () => {
                      await approveNgo(ngo.id, true);
                      showToast(`${ngo.name} approved in MongoDB!`);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition self-start"
                  >
                    Approve NGO
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: FOOD LISTING LOCATION & NGO COVERAGE APPROVALS */}
      {activeTab === "food-approvals" && (
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Pure Veg Food Location &amp; NGO Coverage Approvals
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Approve listings where you have local NGO/pickup coverage, or cancel with a clear reason so the donor can coordinate elsewhere.
            </p>
          </div>

          <div className="space-y-3">
            {foodListings.map((item) => {
              const isCancellingThis = cancellingFoodId === item.id;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 space-y-3"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono text-slate-500">{item.id}</span>
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                            item.status === "Available"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : item.status === "Cancelled by Admin"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : item.status === "Pending Admin Approval"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : "bg-sky-50 text-sky-700 border-sky-200"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="font-bold text-sm text-slate-900">{item.foodItem}</p>
                      <p className="text-xs text-slate-600">
                        Donor: <strong>{item.donorName}</strong> ({item.servings} meals, {item.weightKg} kg) • Location:{" "}
                        <strong>
                          {item.address}, {item.city}, {item.state} - {item.pincode}
                        </strong>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {item.status !== "Available" && item.status !== "Delivered" && (
                        <button
                          type="button"
                          onClick={async () => {
                            await approveFoodListing(item.id);
                            setCancellingFoodId("");
                            setCancelReasonInput("");
                            showToast(`Listing ${item.id} approved for NGO pickup!`);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition"
                        >
                          Approve Listing
                        </button>
                      )}
                      {item.status !== "Cancelled by Admin" && item.status !== "Delivered" && (
                        <button
                          type="button"
                          onClick={() => {
                            setCancellingFoodId(isCancellingThis ? "" : item.id);
                            setCancelReasonInput(
                              item.cancelReason ||
                                `No verified NGO or pickup contact available in ${item.city}, ${item.state}. Please donate elsewhere.`
                            );
                          }}
                          className="px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 transition"
                        >
                          Cancel with Reason
                        </button>
                      )}
                    </div>
                  </div>

                  {isCancellingThis && (
                    <div className="p-3.5 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-2.5">
                      <label className="block text-xs font-bold text-rose-900">
                        Cancellation Reason (shown to donor so they can donate elsewhere) *
                      </label>
                      <input
                        type="text"
                        value={cancelReasonInput}
                        onChange={(e) => setCancelReasonInput(e.target.value)}
                        placeholder="e.g., No NGO or volunteer contact available in this location. Please donate to a nearby shelter."
                        className="w-full px-3.5 py-2 rounded-xl text-sm bg-white border border-rose-200 text-slate-900"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await cancelFoodListing(item.id, cancelReasonInput);
                            setCancellingFoodId("");
                            setCancelReasonInput("");
                            showToast(`Listing ${item.id} cancelled with reason.`);
                          }}
                          className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-500 transition"
                        >
                          Confirm Cancellation
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCancellingFoodId("");
                            setCancelReasonInput("");
                          }}
                          className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  )}

                  {item.status === "Cancelled by Admin" && item.cancelReason && !isCancellingThis && (
                    <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200/80 rounded-xl px-3 py-2">
                      <strong>Reason:</strong> {item.cancelReason}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: REGISTERED USERS, LOGINS & ROLES */}
      {activeTab === "users" && (
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-600" /> Registered Accounts &amp; Roles ({users.length})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Live list of users signed up/logged in via MongoDB `/api/auth` (passwords stay hashed and hidden).
              </p>
            </div>
          </div>

          {users.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No registered users found yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 text-xs font-bold text-slate-500">
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4 text-right">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 text-sm">
                  {users.map((u) => (
                    <tr key={u.id || u.email} className="hover:bg-white/70 transition">
                      <td className="py-3.5 px-4 font-bold text-slate-900">{u.name}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{u.email}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block text-xs font-bold uppercase px-2.5 py-1 rounded-full border ${
                            u.role === "admin"
                              ? "bg-slate-900 text-white border-slate-900"
                              : u.role === "ngo"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-orange-50 text-orange-700 border-orange-200"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs text-slate-500">
                        {u.createdAt
                          ? new Date(u.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "Seeded"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MANAGE & LAUNCH DISASTER CAMPAIGNS */}
      {activeTab === "campaigns" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">Active MongoDB Campaigns</h2>
              <button
                type="button"
                onClick={async () => {
                  const defaults = [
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
                        "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1000&q=80",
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
                  try {
                    for (const camp of defaults) {
                      await restoreCampaign(camp);
                    }
                    showToast("Default campaigns restored & active in MongoDB!");
                  } catch (err) {
                    showError(err.message || "Could not restore default campaigns.");
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Restore Default Campaigns
              </button>
            </div>

            {deletedCampaignSnapshot && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs font-semibold text-amber-900">
                  Deleted <strong>&ldquo;{deletedCampaignSnapshot.title}&rdquo;</strong>. Made a mistake?
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={undoingCampaign}
                    onClick={async () => {
                      if (undoingCampaign) return;
                      setUndoingCampaign(true);
                      try {
                        await restoreCampaign(deletedCampaignSnapshot);
                        setDeletedCampaignSnapshot(null);
                        showToast("Campaign restored to MongoDB!");
                      } catch (err) {
                        showError(err.message || "Could not restore campaign.");
                      } finally {
                        setUndoingCampaign(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition disabled:opacity-60"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    {undoingCampaign ? "Restoring..." : "Undo Delete"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletedCampaignSnapshot(null)}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-amber-200 text-xs font-semibold text-amber-900 hover:bg-amber-100/60 transition"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {campaigns.map((camp) => (
              <div
                key={camp.id}
                className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-sm text-slate-900">{camp.title}</p>
                  <p className="text-xs text-slate-500">
                    {camp.state} • Raised ₹{(camp.raisedInr || 0).toLocaleString("en-IN")} / ₹
                    {(camp.goalInr || 0).toLocaleString("en-IN")}
                  </p>
                </div>
                <button
                  onClick={async () => {
                    try {
                      const removed = await deleteCampaign(camp.id);
                      if (removed) {
                        setDeletedCampaignSnapshot(removed);
                      }
                      showToast("Campaign removed from MongoDB.");
                    } catch (err) {
                      showError(err.message || "Could not delete campaign.");
                    }
                  }}
                  className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition"
                  title="Delete Campaign"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreateCampaign}
            className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-3.5"
          >
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-rose-600" /> Launch New Campaign
            </h2>
            <input
              required
              type="text"
              value={campTitle}
              onChange={(e) => setCampTitle(e.target.value)}
              placeholder="Campaign Title *"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={campState}
                onChange={(e) => setCampState(e.target.value)}
                placeholder="State"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
              <input
                type="number"
                value={campGoal}
                onChange={(e) => setCampGoal(e.target.value)}
                placeholder="Goal (₹)"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>
            <input
              required
              type="text"
              value={campDistricts}
              onChange={(e) => setCampDistricts(e.target.value)}
              placeholder="Affected Districts *"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
            />
            <input
              type="text"
              value={campNgo}
              onChange={(e) => setCampNgo(e.target.value)}
              placeholder="Lead NGO Partner"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
            />
            <textarea
              rows={2}
              value={campSummary}
              onChange={(e) => setCampSummary(e.target.value)}
              placeholder="Relief Scope Summary"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-500 transition"
            >
              Publish Campaign to MongoDB
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: CONTACT & 24/7 HELPLINE INBOX */}
      {activeTab === "inbox" && (
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Contact &amp; Helpline Messages</h2>
          {contactMessages.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No inquiries yet. Submit a message on the Contact Us page to see it appear here live!
            </p>
          ) : (
            <div className="space-y-3">
              {contactMessages.map((msg) => (
                <div
                  key={msg._id}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{msg.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 font-semibold">
                        {msg.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {msg.email} {msg.phone ? `• ${msg.phone}` : ""}
                    </p>
                    <p className="text-sm text-slate-700 pt-1">{msg.message}</p>
                  </div>
                  {msg.status === "Resolved" ? (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 self-start">
                      Resolved
                    </span>
                  ) : (
                    <button
                      onClick={async () => {
                        await resolveContactMessage(msg._id);
                        showToast("Inquiry marked as Resolved.");
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 self-start shrink-0"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: LIVE FOOD & DONATIONS LEDGER */}
      {activeTab === "ledger" && (
        <div className="space-y-6">
          {/* Donor-wise Total Contribution Summary */}
          <div className="glass-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              Donor-Wise Total Contributions ({donorSummaryList.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {donorSummaryList.map((d) => (
                <div
                  key={d.donorName}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-sm text-slate-900 truncate">{d.donorName}</p>
                    <span className="font-extrabold text-sm text-emerald-700">
                      ₹{d.totalInr.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 truncate">{d.lastCampaign}</p>
                  <p className="text-[11px] text-slate-500">
                    {d.donationsCount} contribution(s) • {d.lastDate}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-3xl p-6 space-y-3">
              <h2 className="text-lg font-bold text-slate-900">Monetary Contributions</h2>
              {fundDonations.map((d) => (
                <div
                  key={d.id}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-mono text-slate-500">{d.id}</p>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                          d.status === "Field Proof Published" ||
                          d.status === "Disbursed to Field Kitchen"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : d.status === "Disbursed to Relief Camp"
                            ? "bg-sky-50 text-sky-700 border-sky-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {d.status}
                      </span>
                    </div>
                    <p className="font-bold text-sm text-slate-900">{d.donorName}</p>
                    <p className="text-xs text-slate-600">{d.campaignTitle}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="font-bold text-emerald-700 text-sm">
                      ₹{Number(d.amountInr).toLocaleString("en-IN")}
                    </span>
                    {d.status === "Escrow Verified" && (
                      <button
                        type="button"
                        onClick={async () => {
                          await updateFundDonationStage(d.id, "disburse");
                          showToast(`${d.id} marked Disbursed to Relief Camp!`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold hover:bg-sky-100 transition"
                      >
                        Mark Disbursed
                      </button>
                    )}
                    {(d.status === "Escrow Verified" ||
                      d.status === "Disbursed to Relief Camp") && (
                      <button
                        type="button"
                        onClick={async () => {
                          await updateFundDonationStage(d.id, "proof");
                          showToast(`Field utilization proof published for ${d.id}!`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition"
                      >
                        Publish Proof
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-3xl p-6 space-y-3">
              <h2 className="text-lg font-bold text-slate-900">Pure Veg Food Pickups</h2>
              {foodListings.map((f) => (
                <div
                  key={f.id}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-mono text-slate-500">{f.id}</p>
                    <p className="font-bold text-sm text-slate-900">{f.foodItem}</p>
                    <p className="text-xs text-slate-600">
                      {f.donorName} • {f.city} ({f.servings} meals)
                      {f.claimedBy ? ` • Claimed by ${f.claimedBy}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-800">
                      {f.status}
                    </span>
                    {f.status === "Available" && (
                      <button
                        type="button"
                        onClick={async () => {
                          await claimFoodPickup(f.id, "Admin Dispatch Desk");
                          showToast(`Listing ${f.id} claimed for pickup.`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 border border-orange-200 text-xs font-bold hover:bg-orange-100 transition"
                      >
                        Claim Pickup
                      </button>
                    )}
                    {f.status === "Claimed by NGO" && (
                      <button
                        type="button"
                        onClick={async () => {
                          await markFoodDelivered(f.id);
                          showToast(`Listing ${f.id} marked as Delivered.`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition"
                      >
                        Mark Delivered
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteFoodListing(f.id);
                        showToast(`Food listing ${f.id} removed from MongoDB.`);
                      }}
                      className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition"
                      title="Delete Food Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}