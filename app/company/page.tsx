import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/foundation/Container";
import { Grid } from "@/components/foundation/Grid";
import { createMetadata } from "@/lib/seo";
import { HorizontalRail, Panel } from "@/components/home/HorizontalRail";
import { ClosingScene } from "@/components/corporate/ClosingScene";

export const metadata: Metadata = createMetadata({ title: "Company", description: "Mariner Nexus brings strategy, experience, systems, and intelligence together around the objective they are meant to serve.", path: "/company" });

/* DEC-063: Company leads with the founder (Leo chose a founder photo, 2026-12-08) and the mark.
   FOUNDER_PHOTO is the unwatermarked original Leo supplied on 2026-12-08; set it to null to show the complete mark instead. */
const FOUNDER_PHOTO: { src: string; width: number; height: number } | null = { src: "/founder/gary-mariner.webp", width: 1000, height: 1614 };

const model = [
  { n: "01", t: "Experience-based", d: "The work is shaped around what people need to understand, feel, and do.", img: "experience" },
  { n: "02", t: "Strategy-led", d: "Important decisions are made before interface production begins.", img: "strategy" },
  { n: "03", t: "Solution-specific", d: "The response fits the organization, objective, and operating reality.", img: "all" },
];
const work = [
  { slug: "jacob-mariner", name: "Jacob Mariner", src: "/case-studies/jacob-mariner/card-2612.jpg" },
  { slug: "undugu", name: "Undugu", src: "/case-studies/undugu/card-2612.webp" },
  { slug: "serene-origins", name: "Serene Origins", src: "/case-studies/serene-origins/card-2612.webp" },
  { slug: "awakening", name: "Awakening", src: "/case-studies/althea-awakening-conference/card-2612.webp" },
  { slug: "gary-mariner", name: "Gary Mariner", src: "/case-studies/gary-mariner-ii/card-2612.webp" },
  { slug: "mariner-tri-state", name: "Mariner Tri-State", src: "/case-studies/mariner-tri-state/card-2612.webp" },
  { slug: "living-memory", name: "Living Memory", src: "/case-studies/living-memory/card-2612.webp" },
  { slug: "the-mans-bible", name: "The Man’s Bible", src: "/case-studies/the-mans-bible/card-2612.webp" },
];

export default function CompanyPage() {
  return <div className="mn-corporate-page mn-environment-light mn-co">
    <HorizontalRail labels={["Company", "Leadership", "Philosophy", "Model", "The work", "Begin"]} movements={["Company", "Who leads it", "What we believe", "How we work", "Eight worlds", "Bring the objective"]}>
    <Panel><section className="mn-page-intro" data-navigation-context="Company"><Container><Grid><div><div className="mn-signal-line" /><p className="mn-kicker">Company</p><h1>Built for the space between disciplines.</h1></div><div><p>Mariner Nexus exists because strategy, experience, systems, and intelligence are too often treated as separate conversations.</p><p>We bring them together around the objective they are meant to serve.</p></div></Grid></Container></section></Panel>
    <Panel><section aria-labelledby="co-founder" className="mn-co-founder"><Container><div className="mn-co-founder__grid">
      <figure className="mn-co-founder__photo" data-photo={FOUNDER_PHOTO ? "true" : "false"}>
        {FOUNDER_PHOTO ? <Image alt="Gary Mariner, founder of Mariner Nexus." height={FOUNDER_PHOTO.height} priority sizes="(max-width: 1023px) 90vw, 40vw" src={FOUNDER_PHOTO.src} width={FOUNDER_PHOTO.width} /> : <Image alt="" aria-hidden="true" height={900} priority sizes="(max-width: 1023px) 80vw, 36vw" src="/disciplines/all.webp" width={900} />}
      </figure>
      <div className="mn-co-founder__copy">
        <p className="mn-kicker">Leadership</p>
        <h2 id="co-founder">Led by Gary Mariner.</h2>
        <p>Mariner Nexus is led by Gary Mariner and works with organizations and individuals creating, evolving, or transforming their digital presence.</p>
        <p>The company does not manufacture scale. It builds trust through clarity, method, adaptability, and the quality of the work itself.</p>
        <div className="mn-co-founder__links"><Link href="/work/gary-mariner">See Gary’s own transformation record <span aria-hidden="true">→</span></Link></div>
      </div>
    </div></Container></section></Panel>
    <Panel><section className="mn-company-principles"><Container><Grid><div><p className="mn-kicker">Philosophy</p><h2>Business before interface.</h2></div><div><p>Digital work should strengthen how an organization presents itself, engages people, and operates. It should not begin with a predetermined product or technical preference.</p><blockquote>“We don’t build digital experiences in isolation. We build them around the business they are meant to serve.”</blockquote></div></Grid></Container></section></Panel>
    <Panel><section aria-labelledby="co-model" className="mn-co-model"><Container><p className="mn-kicker">Operating model</p><h2 className="mn-sr-only" id="co-model">Operating model</h2><ol>{model.map((m) => <li key={m.n}><Image alt="" aria-hidden="true" height={900} loading="lazy" sizes="(max-width: 767px) 60vw, 22vw" src={`/disciplines/${m.img}.webp`} width={900} /><span>{m.n}</span><h3>{m.t}</h3><p>{m.d}</p></li>)}</ol></Container></section></Panel>
    <Panel><section aria-labelledby="co-work" className="mn-co-work"><Container><div className="mn-co-work__head"><p className="mn-kicker">The work</p><h2 id="co-work">Eight projects. Eight different worlds.</h2><Link href="/work">Explore Work <span aria-hidden="true">→</span></Link></div><ul>{work.map((w) => <li key={w.slug}><Link href={`/work/${w.slug}`}><span className="mn-co-work__shot"><Image alt={`The live ${w.name} site.`} height={750} loading="lazy" sizes="(max-width: 767px) 45vw, 24vw" src={w.src} width={1200} /></span><span className="mn-co-work__name">{w.name} <span aria-hidden="true">→</span></span></Link></li>)}</ul></Container></section></Panel>
    <Panel><ClosingScene context="Begin" kicker="Corporate Discipline × Creative Ambition" title="Credible in the room. Capable beyond expectation." lead="Bring the objective. We’ll help determine what needs to exist around it." primary={{ href: "/start", label: "Start a conversation" }} links={[{ href: "/approach", label: "See the approach" }, { href: "/work", label: "See the work" }]} /></Panel>
    </HorizontalRail>
  </div>;
}
