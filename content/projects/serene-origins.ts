import type { ProjectRecord } from "@/content/projects/types";

export const sereneOriginsProject: ProjectRecord = {
  slug: "serene-origins",
  clientName: "Serene Origins",
  clientState: "create",
  shortTransformation: "From a sensitive idea to a product launch built on one principle: nothing hidden.",
  client: "Serene Origins is a botanical supplement brand preparing the first release of one seven-ingredient blend: lysine, olive leaf, reishi mushroom and astragalus extracts, zinc, vitamin D3 and selenium.",
  situation: "A supplement asks for trust before it has earned any. Visitors arrive wary of hidden formulas, vague proprietary blends and claims that run ahead of evidence. Serene Origins needed to introduce its first product, before launch, without overpromising what the blend does.",
  objective: "Let a visitor understand exactly what is in the jar, ingredient by ingredient and amount by amount, and leave with a clearer choice rather than a pushed one.",
  strategy: [
    "Lead with transparency: the full label appears before the price does.",
    "Introduce one ingredient at a time, so seven names become seven understandable parts of one blend.",
    "Keep research language honest: ingredient research is never presented as proof of what the finished blend does.",
    "Present the launch price as an expectation, not a checkout, until the first release is ready.",
  ],
  experience: [
    "Cormorant Garamond headlines, cream and sage surfaces and botanical imagery give the brand a calm, natural voice.",
    "A scroll sequence opens the jar and pours each of the seven ingredients in, one at a time.",
    "The complete label sits in full view, with every amount per serving listed beside the jar.",
    "Phone and desktop layouts keep the ingredient story readable and the next step obvious.",
  ],
  systems: [
    "An ingredient guide carries each ingredient beyond the homepage for visitors who want to go deeper.",
    "The pre-launch offer states an expected price and first-release status instead of taking orders early.",
    "The research note travels with the label, so every place that lists amounts also states what research does not show.",
    "A Discord community gives visitors room to ask questions while the first release is prepared.",
  ],
  transformation: "Serene Origins now introduces its first product the way it wants to be known: rooted in nature, exact in its details, and honest about what research does and does not show.",
  liveUrl: "https://www.serene-origins.com/",
  visualIdentity: {
    primary: "#25382b", secondary: "#1c2b21", surface: "#f7f6f0", surfaceStrong: "#e8eddf", text: "#25382b", textMuted: "#56665a", signal: "#647a54", border: "#d3dac6",
  },
  experienceProfile: {
    id: "serene-private-structure", displayFamily: "serif", displayFont: "var(--font-client-cormorant), Georgia, serif", displayWeight: 400, displayTracking: "-0.02em", sectionSpacing: "clamp(6rem, 12vw, 11rem)", surfaceRadius: "0.25rem", ctaShape: "square", imageScale: "dominant", transitionDuration: "900ms", takeoverIntensity: 0.82,
  },
  media: {
    card: { src: "/case-studies/serene-origins/card-2612.webp", alt: "Serene Origins live site: Nothing hidden. Every amount, here., the jar beside the full ingredient list.", width: 1200, height: 750 },
    desktop: { src: "/case-studies/serene-origins/live-desktop-2612.webp", alt: "Serene Origins desktop website opening: A closer look. A clearer choice., with the jar in a garden setting", width: 1600, height: 1000 },
    tablet: { src: "/case-studies/serene-origins/card-2612.webp", alt: "Serene Origins ingredient panel from the live site, composed for a compact viewport.", width: 1200, height: 750 },
    mobile: { src: "/case-studies/serene-origins/live-mobile-2612.webp", alt: "Serene Origins mobile website opening with a closer look at its blend.", width: 900, height: 1400 },
    siteWalk: { src: "/case-studies/serene-origins/site-walk.webp", alt: "The full Serene Origins homepage, from the opening through the ingredients, the complete picture and the jar.", width: 1200, height: 3204 },
  },
  metadata: {
    title: "Serene Origins Transformation Record",
    description: "See how Mariner Nexus built a launch experience for Serene Origins that introduces one botanical blend ingredient by ingredient, with nothing hidden.",
    ogImage: "/case-studies/serene-origins/og.webp",
  },
  presentation: {
    recordNumber: "04",
    situationHeading: "A first product had to earn trust before it could ask for it.",
    objectiveHeading: "Every ingredient and every amount, in plain view.",
    strategyHeading: "Show the label before the price.",
    experienceHeading: "Seven ingredients, introduced one at a time.",
    experienceIntro: "The site moves like opening the jar: calm, natural and exact, with each ingredient given its own moment.",
    systemsHeading: "A launch that informs before it sells.",
    systemsIntro: "The site is structured so understanding comes first and the offer follows naturally.",
    liveCta: "See the blend",
    roles: ["Brand and product strategy", "Digital experience", "Ingredient storytelling", "Responsive web engineering"],
    journey: ["Curiosity", "A closer look", "Each ingredient", "The full label", "Questions", "A clearer choice"],
  },
  publicationStatus: "published",
};
