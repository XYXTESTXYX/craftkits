import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Production UI Kits, Boilerplates & Templates`,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-sans bg-white text-slate-900 selection:bg-brand-500 selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}