"use client";

import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { worlds } from "@/components/work/RangeMoment";
import { recordOffers } from "@/lib/record-offers";

/*
 * ML-04D — "What are you building?" (DEC-067).
 * One question near the top of the homepage. Each answer brings forward the client we built that for, in their own
 * colours with their live site shown whole, and opens Start already filled in. It replaces the Recognition list and
 * the Range of Worlds: the same worlds, now chosen by the visitor. It never blocks the page: skip it and scroll on.
 * Tabs follow the WAI-ARIA pattern (arrow keys, Home, End); on touch screens the panel also swipes.
 */

const answers: { id: string; answer: string }[] = [
  { id: "jacob-mariner", answer: "A student athlete’s site" },
  { id: "awakening", answer: "A retreat or event" },
  { id: "gary-mariner", answer: "My professional presence" },
  { id: "serene-origins", answer: "A product launch" },
  { id: "undugu", answer: "A nonprofit or movement" },
  { id: "mariner-tri-state", answer: "A service business" },
  { id: "living-memory", answer: "An original platform" },
  { id: "the-mans-bible", answer: "A private community" },
];

export function WhatAreYouBuilding() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<number | null>(null);

  const go = (index: number, focus = false) => {
    const next = (index + answers.length) % answers.length;
    setActive(next);
    const tab = tabs.current[next];
    if (focus) tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  };
  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: answers.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    go(moves[event.key], true);
  };
  const onDown = (event: PointerEvent) => { if (event.pointerType === "touch") swipe.current = event.clientX; };
  const onUp = (event: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = event.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 48) go(active + (dx < 0 ? 1 : -1));
  };

  const pick = answers[active];
  const world = worlds.find((item) => item.id === pick.id)!;
  const offer = recordOffers[pick.id];

  return (
    <section className="mn-wayb" data-navigation-context="Work" id="explore">
      <div className="mn-wayb__inner">
        <div className="mn-wayb__ask">
          <p className="mn-kicker">Start with you</p>
          <h2 id="mn-wayb-title">What are you building?</h2>
          <div aria-labelledby="mn-wayb-title" className="mn-wayb__answers" role="tablist">
            {answers.map((item, index) => (
              <button aria-controls="mn-wayb-panel" aria-selected={index === active} className="mn-wayb__answer" id={`mn-wayb-tab-${item.id}`} key={item.id} onClick={() => go(index)} onKeyDown={onKey} ref={(node) => { tabs.current[index] = node; }} role="tab" tabIndex={index === active ? 0 : -1} type="button">
                {item.answer}
              </button>
            ))}
          </div>
          <p className="mn-wayb__hint">Not on the list? <Link href="/start">Tell us what you have in mind</Link>.</p>
        </div>

        <div aria-labelledby={`mn-wayb-tab-${pick.id}`} className="mn-wayb__panel" id="mn-wayb-panel" onPointerDown={onDown} onPointerUp={onUp} role="tabpanel" style={{ "--w-bg": world.bg, "--w-fg": world.fg, "--w-accent": world.accent } as CSSProperties} tabIndex={0}>
          <div className="mn-wayb__shot" key={world.id}>
            <Image alt={`The live ${world.name} site.`} height={750} priority={active === 0} sizes="(max-width: 1023px) calc(100vw - 40px), 52vw" src={world.image} width={1200} />
          </div>
          <div className="mn-wayb__copy">
            <p className="mn-wayb__who">We built this for {world.name} <span>· {world.signal}</span></p>
            <p className="mn-wayb__line">{offer.headline}</p>
            <div className="mn-wayb__actions">
              <Link className="mn-wayb__start" href={`/start?for=${offer.key}`}>Start yours <span aria-hidden="true">→</span></Link>
              <Link className="mn-wayb__see" href={`/work/${world.id}`}>See what we built <span aria-hidden="true">→</span></Link>
            </div>
            <p aria-hidden="true" className="mn-wayb__count">{active + 1} / {answers.length}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
