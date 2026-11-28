"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Utensils,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  MapPin,
  IndianRupee,
  Search,
  Truck,
  Flame,
  Heart,
  Radio,
  Leaf,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

/* Reusable scroll-reveal animation preset */
const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function HomePage() {
  const { foodListings, campaigns, setActiveDonationCampaign } = useApp();
  const [programFilter, setProgramFilter] = useState("disaster");

  const disasterCampaigns = campaigns.filter((c) => c.programType === "disaster");
  const dailyCampaigns = campaigns.filter((c) => c.programType === "daily");
  const visibleCampaigns = programFilter === "disaster" ? disasterCampaigns : dailyCampaigns;
  const latestFood = foodListings[0];

  return (
    <div className="space-y-20 sm:space-y-28 pb-8">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div {...revealProps(0)} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              India-Exclusive • 100% Pure Veg Food Rescue &amp; Rapid Disaster Relief
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              Surplus Pure Veg food to{" "}
              <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                nourish lives.
              </span>{" "}
              Rapid aid when{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                disasters strike.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Annapurna Connect unites Indian households, restaurants, temples, and institutions with NGO Darpan-verified organizations—turning excess vegetarian meals into dignity and mobilizing audited INR relief funds during cyclones and floods.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/donate?tab=food"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-orange-600 text-white font-semibold text-sm sm:text-base hover:bg-orange-500 hover:-translate-y-0.5 transition shadow-sm"
              >
                <Utensils className="w-4 h-4" /> Donate Pure Veg Food
              </Link>
              <Link
                href="/donate?tab=relief"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl glass-card text-slate-900 font-semibold text-sm sm:text-base hover:bg-white hover:-translate-y-0.5 transition"
              >
                <ShieldAlert className="w-4 h-4 text-emerald-600" /> Support Disaster Relief (₹)
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-600" /> 100% Pure Veg Only
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Instant 80G Bill Download
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> NDMA Audit Tracking
              </span>
            </div>
          </motion.div>

          {/* Right Attractive Visual Photography + Live Floating Card */}
          <motion.div {...revealProps(0.15)} className="lg:col-span-6 space-y-4">
            <div className="glass-card rounded-3xl p-3 overflow-hidden">
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-100 to-emerald-100">
                <img
                  src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80"
                  alt="Indian Pure Veg Community Meal Distribution"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent" />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-emerald-700 text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Leaf className="w-3.5 h-3.5" /> 100% Pure Veg Verified
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    Live Community Grid • Odisha &amp; Pan-India
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold leading-snug">
                    Freshly prepared vegetarian meals rescued &amp; served within 40 minutes.
                  </h3>
                </div>
              </div>

              {/* Embedded Live Status Strip */}
              {latestFood && (
                <div className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                      Latest Pickup • {latestFood.id}
                    </span>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{latestFood.foodItem}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      {latestFood.donorName} • {latestFood.city}, {latestFood.state} ({latestFood.servings} meals)
                    </p>
                  </div>
                  <Link
                    href={`/track?id=${encodeURIComponent(latestFood.id)}`}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-orange-50 text-orange-700 border border-orange-200/80 text-xs font-bold hover:bg-orange-100 transition"
                  >
                    Track Live <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. LIVE INDIAN IMPACT COUNTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...revealProps(0.05)}
          className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {[
            { label: "Pure Veg Meals Rescued", value: "18.4 Lakh+", sub: "Across 120+ Indian Cities" },
            { label: "Disaster Relief Disbursed", value: "₹5.48 Cr", sub: "100% NDMA Escrow Audited" },
            { label: "Verified Partner NGOs", value: "340+", sub: "NGO Darpan Registered" },
            { label: "Avg. Pickup Turnaround", value: "38 Mins", sub: "Cold-Chain & Rapid Vans" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-slate-700">{stat.label}</p>
              <p className="text-xs text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* 3. ACTIVE RELIEF & DAILY PROGRAMS (PHOTO-HEADER CARDS + TOGGLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.div
          {...revealProps(0)}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-1.5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Active Relief &amp; Daily Programs
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Select a category to view active field operations and contribute directly.
            </p>
          </div>

          {/* Segmented Toggle Pill */}
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/80 shadow-inner self-start">
            <button
              onClick={() => setProgramFilter("disaster")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                programFilter === "disaster"
                  ? "bg-red-600 text-white shadow-md"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <Flame className="w-4 h-4" />
              Disaster Relief ({disasterCampaigns.length} Active)
            </button>
            <button
              onClick={() => setProgramFilter("daily")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                programFilter === "daily"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <Heart className="w-4 h-4" />
              Daily Giving ({dailyCampaigns.length} Causes)
            </button>
          </div>
        </motion.div>

        {/* Photo-Header Cards Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            programFilter === "disaster" ? "lg:grid-cols-3" : "lg:grid-cols-2 xl:grid-cols-4"
          } gap-6`}
        >
          {visibleCampaigns.map((camp, idx) => {
            const pct = Math.min(100, Math.round((camp.raisedInr / camp.goalInr) * 100));
            return (
              <motion.div
                key={camp.id}
                {...revealProps(idx * 0.08)}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group hover:shadow-[0_20px_45px_rgba(15,23,42,0.09)] transition-shadow"
              >
                <div>
                  {/* Photo Header with Dark Bottom Gradient Overlay */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                    <img
                      src={camp.imageUrl}
                      alt={camp.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-slate-900/15" />

                    {/* Top-Right Status Badge */}
                    <span
                      className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm ${
                        camp.urgent ? "bg-red-600/95" : "bg-emerald-600/95"
                      }`}
                    >
                      <Radio className="w-3 h-3 animate-pulse" /> {camp.badgeText}
                    </span>

                    {/* Bottom-Left Partner Tag + Title */}
                    <div className="absolute bottom-3.5 left-4 right-4 space-y-2">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${camp.partnerTagColor}`}
                      >
                        {camp.partnerTag}
                      </span>
                      <h3 className="text-white font-bold text-lg leading-snug drop-shadow-sm">
                        {camp.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-rose-600 font-semibold flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0" /> {camp.districts}
                      </span>
                      <span className="text-slate-700 font-bold shrink-0">
                        {camp.daysActive === "Daily" ? "Active: Daily" : `Days Active: ${camp.daysActive}`}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {camp.summary}
                    </p>

                    {/* Progress Section */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-900">
                          Raised: ₹{camp.raisedInr.toLocaleString("en-IN")}
                        </span>
                        <span className={camp.urgent ? "text-rose-600" : "text-emerald-600"}>
                          {pct}% of ₹{(camp.goalInr / 100000).toFixed(0)}L
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            camp.urgent
                              ? "bg-gradient-to-r from-rose-500 to-red-600"
                              : "bg-gradient-to-r from-emerald-500 to-teal-500"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {/* Bottom 2-Column Metric Box */}
                    <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/70 text-xs">
                      <div>
                        <p className="text-slate-500 font-medium">{camp.metric1Label}</p>
                        <p className="font-bold text-slate-900 mt-0.5">{camp.metric1Value}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-medium">{camp.metric2Label}</p>
                        <p className="font-bold text-slate-900 mt-0.5 truncate">{camp.metric2Value}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contribute Button */}
                <div className="px-5 pb-5">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveDonationCampaign(camp)}
                    className={`w-full py-3 rounded-2xl text-white text-sm font-bold transition flex items-center justify-center gap-1.5 shadow-sm ${
                      camp.urgent
                        ? "bg-slate-900 hover:bg-slate-800"
                        : "bg-emerald-600 hover:bg-emerald-500"
                    }`}
                  >
                    <IndianRupee className="w-4 h-4" /> Contribute ₹ (80G Receipt)
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. 3-STEP TRANSPARENT WORKFLOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div {...revealProps(0)} className="max-w-2xl space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Transparent Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Built for speed, Pure Veg hygiene, and radical accountability.
          </h2>
          <p className="text-slate-600 text-base">
            Every vegetarian meal shared and every rupee contributed receives a unique Track ID and downloadable audit record.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              icon: Utensils,
              accent: "text-orange-600 bg-orange-50 border-orange-200/70",
              title: "List Pure Veg Surplus or Choose Relief",
              desc: "Restaurants, weddings, temples, and households log excess Pure Veg food with FSSAI timing—or support Cyclone Arnav & South India flood campaigns.",
            },
            {
              step: "02",
              icon: Truck,
              accent: "text-emerald-600 bg-emerald-50 border-emerald-200/70",
              title: "Verified NGO Claims & Mobilizes",
              desc: "Nearby NGO Darpan-verified organizations receive instant alerts, dispatch pickup volunteers, or deploy emergency dry ration boats.",
            },
            {
              step: "03",
              icon: Search,
              accent: "text-sky-600 bg-sky-50 border-sky-200/70",
              title: "Live Tracking & 80G Bill Download",
              desc: "Download your instant Section 80G tax receipt and inspect NDMA-format public disbursal vouchers using your Reference ID.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              {...revealProps(idx * 0.1)}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-7 space-y-5 hover:bg-white/95 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.accent}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-slate-400">STEP {item.step}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}