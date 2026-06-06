import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productCategoryPages } from "@/lib/site-data";

export default function CategoryShowcase() {
  const categories = productCategoryPages.filter((category) =>
    [
      "all-products",
      "lighgting-control",
      "drivers",
      "architectural-pocket-drivers",
      "architectural-pencil-drivers",
      "architectural-integral-drivers",
      "premium-drivers",
      "essence",
      "constant-voltage-drivers"
    ].includes(category.slug)
  );
  const featured = categories.find((category) => category.slug === "drivers") || categories[0];
  const secondary = categories.filter((category) => category.slug !== featured.slug);

  return (
    <section className="section section--muted">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Products</p>
            <h2>Driver and control families</h2>
          </div>
          <p>
            A tighter product matrix for scanning families, comparing form
            factors, and moving quickly into the right catalog section.
          </p>
        </div>
        <div className="category-showcase">
          <Link className="category-feature" href={`/product-category/${featured.slug}/`}>
            <img src={featured.image} alt={featured.title} loading="lazy" />
            <div className="category-feature__content">
              <span>{featured.count} items</span>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <em>
                Explore family <ArrowRight size={16} aria-hidden="true" />
              </em>
            </div>
          </Link>
          <div className="category-list">
            {secondary.map((category) => (
              <Link className="category-row" href={`/product-category/${category.slug}/`} key={category.slug}>
                <img src={category.image} alt={category.title} loading="lazy" />
                <div>
                  <span>{category.count} items</span>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
                <ArrowRight className="category-row__icon" size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
