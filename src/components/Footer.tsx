import Link from "next/link";
import { Layers, Mail, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-base mb-3">
              <Layers className="h-5 w-5 text-brand-500" />
              <span>{siteConfig.name}</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-4 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="h-4 w-4 text-slate-500" />
              <span>Support: {siteConfig.supportEmail} ({siteConfig.supportSLA})</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Storefront</h4>
            <ul className="space-y-2">
              <li><a href="#catalog" className="hover:text-white transition-colors">All 11 Kits</a></li>
              <li><a href="#bundle" className="hover:text-white transition-colors">Lifetime Bundle ($229)</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Platform Features</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Help & FAQ</a></li>
            </ul>
          </div>

          {/* Creem Compliance Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Compliance & Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund & Delivery Policy</Link></li>
              <li><Link href="/license" className="hover:text-white transition-colors">Licensing Agreement (EULA)</Link></li>
              <li><Link href="/dmca" className="hover:text-white transition-colors">DMCA & Copyright</Link></li>
              <li><Link href="/support" className="hover:text-white transition-colors">Support & Trust Portal</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Payments processed securely via Creem Merchant Services</span>
          </div>
        </div>

      </div>
    </footer>
  );
}