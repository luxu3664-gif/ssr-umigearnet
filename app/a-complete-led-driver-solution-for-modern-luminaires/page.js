import ContactPanel from "@/components/ContactPanel";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import { newsBySlug, products } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

const post = newsBySlug["a-complete-led-driver-solution-for-modern-luminaires"];

export const metadata = pageMetadata({
  title: post.title,
  description: post.excerpt,
  path: `/${post.slug}/`,
  image: post.image,
  type: "article"
});

export default function CompleteSolutionPost() {
  const selectedProducts = products.filter((product) =>
    [
      "esl-a1e-30w50w",
      "sensor",
      "dmx-decoder",
      "afp-a1-15w30w",
      "afp-b1e-12w24w36w",
      "afi-a1-10w20w",
      "cvp-a1-96w",
      "afp-d1-12w",
      "afp-c1-12w20w36w",
      "afp-b1-12w25w40w"
    ].includes(product.slug)
  );

  return (
    <>
      <PageHero title={post.title} description={post.excerpt} image={post.image} compact />
      <section className="section">
        <article className="container article-body">
          <p className="eyebrow">LUMIGEAR / {post.date} / Newsletter</p>
          {post.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </article>
      </section>
      <ProductGrid products={selectedProducts} title="Products in this update" />
      <ContactPanel />
    </>
  );
}
