import { notFound } from "next/navigation";
import Link from "next/link";
import CatalogBrowser from "@/components/CatalogBrowser";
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
  const catalogCategories = productCategoryPages.map(({ slug, title, count }) => ({
    slug,
    title,
    count
  }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: category.title, path: `/product-category/${category.slug}/` }
        ])}
      />
      <section className="catalog-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">LUMIGEAR</Link>
            <span>/</span>
            <Link href="/products/">Products</Link>
            <span>/</span>
            <Link href="/product-category/drivers/">LED Drivers</Link>
            <span>/</span>
            <strong>{category.title}</strong>
          </nav>
          <div className="catalog-title-row">
            <div>
              <p className="eyebrow">Product family</p>
              <h1>{category.title}</h1>
              <p>{category.description}</p>
            </div>
            <div className="catalog-count">
              <strong>{categoryProducts.length}</strong>
              <span>matching products</span>
            </div>
          </div>
        </div>
      </section>
      <section className="catalog-section">
        <div className="container">
          <CatalogBrowser
            products={categoryProducts}
            categories={catalogCategories}
            activeCategorySlug={category.slug}
          />
        </div>
      </section>
    </>
  );
}
