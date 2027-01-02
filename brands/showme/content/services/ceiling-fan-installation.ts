import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * CEILING FAN INSTALLATION: individual service page.
 *
 * Taxonomy entry #9 (residential), page plan §3. Compass CRM website updates,
 * January 2027, on the pattern of the electrical-panel-upgrades page.
 *
 * PROVENANCE: the residential hub (the ceiling-fan item, the "ceiling fans and
 * light fixtures" FAQ and the covered-patio photo caption). Trust facts and
 * process steps are the shared sets.
 *
 * DELIBERATELY ABSENT, not sourced: prices, how long a job takes, fan brands,
 * blade-size or ceiling-height recommendations.
 */
export const ceilingFanInstallation: ServicePageContent = {
  slug: "ceiling-fan-installation",
  path: "/services/residential/ceiling-fan-installation",
  parent: "/services/residential",
  modifiedAt: "2027-01-02",

  seo: {
    title: "Ceiling Fan Installation St. Louis | Show Me Electrical",
    description:
      "Ceiling fan installation in St. Louis: fan-rated boxes, new switch legs if needed, and fans hung level, indoors or on a covered patio. Free consultation.",
    keyword: "ceiling fan installation st louis",
    supporting: ["can you replace a light fixture with a ceiling fan", "outdoor ceiling fan installation"],
    image: "/photos/ceiling-fan-install.webp",
  },

  schema: {
    name: "Ceiling Fan Installation",
    serviceType: "Ceiling fan installation",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Residential Electrical", href: "/services/residential" },
    { label: "Ceiling Fan Installation" },
  ],

  directory: {
    title: "Ceiling Fan Installation",
    summary:
      "Fan-rated boxes, new switch legs where needed, and fans hung level and quiet, indoors or on a covered patio.",
  },

  hero: {
    eyebrow: "Residential · Ceiling fans",
    headline: "Ceiling Fan Installation in St. Louis, MO",
    intro:
      "Show Me Electrical installs ceiling fans in St. Louis homes, indoors and on covered patios. That includes the part you don't see: a box rated to hold a fan, a new switch leg where the room needs one, and a fan that hangs level and runs quiet.",
    image: {
      src: "/photos/ceiling-fan-install.webp",
      alt: "Large black ceiling fan installed on the underside of a timber-frame covered patio roof",
    },
  },

  services: {
    eyebrow: "What's involved",
    heading: "What a ceiling fan needs",
    intro:
      "The fan is the easy part to choose. These are the things we look at before it goes up.",
    items: [
      {
        name: "A ceiling with no fan-rated box",
        problem:
          "You want a fan where there is only a light fixture, or nothing at all, and the ceiling has no box rated to hold one.",
        solution:
          "We install a fan-rated box so the fan has proper support, then hang and connect the fan.",
      },
      {
        name: "No switch for the fan",
        problem:
          "The room has no switch where you need one.",
        solution:
          "We run a new switch leg where it's needed.",
      },
      {
        name: "A fan that wobbles",
        problem:
          "The fan you have moves when it runs.",
        solution:
          "We check how it is mounted and hang the fan level and quiet on a box rated for it.",
      },
      {
        name: "A fan on a covered patio",
        problem:
          "You want air moving outside, under a porch or patio roof.",
        solution:
          "We install outdoor fans on covered patios. The photo on this page is one of our own jobs.",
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
    heading: "How a ceiling fan installation runs",
    intro: "Three steps, from the free consultation to the fan running.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about ceiling fans",
    items: [
      {
        q: "Can you replace a light fixture with a ceiling fan?",
        a: "Yes, as long as the ceiling box is rated to hold a fan. We check the box first. If it isn't fan-rated, we install one that is, and add a new switch leg where it's needed.",
      },
      {
        q: "Do you install ceiling fans outdoors?",
        a: "Yes. We install outdoor fans on covered patios as well as fans inside the house.",
      },
      {
        q: "Can you help me decide before I buy a fan?",
        a: "Yes. We'll advise on options that manage cost and appearance before anything is bought.",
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
        label: "Outlet and switch installation",
        href: "/services/residential/outlet-and-switch-installation",
        description: "New and replacement outlets, switches and dimmers, and GFCI protection.",
      },
      {
        label: "Planning a fan for a covered porch",
        href: "/blog/covered-porch-fan-seating-layout",
        description: "What to compare before you order an outdoor ceiling fan.",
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
    heading: "Ready to get some air moving?",
    body: "Free consultation, straight answers and a clear scope before any work starts. Call, or send us the details and we'll get you on the schedule.",
  },

  sections: ["hero", "services", "trust", "process", "faqs", "related", "cta"],
};
