import { Award, CalendarDays, Factory, ShieldCheck } from "lucide-react";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { assets } from "@/lib/site-data";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about LUMIGEAR engineering, manufacturing support, certifications, and lighting technology programs.",
  path: "/about-us/",
  image: assets.demo
});

const capabilities = [
  "LED driver development",
  "Programmable driver platforms",
  "Advanced dimming and digital control",
  "Tunable white and color-tuning systems",
  "Scene panel and lighting control interfaces",
  "Wireless lighting and system integration",
  "High-efficiency and reliability engineering"
];

export default function AboutUsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about-us/" }
        ])}
      />
      <PageHero
        title="About Us"
        description="A U.S.-focused, globally integrated lighting technology provider supporting professional LED driver and control projects."
        image={assets.demo}
        compact
      />
      <section className="section" id="company">
        <div className="container split">
          <div className="split-content" id="why-lumigear">
            <p className="eyebrow">Company profile</p>
            <h2>Engineering, logistics, and support for lighting professionals</h2>
            <p>
              LUMIGEAR delivers high-performance, application-specific LED driver
              and control solutions for architectural, commercial, hospitality,
              residential, and OEM lighting systems.
            </p>
            <ul className="check-list">
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <img
            id="manufacturing"
            src={assets.allProducts}
            alt="LUMIGEAR product portfolio"
            loading="lazy"
          />
        </div>
      </section>
      <section className="section section--muted">
        <div className="container plain-grid">
          {[
            [
              "certifications",
              ShieldCheck,
              "Certifications",
              "Product documentation and certification support for professional lighting projects, available by model and project need."
            ],
            [
              "manufacturing-support",
              Factory,
              "Manufacturing",
              "Engineering coordination for mechanical fit, driver programming, labeling, and OEM-oriented production requirements."
            ],
            [
              "why-lumigear",
              Award,
              "Why Lumigear",
              "A focused LED driver and controls partner with practical specification support, responsive project coordination, and dependable product platforms."
            ],
            [
              "exhibitions",
              CalendarDays,
              "Exhibitions",
              "Connect with LUMIGEAR for upcoming trade shows, partner events, technical demonstrations, and product launch meetings."
            ]
          ].map(([id, Icon, title, body]) => (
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
