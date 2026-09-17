import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `Licensing Agreement (EULA) — ${siteConfig.name}`,
  description: "End User License Agreement defining personal, commercial, and agency rights.",
};

export default function LicensePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-slate-800">
        
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:text-brand-700 mb-6 inline-block">
          ← Back to Storefront
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
          End User License Agreement (EULA)
        </h1>
        <p className="text-xs text-slate-400 mb-10">Last updated: September 2026</p>

        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">1. Scope of the Standard Commercial License</h2>
            <p>
              Every individual kit and template purchased on {siteConfig.name} includes a perpetual, royalty-free, worldwide commercial license. You are granted full rights to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>Create unlimited commercial end-products, software applications, and websites.</li>
              <li>Deploy client deliverables and custom agency work without paying recurring royalties.</li>
              <li>Modify, adapt, refactor, and combine the source assets with other software.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">2. Single vs. Multi-Seat Usage</h2>
            <p>
              <strong>Individual Kits ($12 - $142):</strong> Licensed to a single developer, designer, or creator and their immediate client projects.<br />
              <strong>All-Access Lifetime Bundle ($229):</strong> Extended Multi-Seat License permitted for use across internal development and agency teams up to 10 members.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">3. Absolute Restrictions (Resale & Redistribution)</h2>
            <p>
              You may not sub-license, resell, redistribute, or package the source code, Figma layers, or Notion structures as standalone downloadable design templates or boilerplates in any marketplace, stock archive, or public GitHub repository.
            </p>
          </section>

        </div>

      </main>
      <Footer />
    </div>
  );
}