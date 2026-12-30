import type { ServicePageContent } from "@/content/services/types";
import { COMMERCIAL_LIGHTING_PATH, COMMERCIAL_LIGHTING_CONTACT_HREF } from "@/lib/lighting-attribution";

/**
 * Commercial lighting detail. Source: approved commercial hub and approved
 * Core50 v3 intent "commercial lighting st louis", Dec 30 review copy.
 * Existing client-owned photographs only; no named customer, savings,
 * turnaround, hours or operational guarantee.
 */
export const commercialLighting: ServicePageContent = {
  slug: "commercial-lighting",
  path: COMMERCIAL_LIGHTING_PATH,
  parent: "/services/commercial",
  modifiedAt: "2026-12-30",
  staticMotion: true,
  seo: {
    title: "Commercial Lighting & LED Retrofits | St. Louis | Show Me Electrical",
    description:
      "Plan commercial lighting upgrades, fixture replacement and LED retrofits for St. Louis warehouses, showrooms and offices. Request a free consultation.",
    keyword: "commercial lighting st louis",
    supporting: ["commercial LED retrofits", "warehouse lighting St. Louis", "office lighting upgrades"],
    image: "/photos/commercial-fitout-lighting.webp",
  },
  schema: {
    name: "Commercial Lighting & LED Retrofits",
    serviceType: "Commercial lighting and LED retrofits",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Commercial Electrical", href: "/services/commercial" },
    { label: "Commercial Lighting & LED Retrofits" },
  ],
  directory: {
    title: "Commercial Lighting & LED Retrofits",
    summary: "Lighting upgrades, fixture replacement and LED retrofits for St. Louis warehouses, showrooms and offices.",
  },
  hero: {
    eyebrow: "Commercial · Lighting & LED retrofits",
    headline: "Commercial lighting and LED upgrades in St. Louis",
    intro:
      "A dark work area, aging fixtures or a space being renovated is a chance to make the lighting work better for the people using it. Show Me Electrical handles lighting upgrades, LED retrofits and the electrical circuits and controls that support them for commercial properties in the greater St. Louis area. Start with a free consultation to establish the scope for your building.",
    image: {
      src: "/photos/commercial-fitout-lighting.webp",
      alt: "A finished commercial tenant space lit by rows of suspended linear LED fixtures, with exposed painted structure, conduit runs and an illuminated exit sign",
    },
  },
  services: {
    eyebrow: "Lighting for businesses",
    heading: "Make the lighting fit the work",
    intro:
      "Instead of treating every building as the same project, start with the conditions in your space and the changes you want. Existing fixtures, circuits, switching and controls all matter.",
    items: [
      {
        name: "Office lighting",
        problem: "Offices need lighting that suits workstations and meeting areas.",
        solution: "Discuss the work areas, existing fixtures and any changes needed for the layout.",
      },
      {
        name: "Retail and showroom lighting",
        problem: "Retail spaces need consistent lighting across customer and staff zones.",
        solution: "Review the areas in use and the fixtures, circuits and controls supporting them.",
      },
      {
        name: "Warehouse lighting",
        problem: "Warehouses need the right fixtures for the ceiling height, layout and work being performed.",
        solution: "Start with the conditions in the space and discuss the appropriate fixture layout and electrical scope.",
      },
    ],
  },
  process: {
    eyebrow: "Project planning",
    heading: "What to review before a retrofit",
    intro:
      "Tell us the type of building, approximate ceiling height, which fixtures are failing, the areas that are too dim and whether your space will remain occupied during installation. Share fixture photos or an existing plan if available.",
    steps: [
      {
        step: "01",
        title: "Start with a consultation",
        body: "We can use that information to discuss replacing individual fixtures, a broader retrofit or changes associated with a commercial remodel.",
      },
      {
        step: "02",
        title: "Review the electrical scope",
        body: "If circuits or panels need further attention, we explain that as part of the scope rather than assume every lighting job needs an electrical upgrade.",
      },
      {
        step: "03",
        title: "From consultation to project planning",
        body: "Our commercial electrical work includes LED fixture upgrades and the supporting controls and circuits. We review the project with you, identify what needs to be addressed, and discuss the installation sequence around your facility's use. An occupied space and a vacant tenant build-out have different planning needs.",
      },
    ],
  },
  gallery: {
    eyebrow: "On the job",
    heading: "Work photographed on site",
    intro: "This example illustrates the kind of fixture layout that can be integrated with commercial electrical work.",
    photos: [
      {
        src: "/photos/commercial-fitout-lighting.webp",
        alt: "Finished commercial interior with rows of suspended linear LED fixtures",
        caption: "Finished commercial interior with suspended linear LED fixtures.",
      },
      {
        src: "/photos/roughin-wall.webp",
        alt: "Electrical boxes and conduit set in metal-stud framing beneath a suspended ceiling grid with troffer lights during a commercial fit-out",
        caption: "Rough-in during a commercial fit-out, before drywall.",
      },
    ],
  },
  faqs: {
    eyebrow: "Questions",
    heading: "Commercial lighting FAQs",
    items: [
      { q: "Can you retrofit a warehouse or office?", a: "Yes. Lighting upgrades and LED retrofits for warehouses, showrooms and offices are listed commercial lighting services." },
      { q: "Can I upgrade only a portion of the space?", a: "We can discuss the area you need and how the existing system supports the work." },
      { q: "Will this lower energy costs?", a: "The result depends on existing fixtures, proposed equipment, controls and operating hours; request a site-specific evaluation rather than a guaranteed percentage." },
      { q: "Do I need to replace the panel?", a: "Not automatically; the circuit and service capacity should be assessed for the actual change." },
      { q: "Do you offer emergency electrical service for businesses?", a: "Yes. If your business has an electrical emergency, call to discuss the problem and current availability." },
    ],
  },
  related: {
    heading: "Related",
    links: [
      { label: "All commercial electrical services", href: "/services/commercial", description: "Tenant build-outs, lighting, panel and service upgrades, inspections and maintenance." },
      { label: "Request a free consultation", href: COMMERCIAL_LIGHTING_CONTACT_HREF, description: "Tell us about your building and the lighting changes you are considering." },
      { label: "Service area", href: "/service-area", description: "St. Louis City and County and the surrounding communities." },
    ],
  },
  cta: {
    heading: "Let's talk about your lighting project",
    body: "Start with a free consultation to establish the scope for your building.",
    href: COMMERCIAL_LIGHTING_CONTACT_HREF,
    label: "Request a free consultation",
  },
  sections: ["hero", "services", "process", "gallery", "faqs", "related", "cta"],
};
