import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site-data";

export default function ContactPanel() {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <p className="eyebrow">Talk to us</p>
          <h2>Need samples, selection help, or project coordination?</h2>
          <p>
            Share the fixture type, dimming method, target wattage, and installation
            environment. The LUMIGEAR team can help narrow the right platform.
          </p>
        </div>
        <div className="cta-actions">
          <a className="button button--light" href={`mailto:${site.salesEmail}`}>
            <Mail size={18} aria-hidden="true" />
            Email Sales
          </a>
          <a className="button button--outline-light" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
            <Phone size={18} aria-hidden="true" />
            Call
          </a>
          <Link className="button button--ghost-light" href="/contact-us/">
            Contact page <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
