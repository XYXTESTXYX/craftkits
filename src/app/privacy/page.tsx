import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: "Privacy Policy detailing GDPR, CCPA compliance, and secure data handling standards.",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-slate-800">
        
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:text-brand-700 mb-6 inline-block">
          ← Back to Storefront
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-400 mb-10">Last updated: September 2026</p>

        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">1. Information We Collect</h2>
            <p>
              When purchasing a digital asset or reaching out to customer support, we collect only the minimal information required to deliver your goods and fulfill legal tax obligations:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Contact Information:</strong> Customer email address and name for digital file delivery and receipt generation.</li>
              <li><strong>Transaction Records:</strong> Order timestamp, purchased item IDs, and transaction identifiers. We <em>never</em> see, store, or process raw credit card numbers.</li>
              <li><strong>Support Inquiries:</strong> Messages, logs, or defect reports submitted through our support portal.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">2. Payment Processing & Third-Party Services</h2>
            <p>
              Payment processing is handled entirely by our authorized Merchant of Record, <strong>Creem</strong>. Creem manages cryptographic tokenization, fraud prevention, and regional sales tax compliance under PCI-DSS Level 1 security standards.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">3. Cryptographic Security & Data Storage</h2>
            <p>
              All traffic between your browser and {siteConfig.name} is encrypted using TLS 1.3 / HTTPS. We do not sell, rent, monetize, or disclose your personal information or email addresses to third-party data brokers or marketing platforms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-3">4. GDPR & CCPA Rights</h2>
            <p>
              Under European (GDPR) and California (CCPA) privacy regulations, you have the right to request access to your stored transaction data, request data rectification, or request complete account erasure ("Right to be Forgotten"). To exercise any privacy rights, contact our Data Protection representative at <a href={`mailto:${siteConfig.supportEmail}`} className="text-brand-600 underline">{siteConfig.supportEmail}</a>.
            </p>
          </section>

        </div>

      </main>
      <Footer />
    </div>
  );
}