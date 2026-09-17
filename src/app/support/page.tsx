"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Clock, ShieldCheck, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-slate-800">
        
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:text-brand-700 mb-6 inline-block">
          ← Back to Storefront
        </Link>

        <div className="text-center max-w-xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Trust & Support Portal
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Have a question about a kit, need technical assistance, or require licensing verification? We respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 text-center">
            <Mail className="h-6 w-6 text-brand-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-900 uppercase">Direct Email</p>
            <p className="text-xs text-slate-600 mt-1">{siteConfig.supportEmail}</p>
          </div>
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 text-center">
            <Clock className="h-6 w-6 text-brand-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-900 uppercase">Support SLA</p>
            <p className="text-xs text-slate-600 mt-1">{siteConfig.supportSLA}</p>
          </div>
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 text-center">
            <ShieldCheck className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-900 uppercase">Verified Merchant</p>
            <p className="text-xs text-slate-600 mt-1">Processed via Creem</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-slate-900">Message Received</h3>
              <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto">
                Thank you. Our support team has logged your inquiry and will reply to your email within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Inquiry Topic
                </label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500">
                  <option>Order & Download Link Assistance</option>
                  <option>Technical Question / Bug Report</option>
                  <option>Licensing & Commercial Inquiry</option>
                  <option>Refund Request</option>
                  <option>Other / General</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Message Details
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your question or issue in detail..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <span>Submit Support Ticket</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

      </main>
      <Footer />
    </div>
  );
}