import { Boxes, Building2, Factory, Lightbulb, Store } from "lucide-react";
import ContactPanel from "@/components/ContactPanel";
import PageHero from "@/components/PageHero";
import { assets } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solutions",
  description:
    "Lighting driver and control solutions for architectural, commercial, hospitality, residential, smart lighting, and OEM projects.",
  path: "/solutions/",
  image: assets.allProducts
});

const solutions = [
  {
    icon: Building2,
    title: "Architectural lighting",
    body: "Compact drivers and low-end dimming for downlights, accents, coves, linear fixtures, and space-limited luminaires."
  },
  {
    icon: Store,
    title: "Commercial and office",
    body: "Reliable CC and CV platforms for troffers, panels, linear systems, signage, and everyday commercial applications."
  },
  {
    icon: Lightbulb,
    title: "Smart lighting systems",
    body: "Controls, scene devices, sensors, DMX/RDM, DALI, and wireless-ready interfaces for connected project needs."
  },
  {
    icon: Factory,
    title: "OEM and ODM programs",
    body: "Private-label support, pre-programmed behavior, mechanical fit guidance, and engineering collaboration."
  },
  {
    icon: Boxes,
    title: "Distributor support",
    body: "Product availability, sample coordination, technical resources, and project-based sourcing across North America."
  }
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="Solutions"
        description="Driver, control, and support options for lighting teams that need dependable power, smooth dimming, and practical integration."
        image={assets.allProducts}
        compact
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Applications</p>
            <h2>Purpose-built lighting technology across project types</h2>
          </div>
          <div className="plain-grid">
            {solutions.map(({ icon: Icon, title, body }) => (
              <article className="plain-card" key={title}>
                <Icon size={28} aria-hidden="true" />
                <h2>{title}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
