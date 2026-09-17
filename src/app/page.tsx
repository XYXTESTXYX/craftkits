import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoFeatures from "@/components/BentoFeatures";
import ProductCatalog from "@/components/ProductCatalog";
import ComparisonTable from "@/components/ComparisonTable";
import LifetimeBanner from "@/components/LifetimeBanner";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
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