"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Utensils,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Download,
  CheckCircle2,
  Clock,
  FileText,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { download80GReceipt, downloadProofDocument } from "@/utils/receiptGenerator";

/* Reusable scroll-reveal animation preset */
const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

function TrackPageContent() {
  const searchParams = useSearchParams();
  const { foodListings, fundDonations, publicFeed } = useApp();

  const [queryId, setQueryId] = useState(searchParams.get("id") || "AC-RELIEF-9821");
  const [selectedProof, setSelectedProof] = useState(null);

  // Sync query ID from URL search parameter when navigated directly
  useEffect(() => {
    const idParam = searchParams.get("id");
    if (idParam) {
      setQueryId(idParam);
    }
  }, [searchParams]);

  // Combine monetary relief donations and Pure Veg food rescue listings for unified lookup
  const allRecords = [
    ...fundDonations.map((d) => ({
      id: d.id,
      type: "Disaster Relief Fund (₹)",
      title: d.campaignTitle,
      subtitle: `Donor: ${d.donorName} • ${d.paymentMethod}`,
      meta: `₹${Number(d.amountInr || 0).toLocaleString("en-IN")} ${d.tax80G ? "(80G Verified)" : ""}`,
      status: d.status,
      cancelReason: "",
      timeline: d.timeline || [],
      rawDonation: d,
    })),
    ...foodListings.map((f) => ({
      id: f.id,
      type: "Pure Veg Food Rescue",
      title: f.foodItem,
      subtitle: `${f.donorName} • ${f.city}, ${f.state}`,
      meta: `${f.servings} Meals (${f.weightKg} kg)`,
      status: f.status,
      cancelReason: f.cancelReason || "",
      timeline: f.timeline || [],
      rawDonation: null,
    })),
  ];

  // Match exact Track ID case-insensitively, or fallback to the first available record
  const matched =
    allRecords.find((r) => r.id.toLowerCase() === queryId.trim().toLowerCase()) ||
    allRecords[0] ||
    null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10">
      <motion.div {...revealProps(0)} className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Public Transparency Ledger
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Track Your Food or Relief Contribution
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Enter your Annapurna Reference ID to inspect live pickup milestones, NGO Darpan verification, and NDMA-audited fund disbursal proofs.
        </p>
      </motion.div>

      {/* Search Bar + Recent Track IDs */}
      <motion.div {...revealProps(0.05)} className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
            placeholder="Enter Donation ID (e.g., AC-RELIEF-9821 or AC-FOOD-2026-842)"
            className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm font-mono glass-input"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-semibold">Recent Track IDs:</span>
          {allRecords.slice(0, 5).map((rec) => (
            <button
              key={rec.id}
              onClick={() => setQueryId(rec.id)}
              className={`px-3 py-1 rounded-full font-mono font-semibold transition border ${
                matched?.id === rec.id
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white/85 text-slate-700 border-slate-200 hover:bg-white"
              }`}
            >
              {rec.id}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Chain-of-Custody Timeline */}
      {matched && (
        <motion.div {...revealProps(0.1)} className="glass-card rounded-3xl p-6 sm:p-8 space-y-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/70">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200/70">
                  {matched.type.includes("Food") ? (
                    <Utensils className="w-3.5 h-3.5" />
                  ) : (
                    <IndianRupee className="w-3.5 h-3.5" />
                  )}
                  {matched.type}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-500">{matched.id}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{matched.title}</h2>
              <p className="text-sm text-slate-600 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-orange-500" /> {matched.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="glass-card rounded-2xl p-4 space-y-1 min-w-[200px]">
                <p className="text-xs text-slate-500 font-medium">Current Status</p>
                <p
                  className={`text-sm font-bold flex items-center gap-1.5 ${
                    matched.status === "Cancelled by Admin"
                      ? "text-rose-700"
                      : "text-emerald-700"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" /> {matched.status}
                </p>
                <p className="text-xs font-semibold text-slate-700">{matched.meta}</p>
              </div>
              {matched.rawDonation && (
                <button
                  onClick={() => download80GReceipt(matched.rawDonation)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-sm"
                >
                  <Download className="w-4 h-4" /> 80G Receipt
                </button>
              )}
            </div>
          </div>

          {/* Cancellation Reason Notice */}
          {matched.cancelReason && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
              <p className="font-bold uppercase tracking-wider text-rose-700">
                Why This Listing Was Cancelled
              </p>
              <p className="text-sm font-medium text-rose-900">{matched.cancelReason}</p>
              <p className="text-rose-700">
                Suggested Next Step: Please donate or distribute this Pure Veg food to a local shelter or neighboring city with active pickup support.
              </p>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Verified Chain-of-Custody Timeline
            </h3>
            <div className="space-y-3.5">
              {matched.timeline.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-0.5">
                    {item.done ? (
                      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                        <Clock className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 glass-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p
                      className={`text-sm font-semibold ${
                        item.done ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      {item.step}
                    </p>
                    <span className="text-xs font-mono text-slate-500">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* LIGHT-MODE FROSTED GLASS "LIVE PUBLIC FEED" AUDIT TABLE */}
      <motion.section {...revealProps(0.15)} className="glass-card rounded-3xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/60">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-extrabold tracking-wider uppercase text-slate-900">
              Live Public Feed
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Audited via NDMA Reporting Format
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/70 text-xs font-bold text-slate-500 bg-slate-50/60">
                <th className="py-3.5 px-6">Track ID</th>
                <th className="py-3.5 px-6">Cause / Target Authority</th>
                <th className="py-3.5 px-6">Amount</th>
                <th className="py-3.5 px-6">Disbursal Stage</th>
                <th className="py-3.5 px-6 text-right">Proof</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-sm">
              {publicFeed.map((row) => (
                <tr key={row.trackId} className="hover:bg-white/80 transition">
                  <td className="py-4 px-6 font-mono text-xs font-bold">
                    <button
                      onClick={() => {
                        setQueryId(row.trackId);
                        window.scrollTo({ top: 180, behavior: "smooth" });
                      }}
                      className="text-orange-600 hover:underline"
                    >
                      {row.trackId}
                    </button>
                  </td>
                  <td className="py-4 px-6">
                    <p className="font-bold text-slate-900">{row.cause}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{row.authority}</p>
                  </td>
                  <td className="py-4 px-6 font-mono font-bold text-emerald-700">
                    ₹{Number(row.amountInr || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-block text-xs font-bold px-3 py-1 rounded-full border ${row.stageStyle}`}
                    >
                      {row.stage}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => setSelectedProof(row)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-900 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg border border-sky-200/80 transition"
                    >
                      <FileText className="w-3.5 h-3.5" /> {row.proofType}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>Synchronized with National Public Financial System (Audit Ledger)</span>
          <span className="font-semibold text-emerald-700">100% Verified Disbursals</span>
        </div>
      </motion.section>

      {/* PROOF DOCUMENT PREVIEW MODAL */}
      <AnimatePresence>
        {selectedProof && (
          <div className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md w-full bg-white/95 backdrop-blur-2xl border border-white rounded-3xl p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    NDMA Verified {selectedProof.proofType}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">{selectedProof.cause}</h3>
                </div>
                <button
                  onClick={() => setSelectedProof(null)}
                  className="p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 text-sm bg-slate-50 rounded-2xl p-4 border border-slate-200/70">
                <div className="flex justify-between">
                  <span className="text-slate-500">Track ID</span>
                  <span className="font-mono font-bold text-slate-900">{selectedProof.trackId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Authority</span>
                  <span className="font-semibold text-slate-900">{selectedProof.authority}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount</span>
                  <span className="font-bold text-emerald-700">
                    ₹{Number(selectedProof.amountInr || 0).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Stage</span>
                  <span className="font-semibold text-slate-900">{selectedProof.stage}</span>
                </div>
                <p className="text-xs text-slate-600 pt-2 border-t border-slate-200/80 leading-relaxed">
                  {selectedProof.auditNote}
                </p>
              </div>

              <button
                onClick={() => downloadProofDocument(selectedProof)}
                className="w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download {selectedProof.proofType} Document
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
          Loading Transparency Tracker...
        </div>
      }
    >
      <TrackPageContent />
    </Suspense>
  );
}