import ContactPanel from "@/components/ContactPanel";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import { newsBySlug, products } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

const post = newsBySlug["small-form-factor-drivers-afp"];

export const metadata = pageMetadata({
  title: post.title,
  description: post.excerpt,
  path: `/${post.slug}/`,
  image: post.image,
  type: "article"
});

export default function SmallFormFactorPost() {
  const afpProducts = products.filter((product) => product.series === "AFP");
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
      <ProductGrid products={afpProducts} title="AFP Series products" />
      <ContactPanel />
    </>
  );
}
