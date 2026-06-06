"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { assets, productCategoryPages, products } from "@/lib/site-data";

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
    href: "/about-us/",
    columns: [
      {
        title: "About Us",
        links: [
          ["/about-us/#company", "Company"],
          ["/about-us/#why-lumigear", "Why Lumigear"],
          ["/about-us/#manufacturing", "Manufacturing"],
          ["/about-us/#certifications", "Certifications"],
          ["/about-us/#exhibitions", "Exhibitions"]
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
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const closeTimerRef = useRef(null);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    const productResults = products
      .filter((product) => {
        if (!value) return true;
        return [product.title, product.series, product.group, product.output, ...product.tags]
          .join(" ")
          .toLowerCase()
          .includes(value);
      })
      .slice(0, 6)
      .map((product) => ({
        href: `/product/${product.slug}/`,
        title: product.title,
        meta: `${product.series} / ${product.output}`
      }));

    const categoryResults = productCategoryPages
      .filter((category) => {
        if (!value) return ["drivers", "lighgting-control", "constant-voltage-drivers"].includes(category.slug);
        return `${category.title} ${category.description}`.toLowerCase().includes(value);
      })
      .slice(0, 3)
      .map((category) => ({
        href: `/product-category/${category.slug}/`,
        title: category.title,
        meta: `${category.count} products`
      }));

    return [...productResults, ...categoryResults];
  }, [query]);

  useEffect(() => {
    if (!isSearchOpen) return;
    inputRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    []
  );

  function openMenu(label) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    setIsSearchOpen(false);
    setActiveMenu(label);
  }

  function closeMenu() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  }

  function closeMenuNow() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    setActiveMenu(null);
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <div className="container nav">
          <Link className="brand" href="/" aria-label="LUMIGEAR home">
            <img src={assets.logo} alt="LUMIGEAR" />
          </Link>
          <nav className="primary-nav" aria-label="Primary navigation">
            <Link href="/" className="nav-link" data-label="Home">
              <span>Home</span>
            </Link>
            {navigation.map((item) => (
              <div
                className={activeMenu === item.label ? "menu-group is-open" : "menu-group"}
                key={item.label}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    closeMenu();
                  }
                }}
                onFocus={() => openMenu(item.label)}
                onMouseEnter={() => openMenu(item.label)}
                onMouseLeave={closeMenu}
              >
                <Link
                  href={item.href}
                  className="menu-trigger"
                  data-label={item.label}
                  aria-expanded={activeMenu === item.label}
                  onClick={closeMenuNow}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={15} aria-hidden="true" />
                </Link>
                <div
                  className={item.columns.length > 1 ? "mega-menu mega-menu--wide" : "mega-menu"}
                  aria-label={`${item.label} submenu`}
                >
                  {item.columns.map((column) => (
                    <div key={column.title}>
                      <p className="mega-menu__title">{column.title}</p>
                      {column.links.map(([href, label]) => (
                        <Link href={href} key={`${item.label}-${label}`} onClick={closeMenuNow}>
                          {label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <button
            className="icon-button"
            type="button"
            aria-label={isSearchOpen ? "Close product search" : "Search products"}
            aria-expanded={isSearchOpen}
            onClick={() => {
              closeMenuNow();
              setIsSearchOpen((value) => !value);
            }}
          >
            {isSearchOpen ? <X size={18} aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
          </button>
          <Link className="nav-cta" href="/contact-us/#sales">
            Request Quote
          </Link>
        </div>
        <div className={isSearchOpen ? "search-panel is-open" : "search-panel"} aria-hidden={!isSearchOpen}>
          <div className="container search-panel__inner">
            <form className="search-panel__form" action="/products/" role="search">
              <Search size={20} aria-hidden="true" />
              <label className="sr-only" htmlFor="site-search">
                Search products
              </label>
              <input
                ref={inputRef}
                id="site-search"
                name="s"
                type="search"
                placeholder="Search drivers, controls, series, dimming..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button type="submit">Search</button>
            </form>
            <div className="search-results" aria-live="polite">
              {results.length ? (
                results.map((result) => (
                  <Link
                    href={result.href}
                    key={`${result.href}-${result.title}`}
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <span>{result.title}</span>
                    <em>{result.meta}</em>
                  </Link>
                ))
              ) : (
                <p>No matching products found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
