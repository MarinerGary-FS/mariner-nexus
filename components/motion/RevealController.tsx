"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { groupLines, wrapSegments } from "@/lib/reveal-lines";

/*
 * Enhances server-rendered [data-reveal] elements; it never owns their content.
 *   headline — page h1: CSS entrance on first load, line rise after in-site navigation
 *   lines    — section heading: line rise
 *   wipe     — supporting content: top-to-bottom mask
 *   sharpen  — work imagery: blur to sharp
 * Only elements still below the viewport are held back, so nothing already seen is hidden.
 */

const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

// A mask, unlike clip-path, leaves the element's box visible to IntersectionObserver.
const mask = (height: string) => ({
  maskImage: "linear-gradient(#000, #000)",
  maskRepeat: "no-repeat",
  maskSize: `100% ${height}`,
});

function hold(element: HTMLElement) {
  let frames: Keyframe[] = [mask("0%"), mask("100%")];
  if (element.dataset.reveal === "sharpen") {
    const filter = getComputedStyle(element).filter.replace("none", "");
    frames = [{ filter: `blur(12px) ${filter}` }, { filter: `blur(0px) ${filter}` }];
  }
  const animation = element.animate(frames, { duration: 900, easing, fill: "backwards" });
  animation.pause();
  return animation;
}

/** Temporarily renders the heading as its measured lines, then restores the original text node. */
function riseLines(heading: HTMLElement) {
  const text = heading.firstChild;
  if (heading.childNodes.length !== 1 || !(text instanceof Text)) return () => {};

  const range = document.createRange();
  let offset = 0;
  const lines = groupLines(wrapSegments(text.data).map((segment) => {
    range.setStart(text, offset);
    range.setEnd(text, offset += segment.length);
    return { text: segment, top: range.getBoundingClientRect().top };
  }));

  const animations: Animation[] = [];
  heading.replaceChildren(...lines.map((line, index) => {
    const outer = document.createElement("span");
    const inner = document.createElement("span");
    outer.className = "mn-reveal-line";
    inner.textContent = line;
    outer.append(inner);
    animations.push(inner.animate(
      [{ transform: "translateY(150%)" }, { transform: "none" }],
      { delay: index * 80, duration: 760, easing, fill: "backwards" },
    ));
    return outer;
  }));

  const restore = () => {
    if (text.parentNode !== heading) heading.replaceChildren(text);
  };
  Promise.all(animations.map((animation) => animation.finished)).then(restore, restore);
  return restore;
}

export function RevealController() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);
  const traversedTo = useRef<string | null>(null);

  useLayoutEffect(() => {
    // Capture runs before the router commits the restored page.
    const onPopState = () => { traversedTo.current = window.location.pathname; };
    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, []);

  useLayoutEffect(() => {
    const navigated = previousPath.current !== null && previousPath.current !== pathname;
    const traversed = traversedTo.current === pathname;
    previousPath.current = pathname;
    traversedTo.current = null;

    const headline = document.querySelector<HTMLElement>('[data-reveal="headline"]');
    if (navigated && headline) headline.style.animation = "none";
    // Back and Forward restore a place the visitor has already seen.
    if (traversed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const held = new Map<Element, Animation>();
    const restores: (() => void)[] = [];
    if (navigated && headline) restores.push(riseLines(headline));

    const reveal = (element: Element) => {
      const animation = held.get(element);
      if (!animation) return;
      held.delete(element);
      observer.unobserve(element);
      if (element instanceof HTMLElement && element.dataset.reveal === "lines") {
        animation.cancel();
        restores.push(riseLines(element));
      } else {
        animation.play();
      }
    };

    // The extended top edge also reveals anything an anchor or End key jumps past.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
    }, { rootMargin: "100000px 0px -12% 0px" });

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="headline"])'));
    for (const element of elements.filter((item) => item.getBoundingClientRect().top >= window.innerHeight)) {
      held.set(element, hold(element));
      observer.observe(element);
    }

    const onFocus = ({ target }: FocusEvent) => {
      for (const element of held.keys()) if (element.contains(target as Node)) reveal(element);
    };
    const showAll = () => {
      held.forEach((animation) => animation.cancel());
      held.clear();
      observer.disconnect();
    };
    document.addEventListener("focusin", onFocus);
    window.addEventListener("beforeprint", showAll);

    return () => {
      showAll();
      restores.forEach((restore) => restore());
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("beforeprint", showAll);
    };
  }, [pathname]);

  return null;
}
