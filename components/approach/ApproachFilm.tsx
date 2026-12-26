"use client";

import { useEffect, useRef, useState } from "react";

/*
 * DEC-062 — The method assembles the mark. Each step of the Approach brings one part of the mark into place;
 * the mark is complete at Launch and comes alive at Evolve. Native scroll scrubs pre-rendered frames.
 * Reduced motion and no JavaScript show the finished mark beside an ordinary list.
 */
const FRAMES = 64;
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const frameSrc = (set: "d" | "m", frame: number) => `/approach-film/${set}/f${String(frame).padStart(2, "0")}.webp`;

export type ApproachStep = { number: string; title: string; description: string; part: string };

export function ApproachFilm({ steps }: { steps: ApproachStep[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || !window.matchMedia(MOTION_QUERY).matches) return;
    const set: "d" | "m" = window.matchMedia("(min-width: 64rem)").matches ? "d" : "m";
    const stacked = window.matchMedia("(max-width: 63.99rem)");
    const images: HTMLImageElement[] = [];
    for (let f = 1; f <= FRAMES; f += 1) { const im = new Image(); im.decoding = "async"; im.src = frameSrc(set, f); images.push(im); }
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
    let shown = -1;
    let raf: number | null = null;

    const draw = (index: number) => {
      const image = images[index];
      if (!image || !image.complete || image.naturalWidth === 0 || index === shown) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.round(canvas.clientWidth * ratio);
      if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(image, 0, 0, size, size);
      shown = index;
    };

    // Progress runs from the first step reaching the stage line to the last step reaching it.
    const update = () => {
      raf = null;
      // DEC-072: in the sideways view the row's progress drives the film directly.
      const held = root.dataset.hzProgress;
      if (held !== undefined) {
        const s = Math.min(items.length - 0.001, Number(held) * items.length);
        const at = Math.floor(s);
        setActive(at);
        root.dataset.hzAct = steps[at]?.title ?? "";
        draw(Math.min(FRAMES - 1, Math.max(0, Math.round((s + 0.85) * (FRAMES / items.length) - 1))));
        return;
      }
      delete root.dataset.hzAct;
      // Stacked layout: the mark holds the top half, so a step takes over as its words enter below it, not once they have passed under it.
      const line = window.innerHeight * (stacked.matches ? 0.77 : 0.55);
      const tops = items.map((el) => el.getBoundingClientRect().top + Math.min(el.offsetHeight / 2, window.innerHeight * 0.12));
      let step = 0;
      tops.forEach((t, i) => { if (t <= line) step = i; });
      const cur = tops[step];
      const next = tops[step + 1];
      const within = next === undefined ? Math.min(1, Math.max(0, (line - cur) / (window.innerHeight * 0.3))) : Math.min(1, Math.max(0, (line - cur) / (next - cur)));
      const per = FRAMES / items.length;
      const index = Math.min(FRAMES - 1, Math.max(0, Math.round((step + within + 0.85) * per - 1)));   // each part lands as its step reaches the line
      setActive(step);
      draw(index);
    };
    const onScroll = () => { if (raf === null) raf = requestAnimationFrame(update); };
    const watch = new MutationObserver(onScroll);
    watch.observe(root, { attributes: true, attributeFilter: ["data-hz-progress"] });
    const onFocus = (event: FocusEvent) => {
      const item = (event.target as HTMLElement).closest<HTMLElement>("[data-step]");
      const panel = root.closest<HTMLElement>('[data-hz-panel="hold"]');
      const rail = root.closest<HTMLElement>('.mn-hz[data-wide="true"]');
      if (!item || !panel || !rail) return;
      const span = panel.offsetWidth - window.innerWidth;
      const top = rail.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + panel.offsetLeft + (span * (Number(item.dataset.step) + 0.5)) / items.length, behavior: "instant" as ScrollBehavior });
      event.stopPropagation();
    };
    root.addEventListener("focusin", onFocus);
    const start = () => { setEnhanced(true); update(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); };
    if (images[0].complete) start(); else images[0].addEventListener("load", start, { once: true });
    images.forEach((im) => im.addEventListener("load", () => { if (raf === null) raf = requestAnimationFrame(update); }, { once: true }));
    return () => { watch.disconnect(); root.removeEventListener("focusin", onFocus); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf !== null) cancelAnimationFrame(raf); };
  }, [steps]);

  return (
    <div className="mn-approach-film" data-hz-scene data-enhanced={enhanced} ref={rootRef}>
      <div aria-hidden="true" className="mn-approach-film__stage">
        <div className="mn-approach-film__mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" decoding="async" height={800} loading="lazy" src={frameSrc("d", FRAMES)} width={800} />
          <canvas ref={canvasRef} />
        </div>
        <p className="mn-approach-film__caption"><span>{steps[active]?.number}</span>{steps[active]?.part}</p>
      </div>
      <ol className="mn-approach-film__steps">
        {steps.map((s, i) => (
          <li data-active={enhanced ? i === active : undefined} data-done={enhanced ? i < active : undefined} data-step={i} key={s.number}>
            <span>{s.number}</span>
            <h2>{s.title}</h2>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
