"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Plays a short pre-rendered clip of the Mariner Nexus mark (DEC-051).
 * "play": once when first seen (Arrival). "scrub": tied to native scroll as the element enters (closing scenes).
 * The final frame is the static image, so reduced motion and no JavaScript show the finished mark.
 */

export type MarkClipName = "arrival-light" | "close-light" | "close-dark";
const FRAME_COUNT: Record<MarkClipName, number> = { "arrival-light": 24, "close-light": 30, "close-dark": 30 };
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const src = (clip: MarkClipName, frame: number) => `/mark/${clip}/f${String(frame).padStart(2, "0")}.webp`;

type MarkClipProps = { clip: MarkClipName; mode: "play" | "scrub"; className?: string; priority?: boolean };

// In the dark theme the light-lit clips give way to the graphite render of the same mark (DEC-066).
const isDarkTheme = () => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

export function MarkClip({ clip: requested, mode, className, priority = false }: MarkClipProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [dark, setDark] = useState(false);
  const themed = requested.endsWith("-light");
  const clip: MarkClipName = themed && dark ? "close-dark" : requested;
  const count = FRAME_COUNT[clip];

  useEffect(() => {
    if (!themed) return;
    const sync = () => setDark(isDarkTheme());
    sync();
    const watcher = new MutationObserver(sync);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watcher.disconnect();
  }, [themed]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || !window.matchMedia(MOTION_QUERY).matches) return;
    const images: HTMLImageElement[] = [];
    let shown = -1;
    let raf: number | null = null;
    let loaded = false;

    const draw = (index: number) => {
      const image = images[index];
      if (!image || !image.complete || image.naturalWidth === 0 || index === shown) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.round(canvas.clientWidth * ratio);
      if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
      const context = canvas.getContext("2d");
      if (!context) return;
      context.clearRect(0, 0, size, size);
      context.drawImage(image, 0, 0, size, size);
      shown = index;
    };

    const load = () => {
      if (loaded) return;
      loaded = true;
      for (let frame = 1; frame <= count; frame += 1) {
        const image = new Image();
        image.decoding = "async";
        image.src = src(clip, frame);
        images.push(image);
      }
    };

    const progress = () => {
      const rect = root.getBoundingClientRect();
      // On the sideways homepage the mark arrives from the right, so it scrubs with its horizontal entrance.
      if (root.closest('.mn-hz[data-wide="true"]')) return Math.min(1, Math.max(0, (window.innerWidth - rect.left) / (window.innerWidth * 0.6)));
      const viewport = window.innerHeight;
      return Math.min(1, Math.max(0, (viewport - rect.top) / (viewport * 0.75)));
    };

    const scrub = () => {
      raf = null;
      draw(Math.round(progress() * (count - 1)));
    };
    const onScroll = () => { if (raf === null) raf = requestAnimationFrame(scrub); };

    const play = () => {
      const started = performance.now();
      const step = (now: number) => {
        const index = Math.min(count - 1, Math.floor(((now - started) / 1000) * 30));
        draw(index);
        if ((index < count - 1 || shown !== count - 1) && now - started < 4000) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    // The first frame must be ready before the canvas replaces the still.
    const ready = (then: () => void) => {
      load();
      const first = images[mode === "play" ? 0 : Math.round(progress() * (count - 1))];
      const go = () => { setEnhanced(true); then(); };
      if (first.complete) go(); else first.addEventListener("load", go, { once: true });
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (mode === "play") {
        if (window.scrollY > window.innerHeight * 0.5) return;   // arrived mid-page: keep the still
        ready(play);
      } else {
        ready(() => { scrub(); window.addEventListener("scroll", onScroll, { passive: true }); });
      }
    }, { rootMargin: mode === "scrub" ? "60%" : "0px" });
    observer.observe(root);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [clip, count, mode]);

  return (
    <div aria-hidden="true" className={["mn-mark-clip", className].filter(Boolean).join(" ")} data-enhanced={enhanced} ref={rootRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className={themed ? "mn-mark-still-light" : undefined} decoding="async" fetchPriority={priority ? "high" : "auto"} height={720} loading={priority ? "eager" : "lazy"} src={src(requested, FRAME_COUNT[requested])} width={720} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {themed && <img alt="" className="mn-mark-still-dark" decoding="async" height={720} loading="lazy" src={src("close-dark", FRAME_COUNT["close-dark"])} width={720} />}
      <canvas ref={canvasRef} />
    </div>
  );
}
