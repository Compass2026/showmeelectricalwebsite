import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * OUTLET & SWITCH INSTALLATION: individual service page.
 *
 * Taxonomy entry #10 (residential), page plan §3. Compass CRM website updates,
 * January 2027, on the pattern of the electrical-panel-upgrades page.
 *
 * PROVENANCE: the residential hub (the outlet item, the GFCI and two-prong
 * FAQs) and the client's own posts "The Most Common Electrical Hazards Found in
 * Missouri Homes" and "Top Signs You Need to Call an Electrician Immediately".
 * GFCI testing advice and the two forms of GFCI device: U.S. Consumer Product
 * Safety Commission, publication 099 (https://www.cpsc.gov/s3fs-public/099_0.pdf),
 * recorded as sourced claims in the CRM.
 *
 * GFCI locations use the owner-approved neutral wording ("commonly installed"),
 * not a code citation.
 *
 * DELIBERATELY ABSENT, not sourced: prices, how long a job takes, device
 * brands, code section numbers, receptacle spacing. No outlet close-up exists in
 * the client's library; the hero is a remodel rough-in, described as it is.
 */
export const outletSwitchInstallation: ServicePageContent = {
  slug: "outlet-and-switch-installation",
  path: "/services/residential/outlet-and-switch-installation",
  parent: "/services/residential",
  modifiedAt: "2027-01-02",

  seo: {
    title: "Outlet Installation St. Louis, MO | Show Me Electrical",
    description:
      "Outlet and switch installation in St. Louis: new and replacement outlets, GFCI protection, dimmers and USB outlets. Free consultation.",
    keyword: "outlet installation st louis",
    supporting: ["switch installation st louis", "gfci outlet installation", "what is a gfci outlet"],
    image: "/photos/roughin-framing.webp",
  },

  schema: {
    name: "Outlet & Switch Installation",
    serviceType: "Outlet and switch installation",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Residential Electrical", href: "/services/residential" },
    { label: "Outlet & Switch Installation" },
  ],

  directory: {
    title: "Outlet & Switch Installation",
    summary:
      "New and replacement outlets and switches, GFCI protection near water, dimmers and USB outlets.",
  },

  hero: {
    eyebrow: "Residential · Outlets & switches",
    headline: "Outlet & Switch Installation in St. Louis, MO",
    intro:
      "Not enough outlets, two-prong outlets, or an extension cord doing a permanent job: these are everyday reasons to call. Show Me Electrical installs and replaces outlets and switches in St. Louis homes, including GFCI protection near water, dimmers and USB outlets.",
    image: {
      src: "/photos/roughin-framing.webp",
      alt: "New electrical boxes and wiring installed in the open stud walls of an older home during a remodel, with plaster lath visible",
    },
  },

  services: {
    eyebrow: "When it helps",
    heading: "Outlet and switch problems we fix",
    intro:
      "If one of these sounds like your house, the answer next to it is what we do about it.",
    items: [
      {
        name: "Not enough outlets",
        problem:
          "Extension cords have become permanent wiring because there is no outlet where you need one.",
        solution:
          "We install new outlets where you use them. Extension cords are temporary tools, and they can overheat when they are used long-term.",
      },
      {
        name: "No GFCI protection near water",
        problem:
          "The kitchen, bathroom, basement, garage or outdoor outlets are still standard ones.",
        solution:
          "We install GFCI protection, which shuts off power when a ground fault occurs and reduces the risk of shock.",
      },
      {
        name: "Two-prong outlets",
        problem:
          "Older outlets with no grounding, often across the whole house.",
        solution:
          "We inspect the system and recommend the safest upgrade, whether that's grounded outlets, GFCI protection or a partial or full rewire.",
      },
      {
        name: "Warm, loose or discolored outlets",
        problem:
          "An outlet feels warm, no longer holds a plug, or shows yellowing or scorch marks.",
        solution:
          "Stop using it and have it inspected. We find out why, then replace the outlet and correct what caused it.",
      },
      {
        name: "Dimmers and USB outlets",
        problem:
          "The outlets and switches work, but they don't do what you want.",
        solution:
          "We install dimmers, USB outlets and replacement switches.",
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
    heading: "How an outlet or switch job runs",
    intro: "Three steps, from the free consultation to the power coming back on.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about outlets and switches",
    items: [
      {
        q: "What is a GFCI outlet?",
        a: "A GFCI outlet shuts off power when a ground fault occurs, which reduces the risk of shock. They are commonly installed in kitchens, bathrooms, basements, garages, outdoor areas and anywhere water is present. The same protection can also be built into a GFCI circuit breaker.",
      },
      {
        q: "How often should I test a GFCI?",
        a: "The U.S. Consumer Product Safety Commission advises testing every GFCI after installation, at least once a month, after a power failure and according to the manufacturer's instructions.",
      },
      {
        q: "Why does my GFCI outlet keep tripping?",
        a: "It's telling you something isn't right. The cause may be moisture, a wiring issue or a faulty device. If it keeps happening, have an electrician look at it.",
      },
      {
        q: "Can you replace two-prong outlets?",
        a: "Yes. Two-prong outlets have no grounding, so we inspect the system first and recommend the safest upgrade: grounded outlets, GFCI protection, or a partial or full rewire.",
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
        label: "Electrical repair and troubleshooting",
        href: "/services/residential/electrical-repair",
        description: "When an outlet is dead, warm or buzzing and you don't know why.",
      },
      {
        label: "Planning outlets around furniture",
        href: "/blog/outlet-placement-furniture-floor-plan",
        description: "How to use a furnished floor plan before the boxes go in.",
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
    heading: "Need an outlet where there isn't one?",
    body: "Free consultation, straight answers and a clear scope before any work starts. Call, or send us the details and we'll get you on the schedule.",
  },

  sections: ["hero", "services", "trust", "process", "faqs", "related", "cta"],
};
