import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/foundation/Container";

/* Leo 2026-12-08: impact first. Each world is shown whole, in its own colours, never cropped behind a label. */
export const worlds = [
  { id: "jacob-mariner", name: "Jacob Mariner", signal: "Athlete · Recruiting · Evidence", image: "/case-studies/jacob-mariner/card-2612.jpg", bg: "#0a0b0b", fg: "#ffffff", accent: "#ff4f5a" },
  { id: "undugu", name: "Undugu", signal: "Nonprofit · Brotherhood · Movement", image: "/case-studies/undugu/card-2612.webp", bg: "#241636", fg: "#ffffff", accent: "#cbb8ef" },
  { id: "serene-origins", name: "Serene Origins", signal: "Botanical blend · Ingredient clarity", image: "/case-studies/serene-origins/card-2612.webp", bg: "#e8eddf", fg: "#25382b", accent: "#4c5f40" },
  { id: "awakening", name: "Awakening", signal: "Retreat · Immersion · Possibility", image: "/case-studies/althea-awakening-conference/card-2612.webp", bg: "#f1e7ed", fg: "#2e1d31", accent: "#6b4a6c" },
  { id: "gary-mariner", name: "Gary Mariner", signal: "Leadership · Professional identity", image: "/case-studies/gary-mariner-ii/card-2612.webp", bg: "#05070a", fg: "#f3f1ec", accent: "#9db0ff" },
  { id: "mariner-tri-state", name: "Mariner Tri-State Limousine", signal: "Funeral livery · Family-owned · Brooklyn", image: "/case-studies/mariner-tri-state/card-2612.webp", bg: "#102a23", fg: "#faf8f3", accent: "#c9b98f" },
  { id: "living-memory", name: "Living Memory", signal: "Original platform · Patented world map", image: "/case-studies/living-memory/card-2612.webp", bg: "#06090d", fg: "#f4f1ea", accent: "#e5c682" },
  { id: "the-mans-bible", name: "The Man’s Bible", signal: "Private platform · Personal authorship", image: "/case-studies/the-mans-bible/card-2612.webp", bg: "#f2ede4", fg: "#112323", accent: "#684015" },
];

export function RangeMoment() {
  return <section className="mn-home-range" data-navigation-context="Work"><Container><div className="mn-home-range__heading"><p className="mn-kicker">Range of Worlds</p><h2>The same starting point does not require the same digital answer.</h2><p>Different audiences, identities, and objectives require different digital architectures.</p></div><ul className="mn-range-worlds">{worlds.map((world) => <li key={world.id} style={{ "--w-bg": world.bg, "--w-fg": world.fg, "--w-accent": world.accent } as React.CSSProperties}><Link href={`/work/${world.id}`}><span className="mn-range-worlds__shot"><Image alt={`The live ${world.name} site.`} height={750} loading="lazy" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 50vw, 34vw" src={world.image} width={1200} /></span><span className="mn-range-worlds__label"><span>{world.signal}</span><strong>{world.name} <span aria-hidden="true">→</span></strong></span></Link></li>)}</ul><Link className="mn-range-worlds__all" href="/work">Explore Work <span aria-hidden="true">→</span></Link></Container><div className="mn-home-range__reconvergence"><Container><p>Different surfaces. One architectural discipline.</p><span aria-hidden="true">Experience → Structure → System → Intelligence when useful</span></Container></div></section>;
}
