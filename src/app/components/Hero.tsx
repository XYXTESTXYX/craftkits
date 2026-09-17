import { Zap, ShieldCheck, DownloadCloud, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 bg-grid-pattern border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Compliance & Trust Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-6 shadow-sm">
          <Zap className="h-3.5 w-3.5 text-blue-600" />
          <span>Instant Download • 100% Commercial License • No Subscriptions</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 max-w-4xl mx-auto leading-[1.15]">
          Ship Production Software <br className="hidden sm:inline" />
          <span className="gradient-text">In Minutes, Not Weeks.</span>
        </h1>

        {/* Subhead */}
        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Curated Figma design systems, production-ready Next.js boilerplates, and founder operating workspaces with full commercial use rights.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#catalog"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-all shadow-md shadow-brand-600/20 flex items-center justify-center gap-2"
          >
            <span>Explore 11 Production Kits</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#bundle"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold text-sm hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <DownloadCloud className="h-4 w-4 text-slate-500" />
            <span>All-Access Bundle ($229)</span>
          </a>
        </div>

        {/* Trust Badges Row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Direct Digital Download</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Secure 256-Bit Creem Checkout</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Unlimited Client Work Rights</span>
          </div>
        </div>

      </div>
    </section>
  );
}