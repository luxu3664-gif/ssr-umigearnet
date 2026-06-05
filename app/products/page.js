import CategoryShowcase from "@/components/CategoryShowcase";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import { assets, featuredTags, productCategoryPages, products } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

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
      <CategoryShowcase />
      <section className="section">
        <div className="container filter-layout">
          <aside className="filter-panel" aria-label="Product filters">
            <h2>Product Filter</h2>
            <label className="sr-only" htmlFor="product-search">
              Search for products
            </label>
            <input id="product-search" type="search" placeholder="Search for products" />
            <ul>
              {productCategoryPages.map((category) => (
                <li key={category.slug}>
                  <Link href={`/product-category/${category.slug}/`}>
                    {category.title}
                    <span>{category.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="tag-row">
              {featuredTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </aside>
          <div>
            <ProductGrid products={products} title="All Products" />
          </div>
        </div>
      </section>
    </>
  );
}
