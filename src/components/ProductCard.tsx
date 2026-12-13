import Image from "next/image";
import { Check, Download, ExternalLink, Sparkles } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-white p-6 transition-all hover:shadow-lg ${
        product.isFeatured
          ? "border-brand-500 shadow-md ring-1 ring-brand-500/20"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {/* Badges */}
      {product.badge && (
        <div className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          <Sparkles className="h-3 w-3" />
          <span>{product.badge}</span>
        </div>
      )}

      {/* Preview */}
      <div className="-mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl border-b border-slate-100 bg-slate-50">
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 92vw"
          className="h-auto w-full"
        />
      </div>

      {/* Header */}
      <div className="mb-4">
        <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 mb-2">
          {product.category}
        </span>
        <h3 className="text-xl font-bold tracking-tight text-slate-900">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-slate-500 line-clamp-1">
          {product.tagline}
        </p>
      </div>

      {/* Deliverable File Tag */}
      <div className="mb-5 rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2 text-xs text-slate-600 flex items-center gap-2">
        <Download className="h-3.5 w-3.5 text-slate-400 shrink-0" />
        <span className="truncate font-mono font-medium">{product.fileFormat}</span>
      </div>

      {/* Description */}
      <p className="mb-6 text-sm text-slate-600 leading-relaxed flex-grow">
        {product.description}
      </p>

      {/* Deliverables Checklist */}
      <div className="mb-6 border-t border-slate-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Included in this kit:
        </p>
        <ul className="space-y-2 text-xs text-slate-700">
          {product.deliverables.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Price & Checkout Action */}
      <div className="mt-auto border-t border-slate-100 pt-5 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-950">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm font-medium text-slate-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            One-time purchase
          </span>
        </div>

        {product.creemCheckoutUrl ? (
          <a
            href={product.creemCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition-all ${
              product.isFeatured
                ? "bg-brand-600 text-white hover:bg-brand-700 shadow-brand-600/20"
                : "bg-slate-900 text-white hover:bg-slate-800"
            }`}
          >
            <span>Buy Now</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
        ) : (
          <span
            aria-disabled="true"
            title="Checkout for this kit is not set up yet"
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-400"
          >
            <span>Coming soon</span>
          </span>
        )}
      </div>
    </div>
  );
}