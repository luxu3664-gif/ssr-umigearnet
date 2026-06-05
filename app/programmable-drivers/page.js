import { SlidersHorizontal, Timer, Workflow, Zap } from "lucide-react";
import ContactPanel from "@/components/ContactPanel";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import { assets, products } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Programmable Drivers",
  description:
    "Programmable LED drivers for current setting, dimming curves, tunable-white behavior, fade profiles, and OEM production setup.",
  path: "/programmable-drivers/",
  image: assets.ledDrivers
});

const capabilities = [
  {
    icon: SlidersHorizontal,
    title: "Output current",
    body: "Set current targets in fine steps to cover multiple fixture SKUs with fewer driver models."
  },
  {
    icon: Workflow,
    title: "Dimming behavior",
    body: "Configure dim-to-off, low-end levels, dimming curves, and interface-specific response."
  },
  {
    icon: Timer,
    title: "Fade profiles",
    body: "Tune fade timing and startup behavior for smooth architectural lighting scenes."
  },
  {
    icon: Zap,
    title: "Protection settings",
    body: "Align thermal and overload behavior with fixture limits and project requirements."
  }
];

export default function ProgrammableDriversPage() {
  const programmableProducts = products
    .filter((product) => product.tags.includes("Programmable") || product.series === "PD")
    .slice(0, 9);

  return (
    <>
      <PageHero
        title="Programmable Drivers"
        description="One software-oriented workflow for faster samples, repeatable production setup, and flexible lighting performance."
        image={assets.ledDrivers}
        compact
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Unified setup</p>
            <h2>Reduce SKU complexity without losing project control</h2>
            <p>
              LUMIGEAR programmable platforms help OEMs, fixture makers, and
              project teams configure driver behavior around real fixture and
              installation constraints.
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
      <ProductGrid products={programmableProducts} title="Programmable products" />
      <ContactPanel />
    </>
  );
}
