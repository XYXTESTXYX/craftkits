import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoFeatures from "@/components/BentoFeatures";
import ProductCatalog from "@/components/ProductCatalog";
import ComparisonTable from "@/components/ComparisonTable";
import LifetimeBanner from "@/components/LifetimeBanner";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { buildCatalogJsonLd } from "@/lib/structuredData";

export default function HomePage() {
  const catalogJsonLd = buildCatalogJsonLd();

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
      />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <BentoFeatures />
        <ProductCatalog />
        <ComparisonTable />
        <LifetimeBanner />
        <FaqAccordion />
      </main>
      <Footer />
    </div>
  );
}