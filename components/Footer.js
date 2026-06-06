import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { assets, productCategoryPages, site } from "@/lib/site-data";

const footerProducts = productCategoryPages.filter((category) =>
  [
    "lighgting-control",
    "architectural-pocket-drivers",
    "architectural-pencil-drivers",
    "architectural-integral-drivers",
    "premium-drivers",
    "essence",
    "constant-voltage-drivers",
    "accessories"
  ].includes(category.slug)
);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={assets.logoWhite} alt="LUMIGEAR" />
          <p>
            A global provider of LED driver and lighting control technologies for
            architectural, smart, commercial, and OEM lighting applications.
          </p>
          <div className="footer-contact">
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
              <Phone size={16} aria-hidden="true" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden="true" />
              {site.email}
            </a>
            <span>
              <MapPin size={16} aria-hidden="true" />
              {site.address.join(", ")}
            </span>
          </div>
        </div>
        <div>
          <h2>Products</h2>
          <ul>
            {footerProducts.map((category) => (
              <li key={category.slug}>
                <Link href={`/product-category/${category.slug}/`}>{category.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Support</h2>
          <ul>
            <li>
              <Link href="/support/#software">Software</Link>
            </li>
            <li>
              <Link href="/support/#downloads">Downloads</Link>
            </li>
            <li>
              <Link href="/support/#faq">FAQ</Link>
            </li>
            <li>
              <Link href="/programmable-drivers/">Programmable Drivers</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Newsletter</h2>
          <p>Receive product updates, technical resources, and company news.</p>
          <form
            className="newsletter-form"
            action={`mailto:${site.email}?subject=LUMIGEAR%20Newsletter%20Subscription`}
            method="post"
            encType="text/plain"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input id="newsletter-email" name="email" type="email" placeholder="Email address" required />
            <button type="submit">Subscribe</button>
          </form>
          <a className="social-link" href={site.linkedin} target="_blank" rel="noreferrer">
            <ExternalLink size={17} aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Copyright 2026 - lumigear.com All rights reserved.</span>
        <span>Built with Next.js, static SEO routes, sitemap, and structured data.</span>
      </div>
    </footer>
  );
}
