import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { assets, newsPosts } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "News",
  description: "LUMIGEAR product updates, LED driver guides, and lighting technology news.",
  path: "/news/",
  image: assets.allProducts
});

export default function NewsPage() {
  return (
    <>
      <PageHero
        title="News"
        description="Product updates, platform notes, and technical summaries for LUMIGEAR lighting systems."
        image={assets.allProducts}
        compact
      />
      <section className="section">
        <div className="container">
          <div className="section-heading" id="blog">
            <p className="eyebrow">Blog</p>
            <h2>Technical updates and product notes</h2>
          </div>
          <div className="post-grid">
            {newsPosts.map((post) => (
              <article className="post-card" key={post.slug}>
                <img src={post.image} alt={post.title} loading="lazy" />
                <p className="eyebrow">{post.date}</p>
                <h3>
                  <Link href={`/${post.slug}/`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <Link className="text-link" href={`/${post.slug}/`}>
                  Read More <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--muted">
        <div className="container plain-grid">
          {[
            ["case-studies", "Case Studies", "Project examples and application notes for driver selection, dimming behavior, and fixture integration."],
            ["videos", "Videos", "Product demos, programming walkthroughs, and setup guidance for LUMIGEAR platforms."],
            ["white-papers", "White Papers", "Technical papers covering dimming, programmable drivers, controls, and lighting system design."]
          ].map(([id, title, body]) => (
            <article className="plain-card" id={id} key={id}>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
