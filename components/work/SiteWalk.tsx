"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ProjectMedia } from "@/content/projects/types";

/*
 * DEC-054 — The site walk. The client's real homepage, captured whole, travels through a browser frame
 * as the visitor scrolls, so the record shows how the actual site flows from top to bottom.
 * Native scroll drives it; nothing is hijacked. With reduced motion or without JavaScript the frame is
 * an ordinary scrollable window the visitor can move through themselves.
 */
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

export function SiteWalk({ capture, clientName, capturedOn, liveUrl }: { capture: ProjectMedia; clientName: string; capturedOn: string; liveUrl: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const host = new URL(liveUrl).host.replace(/^www\./, "");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !window.matchMedia(MOTION_QUERY).matches) return;
    setEnhanced(true);
    const image = section.querySelector<HTMLElement>("[data-walk-image]");
    const frame = section.querySelector<HTMLElement>("[data-walk-frame]");
    let raf: number | null = null;
    const update = () => {
      raf = null;
      if (!image || !frame) return;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const distance = Math.max(0, image.offsetHeight - frame.clientHeight);
      image.style.transform = `translate3d(0, ${(-distance * progress).toFixed(1)}px, 0)`;
      section.style.setProperty("--walk", progress.toFixed(3));
    };
    const schedule = () => { if (raf === null) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-labelledby="site-walk-title" className="mn-site-walk" data-enhanced={enhanced} ref={sectionRef}>
      <div className="mn-site-walk__stage">
        <div className="mn-site-walk__copy">
          <p className="mn-kicker">The live site</p>
          <h2 id="site-walk-title">Walk {clientName} as it stands today.</h2>
          <p>Captured from {host} on {capturedOn}. <a href={liveUrl} rel="noreferrer" target="_blank">Open it live <span aria-hidden="true">↗</span><span className="mn-sr-only"> (opens in a new tab)</span></a></p>
        </div>
        <div className="mn-site-walk__browser">
          <div aria-hidden="true" className="mn-site-walk__bar"><span /><span /><span /><small>{host}</small></div>
          <div aria-label={`${clientName} homepage, top to bottom`} className="mn-site-walk__frame" data-walk-frame role="region" tabIndex={enhanced ? -1 : 0}>
            <div className="mn-site-walk__image" data-walk-image>
              <Image alt={capture.alt} height={capture.height} loading="lazy" sizes="(max-width: 767px) 92vw, 64rem" src={capture.src} width={capture.width} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
