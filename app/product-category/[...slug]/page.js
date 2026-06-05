import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import JsonLd from "@/components/JsonLd";
import {
  getCategoryBySlug,
  getProductsForCategory,
  productCategoryPages
} from "@/lib/site-data";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return productCategoryPages.map((category) => ({ slug: category.segments }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return pageMetadata({
    title: category.title,
    description: category.description,
    path: `/product-category/${category.slug}/`,
    image: category.image
  });
}

export default async function ProductCategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const categoryProducts = getProductsForCategory(category);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: category.title, path: `/product-category/${category.slug}/` }
        ])}
      />
      <PageHero
        title={category.title}
        description={category.description}
        image={category.image}
        compact
      />
      <section className="section">
        <div className="container filter-layout">
          <aside className="filter-panel" aria-label="Product categories">
            <h2>Product categories</h2>
            <input type="search" placeholder="Search for products" />
            <ul>
              {productCategoryPages.map((item) => (
                <li key={item.slug}>
                  <Link href={`/product-category/${item.slug}/`}>
                    {item.title}
                    <span>{item.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          <div>
            <ProductGrid products={categoryProducts} title={category.title} />
          </div>
        </div>
      </section>
    </>
  );
}
