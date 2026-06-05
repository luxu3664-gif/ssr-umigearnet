import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductGrid({ products, title = "Products" }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Catalog</p>
          <h2>{title}</h2>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.slug}>
              <Link href={`/product/${product.slug}/`} className="product-card__image">
                <img src={product.image} alt={product.title} loading="lazy" />
              </Link>
              <div className="product-card__body">
                <div className="product-card__meta">
                  <span>{product.series}</span>
                  <span>{product.output}</span>
                </div>
                <h3>
                  <Link href={`/product/${product.slug}/`}>{product.title}</Link>
                </h3>
                <p>{product.description}</p>
                <div className="tag-row">
                  {product.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link className="text-link" href={`/product/${product.slug}/`}>
                  Read more <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
