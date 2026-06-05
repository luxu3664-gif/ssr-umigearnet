import { Hotel, Landmark, PanelsTopLeft, Trees, Warehouse } from "lucide-react";
import ContactPanel from "@/components/ContactPanel";
import PageHero from "@/components/PageHero";
import { assets } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Application",
  description:
    "Application scenarios for LUMIGEAR LED drivers and controls in architectural, commercial, hospitality, residential, and outdoor lighting.",
  path: "/aoolication/",
  image: assets.demo
});

const applications = [
  ["hospitality", "Hospitality", Hotel, "Downlights, micro-spots, accent lighting, ambient scenes, and color-tunable environments."],
  ["commercial", "Commercial", Warehouse, "Linear fixtures, panel lights, troffers, and integrated architectural luminaires."],
  ["architectural", "Architectural", Landmark, "Ultra-slim panels, feature lighting, cove lighting, and compact fixture spaces."],
  ["residential", "Residential", PanelsTopLeft, "Constant-voltage drivers for strips, coves, under-cabinet lighting, and residential accent environments."],
  ["outdoor", "Outdoor", Trees, "Low-voltage and protected driver options for landscape, exterior, and wet-location planning."]
];

export default function ApplicationPage() {
  return (
    <>
      <PageHero
        title="Application"
        description="Lighting products organized around common project scenarios and fixture constraints."
        image={assets.demo}
        compact
      />
      <section className="section">
        <div className="container plain-grid">
          {applications.map(([id, title, Icon, body]) => (
            <article className="plain-card" id={id} key={title}>
              <Icon size={28} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
