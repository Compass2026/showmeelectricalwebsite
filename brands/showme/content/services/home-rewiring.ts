import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * HOME REWIRING — individual service page.
 *
 * Taxonomy entry #5 (residential), page plan §3. Built by the Compass CRM
 * worker for the December 2026 website updates, on the pattern of the
 * electrical-panel-upgrades page.
 *
 * PROVENANCE — every sentence derives from copy already approved on the
 * residential hub (content/services/residential.ts: the home-rewiring item
 * and the rewiring, two-prong / aluminum wiring and GFCI FAQs) and from the
 * client's own published post "Top 5 Signs Your Home Needs Electrical
 * Rewiring". Trust facts and process steps are the shared sets.
 *
 * DELIBERATELY ABSENT — not sourced, so not stated: what rewiring costs, how
 * long it takes, whether walls are opened and patched, permit specifics,
 * and project examples. The hero is the client's own remodel rough-in photo
 * of an older home, with an alt text that describes exactly the frame.
 */
export const homeRewiring: ServicePageContent = {
  slug: "home-rewiring",
  path: "/services/residential/home-rewiring",
  parent: "/services/residential",

  seo: {
    title: "Home Rewiring St. Louis | Show Me Electrical",
    description:
      "Home rewiring in St. Louis for older homes: two-prong outlets, aluminum wiring, flickering lights. Full or partial, brought up to code. Free consultation.",
    keyword: "home rewiring st louis",
    supporting: [
      "how long does it take to rewire a house",
      "how much does it cost to rewire a house",
    ],
    image: "/photos/roughin-framing.webp",
  },

  schema: {
    name: "Home Rewiring",
    serviceType: "Home rewiring",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Residential Electrical", href: "/services/residential" },
    { label: "Home Rewiring" },
  ],

  directory: {
    title: "Home Rewiring",
    summary:
      "Full or partial rewiring for older homes — two-prong outlets, aluminum wiring, buzzing switches, lights that dim under load — brought up to current code and inspected.",
  },

  hero: {
    eyebrow: "Residential · Rewiring",
    headline: "Home Rewiring in St. Louis, MO",
    intro:
      "An older home with two-prong outlets, aluminum wiring, buzzing switches, or lights that dim under load is telling you something. Show Me Electrical inspects the system and does full or partial rewiring, brought up to current code and inspected, so the house can safely carry what you plug into it.",
    image: {
      src: "/photos/roughin-framing.webp",
      alt: "New electrical boxes and wiring installed in the open stud walls of an older home during a remodel, with plaster lath visible",
    },
  },

  services: {
    eyebrow: "The signs",
    heading: "Five signs a home may need rewiring",
    intro:
      "From our own guide to the warning signs. Any one of them is worth an inspection; we'll tell you straight whether rewiring is the answer.",
    items: [
      {
        name: "Lights that flicker or dim",
        problem:
          "Lights flicker or dim when appliances turn on — especially common in homes built before the 1970s that still have original wiring.",
        solution:
          "We look for loose connections and circuits that aren't up to today's electrical standards, and fix or rewire what's behind it.",
      },
      {
        name: "Breakers that trip, or a fuse box",
        problem:
          "A breaker keeps tripping when several devices run, or the house still has a fuse box instead of a modern breaker panel.",
        solution:
          "We work out whether the wiring, the circuit or the panel can't keep up, and recommend the right work.",
        href: "/services/residential/circuit-breaker-replacement",
      },
      {
        name: "A burning smell or scorched outlets",
        problem:
          "A persistent burning smell with no clear source, scorched outlets, melted switch plates, or a wall that's warm around an outlet.",
        solution:
          "These are urgent signs of electrical failure. Call — if it's an emergency, call to discuss the problem and current availability.",
      },
      {
        name: "Two-prong outlets or aluminum wiring",
        problem:
          "Two-prong outlets have no grounding; aluminum wiring is known to loosen over time and increase fire risk.",
        solution:
          "We inspect the system and recommend the safest upgrades, whether that's grounded outlets, GFCI protection or a partial or full rewire.",
      },
      {
        name: "Buzzing, humming or mild shocks",
        problem:
          "A buzz or hum from outlets, switches or lights, or a slight shock when plugging something in.",
        solution:
          "Signs of unsafe wiring or poor connections that worsen over time. We find the cause and make it safe.",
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
    heading: "How a rewiring job runs",
    intro:
      "Three steps, from the first free consultation to the moment the power comes back on.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about rewiring",
    intro:
      "Straight answers, based on what the company actually does. If yours isn't here, call — a free consultation is the fastest way to a real answer.",
    items: [
      {
        q: "How do I know if my home needs rewiring?",
        a: "The common signs are lights that flicker or dim when appliances turn on, breakers that trip often or a fuse box instead of a breaker panel, a burning smell or discoloured outlets, two-prong outlets with no grounding, and buzzing sounds or mild shocks from outlets and switches. Homes built before the 1970s with original wiring are the most likely to need it. Any of these is worth an inspection.",
      },
      {
        q: "Do you work on older homes with two-prong outlets or aluminum wiring?",
        a: "Yes, and it's some of the most important work we do. Two-prong outlets have no grounding, and aluminum wiring is known to loosen over time and increase fire risk. We inspect the system and recommend the safest upgrades, whether that's grounded outlets, GFCI protection or a partial or full rewire.",
      },
      {
        q: "Does the whole house have to be rewired?",
        a: "Not always. We do full or partial rewiring — after the inspection we recommend the safest upgrade for what we find, and a partial rewire or targeted fixes are sometimes the right answer.",
      },
      {
        q: "How much does rewiring cost, and how long does it take?",
        a: "That depends on the house and how much of it needs work, so we don't quote it blind. Every job starts with a free consultation, and you get a clear scope before any work starts.",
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
        label: "Top 5 signs your home needs rewiring",
        href: "/blog/top-5-signs-your-home-needs-electrical-rewiring",
        description: "Our guide to the warning signs, in more detail.",
      },
      {
        label: "Electrical panel upgrades",
        href: "/services/residential/electrical-panel-upgrades",
        description: "When the panel needs replacing too.",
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
    ],
  },

  cta: {
    heading: "Older home? Let's take a look.",
    body: "Free consultation, straight answers and a clear scope before any work starts. Call, or send us the details and we'll get you on the schedule.",
  },

  sections: ["hero", "services", "trust", "process", "faqs", "related", "cta"],
};
