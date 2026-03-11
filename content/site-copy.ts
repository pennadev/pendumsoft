export type Cta = {
  label: string;
  href: string;
};

export type MetadataEntry = {
  title: string;
  description: string;
};

export type Hero = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
};

export type Intro = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export type Card = {
  code?: string;
  title: string;
  description: string;
  bullets?: string[];
};

export type TimelineStep = {
  step: string;
  title: string;
  description: string;
};

export type QuestionAnswer = {
  question: string;
  answer: string;
};

export const siteCopy = {
  site: {
    name: "Pendumsoft",
    tagline: "Systems for companies that have outgrown duct-tape operations.",
    defaultTitle: "Pendumsoft | Software Systems for Operationally Complex Teams",
    defaultDescription:
      "Pendumsoft helps service, logistics, and commercial teams replace fragile workflows with reliable web, mobile, and operational systems.",
    navigation: [
      { label: "Work", href: "/engine" },
      { label: "Capabilities", href: "/#capabilities" },
      { label: "Approach", href: "/#approach" },
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#contact" },
    ],
    footer:
      "Pendumsoft is based in Malaga, Spain and builds web, mobile, and operational systems for teams that need cleaner delivery and less operational drag.",
  },
  home: {
    metadata: {
      title: "Pendumsoft | Software Systems for Operationally Complex Teams",
      description:
        "Pendumsoft helps service, logistics, and commercial teams replace fragile workflows with reliable software systems and direct technical judgment.",
    },
    hero: {
      title: "Software systems for companies that have outgrown duct-tape operations.",
      description:
        "Pendumsoft helps service, logistics, and commercial teams replace fragile workflows with reliable web, mobile, and internal systems.",
      primaryCta: {
        label: "See Selected Work",
        href: "/engine",
      },
      secondaryCta: {
        label: "Discuss a Project",
        href: "/#contact",
      },
    },
    proofPoints: [
      {
        title: "Based in Malaga",
        description: "Small-firm access with direct delivery accountability.",
      },
      {
        title: "Web, mobile, and operations tooling",
        description: "Customer-facing products and the systems behind them.",
      },
      {
        title: "Senior-level technical judgment",
        description: "Clear decisions without agency layers or handoffs.",
      },
    ],
    featuredProject: {
      title: "Featured build",
      description:
        "A logistics site designed to turn urgent transport demand into faster calls, quotes, and clearer routing decisions.",
      cta: {
        label: "Open Case Study",
        href: "/engine/gmalaga",
      },
    },
    trustStrip: {
      title: "Why clients bring Pendumsoft in",
      items: [
        "They need clarity before budget gets wasted.",
        "They need direct technical judgment, not account-management layers.",
        "They need systems that survive real business use.",
      ],
    },
    capabilities: {
      title: "Where the work usually starts",
      description:
        "The common thread is operational friction: unclear delivery, manual workarounds, or commercial systems that stop short of the real process.",
    },
    capabilityHighlights: [
      {
        title: "When delivery is blocked by technical ambiguity",
        description:
          "Clarify the system shape, integration risk, and delivery order before implementation compounds avoidable mistakes.",
      },
      {
        title: "When operations rely on manual workarounds",
        description:
          "Replace spreadsheet glue, repeated handoffs, and brittle admin routines with tools that fit the actual work.",
      },
      {
        title: "When commercial teams need cleaner digital handoffs",
        description:
          "Connect landing flows, lead capture, reporting, and internal follow-through so demand does not disappear between teams.",
      },
      {
        title: "When an existing product needs structure, not a rewrite",
        description:
          "Stabilize a product, simplify decision-making, and improve the system around it without restarting from zero.",
      },
    ],
    selectedWork: {
      title: "Selected work",
      description:
        "Live public projects shown through the product itself, not speculative mockups.",
      cta: {
        label: "Browse All Case Studies",
        href: "/engine",
      },
    },
    approach: {
      title: "How the work is usually handled",
      description:
        "The process stays small on purpose: get the situation clear, define the right workstream, then ship with enough structure that the system still makes sense later.",
      steps: [
        {
          step: "01",
          title: "Get the real problem on the table",
          description:
            "Start with the blockers, the current system, and the business pressure around it, not a padded scope document.",
        },
        {
          step: "02",
          title: "Define the safest useful path",
          description:
            "Choose the architecture, sequencing, and implementation shape that solves the problem without adding unnecessary complexity.",
        },
        {
          step: "03",
          title: "Deliver with direct technical ownership",
          description:
            "Keep decisions close to the build so the final system matches the brief, the workflow, and the people using it.",
        },
      ],
    },
    about: {
      title: "A small technical firm, not an agency funnel.",
      paragraphs: [
        "Pendumsoft is built for companies that need experienced technical judgment without the drag of layered account management. The work spans public-facing products, internal tooling, and the operational systems that sit between sales and delivery.",
        "The advantage is not scale. It is clarity, directness, and a bias toward systems that hold up under normal business pressure.",
      ],
    },
    contact: {
      title: "Have a live project or a messy system?",
      description:
        "Send the objective, the current blockers, and the target outcome. If the situation is still vague, that is workable. The first reply should clarify the next sensible step, not force a sales process.",
      primaryCta: {
        label: "Open the Brief Template",
        href: "/initiate#brief-template",
      },
      secondaryCta: {
        label: "Review the Alliance Model",
        href: "/alliance",
      },
    },
  },
  services: {
    metadata: {
      title: "Services | Pendumsoft",
      description:
        "Software architecture, digital transformation, strategic consulting, and marketing systems for companies that need clearer technical execution.",
    },
    hero: {
      eyebrow: "Services",
      title: "Clear technical support across architecture, build, and systems work.",
      description:
        "We help companies scope, build, and improve the software that supports products, operations, and commercial delivery.",
      primaryCta: {
        label: "Start a project brief",
        href: "/initiate#brief-template",
      },
    },
    intro: {
      title: "Service areas",
    },
    serviceAreas: [
      {
        title: "Software Architecture",
        description:
          "For teams that need a stable technical foundation before build work accelerates.",
        bullets: [
          "Technical discovery and requirements framing",
          "System and integration design",
          "Delivery structure and decision support",
        ],
      },
      {
        title: "Digital Transformation",
        description:
          "For organizations improving the way people, tools, and workflows fit together.",
        bullets: [
          "Workflow mapping and process redesign",
          "Internal tool scoping",
          "Automation and reporting opportunities",
        ],
      },
      {
        title: "Strategic Consulting",
        description:
          "For projects that need experienced technical judgment before time or budget is committed.",
        bullets: [
          "Scope and sequencing review",
          "Vendor and platform evaluation",
          "Risk assessment before implementation",
        ],
      },
      {
        title: "Marketing Systems",
        description:
          "For commercial teams that need cleaner digital handoffs and better visibility.",
        bullets: [
          "Landing and lead-capture architecture",
          "Tracking and attribution foundations",
          "Reporting logic for stakeholders",
        ],
      },
    ],
    engagementModels: {
      title: "How we usually work",
      items: [
        {
          title: "Review",
          description:
            "A focused assessment of the current setup, the risks, and the most likely next move.",
        },
        {
          title: "Delivery",
          description:
            "Scoped implementation for companies that need architecture and execution handled together.",
        },
        {
          title: "Ongoing support",
          description:
            "Technical oversight for teams that need continuity after the initial build or review.",
        },
      ],
    },
    finalCta: {
      title: "If the problem is still vague, that is a workable starting point.",
      description:
        "A short brief is enough to identify the likely workstream and the right first conversation.",
      primaryCta: {
        label: "Open the brief template",
        href: "/initiate#brief-template",
      },
    },
  },
  engine: {
    metadata: {
      title: "Work | Pendumsoft",
      description:
        "Selected case studies from live public projects across logistics, events, and mobility.",
    },
    hero: {
      eyebrow: "Work",
      title: "Selected projects.",
      description:
        "Live public work presented through the product itself, with desktop and mobile shown together.",
      primaryCta: {
        label: "Start a project brief",
        href: "/initiate#brief-template",
      },
    },
    finalCta: {
      title: "Need a similar build?",
      description:
        "Start with the product, process, or commercial problem. We can scope the right workstream from there.",
      primaryCta: {
        label: "Open the brief template",
        href: "/initiate#brief-template",
      },
    },
  },
  alliance: {
    metadata: {
      title: "Alliance | Pendumsoft",
      description:
        "The operating model between DAM Business and Pendumsoft for projects that need both commercial clarity and technical delivery.",
    },
    hero: {
      eyebrow: "Alliance",
      title: "A direct link between commercial strategy and technical delivery.",
      description:
        "DAM Business leads the business-facing relationship. Pendumsoft leads architecture, engineering, and execution.",
      primaryCta: {
        label: "Start a project brief",
        href: "/initiate#brief-template",
      },
    },
    overview: {
      title: "Why it works",
      paragraphs: [
        "Some projects need stronger business framing. Others need stronger technical control. This model keeps both in the room without blurring ownership.",
      ],
    },
    operatingModel: {
      title: "Who leads what",
      items: [
        {
          title: "DAM Business",
          description:
            "Commercial context, stakeholder alignment, and business-facing coordination.",
        },
        {
          title: "Pendumsoft",
          description:
            "Architecture, engineering decisions, and delivery accountability.",
        },
        {
          title: "Shared planning",
          description:
            "Scope, priorities, and next steps reviewed together when both sides matter.",
        },
      ],
    },
    localContext: {
      title: "Based in Malaga",
      paragraphs: [
        "The working style is direct, selective, and practical. The goal is to solve the real requirement without adding theatre around it.",
      ],
    },
    finalCta: {
      title: "If the project spans brand, growth, and software, start here.",
      description:
        "A short brief is enough to decide who should lead the first conversation and what the next step should be.",
      primaryCta: {
        label: "Open the brief template",
        href: "/initiate#brief-template",
      },
    },
  },
  initiate: {
    metadata: {
      title: "Initiate | Pendumsoft",
      description:
        "A concise brief template for starting a project with Pendumsoft.",
    },
    hero: {
      eyebrow: "Initiate",
      title: "Start with the brief.",
      description:
        "The first message should cover the objective, what exists today, and what is blocking progress.",
      primaryCta: {
        label: "Review the brief template",
        href: "#brief-template",
      },
    },
    briefTemplate: {
      title: "What to send",
      items: [
        {
          title: "Objective",
          description:
            "What needs to change, improve, or get built, and why it matters now.",
        },
        {
          title: "Current setup",
          description:
            "What exists today and where confidence in the current system is low.",
        },
        {
          title: "Systems involved",
          description:
            "Products, vendors, internal tools, or teams already tied to the problem.",
        },
        {
          title: "Timeline",
          description:
            "Important dates, budget realities, and who needs to approve the next move.",
        },
      ],
    },
    engagementTypes: {
      title: "Typical starting points",
      items: [
        {
          title: "Architecture review",
          description:
            "For teams that need a clear read on structure, risk, and next decisions.",
        },
        {
          title: "Project scoping",
          description:
            "For work that needs a sharper implementation path before build starts.",
        },
        {
          title: "Delivery support",
          description:
            "For projects already moving that need stronger engineering structure.",
        },
        {
          title: "Strategic consultation",
          description:
            "For decision-makers reviewing platforms, vendors, or transformation plans.",
        },
      ],
    },
  },
} as const;
