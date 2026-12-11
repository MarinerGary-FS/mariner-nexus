import type { Metadata } from "next";
import { Container } from "@/components/foundation/Container";
import { Grid } from "@/components/foundation/Grid";
import { SectionLink } from "@/components/corporate/SectionLink";
import { MarinerThread } from "@/components/foundation/MarinerThread";
import { CapabilitySystemsMap } from "@/components/systems/CapabilitySystemsMap";
import { disciplines } from "@/content/disciplines";
import { createMetadata } from "@/lib/seo";
import { MarkClip } from "@/components/motion/MarkClip";
import { CapabilityScenes, type CapabilityScene } from "@/components/capabilities/CapabilityScenes";
import { HorizontalRail, Panel } from "@/components/home/HorizontalRail";

const byId = Object.fromEntries(disciplines.map((d) => [d.id, d]));

/* DEC-056: each discipline is one lit part of the mark, three plain outcomes,
   the full list on demand, and one real proof from a live record. */
const scenes: CapabilityScene[] = [
  { discipline: byId.strategy, part: "The frame", outcomes: ["A clear decision about what should exist, before anything is built.", "A path for each audience, from first visit to next step.", "A platform choice that fits the work and the team that runs it."], proof: { record: "Serene Origins", href: "/work/serene-origins", line: "One principle set the whole launch: the full label appears before the price does.", src: "/case-studies/serene-origins/live-desktop-2612.webp", alt: "The live Serene Origins homepage introducing its first botanical blend.", width: 1600, height: 1000 } },
  { discipline: byId.experience, part: "The blades", outcomes: ["A first impression that matches the organization behind it.", "Pages that lead people toward the action that matters.", "The same message, composed for the phone and the desktop."], proof: { record: "Jacob Mariner", href: "/work/jacob-mariner", line: "Film leads the experience, so a recruiter sees the athlete play before reading a word.", src: "/case-studies/jacob-mariner/film-experience-2612.jpg", alt: "The live Jacob Mariner site leading with game film.", width: 1440, height: 900 } },
  { discipline: byId.systems, part: "The pillars and base", outcomes: ["Every registration, inquiry or payment lands somewhere useful.", "Content the team can update without rebuilding the site.", "Measurement that shows what people actually do."], proof: { record: "Undugu", href: "/work/undugu", line: "Event and program pages connect visitors to real registration and donation steps.", src: "/case-studies/undugu/live-desktop-2612.webp", alt: "The live Undugu homepage with paths into events, programs and support.", width: 1600, height: 1000 } },
  { discipline: byId.intelligence, part: "The chevrons and core", outcomes: ["Information that keeps its source and its context.", "Evidence that surfaces when a decision needs it.", "People stay in the loop on every action that matters."], proof: { record: "Jacob Mariner", href: "/work/jacob-mariner", line: "Every claim is labelled by its source, and nothing is inferred that was not published.", src: "/case-studies/jacob-mariner/provenance-evidence-2612.jpg", alt: "The live Jacob Mariner site showing source-posted game cuts and a no-inferred-statistics statement.", width: 1440, height: 960 } },
];

export const metadata: Metadata = createMetadata({ title: "Capabilities", description: "Strategy, experience, systems, and intelligence shaped around the organization and objective they are meant to serve.", path: "/capabilities", image: "/og/capabilities", imageAlt: "Mariner Nexus capabilities: Strategy, Experience, Systems, and Intelligence." });

export default function CapabilitiesPage() {
  return <div className="mn-corporate-page mn-environment-light">
    <HorizontalRail labels={["Capabilities", "The four", "Information", "Together"]} movements={["Capabilities", "Four parts of one mark", "From input to action", "One connected response"]}>
    <Panel><section className="mn-page-intro" data-navigation-context="Experience"><Container><Grid><div><div className="mn-signal-line" /><p className="mn-kicker">Capabilities</p><h1>Strategy. Experience. Systems. Intelligence.</h1></div><div><p>Mariner Nexus combines four disciplines to create connected digital environments that strengthen how organizations present themselves, engage people, operate, and use information.</p><p>A new website—or an intelligence layer—is not always the answer. The work begins by determining what needs to exist.</p></div></Grid></Container></section></Panel>
    <Panel hold><section aria-label="The four disciplines" className="mn-capability-sequence mn-cap-sequence" data-navigation-context="Systems"><Container><CapabilityScenes scenes={scenes} /></Container></section></Panel>
    <Panel><section aria-label="From input to useful action" className="mn-capability-sequence mn-cap-map" data-navigation-context="Systems"><Container><CapabilitySystemsMap /><MarinerThread label="Strategy shapes Experience, Systems, and Intelligence as one connected response" nodes={4} /></Container></section></Panel>
    <Panel><section className="mn-corporate-close mn-environment-dark" data-navigation-context="Approach"><Container><MarkClip className="mn-mark-close" clip="close-dark" mode="scrub" /><Grid><p className="mn-kicker">The relationship</p><div><h2>The disciplines move together.</h2><p>Strategy shapes Experience, Systems, and Intelligence. Each layer informs the others. The result is one connected operation designed around the objective—not a stack of disconnected services.</p><div><SectionLink href="/approach">Understand the approach</SectionLink><SectionLink href="/student-athletes">Student-athlete sites</SectionLink><SectionLink href="/start">Bring us the objective</SectionLink></div></div></Grid></Container></section></Panel>
    </HorizontalRail>
  </div>;
}
