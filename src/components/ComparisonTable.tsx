import { Check, X } from "lucide-react";

export default function ComparisonTable() {
  const rows = [
    { feature: "Commercial License for Client Work", scratch: "Uncertain / Fragmented", us: "Unlimited & Royalty-Free" },
    { feature: "TypeScript & Next.js 15 Ready", scratch: "Requires hours of setup", us: "Production-ready out of the box" },
    { feature: "Figma Variables & Auto-Layout 5.0", scratch: "Static / outdated layers", us: "Full dynamic design tokens" },
    { feature: "Delivery Mechanism", scratch: "Scattered repos & drives", us: "Instant download & email backup" },
    { feature: "Lifetime Updates Included", scratch: "Paid recurring upgrades", us: "100% Free lifetime updates" },
    { feature: "14-Day Defect Resolution Guarantee", scratch: "Rarely supported", us: "Full refund if we can't fix it in 24h" },
  ];

  return (
    <section id="comparison" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-2">
            The Difference
          </h2>
          <p className="text-3xl font-extrabold text-slate-950 tracking-tight">
            Stop Rebuilding The Same Foundations
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-4 px-6">Feature Comparison</th>
                <th className="py-4 px-6 text-slate-400">Scattered Code & Freebies</th>
                <th className="py-4 px-6 text-brand-600 font-bold bg-blue-50/50">CraftKits Production Suite</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900">{row.feature}</td>
                  <td className="py-4 px-6 text-slate-500 flex items-center gap-2">
                    <X className="h-4 w-4 text-rose-500 shrink-0" />
                    <span>{row.scratch}</span>
                  </td>
                  <td className="py-4 px-6 text-slate-900 font-medium bg-blue-50/30">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{row.us}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}