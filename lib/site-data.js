export const site = {
  name: "LUMIGEAR",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumigear.com",
  tagline: "Luminous ideas, geared for brilliance.",
  description:
    "Advanced LED drivers, lighting controls, programming tools, and OEM-ready lighting technology for architectural, commercial, and smart lighting projects.",
  phone: "+1 (840) 246-3772",
  email: "info@lumigear.com",
  salesEmail: "sales@lumigear.com",
  supportEmail: "support@lumigear.com",
  address: ["11325 Cash Road", "Stafford, TX 77477"],
  linkedin: "https://www.linkedin.com/company/lumigear-inc"
};

export const assets = {
  logo:
    "https://lumigear.com/wp-content/uploads/2025/07/LUMIGEAR-LOGO-RGB-LOGOWORD-Horizontal-300x74.png",
  logoWhite:
    "https://lumigear.com/wp-content/uploads/2025/07/LUMIGEAR-LOGO-WHITE-LOGOWORD-Horizontal-300x74.png",
  favicon:
    "https://lumigear.com/wp-content/uploads/2025/07/cropped-LUMIGEAR-LOGO-RGB-Logomark-192x192.png",
  hero:
    "https://lumigear.com/wp-content/uploads/2025/11/iScreen-Shoter-PDF-Reader-251119205806.jpg",
  demo: "https://lumigear.com/wp-content/uploads/2025/08/DEMO-2.webp",
  allProducts:
    "https://lumigear.com/wp-content/uploads/2025/10/All-Products001-20251023-600x450.jpg",
  ledDrivers:
    "https://lumigear.com/wp-content/uploads/2025/10/Led-Drivers003-2051023-600x450.jpg",
  controls:
    "https://lumigear.com/wp-content/uploads/2025/10/Lighting-Controls004-20251023-600x450.jpg",
  afs: "https://lumigear.com/wp-content/uploads/2025/10/AFS001-20251023-600x450.jpg",
  pd: "https://lumigear.com/wp-content/uploads/2025/10/PD001-20251023-600x450.jpg",
  es: "https://lumigear.com/wp-content/uploads/2025/10/ES001-20251023-600x450.jpg",
  cv: "https://lumigear.com/wp-content/uploads/2025/10/CV00120251023-2-600x450.jpg",
  afpD1:
    "https://lumigear.com/wp-content/uploads/2025/08/afp-d1-012s0400u-vt-pc-s-600x424.jpg",
  eslA1e:
    "https://lumigear.com/wp-content/uploads/2026/06/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20260601163205_556_451-600x424.webp"
};

export const productCategoryPages = [
  {
    slug: "all-products",
    segments: ["all-products"],
    title: "All Products",
    count: 25,
    image: assets.allProducts,
    description:
      "Explore the complete LUMIGEAR ecosystem across constant-current drivers, constant-voltage drivers, lighting controls, accessories, and programming tools.",
    matcher: () => true
  },
  {
    slug: "accessories",
    segments: ["accessories"],
    title: "Accessories",
    count: 2,
    image: assets.allProducts,
    description:
      "Programming interfaces, cables, and field-ready accessories that make driver configuration faster and more repeatable.",
    matcher: (product) => product.group === "Accessories"
  },
  {
    slug: "premium-drivers",
    segments: ["premium-drivers"],
    title: "PD Series",
    count: 2,
    image: assets.pd,
    description:
      "Premium programmable drivers for tunable white, DALI-2, DT8, and high-spec architectural luminaires.",
    matcher: (product) => product.series === "PD"
  },
  {
    slug: "lighgting-control",
    segments: ["lighgting-control"],
    title: "Lighting Control",
    count: 4,
    image: assets.controls,
    description:
      "Scene switches, controllers, sensors, and DMX devices for connected lighting systems and project-based control.",
    matcher: (product) => product.group === "Lighting Control"
  },
  {
    slug: "essence",
    segments: ["essence"],
    title: "ES Series",
    count: 4,
    image: assets.es,
    description:
      "Essence constant-current driver platforms for linear, panel, and architectural lighting applications.",
    matcher: (product) => product.series === "ES"
  },
  {
    slug: "constant-voltage-drivers",
    segments: ["constant-voltage-drivers"],
    title: "Constant Voltage Drivers",
    count: 5,
    image: assets.cv,
    description:
      "Constant-voltage LED drivers for strips, signage, facade, landscape, and indoor or outdoor low-voltage systems.",
    matcher: (product) => product.series === "CV" || product.output === "Constant Voltage"
  },
  {
    slug: "lighgting-control/controllers-control",
    segments: ["lighgting-control", "controllers-control"],
    title: "Control",
    count: 2,
    image: assets.controls,
    description:
      "Controllers and control interfaces for interoperable LED lighting networks.",
    matcher: (product) => product.type === "Control"
  },
  {
    slug: "lighgting-control/sceneswitch-dimmerswitch-keypad",
    segments: ["lighgting-control", "sceneswitch-dimmerswitch-keypad"],
    title: "Scene Switch",
    count: 1,
    image: assets.controls,
    description:
      "Scene switch and keypad products for intuitive wall-station lighting control.",
    matcher: (product) => product.type === "Scene Switch"
  },
  {
    slug: "drivers",
    segments: ["drivers"],
    title: "LED Drivers",
    count: 18,
    image: assets.ledDrivers,
    description:
      "LED driver families covering compact pocket, slim pencil, mini integral, linear, compact, and constant-voltage form factors.",
    matcher: (product) => product.group === "LED Drivers"
  },
  {
    slug: "architectural-pencil-drivers",
    segments: ["architectural-pencil-drivers"],
    title: "Slim Pencil",
    count: 1,
    image: assets.afs,
    description:
      "Slim pencil drivers designed for narrow linear luminaires and space-constrained architectural fixtures.",
    matcher: (product) => product.series === "AFS"
  },
  {
    slug: "architectural-pocket-drivers",
    segments: ["architectural-pocket-drivers"],
    title: "Compact Pocket",
    count: 5,
    image: assets.ledDrivers,
    description:
      "Ultra-compact pocket drivers with programmable output current, true low-end dimming, and dense thermal design.",
    matcher: (product) => product.series === "AFP"
  },
  {
    slug: "architectural-integral-drivers",
    segments: ["architectural-integral-drivers"],
    title: "Mini Integral",
    count: 2,
    image: assets.ledDrivers,
    description:
      "Mini integral drivers for indoor fixtures that need compact dimensions, Class P compliance, and dependable performance.",
    matcher: (product) => product.series === "AFI"
  }
];

const familyCopy = {
  AFP: {
    group: "LED Drivers",
    output: "Constant Current",
    features: [
      "Universal 120-277 VAC input for North American projects",
      "Programmable output current in fine steps for SKU consolidation",
      "True 1% dimming with flicker-conscious optical performance",
      "Compact metal housing with Class P and Class 2 design intent"
    ],
    specs: [
      ["Input", "120-277 VAC"],
      ["Dimming", "0-10V / 1-10V / MLV / ELV / TRIAC"],
      ["Programming", "USB or platform programming depending on model"],
      ["Applications", "Downlights, micro-spots, compact architectural luminaires"]
    ],
    image: assets.ledDrivers
  },
  AFS: {
    group: "LED Drivers",
    output: "Constant Current",
    features: [
      "Slim pencil housing for linear fixtures",
      "Programmable constant-current output",
      "Smooth dimming options for architectural spaces",
      "Thermal design suited to narrow channels"
    ],
    specs: [
      ["Input", "120-277 VAC"],
      ["Form factor", "Slim pencil"],
      ["Applications", "Linear, cove, shelf, and architectural channels"],
      ["Compliance", "Designed around UL8750 and Class P requirements"]
    ],
    image: assets.afs
  },
  AFI: {
    group: "LED Drivers",
    output: "Integral Driver",
    features: [
      "Compact integral form factor",
      "Low ripple output and efficient thermal behavior",
      "Indoor fixture integration with practical mounting options",
      "Protection coverage for short, over-voltage, and overload events"
    ],
    specs: [
      ["Input", "120-277 VAC"],
      ["Form factor", "Mini integral"],
      ["Applications", "Compact indoor fixtures and integrated luminaires"],
      ["Protection", "SCP / OVP / OPP depending on model"]
    ],
    image: assets.ledDrivers
  },
  PD: {
    group: "LED Drivers",
    output: "Programmable Constant Current",
    features: [
      "Dual-output and tunable-white capable architecture",
      "DALI-2, DT8, and advanced dimming configurations",
      "Programmable current, dimming curve, fade behavior, and protection settings",
      "Built for professional-grade color tuning and specification work"
    ],
    specs: [
      ["Input", "120-277 VAC"],
      ["Controls", "DALI-2 / DT8 / programmable options"],
      ["Applications", "Tunable white, linear, commercial, and architectural systems"],
      ["Programming", "Unified LUMIGEAR programming workflow"]
    ],
    image: assets.pd
  },
  ES: {
    group: "LED Drivers",
    output: "Constant Current",
    features: [
      "Efficient constant-current platform for commercial luminaires",
      "0-10V dimming options with programmable variants",
      "Designed for linear, panel, and architectural fixtures",
      "Balanced performance, reliability, and integration flexibility"
    ],
    specs: [
      ["Input", "120-277 VAC"],
      ["Dimming", "0-10V and programmable variants"],
      ["Applications", "Linear lights, panels, troffers, and commercial fixtures"],
      ["Efficiency", "High-efficiency driver platform"]
    ],
    image: assets.es
  },
  CV: {
    group: "LED Drivers",
    output: "Constant Voltage",
    features: [
      "Constant-voltage output for strips, signage, and low-voltage systems",
      "0.1% dimming options on selected models",
      "Indoor, outdoor, junction box, and waterproof form factors",
      "Protection design for demanding field environments"
    ],
    specs: [
      ["Input", "120-277 VAC or extended ranges depending on model"],
      ["Output", "12V / 24V / 36V / 48V options by model"],
      ["Dimming", "0-10V, TRIAC, DALI, or non-dimming options"],
      ["Applications", "LED strips, signage, facade, landscape, and backlighting"]
    ],
    image: assets.cv
  },
  CONTROL: {
    group: "Lighting Control",
    output: "Control",
    features: [
      "Project-based lighting control for commercial and architectural scenes",
      "Works alongside driver platforms and low-voltage control networks",
      "Designed for intuitive commissioning and reliable field operation",
      "Supports connected lighting workflows and system integration"
    ],
    specs: [
      ["Category", "Lighting control"],
      ["Applications", "Scenes, dimming zones, sensor logic, and DMX systems"],
      ["Use", "Commercial, hospitality, office, and architectural projects"],
      ["Support", "Specification and integration support available"]
    ],
    image: assets.controls
  },
  ACCESSORY: {
    group: "Accessories",
    output: "Programming Accessory",
    features: [
      "Supports the unified LUMIGEAR driver programming workflow",
      "Useful for samples, production setup, and field configuration",
      "Compact accessory hardware for repeatable commissioning",
      "Designed to reduce manual setup time"
    ],
    specs: [
      ["Category", "Accessories"],
      ["Use", "Programming, configuration, and commissioning"],
      ["Compatibility", "Selected LUMIGEAR programmable driver families"],
      ["Support", "Manuals and access details available from support"]
    ],
    image: assets.allProducts
  }
};

function makeProduct(input) {
  const family = familyCopy[input.family] || familyCopy.CV;
  return {
    group: family.group,
    output: family.output,
    type: family.output,
    features: family.features,
    specs: family.specs,
    image: family.image,
    tags: [],
    ...input,
    description:
      input.description ||
      `${input.title} is part of the LUMIGEAR ${input.series || input.family} platform, built for professional LED lighting projects that need reliable dimming, efficient power conversion, and clear technical support.`
  };
}

export const products = [
  makeProduct({
    slug: "cvp-a1-96w",
    title: "CVP-A1-60W|96W",
    family: "CV",
    series: "CV",
    tags: ["Constant Voltage", "Pocket Drivers", "0.1% dimming"],
    lastmod: "2026-05-13"
  }),
  makeProduct({
    slug: "afi-v1-24w",
    title: "AFI-V1-24W",
    family: "AFI",
    series: "AFI",
    output: "Constant Voltage",
    tags: ["Integral Drivers", "Constant Voltage", "Non-Dimming"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "cvw-a1-96w",
    title: "CVW-A1-60W|96W",
    family: "CV",
    series: "CV",
    tags: ["Constant Voltage", "IP66", "0.1% dimming"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "cvj-a1-96w192w288w",
    title: "CVJ-A1-96W|192W|288W",
    family: "CV",
    series: "CV",
    tags: ["Constant Voltage", "with Junction Box", "High Power"],
    lastmod: "2026-05-13"
  }),
  makeProduct({
    slug: "cvl-b1-96w",
    title: "CVL-B1-60W|96W",
    family: "CV",
    series: "CV",
    tags: ["Constant Voltage", "Linear", "0.1% dimming"],
    description:
      "CVL-B1 is a linear constant-voltage driver platform with 0-10V dimming, Class 2/Class P design intent, and protection features for LED strip and low-voltage systems.",
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "afs-a1-30w50w80w",
    title: "AFS-A1-30W|50W|80W",
    family: "AFS",
    series: "AFS",
    tags: ["Pencil Drivers", "Programmable", "1% Dimming"],
    lastmod: "2026-05-13"
  }),
  makeProduct({
    slug: "afp-b1-12w25w40w",
    title: "AFP-B1-12W|25W|40W",
    family: "AFP",
    series: "AFP",
    tags: ["Pocket Drivers", "Programmable", "1% Dimming"],
    lastmod: "2026-06-03"
  }),
  makeProduct({
    slug: "afp-c1-12w20w36w",
    title: "AFP-C1-12W|20W|36W",
    family: "AFP",
    series: "AFP",
    tags: ["Pocket Drivers", "Programmable", "1% Dimming"],
    lastmod: "2026-06-04"
  }),
  makeProduct({
    slug: "afp-d1-12w",
    title: "AFP-D1-12W",
    family: "AFP",
    series: "AFP",
    image: assets.afpD1,
    tags: ["Pocket Drivers", "Programmable", "Triac", "0-10V"],
    description:
      "AFP-D1-12W is an ultra-compact architectural driver with programmable output current, phase-cut plus isolated 0-10V dimming, and true 1% low-end control.",
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "pdc-a1-25w40w55w",
    title: "PDC-A1-25W|40W|55W",
    family: "PD",
    series: "PD",
    tags: ["Programmable", "Compact", "DALI"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "pdl-c1-30w50w85w",
    title: "PDL-C1-30W|50W|85W",
    family: "PD",
    series: "PD",
    tags: ["Programmable", "DALI-2", "DT8"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "esc-a1-25w40w55w",
    title: "ESC-A1-25W|40W|55W",
    family: "ES",
    series: "ES",
    tags: ["Constant current", "0-10V", "Compact"],
    lastmod: "2026-05-25"
  }),
  makeProduct({
    slug: "30w50w85w96w",
    title: "ESL-A1-30W|50W|85W|96W",
    family: "ES",
    series: "ES",
    tags: ["Linear", "Constant current", "Programmable"],
    lastmod: "2026-05-13"
  }),
  makeProduct({
    slug: "controllers",
    title: "Controllers",
    family: "CONTROL",
    series: "Control",
    type: "Control",
    tags: ["Control", "DALI", "DMX"],
    lastmod: "2026-01-06"
  }),
  makeProduct({
    slug: "scene-switch",
    title: "Scene Switch",
    family: "CONTROL",
    series: "Control",
    type: "Scene Switch",
    tags: ["Scene Switch", "Keypad", "Lighting Control"],
    lastmod: "2026-03-31"
  }),
  makeProduct({
    slug: "esc-b1-25w40w55w",
    title: "ESC-B1-25W|40W|55W",
    family: "ES",
    series: "ES",
    tags: ["Constant current", "Compact", "0-10V"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "programming-cables",
    title: "Programming Cables",
    family: "ACCESSORY",
    series: "Accessories",
    group: "Accessories",
    type: "Accessory",
    tags: ["Accessories", "Programming"],
    lastmod: "2026-01-06"
  }),
  makeProduct({
    slug: "programming-interface",
    title: "Programming Interface",
    family: "ACCESSORY",
    series: "Accessories",
    group: "Accessories",
    type: "Accessory",
    tags: ["Accessories", "Programming"],
    lastmod: "2026-01-06"
  }),
  makeProduct({
    slug: "afi-a1-10w20w",
    title: "AFI-A1-10W|20W",
    family: "AFI",
    series: "AFI",
    tags: ["Integral Drivers", "Triac", "1% Dimming"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "afp-b1e-12w24w36w",
    title: "AFP-B1E-12W|24W|36W",
    family: "AFP",
    series: "AFP",
    tags: ["Pocket Drivers", "Programmable", "1% Dimming"],
    lastmod: "2026-05-27"
  }),
  makeProduct({
    slug: "afp-a1-15w30w",
    title: "AFP-A1-15W|30W",
    family: "AFP",
    series: "AFP",
    tags: ["Pocket Drivers", "Programmable", "Compact"],
    lastmod: "2026-05-14"
  }),
  makeProduct({
    slug: "pickleball-paddle",
    title: "LUMIGEAR Plaid Pickleball Paddle",
    family: "ACCESSORY",
    series: "Brand",
    group: "Accessories",
    type: "Accessory",
    tags: ["Brand", "Accessory"],
    description:
      "A branded LUMIGEAR accessory item used for events, partners, and customer engagement.",
    lastmod: "2026-01-22"
  }),
  makeProduct({
    slug: "dmx-decoder",
    title: "DMX Decoder",
    family: "CONTROL",
    series: "Control",
    type: "Control",
    tags: ["DMX", "RDM", "Lighting Control"],
    lastmod: "2026-04-22"
  }),
  makeProduct({
    slug: "sensor",
    title: "Sensor",
    family: "CONTROL",
    series: "Control",
    type: "Control",
    tags: ["Sensor", "Lighting Control"],
    lastmod: "2026-03-24"
  }),
  makeProduct({
    slug: "esl-a1e-30w50w",
    title: "ESL-A1E-30W|50W",
    family: "ES",
    series: "ES",
    image: assets.eslA1e,
    tags: ["Constant current", "Programmable", "0-10V"],
    description:
      "ESL-A1E-30W|50W is an Essence driver platform for modern luminaires, balancing efficient constant-current output, dimming flexibility, and a compact integration profile.",
    lastmod: "2026-06-01"
  })
];

export const productsBySlug = Object.fromEntries(
  products.map((product) => [product.slug, product])
);

export function getCategoryBySlug(slug) {
  const value = Array.isArray(slug) ? slug.join("/") : slug;
  return productCategoryPages.find((category) => category.slug === value);
}

export function getProductsForCategory(category) {
  if (!category) return products;
  return products.filter(category.matcher);
}

export function getPrimaryCategoryForProduct(product) {
  if (!product) return null;

  const priority = [
    "architectural-pencil-drivers",
    "architectural-pocket-drivers",
    "architectural-integral-drivers",
    "constant-voltage-drivers",
    "premium-drivers",
    "essence",
    "lighgting-control/sceneswitch-dimmerswitch-keypad",
    "lighgting-control/controllers-control",
    "lighgting-control",
    "accessories",
    "drivers",
    "all-products"
  ];

  return priority
    .map((slug) => productCategoryPages.find((category) => category.slug === slug))
    .find((category) => category?.matcher(product)) || null;
}

export const featuredTags = [
  "0.1% dimming",
  "1% Dimming",
  "Constant current",
  "Constant Voltage",
  "DIP-Switch",
  "Integral Drivers",
  "IP66",
  "Pencil Drivers",
  "Pocket Drivers",
  "Programmable",
  "with Junction Box"
];

export const newsPosts = [
  {
    slug: "small-form-factor-drivers-afp",
    title: "Small Form Factor Drivers - AFP",
    date: "2026-01-19",
    image: assets.ledDrivers,
    excerpt:
      "A compact AFP pocket-driver overview for architectural luminaires where mechanical room is limited and stable dimming still matters.",
    sections: [
      {
        title: "Overview",
        body:
          "AFP pocket drivers are compact constant-current LED drivers for architectural luminaires. They are built for stable dimming, programmable current, and dependable thermal behavior in tight fixture envelopes."
      },
      {
        title: "Dimming And Control",
        body:
          "The platform supports multi-mode dimming, true low-end control, dim-to-off behavior, and programming options that help OEM teams reduce driver SKU complexity."
      },
      {
        title: "Regional Support",
        body:
          "The series is positioned for North American architectural lighting projects with local sales support, distributor access, and engineering guidance for samples and specifications."
      }
    ]
  },
  {
    slug: "a-complete-led-driver-solution-for-modern-luminaires",
    title: "A Complete LED Driver Solution for Modern Luminaires",
    date: "2026-01-01",
    image: assets.allProducts,
    excerpt:
      "A portfolio-level look at LUMIGEAR driver families for architectural and commercial lighting, spanning compact CC drivers, tunable-white platforms, and CV solutions.",
    sections: [
      {
        title: "One Driver Ecosystem",
        body:
          "The portfolio covers constant-current and constant-voltage platforms from compact pocket drivers to linear, junction box, waterproof, and programmable families."
      },
      {
        title: "Programming Workflow",
        body:
          "A unified programming approach helps teams configure output current, dimming curves, fade profiles, and protection behavior across supported LUMIGEAR models."
      },
      {
        title: "Availability",
        body:
          "Products are supported for North American architectural projects through regional coordination, local logistics, and authorized distribution partners."
      }
    ]
  }
];

export const newsBySlug = Object.fromEntries(
  newsPosts.map((post) => [post.slug, post])
);

export const staticPages = [
  {
    path: "/",
    title: "LUMIGEAR",
    description: site.description,
    lastmod: "2026-06-01"
  },
  {
    path: "/about-us/",
    title: "About Us",
    description:
      "Learn about LUMIGEAR engineering, manufacturing support, certifications, and lighting technology programs.",
    lastmod: "2026-06-06"
  },
  {
    path: "/contact-us/",
    title: "Contact",
    description:
      "Contact LUMIGEAR for LED driver samples, technical support, authorized distribution, and OEM lighting project coordination.",
    lastmod: "2026-03-01"
  },
  {
    path: "/products/",
    title: "Products",
    description:
      "Browse LUMIGEAR LED drivers, lighting controls, accessories, programming interfaces, and product families.",
    lastmod: "2025-08-21"
  },
  {
    path: "/support/",
    title: "Support",
    description:
      "Find LUMIGEAR software, manuals, hardware guides, downloads, and FAQs for LED drivers and lighting controls.",
    lastmod: "2026-06-03"
  },
  {
    path: "/news/",
    title: "News",
    description: "Product updates, driver guides, and LUMIGEAR lighting technology news.",
    lastmod: "2025-07-15"
  },
  {
    path: "/cart-2-2/",
    title: "Cart",
    description: "A lightweight catalog request page for product samples and project inquiries.",
    lastmod: "2025-10-23"
  },
  {
    path: "/aoolication/",
    title: "Application",
    description:
      "Application ideas for architectural, commercial, hospitality, residential, and connected lighting systems.",
    lastmod: "2025-07-15"
  },
  {
    path: "/solutions/",
    title: "Solutions",
    description:
      "Lighting driver and control solutions for OEMs, designers, distributors, and project teams.",
    lastmod: "2025-07-28"
  },
  {
    path: "/programmable-drivers/",
    title: "Programmable Drivers",
    description:
      "Programmable LED driver capabilities for output current, dimming curves, tunable white, fade behavior, and production setup.",
    lastmod: "2025-07-30"
  }
];

export function getAllSitemapEntries() {
  const staticEntries = staticPages.map((page) => ({
    url: page.path,
    lastModified: page.lastmod
  }));
  const productEntries = products.map((product) => ({
    url: `/product/${product.slug}/`,
    lastModified: product.lastmod
  }));
  const categoryEntries = productCategoryPages.map((category) => ({
    url: `/product-category/${category.slug}/`,
    lastModified: "2026-06-03"
  }));
  const newsEntries = newsPosts.map((post) => ({
    url: `/${post.slug}/`,
    lastModified: post.date
  }));

  return [...staticEntries, ...productEntries, ...categoryEntries, ...newsEntries];
}
