import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";
import PageHero from "@/components/PageHero";
import { assets, site } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cart",
  description:
    "Catalog request page for LUMIGEAR product samples, driver selection, and project inquiry follow-up.",
  path: "/cart-2-2/",
  image: assets.allProducts
});

export default function CartPlaceholderPage() {
  return (
    <>
      <PageHero
        title="Catalog Request"
        description="Use this page as a clean request handoff for samples, specifications, and project discussions."
        image={assets.allProducts}
        compact
      />
      <section className="section">
        <div className="container plain-card">
          <ClipboardList size={34} aria-hidden="true" />
          <h2>Request products or samples</h2>
          <p>
            The source sitemap includes this cart route. In this Next.js rebuild it
            is preserved as an SEO-safe request page so old links do not become 404s.
          </p>
          <p>
            Email {site.salesEmail} with product names, fixture requirements, dimming
            method, and target schedule.
          </p>
          <Link className="button button--primary" href="/contact-us/">
            Contact Sales <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
