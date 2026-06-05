import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import ProductGrid from "@/components/ProductGrid";
import { products, productsBySlug } from "@/lib/site-data";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = productsBySlug[slug];
  if (!product) return {};
  return pageMetadata({
    title: product.title,
    description: product.description,
    path: `/product/${product.slug}/`,
    image: product.image,
    type: "website"
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = productsBySlug[slug];
  if (!product) notFound();

  const related = products
    .filter((item) => item.slug !== product.slug && (item.series === product.series || item.group === product.group))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: product.title, path: `/product/${product.slug}/` }
        ])}
      />
      <section className="section">
        <div className="container product-detail">
          <div className="product-detail__media">
            <img src={product.image} alt={product.title} />
          </div>
          <article>
            <Link className="text-link" href="/products/">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to products
            </Link>
            <h1>{product.title}</h1>
            <p className="product-detail__summary">{product.description}</p>
            <div className="tag-row">
              {product.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="tab-list" aria-label="Product detail sections">
              <span>Model List</span>
              <span>Specifications</span>
              <span>Optional Function</span>
              <span>Downloads</span>
            </div>
            <ul className="check-list">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <table className="spec-table">
              <tbody>
                {product.specs.map(([label, value]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="download-row">
              <div className="download-tile">
                <FileText size={20} aria-hidden="true" />
                <strong>Datasheet</strong>
                <span>PDF technical sheet available on request or source catalog.</span>
              </div>
              <div className="download-tile">
                <Download size={20} aria-hidden="true" />
                <strong>3D Drawing</strong>
                <span>Mechanical reference package for fixture integration.</span>
              </div>
            </div>
          </article>
        </div>
      </section>
      {related.length ? <ProductGrid products={related} title="Related products" /> : null}
      <ContactPanel />
    </>
  );
}
