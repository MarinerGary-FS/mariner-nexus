import type { ProjectRecord } from "@/content/projects/types";

export const theMansBibleProject: ProjectRecord = {
  slug: "the-mans-bible",
  clientName: "The Man’s Bible",
  clientState: "create",
  shortTransformation: "A private record where a man writes his life in his own words.",
  client: "The Man’s Bible is an invitation-only private beta created by Gary Mariner, founder of Mariner Nexus, and developed by Mariner Nexus. It grew from an idea he first had in 2002.",
  situation: "Men rarely get a private place to write down what happened to them and what it taught them. Most digital spaces push toward an audience, a score or advice. A record like this only works if the writer trusts that it stays his.",
  objective: "Give each man a private record of becoming: what happened, what changed, and the principles he chooses to keep, with nothing public and nothing rewritten without him.",
  strategy: [
    "Make privacy the first promise, not a footnote: no public profiles, feeds, rankings or messages between members.",
    "Offer an optional framework (Mirror, Fire, Legacy) instead of prompts that judge.",
    "Keep original words original. Later understanding is added with a date, never silently rewritten.",
    "Open as an invitation-only beta, so the product grows with its first authors.",
  ],
  experience: [
    "Old-style serif headlines, warm parchment surfaces and deep teal give it the weight of a personal book.",
    "The practice reads as a path: Reflect, Evolve, Lead, Leave a legacy.",
    "Imagery is labeled as editorial illustration, never presented as real members.",
    "Light and dark themes, and a phone layout that keeps writing comfortable.",
  ],
  systems: [
    "Entries are private by default, with no diagnosis and no generated advice.",
    "A living archive appends later reflections beside the original entry with a date and author.",
    "The writer decides what, if anything, becomes a principle worth passing forward.",
    "A published privacy promise states the boundaries in plain words.",
  ],
  transformation: "An idea from 2002 became a working private platform: a place where a man can be honest about his life, see how he has changed, and decide what he wants the next generation to keep.",
  liveUrl: "https://themansbible.com/",
  visualIdentity: {
    primary: "#684015", secondary: "#112323", surface: "#fbf8f1", surfaceStrong: "#f2ede4", text: "#112323", textMuted: "#4c5a58", signal: "#8a5a22", border: "#e2dacb",
  },
  experienceProfile: {
    id: "mans-bible-private-record", displayFamily: "serif", displayFont: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif", displayWeight: 550, displayTracking: "-0.03em", sectionSpacing: "clamp(6rem, 12vw, 11rem)", surfaceRadius: "0.25rem", ctaShape: "pill", imageScale: "dominant", transitionDuration: "900ms", takeoverIntensity: 0.82,
  },
  media: {
    card: { src: "/case-studies/the-mans-bible/card-2612.webp", alt: "The Man’s Bible live site: Your life, in your words.", width: 1200, height: 750 },
    desktop: { src: "/case-studies/the-mans-bible/live-desktop-2612.webp", alt: "The Man’s Bible desktop homepage: A private record of becoming. Your life, in your words, with the privacy promise beside the entry.", width: 1600, height: 1000 },
    tablet: { src: "/case-studies/the-mans-bible/card-2612.webp", alt: "The Man’s Bible homepage composed for a compact viewport.", width: 1200, height: 750 },
    mobile: { src: "/case-studies/the-mans-bible/live-mobile-2612.webp", alt: "The Man’s Bible on a phone: Your life, in your words.", width: 900, height: 1400 },
    siteWalk: { src: "/case-studies/the-mans-bible/site-walk.webp", alt: "The full Man’s Bible homepage: the private record, the Mirror, Fire and Legacy framework, the living archive, the founder’s vision and the privacy boundaries.", width: 1200, height: 3795 },
  },
  metadata: {
    title: "The Man’s Bible Transformation Record",
    description: "See how Mariner Nexus built The Man’s Bible, an invitation-only private platform where men record their lives in their own words.",
    ogImage: "/case-studies/the-mans-bible/og.webp",
  },
  presentation: {
    recordNumber: "08",
    situationHeading: "A record like this only works if it stays his.",
    objectiveHeading: "A private record of becoming.",
    strategyHeading: "Privacy first. A framework, not a verdict.",
    experienceHeading: "The weight of a personal book.",
    experienceIntro: "Calm, warm and unhurried, so writing feels like reflection, not posting.",
    systemsHeading: "The man you were stays beside the man you become.",
    systemsIntro: "Every system protects the writer’s ownership of his own words.",
    liveCta: "Visit The Man’s Bible",
    roles: ["Product strategy", "Platform design", "Privacy architecture", "Web engineering"],
    capturedOn: "20 December 2026",
    journey: ["Invitation", "Privacy promise", "Write", "Reflect", "Revisit", "Pass it on"],
  },
  publicationStatus: "published",
};
