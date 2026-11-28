"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Send,
  ShieldAlert,
  PhoneCall,
  Mail,
  MapPin,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function ContactPage() {
  const { submitContactMessage } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("NGO Onboarding & Darpan Verification");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitting(true);
    try {
      await submitContactMessage({ name, email, phone, category, message });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10">
      <motion.div {...revealProps(0)} className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
          Support &amp; Coordination Desk
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Contact Annapurna Connect
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Reach out for NGO Darpan onboarding, bulk wedding/restaurant Pure Veg food rescue coordination, or disaster relief partnerships across India.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div {...revealProps(0.05)} className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900">Message Saved to Desk</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. Your inquiry has been logged in our Admin Support Inbox and our team will respond to{" "}
                <strong>{email}</strong> shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setPhone("");
                  setMessage("");
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Indian Mobile (+91)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Inquiry Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                  >
                    <option>NGO Onboarding &amp; Darpan Verification</option>
                    <option>Restaurant / Event Pure Veg Bulk Pickup</option>
                    <option>Disaster Relief Authority Partnership</option>
                    <option>80G Receipt &amp; Donation Query</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your city, organization, or support request..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm glass-input"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl bg-orange-600 text-white font-bold text-sm hover:bg-orange-500 transition flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Saving to Database..." : "Submit Message"}
              </button>
            </form>
          )}
        </motion.div>

        <motion.div {...revealProps(0.1)} className="lg:col-span-5 space-y-5">
          <div className="glass-card rounded-3xl p-6 space-y-3 border-rose-200/70">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
              <ShieldAlert className="w-3.5 h-3.5" /> 24/7 Emergency Disaster Desk
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Rapid Cyclone &amp; Flood Food Mobilization
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              District collectors, OSDMA/TNSDMA volunteers, and verified relief camps can request immediate mobile Pure Veg kitchen deployment or bulk dry-ration dispatch.
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-rose-600" /> 011-24363260 (Toll-Free India)
              </p>
              <p className="text-slate-600 flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" /> relief-desk@annapurnaconnect.in
              </p>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" /> Regional Coordination Hub
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              East India Operations Desk — Sambalpur &amp; Bhubaneswar, Odisha. Coordinating verified partner networks across Tamil Nadu, Kerala, Uttarakhand, Assam, and West Bengal.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}