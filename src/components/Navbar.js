"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartHandshake,
  ShieldCheck,
  LogIn,
  LogOut,
  PhoneCall,
  ArrowUpRight,
  Menu,
  X,
  Leaf,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const CENTER_NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/donate", label: "Donate" },
  { href: "/track", label: "Track" },
  { href: "/ngos", label: "NGOs" },
  { href: "/about", label: "About Us" },
];

const MOBILE_NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/donate", label: "Donate" },
  { href: "/track", label: "Track Donation" },
  { href: "/ngos", label: "Verified NGOs" },
  { href: "/portal", label: "Portal" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, setCurrentUser, setAuthModalOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 lg:px-8 pt-3.5 pb-2">
      {/* DESKTOP 3-PIECE FLOATING "DYNAMIC ISLAND" LAYOUT */}
      <div className="hidden lg:flex max-w-7xl mx-auto items-center justify-between gap-4">
        {/* 1. Left Floating Glass Pill: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-white/80 backdrop-blur-2xl border border-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.05)] group text-left shrink-0 hover:bg-white/95 transition"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <HeartHandshake className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-base block">
              Annapurna Connect
            </span>
            <span className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> India Relief &amp; Food Grid
            </span>
          </div>
        </Link>

        {/* 2. Center Floating "Dynamic Island" Glass Pill: 5 Core Routes */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-1 p-1.5 rounded-full bg-white/80 backdrop-blur-2xl border border-white/95 shadow-[0_10px_34px_rgba(15,23,42,0.06)]"
        >
          {CENTER_NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  active ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-slate-900/[0.06] rounded-full border border-slate-200/80 shadow-inner -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 3. Right Floating Action Pill: Auth/Portal/Admin + Contact + Donate CTA */}
        <div className="flex items-center gap-2 p-1.5 rounded-full bg-white/80 backdrop-blur-2xl border border-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.05)] shrink-0">
          {currentUser ? (
            <div className="flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-emerald-50/90 border border-emerald-200/80">
              <button
                onClick={() =>
                  router.push(
                    currentUser.role === "admin"
                      ? "/admin"
                      : `/portal?role=${currentUser.role}`
                  )
                }
                className="text-left leading-tight pr-1"
                title={
                  currentUser.role === "admin"
                    ? "Open Admin Dashboard"
                    : "Open Workspace Portal"
                }
              >
                <span className="text-xs font-bold text-slate-900 block">
                  {currentUser.name}
                </span>
                <span className="text-[10px] font-semibold uppercase text-emerald-700">
                  {currentUser.role === "admin"
                    ? "Admin Dashboard"
                    : `${currentUser.role} Portal`}
                </span>
              </button>
              <button
                onClick={() => setCurrentUser(null)}
                title="Sign Out"
                className="p-1.5 rounded-full bg-white text-slate-600 hover:text-rose-600 border border-slate-200/70 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100/80 hover:bg-slate-200/70 text-slate-800 text-xs font-bold transition"
            >
              <LogIn className="w-3.5 h-3.5 text-orange-600" /> Sign In
            </button>
          )}

          <Link
            href="/contact"
            title="Contact & 24/7 Helpline"
            aria-label="Contact Us"
            className={`p-2 rounded-full border transition ${
              isRouteActive("/contact")
                ? "bg-orange-50 text-orange-700 border-orange-200"
                : "bg-white/90 text-slate-600 border-slate-200/80 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <PhoneCall className="w-4 h-4" />
          </Link>

          <Link
            href="/donate?tab=food"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-sm"
          >
            Donate Now <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* MOBILE & TABLET SLEEK FROSTED HEADER BAR */}
      <div className="lg:hidden max-w-7xl mx-auto bg-white/85 backdrop-blur-2xl border border-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.05)] rounded-2xl px-4 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2.5 text-left shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-sm">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-slate-900 tracking-tight text-base block">
              Annapurna Connect
            </span>
            <span className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
              <Leaf className="w-3 h-3" /> India Relief &amp; Food Grid
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/donate?tab=food"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Donate <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2.5 rounded-xl bg-slate-100/90 text-slate-800 hover:bg-slate-200/70 transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE & TABLET SLIDE-DOWN GLASS DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-2xl border border-white rounded-2xl p-4 shadow-xl space-y-1.5"
          >
            {MOBILE_NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full text-left block px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                    active
                      ? "bg-orange-50 text-orange-700 border border-orange-200/70"
                      : "text-slate-700 hover:bg-slate-100/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-2 border-t border-slate-200/70 flex flex-col sm:flex-row gap-2">
              {currentUser ? (
                <button
                  onClick={() => {
                    setCurrentUser(null);
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4" /> Sign Out ({currentUser.name})
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm font-semibold"
                >
                  <LogIn className="w-4 h-4 text-orange-600" /> Sign In / Sign Up
                </button>
              )}
              <Link
                href="/donate?tab=food"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold"
              >
                Donate Pure Veg Food <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}