import Link from "next/link";
import { ChevronDown, Mail, Phone, Search } from "lucide-react";
import { assets, site } from "@/lib/site-data";

const driverLinks = [
  ["/product-category/architectural-pocket-drivers/", "Compact Pocket"],
  ["/product-category/architectural-pencil-drivers/", "Slim Pencil"],
  ["/product-category/architectural-integral-drivers/", "Mini Integral"],
  ["/product-category/essence/", "Compact & Linear"],
  ["/product-category/constant-voltage-drivers/", "Constant Voltage"]
];

const navigation = [
  {
    label: "Products",
    href: "/products/",
    columns: [
      {
        title: "LED Drivers",
        links: driverLinks
      },
      {
        title: "Product Lines",
        links: [
          ["/product-category/lighgting-control/", "Lighting Controls"],
          ["/product-category/accessories/", "Accessories"]
        ]
      }
    ]
  },
  {
    label: "Applications",
    href: "/aoolication/",
    columns: [
      {
        title: "Applications",
        links: [
          ["/aoolication/#hospitality", "Hospitality"],
          ["/aoolication/#commercial", "Commercial"],
          ["/aoolication/#architectural", "Architectural"],
          ["/aoolication/#residential", "Residential"],
          ["/aoolication/#outdoor", "Outdoor"]
        ]
      }
    ]
  },
  {
    label: "Resources",
    href: "/news/",
    columns: [
      {
        title: "Resources",
        links: [
          ["/news/#blog", "Blog"],
          ["/news/#case-studies", "Case Studies"],
          ["/news/", "News"],
          ["/news/#videos", "Videos"],
          ["/news/#white-papers", "White Papers"]
        ]
      }
    ]
  },
  {
    label: "Support",
    href: "/support/",
    columns: [
      {
        title: "Support",
        links: [
          ["/support/#downloads", "Downloads"],
          ["/support/#faq", "FAQ"],
          ["/support/#certifications", "Certifications"],
          ["/support/#software", "Software"],
          ["/support/#warranty", "Warranty"]
        ]
      }
    ]
  },
  {
    label: "About Us",
    href: "/contact-us/",
    columns: [
      {
        title: "About Us",
        links: [
          ["/contact-us/#company", "Company"],
          ["/contact-us/#why-lumigear", "Why Lumigear"],
          ["/contact-us/#manufacturing", "Manufacturing"],
          ["/contact-us/#certifications", "Certifications"],
          ["/contact-us/#exhibitions", "Exhibitions"]
        ]
      }
    ]
  },
  {
    label: "Contact",
    href: "/contact-us/",
    columns: [
      {
        title: "Contact",
        links: [
          ["/contact-us/#sales", "Contact Sales"],
          ["/cart-2-2/", "Request Sample"],
          ["/contact-us/#technical-support", "Technical Support"],
          ["/contact-us/#distributor", "Become Distributor"]
        ]
      }
    ]
  }
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip__inner">
          <span>U.S. support and global engineering for professional lighting projects</span>
          <div className="top-strip__links">
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
              <Phone size={14} aria-hidden="true" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail size={14} aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
      <div className="nav-shell">
        <div className="container nav">
          <Link className="brand" href="/" aria-label="LUMIGEAR home">
            <img src={assets.logo} alt="LUMIGEAR" />
          </Link>
          <nav className="primary-nav" aria-label="Primary navigation">
            <Link href="/">Home</Link>
            {navigation.map((item) => (
              <div className="menu-group" key={item.label}>
                <Link href={item.href} className="menu-trigger">
                  {item.label} <ChevronDown size={15} aria-hidden="true" />
                </Link>
                <div
                  className={item.columns.length > 1 ? "mega-menu mega-menu--wide" : "mega-menu"}
                  aria-label={`${item.label} submenu`}
                >
                  {item.columns.map((column) => (
                    <div key={column.title}>
                      <p className="mega-menu__title">{column.title}</p>
                      {column.links.map(([href, label]) => (
                        <Link href={href} key={`${item.label}-${label}`}>
                          {label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <Link className="icon-button" href="/products/" aria-label="Search products">
            <Search size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
