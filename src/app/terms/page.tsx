import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `Terms of Service — ${siteConfig.name}`,
  description: "Terms and conditions governing the purchase and licensing of digital assets.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-slate-800">
        
        {/* Breadcrumb / Back */}
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:text-brand-700 mb-6 inline-block">
          ← Back to Storefront
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-400 mb-10">Last updated: September 2026</p>

        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing {siteConfig.name} ({siteConfig.url}) or purchasing any digital assets, Figma kits, code boilerplates, or Notion templates, you agree to be bound by these Terms of Service. If you do not agree with any of these terms, you are prohibited from using or accessing our products.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">2. Digital Product Delivery & Licensing</h2>
            <p>
              All products sold on {siteConfig.name} are intangible digital goods. Upon successful payment completion via our authorized Merchant of Record (Creem), you receive immediate digital delivery via on-screen redirect and automated email confirmation containing access links. Purchases grant a non-exclusive, perpetual, worldwide license subject to the terms in our Licensing Agreement.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">3. Permitted & Prohibited Use</h2>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Permitted:</strong> Using templates and code in personal projects, commercial software, client deliverables, and SaaS products.</li>
              <li><strong>Prohibited:</strong> Sub-licensing, redistributing, reselling, or making available raw source files or template duplicates in competing asset marketplaces or public repositories.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">4. One-Time Payment & Billing</h2>
            <p>
              All transactions are one-time payments processed through secure 256-bit encryption. {siteConfig.name} does not charge recurring or hidden subscription fees. Pricing is displayed transparently in USD ($) and is inclusive of standard licensing rights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">5. Disclaimer of Warranties & Limitation of Liability</h2>
            <p>
              Products are provided "as is" and "as available". While we guarantee that all files are functional, free of malware, and thoroughly tested, {siteConfig.name} shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our products.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">6. Legal & Support Contacts</h2>
            <p>
              For legal inquiries, dispute notifications, or licensing clarification:
            </p>
            <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-mono space-y-1">
              <p>Entity: {siteConfig.companyName}</p>
              <p>Support: {siteConfig.supportEmail}</p>
              <p>Response SLA: {siteConfig.supportSLA}</p>
            </div>
          </section>

        </div>

      </main>
      <Footer />
    </div>
  );
}