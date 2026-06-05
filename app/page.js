import Link from "next/link";
import { ArrowRight, Boxes, CheckCircle2, Cpu, Gauge, Network, ShieldCheck } from "lucide-react";
import CategoryShowcase from "@/components/CategoryShowcase";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import ProductGrid from "@/components/ProductGrid";
import { assets, newsPosts, products, site } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: site.name,
  description: site.description,
  path: "/",
  image: assets.hero
});

const capabilities = [
  {
    icon: Gauge,
    title: "Architectural LED Drivers",
    body: "Pocket, pencil, integral, compact, linear, and constant-voltage platforms for professional fixtures."
  },
  {
    icon: Cpu,
    title: "Unified Programming",
    body: "Configure current, dimming curves, fade profiles, tunable-white parameters, and production settings."
  },
  {
    icon: Network,
    title: "Lighting Control",
    body: "Scene switches, controllers, sensors, DMX/RDM devices, and connected-lighting interfaces."
  },
  {
    icon: ShieldCheck,
    title: "Project Support",
    body: "U.S. sales coordination, authorized distribution, fast logistics, and engineering guidance."
  }
];

export default function HomePage() {
  const featured = products.filter((product) =>
    ["esl-a1e-30w50w", "afp-d1-12w", "afp-b1-12w25w40w", "cvp-a1-96w", "dmx-decoder", "sensor"].includes(product.slug)
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          potentialAction: {
            "@type": "SearchAction",
            target: `${site.url}/products/?s={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        }}
      />
      <section className="hero">
        <img className="hero__image" src={assets.hero} alt="" aria-hidden="true" />
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="eyebrow">Advanced LED driver technology</p>
          <h1>Luminous ideas, geared for brilliance</h1>
          <p>
            LUMIGEAR develops high-performance LED drivers, lighting controls,
            and programmable platforms for architectural, smart, commercial, and
            OEM lighting projects.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary" href="/products/">
              Browse Products <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="button button--secondary" href="/contact-us/">
              Contact
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What we do</p>
            <h2>Driver platforms and controls built for real fixture constraints</h2>
            <p>
              The portfolio covers compact form factors, programmable outputs,
              low-end dimming, tunable-white logic, and control accessories for
              repeatable commercial lighting workflows.
            </p>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ icon: Icon, title, body }) => (
              <article className="capability-card" key={title}>
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CategoryShowcase />

      <section className="section">
        <div className="container split">
          <div className="split-content">
            <p className="eyebrow">About us</p>
            <h2>U.S.-focused support with globally integrated engineering</h2>
            <p>
              LUMIGEAR combines North American sales and technical support with
              a coordinated R&D and production network. The result is a product
              ecosystem for OEMs, lighting designers, distributors, and project teams.
            </p>
            <ul className="check-list">
              {[
                "Programmable LED driver platforms",
                "Advanced dimming and digital control",
                "Tunable white and color-tuning systems",
                "Wireless, DMX, DALI, and scene-control interfaces"
              ].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <img src={assets.demo} alt="LUMIGEAR lighting technology demonstration" loading="lazy" />
        </div>
      </section>

      <ProductGrid products={featured} title="Featured products" />

      <section className="section section--muted">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Latest news</p>
            <h2>Product updates and driver guides</h2>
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

      <ContactPanel />
    </>
  );
}
