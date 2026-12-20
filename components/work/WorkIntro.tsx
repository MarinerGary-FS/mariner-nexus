"use client";

import { useEffect, useRef, useState } from "react";

/*
 * ML-03K — The Work page opens on the mark (DEC-064).
 * The finished mark rests in graphite. As the visitor scrolls (native scroll, nothing pinned against their will),
 * the view moves into its hexagonal core: the mark grows around the core and falls away, leaving the core's
 * outline at the size of the first chapter's window, which then opens onto the first client's live site.
 * Phones, reduced motion and no JavaScript get the mark at rest beside the headline.
 */

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const WIDE_QUERY = "(min-width: 64rem)";
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
// The core's centre and width as fractions of the mark render (public/mark/close-dark/f30.webp).
const CORE_X = 0.511;
const CORE_Y = 0.5;
const CORE_WIDTH = 0.16;

export function WorkIntro() {
  const rootRef = useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia(MOTION_QUERY).matches) return;
    const wide = window.matchMedia(WIDE_QUERY);
    let frame: number | null = null;

    const update = () => {
      frame = null;
      const mark = root.querySelector<HTMLElement>("[data-mark]");
      const hex = root.querySelector<HTMLElement>("[data-hex]");
      if (!mark || !hex) return;
      if (!wide.matches) {
        root.style.removeProperty("--p");
        mark.style.transform = "";
        hex.style.transform = "";
        return;
      }
      const rect = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      const p = clamp(-rect.top / Math.max(1, rect.height - viewport));
      const zoom = ease(clamp((p - 0.08) / 0.8));
      // The first chapter's window starts as a hexagon of radius 0.2 x the shorter side of the screen.
      // Its width (flat side to flat side) is radius x sqrt(3).
      const target = Math.min(viewport, window.innerWidth) * 0.2 * Math.sqrt(3);
      const core = mark.offsetWidth * CORE_WIDTH;
      const scale = 1 + (target / core - 1) * zoom;
      mark.style.transform = `scale(${scale.toFixed(3)})`;
      hex.style.transform = `translate(-50%, -50%) scale(${(core / target + (1 - core / target) * zoom).toFixed(3)})`;
      root.style.setProperty("--p", p.toFixed(3));
      root.style.setProperty("--zoom", zoom.toFixed(3));
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
    setEnhanced(true);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    wide.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      wide.removeEventListener("change", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="mn-work-intro mn-work-aperture" data-enhanced={enhanced} data-navigation-context="Work" ref={rootRef}>
      <div className="mn-work-aperture-stage">
        <div className="mn-work-aperture-copy">
          <p className="mn-kicker">Selected Work</p>
          <h1>The finished work gets the first word.</h1>
          <p>Eight projects. Eight different worlds. Each one opens through the core of the mark.</p>
        </div>
        <div className="mn-work-aperture-object" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" data-mark decoding="async" height={720} src="/mark/close-dark/f30.webp" style={{ transformOrigin: `${CORE_X * 100}% ${CORE_Y * 100}%` }} width={720} />
          <svg className="mn-work-aperture-hex" data-hex style={{ left: `${CORE_X * 100}%`, top: `${CORE_Y * 100}%` }} viewBox="-0.87 -1 1.74 2"><polygon points="0,-1 0.866,-0.5 0.866,0.5 0,1 -0.866,0.5 -0.866,-0.5" /></svg>
        </div>
        <p className="mn-work-aperture-cue" aria-hidden="true">Scroll to enter</p>
      </div>
    </section>
  );
}
