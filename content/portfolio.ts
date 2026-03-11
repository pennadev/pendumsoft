export type PortfolioFact = {
  label: string;
  value: string;
};

export type PortfolioSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type PortfolioProject = {
  slug: string;
  name: string;
  client: string;
  sector: string;
  summary: string;
  excerpt: string;
  liveUrl: string;
  desktopImage: string;
  desktopAlt: string;
  mobileImage: string;
  mobileAlt: string;
  tags: string[];
  facts: PortfolioFact[];
  sections: PortfolioSection[];
};

export const portfolioCopy = {
  observedOn: "Public captures taken on March 9, 2026.",
  homeIntro: {
    title: "Selected work",
    description:
      "Three live projects currently anchor the portfolio. Each one is shown on desktop and mobile.",
    cta: {
      label: "Open case studies",
      href: "/engine",
    },
  },
  engineIntro: {
    title: "Real projects, not placeholders.",
    description:
      "Each case study is based on the live public product and paired screenshots from desktop and mobile.",
  },
} as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "gmalaga",
    name: "GMALAGA",
    client: "GMALAGA D&A",
    sector: "Logistics and transport",
    summary:
      "A logistics website built to turn urgent transport needs into a fast quote or call.",
    excerpt:
      "Service clarity for transport, delivery, and assembly across desktop and mobile.",
    liveUrl: "https://www.gmalaga.com/",
    desktopImage: "/portfolio/gmalaga-desktop.jpg",
    desktopAlt: "Desktop capture of the GMALAGA website.",
    mobileImage: "/portfolio/gmalaga-mobile.jpg",
    mobileAlt: "Mobile capture of the GMALAGA website.",
    tags: ["Transport", "Lead capture"],
    facts: [
      {
        label: "Service model",
        value: "Transport, delivery, assembly",
      },
      {
        label: "Coverage",
        value: "Malaga, Costa del Sol, Andalucia",
      },
      {
        label: "Primary actions",
        value: "Quote, phone, WhatsApp",
      },
    ],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "The site has to explain several service lines without slowing the visitor down. Route coverage, service types, and direct contact paths are kept close together so users can self-qualify quickly.",
        ],
        bullets: [
          "Express and standard delivery are separated clearly",
          "Assembly appears as part of the main offer",
          "Contact paths stay visible throughout the flow",
        ],
      },
      {
        title: "Desktop and mobile",
        paragraphs: [
          "Mobile is built for urgency: identify the service, confirm the area, and contact the business. Desktop expands the route detail and supporting context without changing the main conversion path.",
        ],
      },
    ],
  },
  {
    slug: "dam-azafatas",
    name: "DAM Azafatas y Eventos",
    client: "DAM Azafatas y Eventos",
    sector: "Event staffing and production",
    summary:
      "An event services site that balances premium presentation with a broad service offer.",
    excerpt:
      "Event staffing, production, and training presented through a clearer premium hierarchy.",
    liveUrl: "https://www.damazafatas.es/",
    desktopImage: "/portfolio/damazafatas-desktop.jpg",
    desktopAlt: "Desktop capture of the DAM Azafatas y Eventos website.",
    mobileImage: "/portfolio/damazafatas-mobile.jpg",
    mobileAlt: "Mobile capture of the DAM Azafatas y Eventos website.",
    tags: ["Events", "Brand system"],
    facts: [
      {
        label: "Service model",
        value: "Production, staffing, training",
      },
      {
        label: "Coverage",
        value: "Spain, Portugal, Romania",
      },
      {
        label: "Primary actions",
        value: "Quote, services, portfolio",
      },
    ],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "The live site needs to feel premium while still explaining a wide catalogue of services. The structure uses strong hierarchy and repeated calls to action to keep the offer broad but readable.",
        ],
        bullets: [
          "Event organization is given clear priority",
          "Proof modules support the sales narrative",
          "Training has its own path instead of being buried",
        ],
      },
      {
        title: "Desktop and mobile",
        paragraphs: [
          "Desktop carries more of the brand atmosphere and image rhythm. Mobile keeps the same offer intact, but tightens the path around services, proof, and quote actions.",
        ],
      },
    ],
  },
  {
    slug: "autovancar",
    name: "AutoVanCar",
    client: "AutoVanCar",
    sector: "Self-service mobility",
    summary:
      "A rental product focused on trust, pricing clarity, and mobile-led usage.",
    excerpt:
      "Booking, verification, pickup, and return explained as one product flow.",
    liveUrl: "https://demo.autovancar.com/en",
    desktopImage: "/portfolio/autovancar-desktop.jpg",
    desktopAlt: "Desktop capture of the AutoVanCar website.",
    mobileImage: "/portfolio/autovancar-mobile.jpg",
    mobileAlt: "Mobile capture of the AutoVanCar website.",
    tags: ["Mobility", "Product UX"],
    facts: [
      {
        label: "Service model",
        value: "All-inclusive self-service rental",
      },
      {
        label: "Core flow",
        value: "Search, verify, unlock, return",
      },
      {
        label: "Trust layer",
        value: "Pricing, insurance, support",
      },
    ],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "The product has to remove doubt quickly. The public site addresses pricing, insurance, verification, and keyless access early so visitors can understand the model before they commit.",
        ],
        bullets: [
          "Final price is explained upfront",
          "Verification is part of the product flow",
          "Pickup and return are tied to the phone experience",
        ],
      },
      {
        title: "Desktop and mobile",
        paragraphs: [
          "Mobile matters more than layout alone because the service itself depends on the phone. Desktop supports first-time trust building, while mobile is closer to the real usage context.",
        ],
      },
    ],
  },
];

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}
