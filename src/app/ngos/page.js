"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ShieldCheck,
  Clock,
  MapPin,
  Building2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

/* Reusable scroll-reveal animation preset */
const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function NgosPage() {
  const { ngos } = useApp();
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("All");

  // Build unique list of Indian states from the NGO directory
  const states = ["All", ...Array.from(new Set(ngos.map((n) => n.state)))];

  // Filter NGOs by name, city, Darpan ID, and selected state
  const filtered = ngos.filter((ngo) => {
    const matchesSearch =
      ngo.name.toLowerCase().includes(search.toLowerCase()) ||
      ngo.city.toLowerCase().includes(search.toLowerCase()) ||
      ngo.darpanId.toLowerCase().includes(search.toLowerCase());
    const matchesState = stateFilter === "All" || ngo.state === stateFilter;
    return matchesSearch && matchesState;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
      {/* Page Header */}
      <motion.div {...revealProps(0)} className="space-y-2 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          NITI Aayog NGO Darpan Aligned
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Verified Indian Partner Organizations
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Every Pure Veg food rescue partner and disaster relief authority is vetted via NGO Darpan ID, district registration, and hygiene audit standards.
        </p>
      </motion.div>

      {/* Search & State Filter Bar */}
      <motion.div
        {...revealProps(0.05)}
        className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by NGO name, city, or Darpan ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm glass-input"
          />
        </div>
        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl text-sm sm:w-52 glass-input"
        >
          {states.map((st) => (
            <option key={st} value={st}>
              {st === "All" ? "All Indian States" : st}
            </option>
          ))}
        </select>
      </motion.div>

      {/* NGO Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((ngo, idx) => (
          <motion.div
            key={ngo.id}
            {...revealProps(idx * 0.06)}
            whileHover={{ y: -5 }}
            className="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-5 hover:bg-white/95 transition"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                {ngo.verified ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Partner
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    <Clock className="w-3.5 h-3.5" /> Verification Pending
                  </span>
                )}
                <span className="text-xs font-mono text-slate-500">{ngo.darpanId}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">{ngo.name}</h3>
              <p className="text-xs text-slate-600 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-orange-500" /> {ngo.city}, {ngo.state}
              </p>
              <span className="inline-block text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                Focus: {ngo.focus}
              </span>
            </div>

            <div className="pt-4 border-t border-slate-200/70 grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-500">Daily Capacity</p>
                <p className="font-bold text-slate-900 mt-0.5">{ngo.dailyCapacity}</p>
              </div>
              <div>
                <p className="text-slate-500">Meals Delivered</p>
                <p className="font-bold text-emerald-700 mt-0.5 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />{" "}
                  {ngo.mealsDelivered.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}