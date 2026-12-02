import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * EV CHARGER INSTALLATION — individual service page.
 *
 * Taxonomy entry #12 (residential), page plan §3. Built by the Compass CRM
 * worker for the December 2026 website updates, on the pattern of the
 * electrical-panel-upgrades page.
 *
 * PROVENANCE — every sentence derives from copy already approved on the
 * residential hub (content/services/residential.ts: the EV-charger and
 * remodel items and the EV-charger FAQ) and on the panel-upgrade page (the
 * "adding load" item and its EV FAQ). Trust facts and process steps are the
 * shared sets.
 *
 * DELIBERATELY ABSENT — not sourced, so not stated: prices, charging
 * speeds, charger brands, amperage, permit and utility specifics, rebates
 * or incentives, and any EV-charger photograph (the client's library has
 * none; the hero is the client's own exterior service-entrance job, with an
 * alt text that describes exactly the frame and claims no charger).
 */
export const evChargerInstallation: ServicePageContent = {
  slug: "ev-charger-installation",
  path: "/services/residential/ev-charger-installation",
  parent: "/services/residential",

  seo: {
    title: "EV Charger Installation St. Louis | Show Me Electrical",
    description:
      "Level 2 EV charger installation in St. Louis: the circuit and the charger, with a check that your panel can carry the load first. Free consultation.",
    keyword: "ev charger installation st louis",
    supporting: ["ev charger installation", "do i need a permit to install an ev charger"],
    image: "/photos/service-entrance.webp",
  },

  schema: {
    name: "EV Charger Installation",
    serviceType: "EV charger installation",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Residential Electrical", href: "/services/residential" },
    { label: "EV Charger Installation" },
  ],

  directory: {
    title: "EV Charger Installation",
    summary:
      "Level 2 charger circuits and installation, with a look first at whether your panel has the capacity to carry it.",
  },

  hero: {
    eyebrow: "Residential · EV chargers",
    headline: "EV Charger Installation in St. Louis, MO",
    intro:
      "A new electric vehicle and a garage with a standard outlet that takes all night to charge it. Show Me Electrical installs Level 2 EV charger circuits and the charger itself — and checks first whether your existing panel has the capacity to carry the added load or needs an upgrade.",
    image: {
      src: "/photos/service-entrance.webp",
      alt: "New electrical service on the exterior of a block building: four conduit risers feeding a stainless-steel cabinet and a meter",
    },
  },

  services: {
    eyebrow: "What's involved",
    heading: "From a standard outlet to a Level 2 charger",
    intro:
      "Three parts to the job. We assess first, so you know before anything is bought whether the panel needs work too.",
    items: [
      {
        name: "Checking the panel's capacity",
        problem:
          "A charger adds load the existing panel may not have the capacity to carry.",
        solution:
          "We check first whether your panel can carry it. If it can't, the panel upgrade comes first, then the charger circuit ties into it.",
        href: "/services/residential/electrical-panel-upgrades",
      },
      {
        name: "The Level 2 charger circuit",
        problem:
          "A standard garage outlet that takes all night to charge the car.",
        solution:
          "A dedicated Level 2 charger circuit, installed to current code and tested before it is handed over.",
      },
      {
        name: "Installing the charger",
        problem:
          "A charger bought, or about to be, and nowhere safe to connect it.",
        solution:
          "We install the charger itself on the new circuit, so it's ready to use when the job is done.",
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
    heading: "How an EV charger installation runs",
    intro:
      "Three steps, from the first free consultation to the moment the power comes on.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about EV chargers",
    intro:
      "Straight answers, based on what the company actually does. If yours isn't here, call — a free consultation is the fastest way to a real answer.",
    items: [
      {
        q: "Can you install an EV charger at my house?",
        a: "Yes. We install Level 2 EV charger circuits and the charger itself, and we check first whether your existing panel has the capacity to carry the added load or needs an upgrade.",
      },
      {
        q: "Will my panel handle an EV charger?",
        a: "We check first whether your existing panel has the capacity to carry the added load or needs an upgrade. If it needs one, we do the panel upgrade and then install the Level 2 charger circuit and the charger itself.",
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
        description: "When the panel needs the capacity for a charger.",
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
    heading: "New EV? Let's get it charging.",
    body: "Free consultation, straight answers and a clear scope before any work starts. Call, or send us the details and we'll get you on the schedule.",
  },

  sections: ["hero", "services", "trust", "process", "faqs", "related", "cta"],
};
