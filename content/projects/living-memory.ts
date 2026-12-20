import type { ProjectRecord } from "@/content/projects/types";

export const livingMemoryProject: ProjectRecord = {
  slug: "living-memory",
  clientName: "Living Memory",
  clientState: "create",
  shortTransformation: "A life, told on the map where it happened, in the voice of the person who lived it.",
  client: "Living Memory is an invitation-only platform created by Gary Mariner, founder of Mariner Nexus, and built by Mariner Nexus. Its personal world map is protected by U.S. Patent No. 10,650,039, “Customizable World Map,” held by Gary Mariner.",
  situation: "Family stories live in scattered folders and buried feeds. Photos outlast the people who could explain them. A memory platform has to feel personal and private, and it has to be simple enough for the oldest person in the family to use.",
  objective: "Give every person a world, not a feed: a map of their life where each story is pinned to the place it happened, told in their own voice, and kept for their family.",
  strategy: [
    "Make place the organizing idea. Every story belongs to a location and a year.",
    "Separate the circles of a life: My World, My Family, My Friends and My Events.",
    "Open by invitation, so a private family space starts private.",
    "Write help in plain words, step by step, for people who are not technical.",
  ],
  experience: [
    "A dark world map with lit countries sets the scene: the stories are the light.",
    "Georgia serif headlines and warm gold accents give it the feel of a family keepsake rather than a social app.",
    "A Story is a few photos from one memory, narrated by holding a microphone button. It takes about ten minutes.",
    "Phones are recognized and invited to catch up and record moments, while the full map opens on a larger screen.",
  ],
  systems: [
    "Photos and recorded narration are turned into one video and pinned to the map.",
    "Each Story is shared by choice, from Family only to Public on My World.",
    "A family tree links the people you come from and the people who come after you.",
    "A television sign-in by phone lets a family watch Stories together.",
  ],
  transformation: "Living Memory turns an idea its creator carried for more than a decade into a working, invitation-only platform: a private world where a family can hear its people tell their own stories, in the places they lived them.",
  liveUrl: "https://thelivingmemory.com/",
  visualIdentity: {
    primary: "#e5c682", secondary: "#06090d", surface: "#0b1018", surfaceStrong: "#06090d", text: "#f4f1ea", textMuted: "#a8b1bd", signal: "#5cc8ff", border: "#222d3b",
  },
  experienceProfile: {
    id: "living-memory-world", displayFamily: "serif", displayFont: "Georgia, \"Times New Roman\", serif", displayWeight: 400, displayTracking: "-0.02em", sectionSpacing: "clamp(6.5rem, 13vw, 12rem)", surfaceRadius: "1rem", ctaShape: "pill", imageScale: "dominant", transitionDuration: "900ms", takeoverIntensity: 0.9,
  },
  media: {
    card: { src: "/case-studies/living-memory/card-2612.webp", alt: "Living Memory live site: Tell your story, over a dark world map with lit countries.", width: 1200, height: 750 },
    desktop: { src: "/case-studies/living-memory/live-desktop-2612.webp", alt: "Living Memory desktop entrance: A world, not a feed. Tell your story, with My World, My Family, My Friends and My Events beside an invitation-only sign-in.", width: 1600, height: 1000 },
    tablet: { src: "/case-studies/living-memory/card-2612.webp", alt: "Living Memory entrance composed for a compact viewport.", width: 1200, height: 750 },
    mobile: { src: "/case-studies/living-memory/live-mobile-2612.webp", alt: "Living Memory on a phone: the story map entrance and invitation-only sign-in.", width: 900, height: 1400 },
  },
  metadata: {
    title: "Living Memory Transformation Record",
    description: "See how Mariner Nexus built Living Memory, an invitation-only platform where each life story is pinned to the place it happened and told in the person’s own voice.",
    ogImage: "/case-studies/living-memory/og.webp",
  },
  presentation: {
    recordNumber: "07",
    situationHeading: "A family’s stories deserved better than a folder.",
    objectiveHeading: "A world, not a feed.",
    strategyHeading: "Pin every story to a place.",
    experienceHeading: "The stories are the light.",
    experienceIntro: "The map is dark until a life fills it in.",
    systemsHeading: "Simple enough for the oldest storyteller in the family.",
    systemsIntro: "Each piece removes a step between a memory and the people who should hear it.",
    liveCta: "Visit Living Memory",
    roles: ["Product strategy", "Platform design", "Story and video pipeline", "Web engineering"],
    capturedOn: "20 December 2026",
    journey: ["Invitation", "Your map", "A memory", "Your voice", "Who sees it", "Your family"],
  },
  publicationStatus: "published",
};
