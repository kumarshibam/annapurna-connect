"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  CheckCircle2,
  Download,
  QrCode,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { download80GReceipt } from "@/utils/receiptGenerator";

/* ============================================================================
   MODAL 1: INTERACTIVE INR (₹) UPI DONATION + DOWNLOADABLE 80G BILL
   ============================================================================ */

function DonationModal({ campaign, currentUser, onClose, onConfirmDonation, onTrack }) {
  const [amountInr, setAmountInr] = useState(1000);
  const [donorName, setDonorName] = useState(currentUser?.name || "");
  const [donorPan, setDonorPan] = useState("");
  const [tax80G, setTax80G] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [completedDonation, setCompletedDonation] = useState(null);

  // Saves the INR contribution to MongoDB via /api/donations and receives the new Track ID
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (amountInr < 100 || submitting) return;
    setSubmitting(true);
    setErrorMsg("");
    try {
      const created = await onConfirmDonation({
        donorName: donorName || "Generous Citizen",
        donorPan,
        campaignId: campaign.id,
        amountInr,
        paymentMethod: "UPI (GPay / PhonePe / Paytm)",
        tax80G,
      });
      setCompletedDonation(created);
    } catch (err) {
      console.error("Failed to save donation:", err);
      setErrorMsg("Could not record donation right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        className="max-w-lg w-full bg-white/95 backdrop-blur-2xl border border-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 80G Verified Disaster Relief Escrow
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">{campaign.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {completedDonation ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-extrabold text-emerald-950 text-lg">
                ₹{Number(completedDonation.amountInr).toLocaleString("en-IN")} Contribution Confirmed!
              </h4>
              <p className="text-xs text-emerald-800">
                Track Reference ID: <strong className="font-mono">{completedDonation.id}</strong>
              </p>
            </div>

            <button
              onClick={() => download80GReceipt(completedDonation)}
              className="w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4" /> Download 80G Receipt / Bill
            </button>

            <div className="flex justify-center gap-3 pt-1">
              <button
                onClick={() => onTrack(completedDonation.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition"
              >
                Track Fund Utilization
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-emerald-900"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Select Amount (INR ₹)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[500, 1000, 2500, 5000].map((amt) => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => setAmountInr(amt)}
                    className={`py-2.5 rounded-xl text-sm font-bold border transition ${
                      amountInr === amt
                        ? "bg-orange-600 text-white border-orange-600 shadow-sm"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    ₹{amt.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Custom Amount (₹)
                </label>
                <input
                  type="number"
                  min="100"
                  required
                  value={amountInr}
                  onChange={(e) => setAmountInr(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="For 80G Tax Receipt"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                PAN or Email (Optional for 80G Bill)
              </label>
              <input
                type="text"
                placeholder="e.g., ABCDE1234F or you@example.com"
                value={donorPan}
                onChange={(e) => setDonorPan(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800">Instant Indian UPI Payment</p>
                <p className="text-[11px] text-slate-500">
                  UPI ID: annapurnarelief@sbi • Zero Platform Fee
                </p>
              </div>
              <QrCode className="w-9 h-9 text-slate-800" />
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={tax80G}
                onChange={(e) => setTax80G(e.target.checked)}
                className="rounded text-emerald-600"
              />
              Generate Downloadable Section 80G Income Tax Exemption Bill
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition shadow-sm disabled:opacity-60"
            >
              {submitting
                ? "Saving Contribution to MongoDB..."
                : `Complete ₹${Number(amountInr).toLocaleString("en-IN")} Contribution`}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

/* ============================================================================
   MODAL 2: HYBRID LOGIN / SIGNUP AUTHENTICATION MODAL (MONGODB /api/auth)
   ============================================================================ */

function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState("signin");
  const [role, setRole] = useState("donor");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Authenticates or registers a user in MongoDB via POST /api/auth
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          name: name.trim(),
          email,
          password,
          role,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Authentication failed. Please check your details.");
        return;
      }

      onSuccess(data.user);
    } catch (err) {
      console.error("Auth error:", err);
      setErrorMsg("Unable to connect to authentication server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        className="max-w-md w-full bg-white/95 backdrop-blur-2xl border border-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5"
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              {mode === "signin" ? "Welcome Back" : "Create Account"}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Quick donations never require login. Sign in for Portal &amp; NGO Desk access.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200/70">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setErrorMsg("");
            }}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              mode === "signin" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setErrorMsg("");
            }}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              mode === "signup" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {mode === "signin" ? "Sign In As" : "Select Account Role"}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "donor", label: "Donor" },
                { id: "ngo", label: "Verified NGO" },
                { id: "admin", label: "Admin" },
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRole(r.id);
                    setErrorMsg("");
                  }}
                  className={`py-2 rounded-xl text-xs font-bold border transition ${
                    role === r.id
                      ? r.id === "admin"
                        ? "bg-slate-900 text-white border-slate-900"
                        : r.id === "ngo"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                        : "bg-orange-50 text-orange-700 border-orange-300"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name / NGO Name *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Shibam Ku. Behera"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition disabled:opacity-60"
          >
            {submitting
              ? "Please wait..."
              : mode === "signin"
              ? `Sign In as ${
                  role === "admin"
                    ? "Admin"
                    : role === "ngo"
                    ? "Verified NGO"
                    : "Donor"
                }`
              : `Create ${
                  role === "admin"
                    ? "Admin"
                    : role === "ngo"
                    ? "NGO"
                    : "Donor"
                } Account`}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   GLOBAL MODALS CONTROLLER (MOUNTED ONCE IN layout.js)
   ============================================================================ */

export default function GlobalModals() {
  const router = useRouter();
  const {
    activeDonationCampaign,
    setActiveDonationCampaign,
    authModalOpen,
    setAuthModalOpen,
    currentUser,
    setCurrentUser,
    addFundDonation,
  } = useApp();

  const handleAuthSuccess = (userObj) => {
    setCurrentUser(userObj);
    setAuthModalOpen(false);
    router.push(userObj.role === "admin" ? "/admin" : `/portal?role=${userObj.role}`);
  };

  return (
    <>
      <AnimatePresence>
        {activeDonationCampaign && (
          <DonationModal
            campaign={activeDonationCampaign}
            currentUser={currentUser}
            onClose={() => setActiveDonationCampaign(null)}
            onConfirmDonation={addFundDonation}
            onTrack={(id) => {
              setActiveDonationCampaign(null);
              router.push(`/track?id=${encodeURIComponent(id)}`);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {authModalOpen && (
          <AuthModal
            onClose={() => setAuthModalOpen(false)}
            onSuccess={handleAuthSuccess}
          />
        )}
      </AnimatePresence>
    </>
  );
}