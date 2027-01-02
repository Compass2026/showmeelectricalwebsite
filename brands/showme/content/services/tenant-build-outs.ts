import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * TENANT BUILD-OUTS: individual service page.
 *
 * Taxonomy entry #15 (commercial), page plan §3. Compass CRM website updates,
 * January 2027, on the pattern of the electrical-panel-upgrades page.
 *
 * PROVENANCE: the commercial hub (the build-out, lighting and panel items, the
 * general-contractor and panel FAQs, and the two fit-out photographs with their
 * captions). Trust facts and process steps are the shared sets.
 *
 * DELIBERATELY ABSENT, not sourced: prices, schedules or completion times,
 * permit specifics, named tenants, project counts or sizes.
 */
export const tenantBuildOuts: ServicePageContent = {
  slug: "tenant-build-outs",
  path: "/services/commercial/tenant-build-outs",
  parent: "/services/commercial",
  modifiedAt: "2027-01-02",

  seo: {
    title: "Tenant Build-Out Electrical St. Louis | Show Me Electrical",
    description:
      "Tenant build-out electrical in St. Louis for retail, office and warehouse space: circuits, lighting, receptacles and equipment power. Free consultation.",
    keyword: "tenant build out electrical st louis",
    supporting: ["retail build out electrician", "office build out electrical"],
    image: "/photos/commercial-fitout-lighting.webp",
  },

  schema: {
    name: "Tenant Build-Outs",
    serviceType: "Tenant build-out electrical",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Commercial Electrical", href: "/services/commercial" },
    { label: "Tenant Build-Outs" },
  ],

  directory: {
    title: "Tenant Build-Outs",
    summary:
      "Complete electrical for retail, office and warehouse build-outs, coordinated with your general contractor from rough-in to final inspection.",
  },

  hero: {
    eyebrow: "Commercial · Tenant build-outs",
    headline: "Tenant Build-Out Electrical in St. Louis, MO",
    intro:
      "The lease is signed, the space is a shell or the last tenant's layout, and the opening date is already on the calendar. Show Me Electrical handles the complete electrical for retail, office and warehouse build-outs in St. Louis, coordinated with your general contractor and inspected before you open.",
    image: {
      src: "/photos/commercial-fitout-lighting.webp",
      alt: "A finished commercial tenant space lit by rows of suspended linear LED fixtures, with exposed painted structure, conduit runs and an illuminated exit sign",
    },
  },

  services: {
    eyebrow: "What's included",
    heading: "The electrical side of a build-out",
    intro:
      "What your space needs depends on how you will use it. These are the parts we plan with you.",
    items: [
      {
        name: "Circuits and receptacles",
        problem:
          "The last tenant's outlets and circuits don't match your layout.",
        solution:
          "New circuits and receptacles placed for the way your business will use the space.",
      },
      {
        name: "Lighting",
        problem:
          "A shell with no lighting, or fixtures left over from a different use.",
        solution:
          "Lighting for showrooms, offices and warehouses, including LED, with the circuits and controls behind it.",
        href: "/services/commercial/commercial-lighting",
      },
      {
        name: "Equipment connections",
        problem:
          "Equipment is on order and needs power where it will sit.",
        solution:
          "Equipment connections planned into the rough-in, before the walls close.",
      },
      {
        name: "Panel and service capacity",
        problem:
          "The existing service was sized for a different tenant.",
        solution:
          "Breaker panel and service upgrades sized for the load you have and the growth you are planning.",
      },
    ],
  },

  gallery: {
    eyebrow: "On the job",
    heading: "Build-out work, photographed on site",
    photos: [
      {
        src: "/photos/roughin-wall.webp",
        alt: "Electrical boxes and conduit set in metal-stud framing beneath a suspended ceiling grid with troffer lights, during a commercial fit-out",
        caption: "Rough-in during a commercial fit-out, before drywall.",
      },
      {
        src: "/photos/commercial-panels.webp",
        alt: "Four wall-mounted stainless-steel units with flue pipes in a commercial space, each wired through conduit to a junction box",
        caption: "Wall-mounted equipment wired in conduit, commercial interior.",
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
    heading: "How a build-out runs",
    intro: "From the first walkthrough to final inspection.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about build-outs",
    items: [
      {
        q: "Do you work with our general contractor?",
        a: "Yes. On build-outs we work alongside the general contractor and the other trades, from rough-in through final inspection, so the electrical is ready when the space is.",
      },
      {
        q: "What kinds of spaces do you build out?",
        a: "Retail, office and warehouse spaces. The work covers new circuits, lighting, receptacles and equipment connections.",
      },
      {
        q: "What if the existing panel is too small for our equipment?",
        a: "We can upgrade it. We size the new panel or service for the load you have and the growth you are planning, rather than just the minimum that passes.",
      },
      {
        q: "What should we have ready for the first conversation?",
        a: "A floor plan or sketch if you have one, a list of the equipment you plan to run, and your target opening date. If you don't have those yet, call anyway and we'll talk it through.",
      },
      {
        q: "Do you charge for a consultation or estimate?",
        a: "No. Every job starts with a free consultation. We review the project, answer your questions and give you a clear scope before any work starts — no strings attached.",
      },
      {
        q: "Are you licensed and insured for commercial work?",
        a: "Yes — Show Me Electrical is fully licensed, insured and bonded to handle residential, commercial and industrial electrical projects, so the work is safe, code-compliant and backed by proper certifications and liability coverage.",
      },
      {
        q: "Which areas do you serve?",
        a: "Businesses across the Greater St. Louis area — St. Louis City and St. Louis County, plus St. Charles, Jefferson, Franklin, Warren and Lincoln Counties — and Edwardsville and Belleville in Illinois.",
      },
    ],
  },

  related: {
    heading: "Related",
    links: [
      {
        label: "Commercial lighting and LED retrofits",
        href: "/services/commercial/commercial-lighting",
        description: "Lighting for offices, showrooms and warehouses.",
      },
      {
        label: "Planning a retail checkout counter",
        href: "/blog/retail-checkout-counter-electrical-plan",
        description: "What to settle before the counter goes in.",
      },
      {
        label: "All commercial electrical services",
        href: "/services/commercial",
        description: "Lighting, panel and service upgrades, inspections and maintenance.",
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
    heading: "Got a space to open?",
    body: "Free consultation, a clear scope and straight answers before any work starts. Call, or send us the details and we'll get back to you.",
  },

  sections: ["hero", "services", "process", "gallery", "trust", "faqs", "related", "cta"],
};
