import type { ServicePageContent } from "@/content/services/types";
import { trustPoints, processSteps } from "@/content/shared";

/**
 * ELECTRICAL REPAIR & TROUBLESHOOTING: individual service page.
 *
 * Taxonomy entry #1 (residential), page plan §3. Compass CRM website updates,
 * January 2027, on the pattern of the electrical-panel-upgrades page.
 *
 * PROVENANCE: the residential hub (the repair, circuit-breaker and emergency
 * items and the breaker FAQ) and the client's own posts "Top Signs You Need to
 * Call an Electrician Immediately" and "The Most Common Electrical Hazards Found
 * in Missouri Homes". The advice not to fit a higher-rated breaker: U.S.
 * Consumer Product Safety Commission, publication 518
 * (https://www.cpsc.gov/s3fs-public/518.pdf), a sourced claim in the CRM.
 *
 * Emergency wording is the confirmed line (decision D-001): no hours, no
 * response times, no availability promise.
 *
 * DELIBERATELY ABSENT, not sourced: prices, diagnostic fees, how long a repair
 * takes. The client's library has no repair photograph; the hero is a finished
 * residential lighting job, described as it is.
 */
export const electricalRepair: ServicePageContent = {
  slug: "electrical-repair",
  path: "/services/residential/electrical-repair",
  parent: "/services/residential",
  modifiedAt: "2027-01-02",

  seo: {
    title: "Electrical Repair St. Louis, MO | Show Me Electrical",
    description:
      "Electrical repair and troubleshooting in St. Louis for dead outlets, flickering lights, warm switches and tripping breakers. We find the cause and fix it.",
    keyword: "electrical repair st louis",
    supporting: ["electrical troubleshooting st louis", "why are my lights flickering", "how to tell if an outlet is bad"],
    image: "/photos/tray-ceiling-recessed-lighting.webp",
  },

  schema: {
    name: "Electrical Repair & Troubleshooting",
    serviceType: "Electrical repair",
  },

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Residential Electrical", href: "/services/residential" },
    { label: "Electrical Repair & Troubleshooting" },
  ],

  directory: {
    title: "Electrical Repair & Troubleshooting",
    summary:
      "Dead outlets, flickering lights, warm switches and tripping breakers: we find the cause, not just the symptom, and fix it.",
  },

  hero: {
    eyebrow: "Residential · Repair & troubleshooting",
    headline: "Electrical Repair & Troubleshooting in St. Louis, MO",
    intro:
      "A dead outlet, a switch that feels warm, lights that flicker when the air conditioner starts: it's hard to tell a nuisance from a hazard. Show Me Electrical finds the cause, not just the symptom, and fixes it so it stays fixed. If it's a warning sign of something bigger, we'll tell you straight.",
    image: {
      src: "/photos/tray-ceiling-recessed-lighting.webp",
      alt: "A nearly finished living area with recessed lights on in a dark-painted tray ceiling, a ladder against the far wall",
    },
  },

  services: {
    eyebrow: "What we look at",
    heading: "Electrical problems, and what they can mean",
    intro:
      "The same symptom can have more than one cause. That is why we diagnose first and repair second.",
    items: [
      {
        name: "Lights that flicker or dim",
        problem:
          "The lights dip when a major appliance starts, or flicker on their own.",
        solution:
          "This often points to a loose connection or an overloaded circuit. We trace which one it is and correct it.",
      },
      {
        name: "A breaker that keeps tripping",
        problem:
          "One circuit goes out again and again.",
        solution:
          "Frequent tripping usually means an overloaded circuit, faulty wiring or a failing breaker. We work out which, and fix that rather than just resetting it.",
      },
      {
        name: "A dead, warm or discolored outlet",
        problem:
          "An outlet has stopped working, feels warm, or shows browning or scorch marks.",
        solution:
          "An outlet should never feel warm. Stop using it. We find the loose wiring, arcing or overloaded connection behind it and make the repair.",
      },
      {
        name: "Buzzing, crackling or popping",
        problem:
          "You can hear a switch, outlet, light or the panel.",
        solution:
          "Those sounds can indicate loose wiring, a faulty breaker or improper grounding, and they should not be ignored. We find the source and repair it.",
      },
      {
        name: "A burning smell with no source",
        problem:
          "Something smells hot near an outlet, a switch or inside a room.",
        solution:
          "Power down the affected area and call. Need emergency electrical repairs? Call to discuss the problem and current availability.",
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
    heading: "How a repair runs",
    intro: "Three steps, from the first conversation to the power coming back on.",
    steps: processSteps,
  },

  faqs: {
    eyebrow: "Questions",
    heading: "Questions about electrical repair",
    items: [
      {
        q: "Why are my lights flickering?",
        a: "Flickering often signals a loose connection or an overloaded circuit. If the lights dim when a major appliance starts, that appliance may be drawing more power than the circuit can safely handle. Either one is worth having checked.",
      },
      {
        q: "How can I tell if an outlet is bad?",
        a: "Look for an outlet that feels warm, is yellowed, browned or scorched, no longer holds a plug firmly, or makes noise. Stop using an outlet with any of those signs and have it inspected.",
      },
      {
        q: "Can I just put in a bigger breaker if one keeps tripping?",
        a: "No. The U.S. Consumer Product Safety Commission advises getting help from a qualified electrician and not putting in a higher ampere fuse or circuit breaker. Repeated tripping is a symptom, and the cause needs to be found.",
      },
      {
        q: "Do you offer emergency electrical repairs?",
        a: "Yes. If you have an electrical emergency, call to discuss the problem and current availability.",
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
        label: "Signs you need an electrician",
        href: "/blog/top-signs-you-need-to-call-an-electrician-immediately",
        description: "The warning signs homeowners should not wait on.",
      },
      {
        label: "Electrical panel upgrades",
        href: "/services/residential/electrical-panel-upgrades",
        description: "When the cause turns out to be an undersized or worn panel.",
      },
      {
        label: "Outlet and switch installation",
        href: "/services/residential/outlet-and-switch-installation",
        description: "Replacement outlets and switches, and GFCI protection.",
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
    heading: "Something not right? Let's find out why.",
    body: "Free consultation, straight answers and a clear scope before any work starts. Call, or send us the details and we'll get you on the schedule.",
  },

  sections: ["hero", "services", "trust", "process", "faqs", "related", "cta"],
};
