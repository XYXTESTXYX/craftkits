"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    q: "How are the digital products delivered after purchase?",
    a: "Immediately upon completing payment via our secure Creem checkout, you will be redirected to an on-screen confirmation page with your direct download links. Simultaneously, a receipt containing your download credentials and permanent backup access links will be sent to your email address.",
  },
  {
    q: "Can I use these templates for commercial and client projects?",
    a: "Yes. All our products come with a complete commercial license. You are permitted to build unlimited client projects, personal projects, and SaaS applications. The only restriction is that you cannot redistribute or resell the raw source files directly as competing templates.",
  },
  {
    q: "What is your refund policy?",
    a: "We offer full technical support and a 14-day defect resolution guarantee. If a template or boilerplate code file is defective or incompatible and our support team cannot resolve the issue within 24 hours, you are entitled to a full refund.",
  },
  {
    q: "Are there any recurring subscription fees?",
    a: "No. All products and bundles on CraftKits are strictly one-time payments with lifetime access and free future updates.",
  },
  {
    q: "What tech stack and software versions are required?",
    a: "Our code templates are built with Next.js 15, React 19, TypeScript, and Tailwind CSS. Our design systems are standard Figma (.fig) files utilizing auto-layout 5.0 and variable tokens. Notion templates can be duplicated into any free or paid Notion workspace.",
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-2">
            Got Questions?
          </h2>
          <p className="text-3xl font-extrabold text-slate-950 tracking-tight">
            Frequently Asked Questions
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base hover:bg-slate-50/50"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/30">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}