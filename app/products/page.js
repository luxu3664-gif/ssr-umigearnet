import CategoryShowcase from "@/components/CategoryShowcase";
import PageHero from "@/components/PageHero";
import ProductFilter from "@/components/ProductFilter";
import { assets, products } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "Browse all LUMIGEAR LED drivers, controls, accessories, product categories, and featured technical filters.",
  path: "/products/",
  image: assets.allProducts
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Products"
        description="LED drivers, lighting controls, programming accessories, and technical product families for commercial and architectural lighting."
        image={assets.allProducts}
        compact
      />
      <ProductFilter products={products} />
      <CategoryShowcase />
    </>
  );
}
