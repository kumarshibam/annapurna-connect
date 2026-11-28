"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  User,
  Truck,
  Shield,
  Utensils,
  IndianRupee,
  Download,
  CheckCircle2,
  PlusCircle,
  Lock,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { download80GReceipt } from "@/utils/receiptGenerator";

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

function PortalPageContent() {
  const searchParams = useSearchParams();
  const {
    currentUser,
    setCurrentUser,
    foodListings,
    fundDonations,
    ngos,
    campaigns,
    claimFoodPickup,
    markFoodDelivered,
    updateFundDonationStage,
    deleteFoodListing,
    approveNgo,
    addCampaign,
  } = useApp();

  const initialRole = searchParams.get("role");
  const validRoles = ["donor", "ngo", "admin"];
  const [role, setRole] = useState(validRoles.includes(initialRole) ? initialRole : "donor");

  useEffect(() => {
    const r = searchParams.get("role");
    if (validRoles.includes(r)) {
      setRole(r);
    } else if (currentUser && currentUser.role !== "admin") {
      setRole(currentUser.role);
    }
  }, [searchParams, currentUser]);

  // Effective role rendered on screen: follows URL ?role= when requested so cross-role clicks trigger the login gate
  const effectiveRole = role;

  const [campTitle, setCampTitle] = useState("");
  const [campState, setCampState] = useState("Odisha");
  const [campDistricts, setCampDistricts] = useState("");
  const [campNgo, setCampNgo] = useState("Utkal Seva Foundation");
  const [campGoal, setCampGoal] = useState("1500000");
  const [campSummary, setCampSummary] = useState("");
  const [campCreatedMsg, setCampCreatedMsg] = useState(false);
  const [deletingFoodId, setDeletingFoodId] = useState("");
  const [portalError, setPortalError] = useState("");
  const [donorOnlyMine, setDonorOnlyMine] = useState(false);

  // Dedicated Donor & NGO Security Gate auth state
  const [gateMode, setGateMode] = useState("signin");
  const [gateName, setGateName] = useState("");
  const [gateEmail, setGateEmail] = useState("");
  const [gatePassword, setGatePassword] = useState("");
  const [gateLoading, setGateLoading] = useState(false);
  const [gateError, setGateError] = useState("");

  // NGO Pickup Desk only receives listings approved by Admin (or already claimed/delivered)
  const ngoVisibleListings = foodListings.filter(
    (item) =>
      item.status === "Available" ||
      item.status === "Claimed by NGO" ||
      item.status === "Delivered"
  );

  // Admin has unrestricted full access across Donor, NGO, and Admin views
  const isAdmin = currentUser?.role === "admin";

  // Check if the logged-in user owns a specific food listing (or is Admin)
  const isOwnFoodListing = (item) => {
    if (!currentUser) return false;
    if (currentUser.role === "admin") return true;
    const userEmail = String(currentUser.email || "").toLowerCase().trim();
    const userName = String(currentUser.name || "").toLowerCase().trim();
    const itemEmail = String(item.donorEmail || "").toLowerCase().trim();
    const itemName = String(item.donorName || "").toLowerCase().trim();
    return Boolean(
      (userEmail && itemEmail && userEmail === itemEmail) ||
        (userName && itemName && userName === itemName)
    );
  };

  const visibleDonorFoods = donorOnlyMine
    ? foodListings.filter((f) => isOwnFoodListing(f))
    : foodListings;

  const visibleDonorFunds =
    donorOnlyMine && currentUser?.name
      ? fundDonations.filter(
          (d) =>
            d.donorName?.toLowerCase().includes(currentUser.name.toLowerCase())
        )
      : fundDonations;

  const handleDeleteFood = async (foodId) => {
    if (deletingFoodId) return;
    setDeletingFoodId(foodId);
    setPortalError("");
    try {
      await deleteFoodListing(foodId);
    } catch (err) {
      setPortalError(err.message || "Could not remove food listing.");
    } finally {
      setDeletingFoodId("");
    }
  };

  const handleLaunchCampaign = async (e) => {
    e.preventDefault();
    if (!campTitle || !campDistricts) return;
    await addCampaign({
      title: campTitle,
      category: "Natural Disaster Relief",
      urgent: true,
      state: campState,
      districts: campDistricts,
      partnerNgo: campNgo,
      darpanId: "OR/2021/0284910",
      goalInr: Number(campGoal),
      summary: campSummary || "Emergency Pure Veg food packets, clean water, and shelter kitchen support.",
    });
    setCampTitle("");
    setCampDistricts("");
    setCampSummary("");
    setCampCreatedMsg(true);
    setTimeout(() => setCampCreatedMsg(false), 3000);
  };

  // Sign in or register directly on the Donor / NGO Security Gate
  const handlePortalAuth = async (e) => {
    e.preventDefault();
    if (gateLoading) return;
    setGateLoading(true);
    setGateError("");
    const targetRole = role === "ngo" ? "ngo" : "donor";
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: gateMode,
          name: gateName.trim(),
          email: gateEmail,
          password: gatePassword,
          role: targetRole,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGateError(data.error || "Authentication failed. Please check your credentials.");
        return;
      }
      setCurrentUser(data.user);
      setGateName("");
      setGatePassword("");
    } catch {
      setGateError("Unable to reach authentication server.");
    } finally {
      setGateLoading(false);
    }
  };

  // Require matching Donor / NGO / Admin sign-in before opening workspace
  const targetGateRole = role === "ngo" ? "ngo" : "donor";
  const hasWorkspaceAccess =
    Boolean(currentUser) &&
    (currentUser.role === "admin" || currentUser.role === targetGateRole);

  if (!hasWorkspaceAccess) {
    const isNgoGate = targetGateRole === "ngo";
    return (
      <div className="max-w-md mx-auto px-4 pt-12 sm:pt-20 pb-12">
        <motion.div
          {...revealProps(0)}
          className="glass-card rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2 text-center">
            <div
              className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center mx-auto ${
                isNgoGate ? "bg-emerald-700" : "bg-orange-600"
              }`}
            >
              <Lock className="w-5 h-5" />
            </div>
            <span
              className={`text-[11px] font-bold uppercase tracking-widest block ${
                isNgoGate ? "text-emerald-700" : "text-orange-600"
              }`}
            >
              {isNgoGate ? "Verified NGO Security Gate" : "Donor Security Gate"}
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {isNgoGate ? "NGO Pickup Desk Login" : "Donor Portal Login"}
            </h1>
            <p className="text-xs text-slate-600">
              {isNgoGate
                ? "Sign in with your registered NGO account to claim Pure Veg pickups and log deliveries."
                : "Sign in with your Donor account to manage your food listings and download 80G tax receipts."}
            </p>
          </div>

          {currentUser && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 flex items-center justify-between gap-2">
              <span>
                Signed in as <strong>{currentUser.role.toUpperCase()}</strong> ({currentUser.name}).
              </span>
              <button
                type="button"
                onClick={() => setCurrentUser(null)}
                className="underline font-bold shrink-0"
              >
                Switch Account
              </button>
            </div>
          )}

          {/* Sign In / Create Account Toggle */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200/70">
            <button
              type="button"
              onClick={() => {
                setGateMode("signin");
                setGateError("");
              }}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                gateMode === "signin" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setGateMode("signup");
                setGateError("");
              }}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                gateMode === "signup" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              Create {isNgoGate ? "NGO" : "Donor"} Account
            </button>
          </div>

          <form onSubmit={handlePortalAuth} className="space-y-4">
            {gateError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {gateError}
              </div>
            )}

            {gateMode === "signup" && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isNgoGate ? "Registered NGO Name *" : "Your Full Name *"}
                </label>
                <input
                  required
                  type="text"
                  value={gateName}
                  onChange={(e) => setGateName(e.target.value)}
                  placeholder={isNgoGate ? "e.g., Utkal Seva Foundation" : "e.g., Rajesh Sharma"}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isNgoGate ? "NGO Email *" : "Donor Email *"}
              </label>
              <input
                required
                type="email"
                value={gateEmail}
                onChange={(e) => setGateEmail(e.target.value)}
                placeholder={isNgoGate ? "ngo@organization.org" : "donor@example.com"}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
              <input
                required
                type="password"
                value={gatePassword}
                onChange={(e) => setGatePassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <button
              type="submit"
              disabled={gateLoading}
              className={`w-full py-3 rounded-2xl text-white text-sm font-bold transition disabled:opacity-60 ${
                isNgoGate
                  ? "bg-emerald-700 hover:bg-emerald-600"
                  : "bg-orange-600 hover:bg-orange-500"
              }`}
            >
              {gateLoading
                ? "Verifying..."
                : gateMode === "signin"
                ? `Unlock ${isNgoGate ? "NGO Pickup Desk" : "Donor Portal"}`
                : `Register & Open ${isNgoGate ? "NGO Desk" : "Donor Portal"}`}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
      <motion.div
        {...revealProps(0)}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Role-Locked Operations Workspace • {currentUser.name} ({currentUser.role.toUpperCase()})
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Annapurna Operations Portal
          </h1>
          <p className="text-sm text-slate-600">
            {isAdmin
              ? "Admin Full Access: Switch across Donor Portal, NGO Pickup Desk, and Admin Control Center."
              : `Signed in as ${currentUser.role.toUpperCase()} — access is restricted to your ${currentUser.role} workspace.`}
          </p>
        </div>

        {isAdmin && (
          <div className="inline-flex flex-wrap p-1.5 rounded-2xl glass-card self-start gap-1">
            {[
              { id: "donor", label: "Donor Portal", icon: User },
              { id: "ngo", label: "NGO Pickup Desk", icon: Truck },
              { id: "admin", label: "Admin Control Center", icon: Shield },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRole(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
                  effectiveRole === tab.id
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/60"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <tab.icon className="w-4 h-4 text-orange-600" /> {tab.label}
              </button>
            ))}
          </div>
        )}
      </motion.div>

      {portalError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
          {portalError}
        </div>
      )}

      {/* 1. DONOR PORTAL */}
      {effectiveRole === "donor" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-600">
              Showing {donorOnlyMine ? `entries matching "${currentUser.name}"` : "all live Pure Veg listings & 80G receipts"} (you can only remove listings you created)
            </p>
            <div className="inline-flex p-1 rounded-xl bg-white/85 border border-slate-200/80 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDonorOnlyMine(false)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  !donorOnlyMine ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                All Activity
              </button>
              <button
                type="button"
                onClick={() => setDonorOnlyMine(true)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  donorOnlyMine ? "bg-orange-600 text-white" : "text-slate-600"
                }`}
              >
                My Contributions Only
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div {...revealProps(0.05)} className="glass-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Utensils className="w-5 h-5 text-orange-600" /> My Pure Veg Food Listings ({visibleDonorFoods.length})
            </h2>
            <div className="space-y-3">
              {visibleDonorFoods.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  No Pure Veg food listings matched your filter yet.
                </p>
              ) : (
              visibleDonorFoods.map((item) => {
                const canRemoveThis = isOwnFoodListing(item);
                return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/85 border border-slate-200/70 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-500">{item.id}</span>
                      <span className="font-bold text-emerald-700">{item.status}</span>
                    </div>
                    {canRemoveThis ? (
                      <button
                        type="button"
                        disabled={deletingFoodId === item.id}
                        onClick={() => handleDeleteFood(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 font-bold hover:bg-rose-100 transition disabled:opacity-60"
                        title="Remove your food listing"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {deletingFoodId === item.id ? "Removing..." : "Remove"}
                      </button>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400">
                        Other Donor
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-sm text-slate-900">{item.foodItem}</p>
                  <p className="text-xs text-slate-600">
                    Listed by <strong>{item.donorName}</strong> • 100% Pure Veg • {item.servings} Servings • {item.city}, {item.state}
                  </p>
                  {item.status === "Cancelled by Admin" && item.cancelReason && (
                    <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                      <strong>Cancelled Reason:</strong> {item.cancelReason} — Please coordinate with a nearby shelter or donate elsewhere.
                    </p>
                  )}
                </div>
              );
              }))}
            </div>
          </motion.div>

          <motion.div {...revealProps(0.1)} className="glass-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-emerald-600" /> Monetary &amp; Downloadable 80G Receipts ({visibleDonorFunds.length})
            </h2>
            <div className="space-y-3">
              {visibleDonorFunds.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  No monetary donations matched your filter yet.
                </p>
              ) : (
              visibleDonorFunds.map((don) => (
                <div
                  key={don.id}
                  className="p-4 rounded-2xl bg-white/85 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-slate-500">{don.id}</span>
                      <span className="font-bold text-emerald-700">
                        ₹{Number(don.amountInr).toLocaleString("en-IN")}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        • {don.status}
                      </span>
                    </div>
                    <p className="font-bold text-sm text-slate-900">{don.campaignTitle}</p>
                    <p className="text-xs text-slate-500">
                      {don.donorName} • {don.paymentMethod} • {don.date}
                    </p>
                  </div>
                  <button
                    onClick={() => download80GReceipt(don)}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                  >
                    <Download className="w-3.5 h-3.5" /> 80G Bill
                  </button>
                </div>
              )))}
            </div>
          </motion.div>
          </div>
        </div>
      )}

      {/* 2. NGO PICKUP DESK */}
      {effectiveRole === "ngo" && (
        <div className="space-y-6">
        <motion.div {...revealProps(0.05)} className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">NGO Dispatch &amp; Pure Veg Claim Console</h2>
            <p className="text-xs text-slate-600 mt-1">
              Active Organization: <strong>{currentUser.name}</strong> • Showing Admin-approved Pure Veg listings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ngoVisibleListings.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white/85 border border-slate-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500">{item.id}</span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-800">
                    {item.status}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{item.foodItem}</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {item.donorName} • {item.address}, {item.city} ({item.servings} Pure Veg meals)
                  </p>
                </div>
                <div className="pt-2 flex gap-2">
                  {item.status === "Available" && (
                    <button
                      onClick={() => claimFoodPickup(item.id, currentUser.name || "Utkal Seva Foundation")}
                      className="px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-500 transition"
                    >
                      Claim Pickup Now
                    </button>
                  )}
                  {item.status === "Claimed by NGO" && (
                    <button
                      onClick={() => markFoodDelivered(item.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition"
                    >
                      Mark Delivered &amp; Upload Proof
                    </button>
                  )}
                  {item.status === "Delivered" && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Completed &amp; Logged on Public Tracker
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Partner NGO Relief Fund Utilization Proof Console */}
        <motion.div {...revealProps(0.08)} className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-emerald-600" /> Relief Fund Disbursal &amp; Field Proof Console
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Confirm relief camp disbursals and publish field utilization proofs directly onto the public NDMA tracker.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fundDonations.map((don) => (
              <div
                key={don.id}
                className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-slate-500">{don.id}</span>
                  <span className="font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800">
                    {don.status}
                  </span>
                </div>
                <p className="font-bold text-sm text-slate-900">{don.campaignTitle}</p>
                <p className="text-xs text-slate-600">
                  Donor: <strong>{don.donorName}</strong> • ₹{Number(don.amountInr).toLocaleString("en-IN")}
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  {don.status === "Escrow Verified" && (
                    <button
                      type="button"
                      onClick={() => updateFundDonationStage(don.id, "disburse")}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-500 transition"
                    >
                      Mark Disbursed to Camp
                    </button>
                  )}
                  {(don.status === "Escrow Verified" ||
                    don.status === "Disbursed to Relief Camp") && (
                    <button
                      type="button"
                      onClick={() =>
                        updateFundDonationStage(
                          don.id,
                          "proof",
                          `Field distribution proof uploaded by ${currentUser.name} for ₹${Number(
                            don.amountInr
                          ).toLocaleString("en-IN")}.`
                        )
                      }
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition"
                    >
                      Publish Field Proof
                    </button>
                  )}
                  {(don.status === "Field Proof Published" ||
                    don.status === "Disbursed to Field Kitchen") && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> All 4 Audit Milestones Verified
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        </div>
      )}

      {/* 3. ADMIN CONTROL CENTER */}
      {effectiveRole === "admin" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div {...revealProps(0.05)} className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              NGO Darpan Verification &amp; Governance ({ngos.length})
            </h2>
            <div className="space-y-3">
              {ngos.map((ngo) => (
                <div
                  key={ngo.id}
                  className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-sm text-slate-900">{ngo.name}</p>
                    <p className="text-xs text-slate-600">
                      {ngo.city}, {ngo.state} • DARPAN: <span className="font-mono">{ngo.darpanId}</span>
                    </p>
                  </div>
                  {ngo.verified ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 self-start">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                    </span>
                  ) : (
                    <button
                      onClick={() => approveNgo(ngo.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 self-start"
                    >
                      Verify &amp; Approve NGO
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            {...revealProps(0.1)}
            onSubmit={handleLaunchCampaign}
            className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-4"
          >
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-rose-600" /> Launch Disaster Relief Campaign
            </h2>
            {campCreatedMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> New Emergency Campaign Published Live!
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Campaign Title *</label>
              <input
                required
                type="text"
                value={campTitle}
                onChange={(e) => setCampTitle(e.target.value)}
                placeholder="e.g., Coastal Odisha Flood Relief Kitchen"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Affected State</label>
                <input
                  type="text"
                  value={campState}
                  onChange={(e) => setCampState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Goal (₹)</label>
                <input
                  type="number"
                  value={campGoal}
                  onChange={(e) => setCampGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Affected Districts *</label>
              <input
                required
                type="text"
                value={campDistricts}
                onChange={(e) => setCampDistricts(e.target.value)}
                placeholder="e.g., Puri, Balasore, Bhadrak"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Lead Verified NGO</label>
              <input
                type="text"
                value={campNgo}
                onChange={(e) => setCampNgo(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Relief Scope Summary</label>
              <textarea
                rows={2}
                value={campSummary}
                onChange={(e) => setCampSummary(e.target.value)}
                placeholder="Pure Veg dry rations, hot community meals, clean drinking water..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-500 transition"
            >
              Publish Live Campaign ({campaigns.length} Total)
            </button>
          </motion.form>
        </div>
      )}
    </div>
  );
}

export default function PortalPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
          Loading Operations Portal...
        </div>
      }
    >
      <PortalPageContent />
    </Suspense>
  );
}