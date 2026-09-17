import { Box, Code2, Download, FileCheck, Layers, RefreshCw } from "lucide-react";

export default function BentoFeatures() {
  const features = [
    {
      icon: Download,
      title: "Instant Digital Delivery",
      description: "Immediate redirect to your downloadable files (.zip, .fig, .notion) and a permanent backup link delivered directly to your email.",
    },
    {
      icon: Code2,
      title: "Production Next.js & Tailwind",
      description: "Clean, strictly typed TypeScript codebases built with modular component architecture and 100/100 Lighthouse performance.",
    },
    {
      icon: Box,
      title: "Figma Variables & Tokens",
      description: "Auto-layout 5.0, dark/light token hierarchies, responsive variants, and flexible design foundations ready for export.",
    },
    {
      icon: FileCheck,
      title: "Royalty-Free Commercial License",
      description: "Use all assets across unlimited personal, SaaS, and commercial client projects without recurring seat fees.",
    },
    {
      icon: RefreshCw,
      title: "Lifetime Free Updates",
      description: "Every template and UI kit receives continuous enhancements, security patches, and version upgrades for life.",
    },
    {
      icon: Layers,
      title: "Battle-Tested Operational Workspaces",
      description: "Plug-and-play Notion OS templates equipped with invoice tracking, CRM pipelines, and client portal frameworks.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-2">
            Why Creators & Founders Choose Us
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Engineered For Speed & Compliance
          </p>
          <p className="mt-3 text-slate-600 text-base">
            Every kit is verified, self-contained, and ready for immediate deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-md transition-all group"
              >
                <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-600 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}