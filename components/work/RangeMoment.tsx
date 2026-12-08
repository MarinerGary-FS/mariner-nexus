import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/foundation/Container";
import { ProjectMorph } from "@/components/work/ProjectMorph";

const worlds = [
  { id: "jacob-mariner", slug: "jacob-mariner", name: "Jacob Mariner", signal: "Athlete · Recruiting · Intelligence", image: "/case-studies/jacob-mariner/card.jpg" },
  { id: "undugu", slug: "undugu", name: "Undugu", signal: "501(c)(3) nonprofit organization · Brotherhood · Community · Movement · Participation", image: "/case-studies/undugu/card.webp" },
  { id: "serene", slug: "serene-origins", name: "Serene Origins", signal: "Privacy · Calm", image: "/case-studies/serene-origins/card.webp" },
  { id: "awakening", slug: "awakening", name: "Awakening", signal: "Immersion · Possibility", image: "/case-studies/althea-awakening-conference/card.webp" },
];

export function RangeMoment() {
  return <section className="mn-home-range" data-navigation-context="Work"><Container><div className="mn-home-range__heading"><p className="mn-kicker">Range of Worlds</p><h2 data-reveal="lines">The same starting point does not require the same digital answer.</h2><p>Different audiences, identities, and objectives require different digital architectures.</p></div><div className="mn-home-range__worlds">{worlds.map((world) => <ProjectMorph key={world.name} project={world.slug}><article data-world={world.id}><Image alt="" data-reveal="sharpen" height={750} loading="lazy" sizes="(max-width: 767px) calc(100vw - 40px), 25vw" src={world.image} width={1200} /><div><p>{world.signal}</p><h3><Link href={`/work/${world.slug}`}>{world.name}</Link></h3></div></article></ProjectMorph>)}</div><Link href="/work">Explore Work <span aria-hidden="true">→</span></Link></Container><div className="mn-home-range__reconvergence"><Container><p>Different surfaces. One architectural discipline.</p><span aria-hidden="true">Experience → Structure → System → Intelligence when useful</span></Container></div></section>;
}
