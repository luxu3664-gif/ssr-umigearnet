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

  return (
    <section className="section section--muted">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Products</p>
          <h2>Driver and control families</h2>
          <p>
            Browse the same product taxonomy exposed by the source sitemap, with
            category pages ready for indexing and internal linking.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" href={`/product-category/${category.slug}/`} key={category.slug}>
              <img src={category.image} alt={category.title} loading="lazy" />
              <div>
                <span>{category.count} items</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <em>
                  Browse <ArrowRight size={15} aria-hidden="true" />
                </em>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
