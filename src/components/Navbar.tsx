"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers, ArrowRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

type NavLink = {
  label: string;
  href: string;
  isAnchor?: boolean;
};

const navLinks: NavLink[] = [
  { label: "Catalog", href: "#catalog", isAnchor: true },
  { label: "Features", href: "#features", isAnchor: true },
  { label: "Why Us", href: "#comparison", isAnchor: true },
  { label: "FAQ", href: "#faq", isAnchor: true },
  { label: "Licensing", href: "/license" },
  { label: "Support", href: "/support" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group" onClick={closeMenu}>
          <div className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
            <Layers className="h-5 w-5 text-brand-500" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            {siteConfig.name}
          </span>
        </Link>

        {/* Navigation Links (desktop) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {navLinks.map((link) =>
            link.isAnchor ? (
              <a key={link.href} href={link.href} className="hover:text-slate-950 transition-colors">
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className="hover:text-slate-950 transition-colors">
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#bundle"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm"
          >
            <span className="hidden sm:inline">Get&nbsp;</span>
            <span>All-Access</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <div id="mobile-nav" className="md:hidden border-t border-slate-200 bg-white">
          <nav className="px-4 sm:px-6 py-3 flex flex-col text-sm font-medium text-slate-700">
            {navLinks.map((link) =>
              link.isAnchor ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="py-3 border-b border-slate-100 hover:text-slate-950 transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="py-3 border-b border-slate-100 hover:text-slate-950 transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
            <a
              href="#bundle"
              onClick={closeMenu}
              className="mt-4 mb-2 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              <span>Get All-Access Bundle</span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
