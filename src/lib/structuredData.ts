import { products } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";

/**
 * Builds Product/Offer structured data for the catalog.
 * Products without a configured checkout URL are left out, so the markup never
 * advertises an offer that cannot be purchased.
 */
export function buildCatalogJsonLd() {
  const purchasable = products.filter((product) => product.creemCheckoutUrl);

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} catalog`,
    numberOfItems: purchasable.length,
    itemListElement: purchasable.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        category: product.category,
        brand: {
          "@type": "Brand",
          name: siteConfig.name,
        },
        offers: {
          "@type": "Offer",
          price: product.price.toFixed(2),
          priceCurrency: siteConfig.currency,
          availability: "https://schema.org/InStock",
          url: product.creemCheckoutUrl,
        },
      },
    })),
  };
}
