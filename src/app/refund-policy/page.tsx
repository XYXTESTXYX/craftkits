import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, ShieldCheck, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `Refund & Digital Delivery Policy — ${siteConfig.name}`,
  description: "Transparent digital delivery workflow, defect resolution guarantee, and refund terms.",
};

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-slate-800">
        
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:text-brand-700 mb-6 inline-block">
          ← Back to Storefront
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
          Refund & Digital Delivery Policy
        </h1>
        <p className="text-xs text-slate-400 mb-10">Last updated: September 2026</p>

        {/* Highlights Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-xs text-blue-900 uppercase tracking-wider">Instant Digital Delivery</p>
              <p className="text-xs text-blue-700 mt-1">Direct on-screen file access & email confirmation sent immediately upon purchase.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-xs text-emerald-900 uppercase tracking-wider">Defect & Support SLA</p>
              <p className="text-xs text-emerald-700 mt-1">14-day technical resolution guarantee for any corrupted or defective files.</p>
            </div>
          </div>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">1. Delivery Mechanism</h2>
            <p>
              Because our products are intangible digital assets (ZIP archives, Figma components, code templates, and Notion workspaces), delivery occurs instantaneously upon checkout completion:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>You are immediately redirected to a secure confirmation page containing direct download and repository links.</li>
              <li>A secondary digital receipt with permanent backup download links is automatically dispatched to the email provided during checkout.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">2. 14-Day Technical Resolution Guarantee</h2>
            <p>
              Due to the nature of digital goods, standard physical product return procedures do not apply. However, we stand behind the quality of our code and design systems. You are eligible for a full refund under the following conditions:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>The downloaded file is corrupted, missing critical core components, or non-functional.</li>
              <li>The item is substantially different from the deliverables described on our product page.</li>
              <li>You contacted our support team at <a href={`mailto:${siteConfig.supportEmail}`} className="text-brand-600 underline">{siteConfig.supportEmail}</a> and we were unable to resolve the issue within 24 hours.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">3. Non-Refundable Situations</h2>
            <p>
              Refunds will not be issued for change-of-mind purchases after all source files have been downloaded, or for lack of third-party software required to open the files (e.g., refusing to install Figma or Node.js).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">4. Dispute Resolution Procedure</h2>
            <p>
              Before opening a dispute with your payment provider, please reach out directly to our dedicated support desk at <a href={`mailto:${siteConfig.supportEmail}`} className="text-brand-600 underline">{siteConfig.supportEmail}</a>. We respond to all inquiries within 24 hours to resolve technical or delivery issues immediately.
            </p>
          </section>

        </div>

      </main>
      <Footer />
    </div>
  );
}