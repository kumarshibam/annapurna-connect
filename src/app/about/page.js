"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Code2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Database,
  Globe2,
} from "lucide-react";

/* Reusable scroll-reveal animation preset */
const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-12">
      {/* Page Heading */}
      <motion.div {...revealProps(0)} className="space-y-2 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
          About Us • Mission &amp; Creator
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          About Us
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Building transparent civic technology for India to eliminate Pure Veg food wastage and deliver auditable disaster relief when communities need it most.
        </p>
      </motion.div>

      {/* Developer Profile Bento */}
      <motion.section
        {...revealProps(0.06)}
        className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/70">
            Platform Creator &amp; Lead Developer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Shibam Ku. Behera
          </h2>
          <p className="text-base font-semibold text-slate-700">
            Full Stack Web Developer • Master of Computer Applications (MCA)
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            Annapurna Connect was conceptualized and engineered as an MCA full-stack software solution to solve two critical challenges in India: preventing large-scale edible vegetarian food wastage from restaurants, events, and households, while creating an auditable, rapid-response digital bridge for natural disaster relief funds.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/shibam-behera-b652251b6/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition shadow-sm"
            >
              Connect on LinkedIn <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <div className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 space-y-1">
            <p className="text-xs font-bold text-orange-600 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Post Graduation (MCA)
            </p>
            <p className="text-sm font-bold text-slate-900">Sikkim Manipal University</p>
            <p className="text-xs text-slate-500">Master of Computer Applications</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 space-y-1">
            <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Graduation (+3)
            </p>
            <p className="text-sm font-bold text-slate-900">Gangadhar Meher University</p>
            <p className="text-xs text-slate-500">B.Sc Computer Science</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 space-y-1">
            <p className="text-xs font-bold text-sky-700 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4" /> Industry Experience
            </p>
            <p className="text-sm font-bold text-slate-900">IT Infrastructure Department</p>
            <p className="text-xs text-slate-500">Epsilon Carbon Ashoka Pvt. Ltd., Jharsuguda</p>
          </div>
        </div>
      </motion.section>

      {/* Core Technical Stack */}
      <motion.section {...revealProps(0.1)} className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-orange-600" /> Core Technical Stack Used
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {[
            "Next.js (App Router & API Routes)",
            "React.js",
            "JavaScript (ES6+)",
            "MongoDB & Mongoose",
            "bcryptjs Password Hashing",
            "Tailwind CSS",
            "Framer Motion",
            "Lucide Icons",
            "Responsive UI/UX Design",
            "Role-Based Access Control (RBAC)",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-xl bg-white/90 border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-800 shadow-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.section>

      {/* MCA Project Architecture & Design Pillars */}
      <section className="space-y-6">
        <motion.div {...revealProps(0.12)} className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Academic &amp; System Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            MCA Project Architecture &amp; Design Pillars
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: Layers,
              color: "bg-orange-50 text-orange-600",
              title: "1. Problem Statement & Dual Scope",
              desc: "India faces simultaneous Pure Veg food surplus wastage at urban events/restaurants and acute hunger during regional cyclones and floods. Annapurna Connect unifies real-time perishable food logistics with verified disaster-relief crowdfunding in a single interface.",
            },
            {
              icon: ShieldCheck,
              color: "bg-emerald-50 text-emerald-600",
              title: "2. India-Specific Trust & Compliance",
              desc: "Incorporates FSSAI safe-consumption time windows for perishable Pure Veg meals, NITI Aayog NGO Darpan ID verification in the Admin Control Dashboard, INR (₹) UPI payment flows, and instant Section 80G tax-exemption bill downloads.",
            },
            {
              icon: Database,
              color: "bg-sky-50 text-sky-600",
              title: "3. MongoDB Persistence & Transparency Ledger",
              desc: "Backed by Next.js API routes and MongoDB/Mongoose collections for food listings, relief campaigns, NGOs, donations, users, and support tickets—with every food listing (AC-FOOD-...) and contribution (AC-RELIEF-... / AC-FUND-...) tracked on a public NDMA-format audit feed.",
            },
            {
              icon: Globe2,
              color: "bg-amber-50 text-amber-600",
              title: "4. Role Security & Scalability Roadmap",
              desc: "Enforces role-isolated workspaces for Donors, NGOs, and Admins with bcryptjs credential verification, and is ready for Razorpay/UPI webhooks, GIS geo-fencing for nearest NGO pickup dispatch, and cloud proof uploads.",
            },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              {...revealProps(idx * 0.08)}
              whileHover={{ y: -4 }}
              className="glass-card rounded-3xl p-6 space-y-3 hover:bg-white/95 transition"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}