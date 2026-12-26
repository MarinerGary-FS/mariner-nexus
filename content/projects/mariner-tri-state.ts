import type { ProjectRecord } from "@/content/projects/types";

export const marinerTriStateProject: ProjectRecord = {
  slug: "mariner-tri-state",
  clientName: "Mariner Tri-State Limousine",
  clientState: "evolve",
  shortTransformation: "A family funeral livery, serving two audiences with one clear next step each.",
  client: "Mariner Tri-State Limousine is a family-owned funeral livery in Brooklyn, serving funeral homes and families across New York City and the Tri-State area since about 1975, with a fleet of 20 hearses, limousines and flower cars.",
  situation: "Two very different people arrive at the same site. A funeral director needs vehicles confirmed fast and wants to know the livery will represent the home well. A family, often on the hardest day they have had, needs to understand what will happen. One generic page served neither.",
  objective: "Give funeral directors the simplest way to request vehicles, give families calm guidance on what to expect, and let decades of trust from the funeral community speak for the business.",
  strategy: [
    "Split the journey at the top: “For funeral directors” and “For families” each lead to their own section and next step.",
    "Show the real fleet, vehicle by vehicle, instead of stock imagery.",
    "Let funeral directors vouch in their own words, named and attributed, rather than claims written by the business.",
    "Keep the phone number in view at all times. A close service still needs a call, not a form.",
  ],
  experience: [
    "Deep green, cream and serif headlines set a composed tone: dignified, never somber.",
    "The fleet appears as it really is, from Cadillac hearses to six-door funeral cars, with the traditional procession explained in order.",
    "A family history, from the Mariner brothers to generations of NYPD service, explains where the standard comes from.",
    "On phones, Call and Request vehicles stay fixed at the bottom of the screen.",
  ],
  systems: [
    "The vehicle request collects the funeral home, service date, vehicles and notes, then opens the director’s email with every detail filled in. It does not claim to book or dispatch.",
    "Phone and fax stay one tap away, around the clock, for services that are too close for email.",
    "Testimonials from nine funeral homes carry names, titles and businesses, so trust is checkable.",
    "A families section explains the day in plain words and points them back to their funeral director.",
  ],
  transformation: "Mariner Tri-State Limousine now meets each visitor where they are. Funeral directors reach a request in one step; families find calm guidance; and the funeral community’s own words carry the trust the business has earned over decades.",
  liveUrl: "https://www.marinertristatelimousine.com/",
  visualIdentity: {
    primary: "#102a23", secondary: "#0b1d18", surface: "#faf8f3", surfaceStrong: "#f3f0e8", text: "#17201d", textMuted: "#4e5a55", signal: "#2f5b4c", border: "#ddd8cc",
  },
  experienceProfile: {
    id: "tri-state-composed-service", displayFamily: "serif", displayFont: "Georgia, \"Times New Roman\", serif", displayWeight: 400, displayTracking: "-0.035em", sectionSpacing: "clamp(6rem, 12vw, 11rem)", surfaceRadius: "0", ctaShape: "square", imageScale: "dominant", transitionDuration: "900ms", takeoverIntensity: 0.85,
  },
  media: {
    card: { src: "/case-studies/mariner-tri-state/card-2612.webp", alt: "Mariner Tri-State Limousine live site: A standard of service, carried forward, beside a black Cadillac.", width: 1200, height: 750 },
    desktop: { src: "/case-studies/mariner-tri-state/live-desktop-2612.webp", alt: "Mariner Tri-State Limousine desktop homepage: funeral livery for Brooklyn, NYC and the Tri-State, with paths for funeral directors and families.", width: 1600, height: 1000 },
    tablet: { src: "/case-studies/mariner-tri-state/card-2612.webp", alt: "Mariner Tri-State Limousine homepage composed for a compact viewport.", width: 1200, height: 750 },
    mobile: { src: "/case-studies/mariner-tri-state/live-mobile-2612.webp", alt: "Mariner Tri-State Limousine on a phone, with Call and Request vehicles fixed at the bottom.", width: 900, height: 1400 },
    siteWalk: { src: "/case-studies/mariner-tri-state/site-walk.webp", alt: "The full Mariner Tri-State Limousine homepage: the fleet, the procession, the family story, the vehicle request, testimonials and guidance for families.", width: 1200, height: 10537 },
  },
  metadata: {
    title: "Mariner Tri-State Limousine Transformation Record",
    description: "See how Mariner Nexus rebuilt a family funeral livery’s site around two audiences: a one-step vehicle request for funeral directors and calm guidance for families.",
    ogImage: "/case-studies/mariner-tri-state/og.webp",
  },
  presentation: {
    recordNumber: "01",
    situationHeading: "Two audiences, one difficult day.",
    objectiveHeading: "Each visitor finds their own next step.",
    strategyHeading: "Split the journey at the top.",
    experienceHeading: "Composed, prepared and present.",
    experienceIntro: "The site carries the same standard as the service: calm, exact and unhurried.",
    systemsHeading: "A request that respects the director’s time.",
    systemsIntro: "Everything a funeral director needs to send is collected once and handed straight to their email.",
    liveCta: "See the live site",
    roles: ["Service strategy", "Digital experience", "Vehicle request flow", "Responsive web engineering"],
    capturedOn: "20 December 2026",
    journey: ["Arrival", "Who are you?", "The fleet", "The standard", "Request or guidance", "One call away"],
  },
  publicationStatus: "published",
};
