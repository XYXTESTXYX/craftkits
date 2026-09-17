import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `DMCA & Copyright Policy — ${siteConfig.name}`,
  description: "DMCA takedown notice procedures and designated intellectual property agent contact.",
};

export default function DmcaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-slate-800">
        
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:text-brand-700 mb-6 inline-block">
          ← Back to Storefront
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
          DMCA & Copyright Policy
        </h1>
        <p className="text-xs text-slate-400 mb-10">Last updated: September 2026</p>

        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">1. DMCA Compliance Statement</h2>
            <p>
              {siteConfig.name} respects the intellectual property rights of creators and software authors. All templates, designs, and source code distributed through our storefront are original creations or licensed open-source primitives. We respond expeditiously to valid notices of claimed copyright infringement under Title 17, United States Code, Section 512(c).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">2. Designated Copyright Agent</h2>
            <p>
              To file an infringement notice, submit a written communication containing the required information to our designated agent:
            </p>
            <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 space-y-1">
              <p>Attn: Legal & Copyright Department</p>
              <p>Organization: {siteConfig.companyName}</p>
              <p>Email: {siteConfig.supportEmail}</p>
              <p>Address: {siteConfig.companyAddress}</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">3. Required Elements of a Valid Notice</h2>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>Identification of the copyrighted work claimed to have been infringed.</li>
              <li>Direct URL or exact location on {siteConfig.name} where the alleged material is located.</li>
              <li>Your contact information (legal name, address, telephone number, and email).</li>
              <li>A statement of good faith belief that the disputed use is not authorized by the copyright owner.</li>
              <li>A physical or electronic signature of the authorized representative.</li>
            </ul>
          </section>

        </div>

      </main>
      <Footer />
    </div>
  );
}