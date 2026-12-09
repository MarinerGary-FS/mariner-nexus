"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

/*
 * ML-05 — The sideways homepage (DEC-069, owner-requested; overrides the doctrine's horizontal-scroll ban for the
 * homepage only, on wide screens).
 * The whole page is a row of full-screen panels. The visitor scrolls exactly as on any page (wheel, trackpad,
 * keys, scrollbar); that native vertical scroll moves the row from right to left. Nothing intercepts input.
 * Panels marked `hold` are wider than the screen: their stage stays put while the row passes, and their scene
 * receives progress (the Systems film plays). Keyboard focus brings its panel into view, the position indicator
 * jumps to any panel, and the DOM stays in reading order for screen readers.
 * Phones, short screens and reduced motion get the ordinary vertical page.
 */

const WIDE = "(min-width: 64rem) and (min-height: 34rem) and (prefers-reduced-motion: no-preference)";

export function HorizontalRail({ labels, children }: { labels: string[]; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const media = window.matchMedia(WIDE);
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    if (!root || !rail) return;
    const panels = Array.from(rail.querySelectorAll<HTMLElement>(":scope > [data-hz-panel]"));
    if (!wide) {
      root.style.height = "";
      rail.style.transform = "";
      panels.forEach((panel) => { const stage = panel.querySelector<HTMLElement>("[data-hz-stage]"); if (stage) stage.style.transform = ""; panel.querySelectorAll<HTMLElement>("[data-hz-scene]").forEach((el) => delete el.dataset.hzProgress); });
      return;
    }
    let frame: number | null = null;
    let travel = 0;
    const top = () => root.getBoundingClientRect().top + window.scrollY;

    const update = () => {
      frame = null;
      const vw = window.innerWidth;
      const x = Math.min(travel, Math.max(0, window.scrollY - top()));
      rail.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
      let current = 0;
      panels.forEach((panel, index) => {
        if (panel.offsetLeft <= x + vw * 0.5) current = index;
        if (panel.dataset.hzPanel !== "hold") return;
        const span = Math.max(1, panel.offsetWidth - vw);
        const offset = Math.min(span, Math.max(0, x - panel.offsetLeft));
        const stage = panel.querySelector<HTMLElement>("[data-hz-stage]");
        if (stage) stage.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
        panel.querySelectorAll<HTMLElement>("[data-hz-scene]").forEach((el) => { el.dataset.hzProgress = (offset / span).toFixed(4); });
      });
      setActive(current);
      setProgress(travel ? x / travel : 0);
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
    const size = () => {
      travel = Math.max(0, rail.scrollWidth - window.innerWidth);
      root.style.height = `${travel + window.innerHeight}px`;
      schedule();
    };
    // Tabbing to anything that sits off to the side brings it on screen.
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-hz-panel]")) return;
      const x = Math.min(travel, Math.max(0, window.scrollY - top()));
      const box = target.getBoundingClientRect();
      if (box.left >= 0 && box.right <= window.innerWidth) return;
      const want = Math.min(travel, Math.max(0, x + box.left - window.innerWidth * 0.08));
      window.scrollTo({ top: top() + want, behavior: "instant" as ScrollBehavior });
      update();
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(rail);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", size);
    rail.addEventListener("focusin", onFocus);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", size);
      rail.removeEventListener("focusin", onFocus);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [wide]);

  const jump = (index: number) => {
    const root = rootRef.current;
    const panel = railRef.current?.querySelectorAll<HTMLElement>(":scope > [data-hz-panel]")[index];
    if (!root || !panel) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, (railRef.current?.scrollWidth ?? 0) - window.innerWidth);
    window.scrollTo({ top: top + Math.min(travel, panel.offsetLeft), behavior: "smooth" });
  };

  return (
    <div className="mn-hz" data-wide={wide} ref={rootRef}>
      <div className="mn-hz__view">
        <div className="mn-hz__rail" ref={railRef}>{children}</div>
        {wide && (
          <nav aria-label="Homepage sections" className="mn-hz__nav">
            <span aria-hidden="true" className="mn-hz__bar"><i style={{ transform: `scaleX(${progress.toFixed(3)})` }} /></span>
            <ol>
              {labels.map((label, index) => (
                <li key={label}><button aria-current={index === active ? "step" : undefined} onClick={() => jump(index)} type="button">{label}</button></li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </div>
  );
}

export function Panel({ hold = false, auto = false, children }: { hold?: boolean; auto?: boolean; children: ReactNode }) {
  return <div className="mn-hz__panel" data-hz-auto={auto || undefined} data-hz-panel={hold ? "hold" : "panel"}>{hold ? <div className="mn-hz__stage" data-hz-stage>{children}</div> : children}</div>;
}
