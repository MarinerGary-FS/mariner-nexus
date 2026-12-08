import type { ProjectRecord } from "@/content/projects/types";

export const sereneOriginsProject: ProjectRecord = {
  slug: "serene-origins",
  clientName: "Serene Origins",
  clientState: "create",
  shortTransformation: "From no digital presence to a private, structured experience designed around trust, clarity, and human support.",
  client: "Serene Origins is a private support and education experience for people living with herpes who want greater clarity, structure, and confidence.",
  situation: "Serene Origins had no previous website or established digital presence. The subject is sensitive and deeply personal, so its digital beginning needed to feel private, empathetic, calm, trustworthy, and discreet without becoming clinical, sensational, generic, exposing, or aggressively transactional.",
  objective: "Create a private, structured digital environment where people encountering a sensitive subject can understand Serene Origins, feel respected rather than exposed, and confidently determine whether the community and support model are right for them.",
  strategy: [
    "Determine how Serene Origins should speak before deciding how it should look.",
    "Use content hierarchy, pacing, tone, and interaction to lower anxiety and create clarity before asking for a decision.",
    "Organize the public journey around recognition, understanding, structure, the offering, operational clarity, trust, and decision.",
    "Keep privacy boundaries and the distinction between education, peer support, and medical care explicit.",
  ],
  experience: [
    "Restrained typography and intimate pacing create a quiet digital language appropriate to the subject.",
    "The Awareness, Stabilization, and Support framework replaces scattered information with an understandable structure.",
    "Membership information, expectations, and FAQs provide clarity without pressure or exposure.",
    "Responsive composition preserves discretion, readability, and an obvious next step across devices.",
  ],
  systems: [
    "The public experience prepares visitors for a structured membership pathway rather than ending at a generic contact action.",
    "Enrollment connects to a managed checkout and private member-access step visible on the public site.",
    "Onboarding expectations create continuity between browsing, joining, and entering the private member experience.",
    "Educational and community structures are explained publicly without exposing private member content or proprietary implementation details.",
  ],
  transformation: "Serene Origins moved from having no digital presence to presenting a sensitive, deeply personal offering through an experience built around privacy, structure, and confidence.",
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
    description: "See how Mariner Nexus created a private, structured digital experience for Serene Origins around trust, clarity, and human support.",
    ogImage: "/case-studies/serene-origins/og.webp",
  },
  presentation: {
    recordNumber: "02",
    situationHeading: "A sensitive subject required a different kind of digital beginning.",
    objectiveHeading: "A sensitive subject needed a quieter digital language.",
    strategyHeading: "Determine how the experience should speak before deciding how it should look.",
    experienceHeading: "Privacy, calm, empathy, and structure shape the world.",
    experienceIntro: "Every visible decision supports the same objective: helping visitors understand the offering without feeling pressured or exposed.",
    systemsHeading: "Joining needed to feel as considered as browsing.",
    systemsIntro: "The public experience establishes expectations and continuity between understanding, membership, and the next operational step.",
    liveCta: "Experience Serene Origins",
    roles: ["Strategy", "Digital experience", "Information architecture", "Responsive web engineering", "Operational/member-pathway connection"],
    journey: ["Recognition", "Understanding", "Structure", "Offering", "Operational clarity", "Trust", "Decision"],
  },
  publicationStatus: "published",
};
