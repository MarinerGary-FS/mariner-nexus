"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/*
 * ML-03D — The work enters through the mark (DEC-052).
 * Each client is a chapter. Its real site first appears through a hexagonal window, the core of the mark,
 * which opens into a large framed screen as the visitor scrolls (native scroll; nothing moves sideways).
 * As it opens, the chapter leaves Mariner graphite and becomes the client's own world: their surface, ink,
 * signal colour, display type and button shape, taken from the record's approved visual identity.
 * Without JavaScript, or with reduced motion, every chapter renders open, in the client's identity.
 */

export type WorkChapter = {
  slug: string;
  name: string;
  recordLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  built: string[];
  identity: { primary: string; surface: string; surfaceStrong: string; text: string; textMuted: string; signal: string; border: string };
  display: { font?: string; family: "serif" | "sans"; weight: number; tracking: string; cta: "pill" | "square" };
  desktop: { src: string; alt: string };
  mobile?: { src: string; alt: string };
  liveUrl: string;
};

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
// Hexagon vertices (pointy top) and the rectangle corners each one travels to.
const HEX = [-90, -30, 30, 90, 150, 210].map((degrees) => [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)]);
const RECT = [[50, 0], [100, 0], [100, 100], [50, 100], [0, 100], [0, 0]];

export function WorkShowcase({ chapters, afterIntro = false }: { chapters: WorkChapter[]; afterIntro?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia(MOTION_QUERY).matches) return;
    setEnhanced(true);
    const articles = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    let frame: number | null = null;

    const update = () => {
      frame = null;
      const viewport = window.innerHeight;
      for (const article of articles) {
        const rect = article.getBoundingClientRect();
        if (rect.bottom < -viewport || rect.top > viewport * 2) continue;
        const screen = article.querySelector<HTMLElement>("[data-screen]");
        const stage = article.querySelector<HTMLElement>("[data-stage]");
        if (!screen || !stage) continue;
        const pinned = getComputedStyle(stage).position === "sticky";
        // Pinned (wide screens): the chapter holds while the window opens. Stacked (phones): it opens as it enters.
        // The first chapter waits until it is pinned, so its window starts exactly where the intro's core outline ends.
        const lead = article === articles[0] && root.dataset.afterIntro === "true" ? 0 : viewport * 0.15;
        const progress = pinned
          ? (-rect.top + lead) / (Math.max(1, rect.height - viewport) * 0.62)
          : (viewport * 0.92 - rect.top) / (viewport * 0.55);
        const open = ease(clamp(progress));
        // The window starts centred on the stage and settles into the screen's own place.
        const stageBox = stage.getBoundingClientRect();
        const width = screen.offsetWidth;
        const height = screen.offsetHeight;
        const dx = pinned ? (stageBox.width / 2 - (screen.offsetLeft + width / 2)) * (1 - open) : 0;
        const dy = pinned ? (stageBox.height / 2 - (screen.offsetTop + height / 2)) * (1 - open) : 0;
        const radius = pinned ? Math.min(stageBox.height, stageBox.width) * 0.2 : Math.min(width, height) * 0.36;
        const points = HEX.map(([x, y], index) => {
          const hx = 50 + ((x * radius) / width) * 100;
          const hy = 50 + ((y * radius) / height) * 100;
          const [rx, ry] = RECT[index];
          return `${(hx + (rx - hx) * open).toFixed(2)}% ${(hy + (ry - hy) * open).toFixed(2)}%`;
        });
        screen.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        screen.style.clipPath = `polygon(${points.join(", ")})`;
        article.style.setProperty("--open", open.toFixed(3));
        article.dataset.open = open > 0.82 ? "true" : "false";
      }
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="mn-work-show" data-after-intro={afterIntro} data-enhanced={enhanced} ref={rootRef}>
      {chapters.map((chapter, index) => (
        <article aria-labelledby={`work-${chapter.slug}`} className="mn-work-chapter" data-chapter data-open={enhanced ? "false" : "true"} id={chapter.slug} key={chapter.slug} data-cta={chapter.display.cta} data-display={chapter.display.family} style={{
          "--c-primary": chapter.identity.primary,
          "--c-surface": chapter.identity.surface,
          "--c-surface-strong": chapter.identity.surfaceStrong,
          "--c-text": chapter.identity.text,
          "--c-muted": chapter.identity.textMuted,
          "--c-signal": chapter.identity.signal,
          "--c-border": chapter.identity.border,
          "--c-font": chapter.display.font,
          "--c-weight": chapter.display.weight,
          "--c-tracking": chapter.display.tracking,
        } as CSSProperties}>
          <div className="mn-work-stage" data-stage>
            <div className="mn-work-copy">
              <p className="mn-work-record">{chapter.recordLabel}</p>
              <h2 id={`work-${chapter.slug}`}>{chapter.headline}</h2>
              <p className="mn-work-client">{chapter.name} <span>· {chapter.eyebrow}</span></p>
              <p className="mn-work-summary">{chapter.summary}</p>
              <div className="mn-work-built">
                <span>What we built</span>
                <ul>{chapter.built.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="mn-work-actions">
                <Link href={`/work/${chapter.slug}`}>Open the record <span aria-hidden="true">→</span></Link>
                <a href={chapter.liveUrl} rel="noreferrer" target="_blank">Visit the live site <span aria-hidden="true">↗</span><span className="mn-sr-only"> (opens in a new tab)</span></a>
              </div>
              <nav aria-label="Selected work" className="mn-work-progress">
                {chapters.map((item, position) => (
                  <a aria-current={position === index ? "true" : undefined} href={`#${item.slug}`} key={item.slug}><span className="mn-sr-only">{item.name}</span></a>
                ))}
                <small aria-hidden="true">{index + 1} / {chapters.length}</small>
              </nav>
            </div>
            <div className="mn-work-screen" data-screen>
              <Image alt={chapter.desktop.alt} fill loading={index === 0 ? "eager" : "lazy"} priority={index === 0} sizes="(max-width: 767px) 92vw, 60vw" src={chapter.desktop.src} />
            </div>
            {chapter.mobile && (
              <div className="mn-work-phone">
                <Image alt={chapter.mobile.alt} height={1400} loading="lazy" sizes="12rem" src={chapter.mobile.src} width={900} />
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
