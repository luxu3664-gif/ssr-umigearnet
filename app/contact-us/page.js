import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { assets, site } from "@/lib/site-data";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact LUMIGEAR for LED driver samples, product selection, authorized distribution, and technical support.",
  path: "/contact-us/",
  image: assets.demo
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact-us/" }
        ])}
      />
      <PageHero
        title="Contact"
        description="Talk with LUMIGEAR about product selection, samples, technical support, distributor access, and project-specific LED driver requirements."
        image={assets.demo}
        compact
      />
      <section className="section section--muted" id="sales">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Contact information</h2>
            <dl>
              <div id="technical-support">
                <dt>
                  <MapPin size={18} aria-hidden="true" /> Physical Address
                </dt>
                <dd>{site.address.join(", ")}</dd>
              </div>
              <div>
                <dt>
                  <Mail size={18} aria-hidden="true" /> Email Address
                </dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                  <br />
                  <a href={`mailto:${site.salesEmail}`}>{site.salesEmail}</a>
                </dd>
              </div>
              <div>
                <dt>
                  <Phone size={18} aria-hidden="true" /> Phone Numbers
                </dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
                </dd>
              </div>
            </dl>
          </div>
          <form
            className="contact-form"
            action={`mailto:${site.salesEmail}?subject=LUMIGEAR%20Website%20Message`}
            method="post"
            encType="text/plain"
          >
            <h2>Send us a message</h2>
            <label>
              <span>Name *</span>
              <input type="text" name="name" required />
            </label>
            <label>
              <span>Email *</span>
              <input type="email" name="email" required />
            </label>
            <label>
              <span>Subject</span>
              <input type="text" name="subject" />
            </label>
            <label>
              <span>Comment or Message *</span>
              <textarea name="message" required />
            </label>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
      <section className="section" id="distributor">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Authorized distributors</p>
            <h2>Local sales support across North America</h2>
          </div>
          <div className="plain-card">
            <h2>Component Distributors Inc</h2>
            <p>
              Supporting customers across the United States and Canada with local
              sales support, inventory coordination, and project-based sourcing.
            </p>
            <p>
              Phone: 1-800-777-7334 Toll-Free
              <br />
              Email: sales@cdiweb.com
            </p>
            <a className="text-link" href="https://www.cdiweb.com" target="_blank" rel="noreferrer">
              Visit CDI Website <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="plain-card" id="exhibitions">
            <h2>Become a distributor</h2>
            <p>
              Contact LUMIGEAR sales with your region, customer focus, product
              categories, and distribution capabilities for partnership review.
            </p>
            <a className="text-link" href={`mailto:${site.salesEmail}?subject=LUMIGEAR%20Distributor%20Inquiry`}>
              Contact sales <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
