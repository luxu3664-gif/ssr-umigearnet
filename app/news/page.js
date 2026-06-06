import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { assets, newsPosts, site } from "@/lib/site-data";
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
              <Link className="post-card" href={`/${post.slug}/`} key={post.slug}>
                <img src={post.image} alt={post.title} loading="lazy" />
                <p className="eyebrow">{post.date}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="text-link">
                  Read More <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--muted">
        <div className="container resource-grid">
          {[
            [
              "case-studies",
              "Case Studies",
              "Project examples and application notes for driver selection, dimming behavior, and fixture integration.",
              "Request case studies"
            ],
            [
              "videos",
              "Videos",
              "Product demos, programming walkthroughs, and setup guidance for LUMIGEAR platforms.",
              "Request videos"
            ],
            [
              "white-papers",
              "White Papers",
              "Technical papers covering dimming, programmable drivers, controls, and lighting system design.",
              "Request white papers"
            ]
          ].map(([id, title, body, action]) => (
            <a
              className="plain-card"
              href={`mailto:${site.supportEmail}?subject=LUMIGEAR%20${encodeURIComponent(title)}%20Request`}
              id={id}
              key={id}
            >
              <h2>{title}</h2>
              <p>{body}</p>
              <span className="resource-action">{action}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
