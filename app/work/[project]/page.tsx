import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/foundation/Container";
import { Grid } from "@/components/foundation/Grid";
import { MarinerThread } from "@/components/foundation/MarinerThread";
import { ExternalProjectLink } from "@/components/work/ExternalProjectLink";
import { ProjectFrame } from "@/components/work/ProjectFrame";
import { ProjectIdentityBoundary } from "@/components/work/ProjectIdentityBoundary";
import { JacobBefore, JacobBuilt, JacobChanged, JacobIdea, RecordBefore, RecordBuilt, RecordChanged, RecordIdea, RecordOfferBlock } from "@/components/work/RecordStory";
import { getPublishedProject, publishedProjects } from "@/content/projects";
import { absoluteUrl, createMetadata, siteName } from "@/lib/seo";
import { MarkClip } from "@/components/motion/MarkClip";
import { SiteWalk } from "@/components/work/SiteWalk";
import { clientFontVariables } from "@/lib/client-fonts";

type ProjectPageProps = { params: Promise<{ project: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return publishedProjects.map(({ slug }) => ({ project: slug })); }

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getPublishedProject((await params).project);
  if (!project) return {};
  return createMetadata({ title: project.metadata.title, description: project.metadata.description, path: `/work/${project.slug}`, image: project.metadata.ogImage, imageAlt: `${project.clientName} — Transformation Record ${project.presentation.recordNumber} by Mariner Nexus.`, type: "article" });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getPublishedProject((await params).project);
  if (!project) notFound();

  const isJacob = project.slug === "jacob-mariner" && Boolean(project.intelligenceRecord);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(`/work/${project.slug}`)}#transformation-record`,
    name: `${project.clientName} — Transformation Record ${project.presentation.recordNumber}`,
    headline: project.shortTransformation,
    abstract: project.metadata.description,
    url: absoluteUrl(`/work/${project.slug}`),
    image: absoluteUrl(project.metadata.ogImage),
    creator: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
    about: { "@type": "Thing", name: project.clientName },
    mainEntityOfPage: absoluteUrl(`/work/${project.slug}`),
  };

  return <div className={clientFontVariables}><ProjectFrame identity={project.visualIdentity}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <div className="mn-project-context" data-navigation-context="Work"><Container><Link href="/work">← Return to Work</Link><p>Mariner Nexus / Transformation Record {project.presentation.recordNumber}</p></Container></div>
    <ProjectIdentityBoundary experience={project.experienceProfile} identity={project.visualIdentity} project={project.slug} variant="record"><article>
      <header className={`mn-project-opening${isJacob ? " mn-jacob-opening" : ""}`} data-navigation-context="Work"><Container>{isJacob ? <><div className="mn-jacob-opening__identity"><div><p>{project.presentation.recordNumber} / Transformation Record</p><p>{project.presentation.taxonomy}</p></div><h1>{project.clientName}</h1></div><div className="mn-jacob-opening__statement"><h2>{project.shortTransformation}</h2><p>{project.presentation.heroSummary}</p><ExternalProjectLink href={project.liveUrl}>{project.presentation.heroCta}</ExternalProjectLink></div><MarinerThread label="Jacob Mariner’s identity leads into the operating athlete intelligence experience" nodes={3} tone="project" /></> : <><div className="mn-project-opening-meta"><p>{project.clientName}</p><h1>{project.shortTransformation}</h1></div><MarinerThread label={`The ${project.clientName} identity leads into finished project proof`} nodes={2} tone="project" /><figure><Image alt={project.media.desktop.alt} fetchPriority="high" height={project.media.desktop.height} loading="eager" priority sizes="(max-width: 768px) calc(100vw - 40px), calc(100vw - 116px)" src={project.media.desktop.src} width={project.media.desktop.width} /><figcaption>The finished {project.clientName} digital experience.</figcaption></figure></>}</Container></header>

      {isJacob && project.intelligenceRecord ? <>
        <JacobBefore project={project} record={project.intelligenceRecord} />
        <JacobIdea project={project} record={project.intelligenceRecord} />
        <JacobBuilt project={project} record={project.intelligenceRecord} walk={project.media.siteWalk ? <SiteWalk capture={project.media.siteWalk} capturedOn={project.presentation.capturedOn ?? "8 December 2026"} clientName={project.clientName} liveUrl={project.liveUrl} /> : null} />
        <JacobChanged project={project} record={project.intelligenceRecord} />
        <RecordOfferBlock slug={project.slug} />
      </> : <>
        <RecordBefore project={project} />
        <RecordIdea project={project} />
        <RecordBuilt project={project} walk={project.media.siteWalk ? <SiteWalk capture={project.media.siteWalk} capturedOn={project.presentation.capturedOn ?? "8 December 2026"} clientName={project.clientName} liveUrl={project.liveUrl} /> : null} />
        <RecordChanged project={project} />
        <RecordOfferBlock slug={project.slug} />
      </>}
    </article></ProjectIdentityBoundary>
    <footer className="mn-project-continuation" data-navigation-context="Begin"><Container><MarkClip className="mn-mark-close" clip="close-light" mode="scrub" /><Grid><div><p className="mn-kicker">Continue exploring</p><h2>What could Mariner Nexus do with yours?</h2></div><div><Link href="/capabilities">Explore capabilities</Link><Link href="/start">Start a Project</Link></div></Grid></Container></footer>
  </ProjectFrame></div>;
}
