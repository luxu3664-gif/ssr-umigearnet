import { Download, FileText, HelpCircle, Wrench } from "lucide-react";
import PageHero from "@/components/PageHero";
import { assets, site } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Support",
  description:
    "LUMIGEAR support resources for programming software, manuals, LED driver guides, downloads, and FAQs.",
  path: "/support/",
  image: assets.ledDrivers
});

const downloads = [
  {
    icon: Wrench,
    title: "Programming Tool",
    body: "Unified software workflow for supported LUMIGEAR programmable LED drivers.",
    href: `mailto:${site.supportEmail}?subject=LUMIGEAR%20Programming%20Tool%20Access%20Request`,
    action: "Request access"
  },
  {
    icon: FileText,
    title: "Manual",
    body: "User guidance for programming interfaces, driver setup, and configuration access.",
    href: `mailto:${site.supportEmail}?subject=LUMIGEAR%20Manual%20Request`,
    action: "Request manual"
  },
  {
    icon: Download,
    title: "LED Drivers Guide 2026",
    body: "Hardware family guide for driver selection, form factor planning, and application fit.",
    href: "https://lumigear.com/wp-content/uploads/2025/11/LED-Drivers-Guide06_20251117.pdf",
    action: "Open PDF",
    external: true
  }
];

const faqs = [
  [
    "What does LUMIGEAR offer?",
    "High-performance LED drivers, advanced controls, programming accessories, and engineered lighting solutions for commercial, architectural, and OEM applications."
  ],
  [
    "Where can I purchase products?",
    "Contact LUMIGEAR sales or an authorized distributor for purchasing, samples, project sourcing, and inventory coordination."
  ],
  [
    "What are the AF, PD, ES, and CV series?",
    "AF platforms focus on compact architectural form factors, PD covers premium programmable and tunable-white systems, ES covers efficient constant-current drivers, and CV covers constant-voltage applications."
  ],
  [
    "Does LUMIGEAR support customization?",
    "Yes. Options can include output current tuning, dimming curves, pre-programmed settings, labels, wiring, connector configuration, and OEM-oriented engineering support."
  ],
  [
    "How do I request samples?",
    "Share the driver series, fixture application, load requirements, dimming method, and target schedule with the sales team."
  ],
  [
    "How do I get software access?",
    "Programming tools and protected manuals can be requested from support or an authorized distributor."
  ]
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        title="Support"
        description="Software, manuals, product guides, and practical FAQ content for LUMIGEAR drivers and controls."
        image={assets.ledDrivers}
        compact
      />
      <section className="section" id="downloads">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Software and hardware</p>
            <h2>Downloads and technical resources</h2>
          </div>
          <div className="capability-grid">
            {downloads.map(({ icon: Icon, title, body, href, action, external }) => (
              <a
                className="capability-card"
                href={href}
                id={title === "Programming Tool" ? "software" : undefined}
                key={title}
                rel={external ? "noopener noreferrer" : undefined}
                target={external ? "_blank" : undefined}
              >
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
                <span className="resource-action">{action}</span>
              </a>
            ))}
            <a
              className="capability-card"
              href={`mailto:${site.supportEmail}?subject=LUMIGEAR%20Certification%20Files%20Request`}
              id="certifications"
            >
              <HelpCircle size={28} aria-hidden="true" />
              <h3>Certifications</h3>
              <p>Email {site.supportEmail} for certification files, password-protected manuals, software packages, and model-specific support.</p>
              <span className="resource-action">Email support</span>
            </a>
            <a
              className="capability-card"
              href={`mailto:${site.supportEmail}?subject=LUMIGEAR%20Warranty%20Review%20Request`}
              id="warranty"
            >
              <HelpCircle size={28} aria-hidden="true" />
              <h3>Warranty</h3>
              <p>Contact support with model number, installation details, production date, and field observations for warranty review.</p>
              <span className="resource-action">Start warranty review</span>
            </a>
          </div>
        </div>
      </section>
      <section className="section section--muted" id="faq">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <article className="faq-item" key={question}>
                <h2>{question}</h2>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
