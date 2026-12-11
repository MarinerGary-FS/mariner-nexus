"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Discipline, DisciplineId } from "@/content/disciplines";
import { LayeredMark } from "@/components/motion/LayeredMark";

export type CapabilityProof = { record: string; href: string; line: string; src: string; alt: string; width: number; height: number };
export type CapabilityScene = { discipline: Discipline; part: string; outcomes: string[]; proof: CapabilityProof };

/* ML-03F (DEC-056): one mark, four lit parts. Native scroll only — the sticky
   stage crossfades to the part that belongs to the discipline in view. */
export function CapabilityScenes({ scenes }: { scenes: CapabilityScene[] }) {
  const [active, setActive] = useState<DisciplineId>(scenes[0].discipline.id);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const articles = root.current?.querySelectorAll<HTMLElement>("[data-scene]");
    if (!articles?.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (root.current?.dataset.hzProgress !== undefined) return;   // the sideways view picks the scene instead
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.getAttribute("data-scene") as DisciplineId);
    }, { rootMargin: "-45% 0px -45% 0px" });
    articles.forEach((a) => observer.observe(a));
    return () => observer.disconnect();
  }, []);

  // DEC-072: inside the sideways view this is a held scene. The row's progress picks the discipline, and each part of
  // the mark drops in and lights as its discipline takes the stage.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const count = scenes.length;
    const apply = () => {
      const raw = el.dataset.hzProgress;
      if (raw === undefined) { el.style.removeProperty("--b"); delete el.dataset.hzAct; return; }
      const p = Number(raw) * count;
      const index = Math.min(count - 1, Math.floor(p));
      el.style.setProperty("--b", (p + 0.9).toFixed(3));
      el.dataset.hzAct = scenes[index].discipline.name;
      setActive(scenes[index].discipline.id);
    };
    const watch = new MutationObserver(apply);
    watch.observe(el, { attributes: true, attributeFilter: ["data-hz-progress"] });
    const onFocus = (event: FocusEvent) => {
      const article = (event.target as HTMLElement).closest<HTMLElement>("[data-scene]");
      const panel = el.closest<HTMLElement>('[data-hz-panel="hold"]');
      const rail = el.closest<HTMLElement>('.mn-hz[data-wide="true"]');
      if (!article || !panel || !rail) return;
      const index = scenes.findIndex((s) => s.discipline.id === article.dataset.scene);
      const span = panel.offsetWidth - window.innerWidth;
      const top = rail.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + panel.offsetLeft + (span * (index + 0.5)) / count, behavior: "instant" as ScrollBehavior });
      event.stopPropagation();
    };
    el.addEventListener("focusin", onFocus);
    return () => { watch.disconnect(); el.removeEventListener("focusin", onFocus); };
  }, [scenes]);

  return <div className="mn-cap-scenes" data-hz-scene ref={root}>
    <div aria-hidden="true" className="mn-cap-stage">
      <div className="mn-cap-stage__frame">
        {scenes.map((s) => <Image alt="" className="mn-cap-stage__part" data-on={s.discipline.id === active} height={900} key={s.discipline.id} sizes="(min-width: 64rem) 40vw, 1px" src={`/disciplines/${s.discipline.id}.webp`} width={900} />)}
      </div>
      <LayeredMark className="mn-cap-stage__layers" layers={scenes.map((s) => s.discipline.id)} />
      <p className="mn-cap-stage__caption">{scenes.find((s) => s.discipline.id === active)?.part}</p>
    </div>
    <div className="mn-cap-scenes__list">
      {scenes.map(({ discipline, part, outcomes, proof }) => <article aria-labelledby={`cap-${discipline.id}`} className="mn-cap-scene" data-discipline={discipline.id} data-on={discipline.id === active} data-scene={discipline.id} key={discipline.id}>
        <Image alt="" aria-hidden="true" className="mn-cap-scene__part" height={900} sizes="(min-width: 64rem) 1px, 70vw" src={`/disciplines/${discipline.id}.webp`} width={900} />
        <p className="mn-cap-scene__number"><span>{discipline.number}</span> {part}</p>
        <h2 id={`cap-${discipline.id}`}>{discipline.name}</h2>
        <p className="mn-cap-scene__statement">{discipline.capabilityStatement}</p>
        <ul className="mn-cap-scene__outcomes">{outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
        <details className="mn-cap-scene__all"><summary>Everything inside {discipline.name} <span aria-hidden="true">+</span></summary><ul>{discipline.capabilities.map((c) => <li key={c}>{c}</li>)}</ul></details>
        {discipline.id === "intelligence" && <p className="mn-capability-boundary">Useful intelligence supports human judgment and approved workflows. It does not promise autonomous business operation.</p>}
        <Link className="mn-cap-proof" href={proof.href}>
          <span className="mn-cap-proof__shot"><Image alt={proof.alt} height={proof.height} loading="lazy" sizes="(min-width: 64rem) 30vw, 90vw" src={proof.src} width={proof.width} /></span>
          <span className="mn-cap-proof__text"><span className="mn-kicker">In the work · {proof.record}</span><span>{proof.line}</span><span className="mn-cap-proof__go">See the record <span aria-hidden="true">→</span></span></span>
        </Link>
      </article>)}
    </div>
  </div>;
}
