import Link from "next/link";
import { Layers, ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
            <Layers className="h-5 w-5 text-brand-500" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            {siteConfig.name}
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#catalog" className="hover:text-slate-950 transition-colors">
            Catalog
          </a>
          <a href="#features" className="hover:text-slate-950 transition-colors">
            Features
          </a>
          <a href="#comparison" className="hover:text-slate-950 transition-colors">
            Why Us
          </a>
          <a href="#faq" className="hover:text-slate-950 transition-colors">
            FAQ
          </a>
          <Link href="/license" className="hover:text-slate-950 transition-colors">
            Licensing
          </Link>
          <Link href="/support" className="hover:text-slate-950 transition-colors">
            Support
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <a
            href="#bundle"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm"
          >
            <span>Get All-Access</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </a>
        </div>
      </div>
    </header>
  );
}