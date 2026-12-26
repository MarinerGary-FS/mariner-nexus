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

// Same width as the side-by-side hero (68.75rem), and enough height that the chapter bar never covers the opening.
const WIDE = "(min-width: 68.75rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

/*
 * ML-05B — One film, not a feature inside a page (DEC-070). Every panel now shares the Systems film's grammar:
 * the film's scene strip runs across the whole homepage (movement, scene number, and the film's own act while it
 * plays), copy rises into place as the row carries it in, renders light up and settle, and dims as it leaves.
 * All of it is driven by the same native scroll that moves the row; nothing plays on a timer.
 */
const RISE = [
  ".mn-home-arrival-title", ".mn-home-arrival-intro", ".mn-wayb__ask", ".mn-wayb__panel", ".mn-dtrack__intro", ".mn-dtrack__text",
  ".mn-dtrack__end > div", ".mn-systems-descent-heading", ".mn-systems-descent .mn-grid > p", ".mn-nexus-heading", ".mn-nexus-intro",
  ".mn-closing__copy > *", // closing scenes on every page (DEC-073)
  // Subpages (DEC-072)
  ".mn-page-intro .mn-grid > div", ".mn-capability-systems-map", ".mn-co-founder__copy",
  ".mn-company-principles .mn-grid > div", ".mn-co-model > .mn-container > .mn-kicker", ".mn-co-model li", ".mn-co-work__head", ".mn-co-work li",
].join(",");
const LIT = [".mn-dtrack__render", ".mn-mark-close", ".mn-co-founder__photo"].join(",");
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

// The colour a panel actually shows: the first opaque background from its scene upward.
function isDark(element: HTMLElement | null) {
  for (let node = element; node; node = node.parentElement) {
    const match = getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
    if (!match) continue;
    const [r, g, b, a = "1"] = match;
    if (Number(a) < 0.5) continue;
    const lum = (0.2126 * Number(r) + 0.7152 * Number(g) + 0.0722 * Number(b)) / 255;
    return lum < 0.4;
  }
  return false;
}

export function HorizontalRail({ labels, movements, children }: { labels: string[]; movements: string[]; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState(0);
  const [act, setAct] = useState<string | null>(null);
  // The strip crosses two panels at every seam, so each end takes the tone of the panel under it.
  const [darkStart, setDarkStart] = useState(false);
  const [darkEnd, setDarkEnd] = useState(false);
  const stripRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLElement>(null);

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
      rail.querySelectorAll<HTMLElement>("[data-hz-move]").forEach((el) => { el.style.removeProperty("--hz-in"); el.style.removeProperty("--hz-on"); delete el.dataset.hzMove; });
      return;
    }
    let frame: number | null = null;
    let travel = 0;
    let movers: { el: HTMLElement; left: number; width: number }[] = [];
    let tones: boolean[] = [];
    const film = rail.querySelector<HTMLElement>(".mn-film");
    const top = () => root.getBoundingClientRect().top + window.scrollY;

    const update = () => {
      frame = null;
      const vw = window.innerWidth;
      const x = Math.min(travel, Math.max(0, window.scrollY - top()));
      rail.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
      let current = 0;
      for (const mover of movers) {
        const left = mover.left - x;
        const enter = ease(clamp((vw - left) / (vw * 0.45)));
        const stay = clamp(1 + left / (vw * 0.3));
        mover.el.style.setProperty("--hz-in", enter.toFixed(3));
        mover.el.style.setProperty("--hz-on", Math.min(enter, stay).toFixed(3));
      }
      panels.forEach((panel, index) => {
        if (panel.offsetLeft <= x + vw * 0.5) current = index;
        if (panel.dataset.hzPanel !== "hold") return;
        const span = Math.max(1, panel.offsetWidth - vw);
        const offset = Math.min(span, Math.max(0, x - panel.offsetLeft));
        const stage = panel.querySelector<HTMLElement>("[data-hz-stage]");
        if (stage) {
          stage.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
          // The film fades up out of the dark as it arrives and back into it as the next scene takes over.
          const left = panel.offsetLeft + offset - x;
          stage.style.setProperty("--hz-on", Math.min(clamp((vw * 0.7 - left) / (vw * 0.6)), clamp((left + vw * 0.7) / (vw * 0.6))).toFixed(3));
        }
        panel.querySelectorAll<HTMLElement>("[data-hz-scene]").forEach((el) => { el.dataset.hzProgress = (offset / span).toFixed(4); });
      });
      setActive(current);
      const toneUnder = (label: Element | undefined, fallback: number) => {
        const at = label instanceof HTMLElement ? label.offsetLeft + label.offsetWidth / 2 + (stripRef.current?.offsetLeft ?? 0) : fallback;
        let under = 0;
        panels.forEach((panel, index) => { if (panel.offsetLeft <= x + at) under = index; });
        return tones[under] ?? false;
      };
      setDarkStart(toneUnder(stripRef.current?.children[0], vw * 0.1));
      setDarkEnd(toneUnder(stripRef.current?.children[1], vw * 0.9));
      if (barRef.current) barRef.current.style.transform = `scaleX(${(travel ? x / travel : 0).toFixed(4)})`;
      const inFilm = film && panels[current]?.contains(film);
      const scene = panels[current]?.querySelector<HTMLElement>("[data-hz-act]");
      if (scene) setAct(scene.dataset.hzAct ?? null);
      else if (inFilm) {
        const index = Math.min(2, Number(film.dataset.act ?? 0));
        setAct(film.querySelector(`.mn-film-act-name[data-for="${index}"]`)?.textContent ?? null);
      } else setAct(null);
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
    const size = () => {
      travel = Math.max(0, rail.scrollWidth - window.innerWidth);
      root.style.height = `${travel + window.innerHeight}px`;
      const origin = rail.getBoundingClientRect().left;
      movers = [];
      panels.forEach((panel) => {
        if (panel.dataset.hzPanel === "hold") return;
        panel.querySelectorAll<HTMLElement>(RISE).forEach((el) => { el.dataset.hzMove = "rise"; });
        panel.querySelectorAll<HTMLElement>(LIT).forEach((el) => { el.dataset.hzMove = "lit"; });
        panel.querySelectorAll<HTMLElement>("[data-hz-move]").forEach((el) => {
          const box = el.getBoundingClientRect();
          movers.push({ el, left: box.left - origin, width: box.width });
        });
      });
      tones = panels.map((panel) => isDark(panel.querySelector<HTMLElement>(".mn-systems-depth") ?? panel.querySelector<HTMLElement>("section") ?? panel));
      schedule();
    };
    const theme = new MutationObserver(() => requestAnimationFrame(size));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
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
    // In-page links (Explore, a shared #explore URL, browser Back) land on the panel that holds the target,
    // because a vertical anchor scroll can't reach a sideways panel. Focus follows to the destination heading.
    const goTo = (id: string, behavior: ScrollBehavior) => {
      const target = id ? document.getElementById(id) : null;
      const panel = target?.closest<HTMLElement>("[data-hz-panel]");
      if (!target || !panel || !rail.contains(panel)) return false;
      window.scrollTo({ top: top() + Math.min(travel, panel.offsetLeft), behavior });
      const heading = target.querySelector<HTMLElement>("h1, h2") ?? target;
      if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
      const settle = () => { heading.focus({ preventScroll: true }); update(); };
      if (behavior === "smooth") window.setTimeout(settle, 700); else settle();
      return true;
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (!link || !id || !goTo(decodeURIComponent(id), "smooth")) return;
      event.preventDefault();
      if (window.location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    };
    const onHash = () => { goTo(decodeURIComponent(window.location.hash.slice(1)), "instant" as ScrollBehavior); };
    size();
    // A shared #link: the browser has already scrolled to the vertical position, so place the rail after load settles.
    let arrival: number | undefined;
    if (window.location.hash) { requestAnimationFrame(onHash); arrival = window.setTimeout(onHash, 450); }
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    const resize = new ResizeObserver(size);
    resize.observe(rail);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", size);
    rail.addEventListener("focusin", onFocus);
    return () => {
      resize.disconnect();
      theme.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", size);
      rail.removeEventListener("focusin", onFocus);
      window.clearTimeout(arrival);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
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
          <p aria-hidden="true" className="mn-hz__strip" data-tone={darkStart && darkEnd ? "dark" : "light"} ref={stripRef}>
            <span data-tone={darkStart ? "dark" : "light"}>{movements[active]}</span>
            <span data-tone={darkEnd ? "dark" : "light"}><b>{String(active + 1).padStart(2, "0")} / {String(labels.length).padStart(2, "0")}</b> · <em key={act ?? labels[active]}>{act ?? labels[active]}</em></span>
          </p>
        )}
        {wide && (
          <nav aria-label="Homepage sections" className="mn-hz__nav">
            <span aria-hidden="true" className="mn-hz__bar"><i ref={barRef} /></span>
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
