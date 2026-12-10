"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { disciplines } from "@/content/disciplines";

/*
 * ML-04F — The four disciplines move sideways (DEC-068, prototype for Leo).
 * The visitor keeps scrolling down as usual; while this section is on screen, that same native scroll carries the
 * panels from right to left. Nothing intercepts the wheel, keys or touch, so every input, the scrollbar and
 * assistive technology keep working. Phones and reduced motion get the swipe deck instead.
 */

const BEATS = disciplines.length + 1;
const WIDE = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

export function DisciplineTrack({ inline = false }: { inline?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (inline) return;
    const media = window.matchMedia(WIDE);
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [inline]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!wide || !root || !track) { if (track) track.style.transform = ""; return; }
    let frame: number | null = null;
    const update = () => {
      frame = null;
      const rect = root.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const distance = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px, 0, 0)`;
      setStep(Math.min(disciplines.length, Math.round(progress * disciplines.length)));
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
    const size = () => { root.style.height = `${track.scrollWidth - window.innerWidth + window.innerHeight}px`; schedule(); };
    size();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", size);
      root.style.height = "";
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [wide]);

  // ML-05C (DEC-071): inside the sideways homepage the disciplines are one held scene. The mark stays put; each
  // discipline's part drops into place and lights while its words hand over to the next. Driven by the row's
  // progress (data-hz-progress), like the Systems film.
  useEffect(() => {
    const root = rootRef.current;
    if (!inline || !root) return;
    const names = ["", ...disciplines.map((d) => d.name), "One architecture"];
    const apply = () => {
      const raw = root.dataset.hzProgress;
      if (raw === undefined) { root.style.removeProperty("--b"); delete root.dataset.beat; delete root.dataset.hzAct; return; }
      const b = Number(raw) * BEATS;
      const beat = Math.min(BEATS, Math.round(b));
      root.style.setProperty("--b", b.toFixed(3));
      if (root.dataset.beat !== String(beat)) root.dataset.beat = String(beat);
      if (beat > 0) root.dataset.hzAct = names[beat]; else delete root.dataset.hzAct;
    };
    const watch = new MutationObserver(apply);
    watch.observe(root, { attributes: true, attributeFilter: ["data-hz-progress"] });
    // Tabbing to a block that is not on stage moves the row to its beat.
    const onFocus = (event: FocusEvent) => {
      const block = (event.target as HTMLElement).closest<HTMLElement>("[data-beat-of]");
      const panel = root.closest<HTMLElement>('[data-hz-panel="hold"]');
      const rail = root.closest<HTMLElement>('.mn-hz[data-wide="true"]');
      if (!block || !panel || !rail || block.dataset.beatOf === root.dataset.beat) return;
      const span = panel.offsetWidth - window.innerWidth;
      const top = rail.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + panel.offsetLeft + (span * Number(block.dataset.beatOf)) / BEATS, behavior: "instant" as ScrollBehavior });
      event.stopPropagation();   // the row's own focus handling would measure the stage before it moves
    };
    root.addEventListener("focusin", onFocus);
    return () => { watch.disconnect(); root.removeEventListener("focusin", onFocus); };
  }, [inline]);

  return (
    <section className={inline ? "mn-dtrack mn-environment-dark" : "mn-dtrack"} data-navigation-context="Systems" data-inline={inline || undefined} data-hz-scene={inline || undefined} data-wide={wide} ref={rootRef}>
      <div className="mn-dtrack__pin">
        <div className="mn-dtrack__rail" ref={trackRef}>
          <div className="mn-dtrack__intro" data-beat-of="0">
            <p className="mn-kicker">One connected model</p>
            <h2>We think beyond the website.</h2>
            <p className="mn-dtrack__cue" aria-hidden="true">Four disciplines <span>→</span></p>
          </div>
          {disciplines.map((discipline, index) => (
            <article className="mn-dtrack__panel" data-beat-of={index + 1} data-discipline={discipline.id} key={discipline.id}>
              <div className="mn-dtrack__text">
                <span className="mn-dtrack__no">{discipline.number}</span>
                <h3>{discipline.name}</h3>
                <p>{discipline.homeStatement}</p>
              </div>
              <Image alt="" aria-hidden="true" className="mn-dtrack__render" height={900} sizes="(max-width: 1023px) 70vw, 42vw" src={`/disciplines/${discipline.id}.webp`} width={900} />
            </article>
          ))}
          <div className="mn-dtrack__end" data-beat-of={BEATS}>
            <Image alt="" aria-hidden="true" className="mn-dtrack__render" height={900} sizes="(max-width: 1023px) 70vw, 34vw" src="/disciplines/all.webp" width={900} />
            <div>
              <p>One architecture, shaped around your objective.</p>
              <Link href="/capabilities">Explore capabilities <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
        {inline && (
          <div aria-hidden="true" className="mn-dtrack__mark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" decoding="async" loading="lazy" src="/disciplines/layers/base.webp" />
            {[...disciplines.map((d) => d.id), "all"].map((id, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" data-layer={index + 1} decoding="async" key={id} loading="lazy" src={`/disciplines/layers/${id}.webp`} style={{ "--i": index + 1 } as CSSProperties} />
            ))}
          </div>
        )}
        {wide && <ol aria-hidden="true" className="mn-dtrack__dots">{disciplines.map((d, i) => <li data-on={i < step || (i === 0 && step === 0) ? "true" : "false"} key={d.id}>{d.name}</li>)}</ol>}
      </div>
    </section>
  );
}
