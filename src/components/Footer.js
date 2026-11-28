"use client";

import React from "react";
import Link from "next/link";
import {
  HeartHandshake,
  ShieldCheck,
  User,
  Truck,
  Shield,
  PhoneCall,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200/80 bg-white/75 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900 text-lg">Annapurna Connect</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              India&apos;s organized 100% Pure Veg surplus food redistribution and natural disaster relief coordination platform—connecting citizens, restaurants, and verified NGOs transparently.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" /> NGO Darpan &amp; FSSAI Aligned
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/donate?tab=food" className="hover:text-orange-600 transition font-medium">
                  Donate Pure Veg Food
                </Link>
              </li>
              <li>
                <Link href="/donate?tab=relief" className="hover:text-orange-600 transition font-medium">
                  Disaster Relief Funds (₹)
                </Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-orange-600 transition font-medium">
                  Track My Donation
                </Link>
              </li>
              <li>
                <Link href="/ngos" className="hover:text-orange-600 transition font-medium">
                  Verified Indian NGOs
                </Link>
              </li>
            </ul>
          </div>

          {/* Separate Role Portal Redirects */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3">Portals &amp; Governance</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/portal?role=donor"
                  className="hover:text-orange-600 transition font-medium inline-flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5 text-orange-500" /> Donor Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/portal?role=ngo"
                  className="hover:text-emerald-600 transition font-medium inline-flex items-center gap-1.5"
                >
                  <Truck className="w-3.5 h-3.5 text-emerald-600" /> NGO Pickup Desk
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-slate-900 transition font-medium inline-flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-slate-700" /> Admin Control Center
                </Link>
              </li>
              <li className="pt-1 border-t border-slate-200/60 flex gap-3">
                <Link href="/about" className="hover:text-orange-600 transition font-medium">
                  About Us
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/contact" className="hover:text-orange-600 transition font-medium">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* 24/7 Helpline Glass Card */}
          <div className="glass-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600">
              <PhoneCall className="w-3.5 h-3.5" /> 24/7 India Disaster Helpline
            </div>
            <p className="text-sm font-bold text-slate-900">011-24363260 (Toll-Free India)</p>
            <p className="text-xs text-slate-600 flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
              Active in Odisha, Andhra Pradesh, Tamil Nadu, Kerala, Assam &amp; partner NGOs nationwide.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-left text-xs text-slate-500">
          <p>© 2026 Annapurna Connect India. Built for Pure Veg Food Rescue &amp; Disaster Resilience.</p>
          <p>
            Designed &amp; Engineered by{" "}
            <Link href="/about" className="font-bold text-slate-800 hover:text-orange-600">
              Shibam Ku. Behera
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}