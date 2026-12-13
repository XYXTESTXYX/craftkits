import Image from "next/image";
import { Sparkles, ArrowRight, ShieldCheck, DownloadCloud } from "lucide-react";
import { products } from "@/data/products";

export default function LifetimeBanner() {
  const bundle = products.find((p) => p.id === "all-access-lifetime-bundle");
  if (!bundle) return null;

  return (
    <section id="bundle" className="py-20 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 text-xs font-semibold mb-4 border border-brand-500/30">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ultimate Lifetime Access</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Unlock All 11 Kits & All Future Releases
              </h2>
              <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
                Get immediate access to over $800 worth of production Next.js boilerplates, full Figma design systems, Notion operations suites, and sales vaults with a single one-time payment.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Unlimited Commercial Rights</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DownloadCloud className="h-4 w-4 text-blue-400" />
                  <span>Instant GitHub & Drive Access</span>
                </div>
              </div>

              <div className="mt-7 overflow-hidden rounded-2xl border border-slate-800">
                <Image
                  src={bundle.image}
                  alt={bundle.imageAlt}
                  width={1200}
                  height={900}
                  sizes="(min-width: 1024px) 600px, 92vw"
                  className="h-auto w-full"
                />
              </div>
            </div>

            {/* Right Column: Pricing Box */}
            <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 text-center flex flex-col items-center justify-center">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Total Catalog Value: <span className="line-through text-slate-500">$890</span>
              </span>
              <div className="mt-2 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-black text-white">${bundle.price}</span>
                <span className="text-xs font-medium text-slate-400">USD (One-Time)</span>
              </div>
              <p className="mt-1 text-xs text-emerald-400 font-medium">
                Save over 70% with bundle pricing
              </p>

              <a
                href={bundle.creemCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full py-3.5 px-6 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm transition-all shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2"
              >
                <span>Get All-Access Bundle ($229)</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="mt-3 text-[11px] text-slate-500">
                Instant delivery via email immediately after purchase.
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}