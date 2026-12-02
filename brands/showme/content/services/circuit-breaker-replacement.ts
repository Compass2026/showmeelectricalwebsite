import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * CIRCUIT BREAKER REPAIR & REPLACEMENT — individual service page.
 *
 * Taxonomy entry #4 (residential), page plan §3. Built by the Compass CRM
 * worker for the December 2026 website updates, on the pattern of the
 * electrical-panel-upgrades page.
 *
 * PROVENANCE — every sentence derives from copy already approved on the
 * residential hub (content/services/residential.ts: the circuit-breaker,
 * panel-upgrade and repair items, and the "breaker keeps tripping" FAQ) and
 * from the client's own published post "Top 5 Signs Your Home Needs
 * Electrical Rewiring". Trust facts and process steps are the shared sets.
 *
 * DELIBERATELY ABSENT — not sourced, so not stated: prices, how long a
 * breaker lasts, how long a replacement takes, breaker brands or types,
 * arc-fault requirements, permit specifics, and any breaker photograph (the
 * client's library has none; the hero reuses the rough-in photo already
 * used on the panel page, with an alt text that describes the frame).
 */
export const circuitBreakerReplacement: ServicePageContent = {
  slug: "circuit-breaker-replacement",
  path: "/services/residential/circuit-breaker-replacement",
  parent: "/services/residential",

  seo: {
    title: "Circuit Breaker Replacement St. Louis | Show Me Electrical",
    description:
      "Circuit breaker repair and replacement in St. Louis: we find out whether it's the breaker, the circuit or the load, then fix the cause. Free consultation.",
    keyword: "circuit breaker replacement st louis",
    supporting: [
      "circuit breaker repair st louis",
      "why does my circuit breaker keep tripping",
    ],
    image: "/photos/roughin-wall.webp",
  },

  schema: {
    name: "Circuit Breaker Repair & Replacement",
    serviceType: "Circuit breaker replacement",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Residential Electrical", href: "/services/residential" },
    { label: "Circuit Breaker Replacement" },
  ],

  directory: {
    title: "Circuit Breaker Repair & Replacement",
    summary:
      "A breaker that trips over and over, won't reset or is warm to the touch: the cause found first, and the failing part replaced rather than the whole panel when that's the right call.",
  },

  hero: {
    eyebrow: "Residential · Circuit breakers",
    headline: "Circuit Breaker Repair & Replacement in St. Louis, MO",
    intro:
      "One breaker trips over and over, won't reset, or is warm to the touch. A breaker that trips once in a while is doing its job; one that trips regularly points to an overloaded circuit, faulty wiring or a failing breaker. Show Me Electrical works out which it is and fixes the cause — replacing the failing part rather than the whole panel when that's the right call.",
    image: {
      src: "/photos/roughin-wall.webp",
      alt: "Electrical boxes set in metal-stud framing beneath a suspended ceiling grid, before drywall",
    },
  },

  services: {
    eyebrow: "What we look at",
    heading: "Why a breaker keeps tripping — and what we do about it",
    intro:
      "Three common causes, one rule: we diagnose before we replace anything, and we'll tell you straight what the problem is.",
    items: [
      {
        name: "A failing breaker",
        problem:
          "One breaker trips over and over, won't reset, or is warm to the touch — but the rest of the panel behaves.",
        solution:
          "We confirm it's the breaker and not the circuit behind it, then replace the failing part rather than the whole panel.",
      },
      {
        name: "An overloaded circuit",
        problem:
          "The breaker trips when the microwave and a space heater run together, or when several devices are used at once.",
        solution:
          "We find out what's on the circuit and whether the load or the circuit is the problem, and recommend the right fix — which may be a new circuit rather than a new breaker.",
      },
      {
        name: "Faulty or outdated wiring",
        problem:
          "Tripping alongside flickering or dimming lights, a burning smell, or buzzing from outlets and switches.",
        solution:
          "Those are signs of a wiring problem, not a breaker problem. We inspect the circuit and, where it's needed, repair or rewire it so it stays fixed.",
        href: "/services/residential/home-rewiring",
      },
      {
        name: "A panel that can't keep up",
        problem:
          "Breakers across the panel trip under everyday loads, or the panel is an older model or a fuse box.",
        solution:
          "When the panel itself is undersized or worn, a modern breaker panel sized for today's loads is the right work.",
        href: "/services/residential/electrical-panel-upgrades",
      },
    ],
  },

  trust: {
    eyebrow: "Why us",
    heading: "Who does the work, and what backs it",
    points: trustPoints,
  },

  process: {
    eyebrow: "Our process",
    heading: "How a breaker repair runs",
    intro:
      "Three steps, from the first free consultation to the moment the power comes back on.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about circuit breakers",
    intro:
      "Straight answers, based on what the company actually does. If yours isn't here, call — a free consultation is the fastest way to a real answer.",
    items: [
      {
        q: "Why does my circuit breaker keep tripping?",
        a: "A breaker that trips once in a while is doing its job. One that trips regularly points to an overloaded circuit, faulty wiring or a failing breaker, and ignoring it risks overheating. We diagnose the cause and fix that, rather than just resetting it.",
      },
      {
        q: "Do I need a new panel, or just a new breaker?",
        a: "Often just the breaker. When one breaker misbehaves and the rest of the panel is fine, we replace the failing part rather than the whole panel. When the panel itself is undersized, worn or a fuse box, a panel upgrade is the right work — and we'll say which it is.",
      },
      {
        q: "Is a warm breaker a problem?",
        a: "A breaker that is warm to the touch, or one that won't reset, is worth having looked at. It's one of the signs we check for when we work out whether the breaker, the circuit or what's plugged into it is the cause.",
      },
      {
        q: "Do you charge for a consultation or estimate?",
        a: "No. Every job starts with a free consultation. We review the project, answer your questions and give you a clear scope before any work starts — no strings attached.",
      },
      {
        q: "Are you licensed and insured for residential work?",
        a: "Yes — Show Me Electrical is fully licensed, insured and bonded to handle residential, commercial and industrial electrical projects, so the work is safe, code-compliant and backed by proper certifications and liability coverage.",
      },
      {
        q: "Which areas do you serve?",
        a: "Homes across the Greater St. Louis area — St. Louis City and St. Louis County, plus St. Charles, Jefferson, Franklin, Warren and Lincoln Counties, and Edwardsville and Belleville in Illinois. Not sure you're in range? Call and we'll tell you straight.",
      },
    ],
  },

  related: {
    heading: "Related",
    links: [
      {
        label: "Electrical panel upgrades",
        href: "/services/residential/electrical-panel-upgrades",
        description: "When the panel, not the breaker, is the problem.",
      },
      {
        label: "All residential services",
        href: "/services/residential",
        description: "The thirteen residential services, the problems they solve and the questions homeowners ask.",
      },
      {
        label: "Get a free quote",
        href: "/contact",
        description: "Call, email or send project details — we'll get you on the schedule.",
      },
      {
        label: "Service area",
        href: "/service-area",
        description: "St. Louis City and County, the surrounding counties, and two Illinois communities.",
      },
    ],
  },

  cta: {
    heading: "Breaker won't stay on?",
    body: "Free consultation, straight answers and a clear scope before any work starts. Call, or send us the details and we'll get you on the schedule.",
  },

  sections: ["hero", "services", "trust", "process", "faqs", "related", "cta"],
};
