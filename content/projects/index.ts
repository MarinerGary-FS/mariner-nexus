import { awakeningProject } from "@/content/projects/awakening";
import { garyMarinerProject } from "@/content/projects/gary-mariner";
import { livingMemoryProject } from "@/content/projects/living-memory";
import { marinerTriStateProject } from "@/content/projects/mariner-tri-state";
import { theMansBibleProject } from "@/content/projects/the-mans-bible";
import { jacobMarinerProject } from "@/content/projects/jacob-mariner";
import { sereneOriginsProject } from "@/content/projects/serene-origins";
import { unduguProject } from "@/content/projects/undugu";
import type { ProjectRecord, ProjectRegistryEntry } from "@/content/projects/types";

export const projectRegistry = [
  {
    slug: "jacob-mariner",
    name: "Jacob Mariner",
    liveUrl: "https://www.jacobmariner.com/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: jacobMarinerProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Athlete Intelligence · Recruiting · Evidence",
      headline: "A recruiting website became a living athlete intelligence system.",
      summary: "An evolving digital athlete profile that organizes film, performance evidence, academics, athletic history, provenance, and recruiting pathways into one connected experience.",
      identity: jacobMarinerProject.visualIdentity,
      experience: jacobMarinerProject.experienceProfile,
    },
    media: {
      card: "/case-studies/jacob-mariner/card-2612.jpg",
      desktop: "/case-studies/jacob-mariner/live-desktop-2612.jpg",
      tablet: "/case-studies/jacob-mariner/live-tablet-2612.jpg",
      mobile: "/case-studies/jacob-mariner/live-mobile-2612.jpg",
      og: "/og/jacob-mariner",
    },
    project: jacobMarinerProject,
  },
  {
    slug: "undugu",
    name: "Undugu",
    liveUrl: "https://www.undugu.org/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: unduguProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "501(c)(3) nonprofit organization · Brotherhood · Community · Movement · Participation",
      headline: "You have been carrying too much alone. Step into the room.",
      summary: "A mission-driven nonprofit experience that makes brotherhood, community activity, programs, events, and participation visible.",
      identity: unduguProject.visualIdentity,
      experience: unduguProject.experienceProfile,
    },
    media: {
      card: "/case-studies/undugu/card-2612.webp",
      desktop: "/case-studies/undugu/live-desktop-2612.webp",
      tablet: "/case-studies/undugu/responsive-tablet.webp",
      mobile: "/case-studies/undugu/live-mobile-2612.webp",
      og: "/case-studies/undugu/og.webp",
    },
    project: unduguProject,
  },
  {
    slug: "gary-mariner",
    name: "GaryMariner.com",
    liveUrl: "https://www.garymariner.com/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: garyMarinerProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Identity · Credibility · Connection",
      headline: "The person changed. The website had to catch up.",
      summary: "A personal digital identity that organizes multiple professional worlds and gives every encounter one deliberate place to continue.",
      cta: "Meet Gary",
      identity: garyMarinerProject.visualIdentity,
      experience: garyMarinerProject.experienceProfile,
    },
    media: {
      card: "/case-studies/gary-mariner-ii/card-2612.webp",
      desktop: "/case-studies/gary-mariner-ii/live-desktop-2612.webp",
      mobile: "/case-studies/gary-mariner-ii/live-mobile-2612.webp",
      social: "/case-studies/gary-mariner-ii/live-social.webp",
      og: "/case-studies/gary-mariner-ii/og.webp",
    },
    project: garyMarinerProject,
  },
  {
    slug: "serene-origins",
    name: "Serene Origins",
    liveUrl: "https://www.serene-origins.com/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: sereneOriginsProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Botanical blend · Ingredient clarity · First release",
      headline: "A first product that earns trust by showing everything.",
      summary: "A launch experience that introduces one botanical blend ingredient by ingredient, with every amount on the label in full view before anyone is asked to buy.",
      identity: sereneOriginsProject.visualIdentity,
      experience: sereneOriginsProject.experienceProfile,
    },
    media: {
      card: "/case-studies/serene-origins/card-2612.webp",
      desktop: "/case-studies/serene-origins/live-desktop-2612.webp",
      mobile: "/case-studies/serene-origins/live-mobile-2612.webp",
      og: "/case-studies/serene-origins/og.webp",
    },
    project: sereneOriginsProject,
  },
  {
    slug: "awakening",
    name: "Awakening",
    liveUrl: "https://www.awakening.fyi/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: awakeningProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Immersion · Atmosphere · Possibility",
      headline: "The experience had to begin before the retreat did.",
      summary: "An image-led digital environment designed to let prospective participants begin feeling the possibility before they arrive.",
      identity: awakeningProject.visualIdentity,
      experience: awakeningProject.experienceProfile,
    },
    media: {
      card: "/case-studies/althea-awakening-conference/card-2612.webp",
      desktop: "/case-studies/althea-awakening-conference/live-desktop-2612.webp",
      mobile: "/case-studies/althea-awakening-conference/live-mobile-2612.webp",
      og: "/case-studies/althea-awakening-conference/og.webp",
    },
    project: awakeningProject,
  },
  {
    slug: "mariner-tri-state",
    name: "Mariner Tri-State Limousine",
    liveUrl: "https://www.marinertristatelimousine.com/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: marinerTriStateProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Funeral livery · Family-owned · Brooklyn",
      headline: "Two audiences. One clear next step for each.",
      summary: "A family funeral livery’s site, rebuilt so funeral directors can request vehicles in one step and families find calm guidance for the day.",
      identity: marinerTriStateProject.visualIdentity,
      experience: marinerTriStateProject.experienceProfile,
    },
    media: {
      card: "/case-studies/mariner-tri-state/card-2612.webp",
      desktop: "/case-studies/mariner-tri-state/live-desktop-2612.webp",
      mobile: "/case-studies/mariner-tri-state/live-mobile-2612.webp",
      og: "/case-studies/mariner-tri-state/og.webp",
    },
    project: marinerTriStateProject,
  },
  {
    slug: "living-memory",
    name: "Living Memory",
    liveUrl: "https://thelivingmemory.com/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: livingMemoryProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Original platform · Patented world map · Private beta",
      headline: "A life, told on the map where it happened.",
      summary: "An invitation-only platform where each story is pinned to its place and narrated in the voice of the person who lived it.",
      identity: livingMemoryProject.visualIdentity,
      experience: livingMemoryProject.experienceProfile,
    },
    media: {
      card: "/case-studies/living-memory/card-2612.webp",
      desktop: "/case-studies/living-memory/live-desktop-2612.webp",
      mobile: "/case-studies/living-memory/live-mobile-2612.webp",
      og: "/case-studies/living-memory/og.webp",
    },
    project: livingMemoryProject,
  },
  {
    slug: "the-mans-bible",
    name: "The Man’s Bible",
    liveUrl: "https://themansbible.com/",
    liveStatus: "live",
    classification: "PUBLISHED",
    publicDisplayAuthorization: "authorized",
    caseStudyAuthorization: "authorized",
    currentImplementationCredit: "verified",
    experienceProfileId: theMansBibleProject.experienceProfile.id,
    narrativeAvailable: true,
    metadataAvailable: true,
    preview: {
      eyebrow: "Private platform · Personal authorship · Invitation-only beta",
      headline: "Your life, in your words.",
      summary: "A private record where a man writes what happened, sees how he changed, and chooses the principles worth passing on.",
      identity: theMansBibleProject.visualIdentity,
      experience: theMansBibleProject.experienceProfile,
    },
    media: {
      card: "/case-studies/the-mans-bible/card-2612.webp",
      desktop: "/case-studies/the-mans-bible/live-desktop-2612.webp",
      mobile: "/case-studies/the-mans-bible/live-mobile-2612.webp",
      og: "/case-studies/the-mans-bible/og.webp",
    },
    project: theMansBibleProject,
  },
] satisfies ProjectRegistryEntry[];

export const publishedProjects: ProjectRecord[] = projectRegistry.flatMap((entry) =>
  entry.classification === "PUBLISHED" &&
  entry.publicDisplayAuthorization === "authorized" &&
  entry.caseStudyAuthorization === "authorized" &&
  entry.project?.publicationStatus === "published"
    ? [entry.project]
    : [],
);

// Leo 2026-12-26: Mariner Tri-State leads Work; record numbers follow this order (DEC-065).
const workOrder = ["mariner-tri-state", "jacob-mariner", "awakening", "gary-mariner", "serene-origins", "undugu", "living-memory", "the-mans-bible"];

export const workIndexProjects = projectRegistry.filter(
  (entry) => entry.publicDisplayAuthorization === "authorized" && entry.project,
).sort((a, b) => workOrder.indexOf(a.slug) - workOrder.indexOf(b.slug));

export function getPublishedProject(slug: string) {
  return publishedProjects.find((project) => project.slug === slug);
}

export type { ProjectRecord } from "@/content/projects/types";
