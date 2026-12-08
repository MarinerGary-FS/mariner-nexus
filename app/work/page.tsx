import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/foundation/Container";
import { WorkShowcase, type WorkChapter } from "@/components/work/WorkShowcase";
import { clientFontVariables } from "@/lib/client-fonts";
import { workIndexProjects } from "@/content/projects";
import { absoluteUrl, createMetadata } from "@/lib/seo";
import { MarkClip } from "@/components/motion/MarkClip";

export const metadata: Metadata = createMetadata({ title: "Work", description: "See selected Mariner Nexus work, understand the transformation behind it, and experience the finished project live.", path: "/work", image: "/og/work", imageAlt: "Mariner Nexus selected work: transformation made visible." });

const workListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Mariner Nexus Transformation Records",
  numberOfItems: workIndexProjects.length,
  itemListElement: workIndexProjects.flatMap((entry, index) => entry.project ? [{
    "@type": "ListItem",
    position: index + 1,
    name: `${entry.name} — Transformation Record ${entry.project.presentation.recordNumber}`,
    url: absoluteUrl(`/work/${entry.slug}`),
  }] : []),
};

const chapters: WorkChapter[] = workIndexProjects.flatMap((entry) => {
  const project = entry.project;
  if (!project || !entry.preview || !entry.media.desktop) return [];
  const built = [
    project.strategy.length ? "Strategy" : null,
    project.experience.length ? "Experience" : null,
    project.systems.length ? "Systems" : null,
    project.intelligenceRecord ? "Intelligence" : null,
  ].filter((item): item is string => Boolean(item));
  const mobile = project.media.mobile?.src.includes("mobile") ? { src: project.media.mobile.src, alt: project.media.mobile.alt } : undefined;
  return [{
    slug: entry.slug,
    name: entry.name,
    recordLabel: `${project.presentation.recordNumber} / Transformation Record`,
    eyebrow: entry.preview.eyebrow,
    headline: entry.preview.headline,
    summary: entry.preview.summary,
    built,
    identity: project.visualIdentity,
    display: { font: project.experienceProfile.displayFont, family: project.experienceProfile.displayFamily, weight: project.experienceProfile.displayWeight, tracking: project.experienceProfile.displayTracking, cta: project.experienceProfile.ctaShape },
    desktop: { src: entry.media.desktop, alt: project.media.desktop.alt },
    mobile,
    liveUrl: entry.liveUrl,
  }];
});

export default function WorkPage() {
  return <div className={`mn-work-index mn-environment-light ${clientFontVariables}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workListJsonLd) }} />
    <section className="mn-work-intro" data-navigation-context="Work"><Container><p className="mn-kicker">Selected Work</p><h1>The finished work gets the first word.</h1><p>Same rigor. Different worlds.</p></Container></section>
    <section aria-label="Selected work" className="mn-work-projects" data-navigation-context="Work"><WorkShowcase chapters={chapters} /></section>
    <section className="mn-work-close" data-navigation-context="Begin"><MarkClip className="mn-mark-close" clip="close-dark" mode="scrub" /><Container><p>Different identities. Different objectives. One standard of rigor.</p><div><Link href="/approach">Explore Approach</Link><Link href="/student-athletes">Student-athlete sites</Link><Link href="/start">Start a Project</Link></div></Container></section>
  </div>;
}
