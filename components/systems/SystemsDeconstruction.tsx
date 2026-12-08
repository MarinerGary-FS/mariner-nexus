"use client";

import { useEffect, useRef, useState } from "react";

const acts = [
  { id: "surface", label: "Surface", caption: "A person asks for something to change." },
  { id: "revelation", label: "Revelation", caption: "One submission starts a connected operation." },
  { id: "convergence", label: "Convergence", caption: "The right person has the context to act." },
] as const;

const workflow = [
  { label: "Project objective", purpose: "A person describes what needs to change and what a useful outcome would make possible." },
  { label: "Input check", purpose: "Required information and safe limits are checked before anything moves forward." },
  { label: "Workspace record", purpose: "The inquiry becomes a structured Google Workspace record." },
  { label: "Notification", purpose: "The person responsible for review receives the context they need." },
  { label: "Informed follow-up", purpose: "The reviewer uses the inquiry context to decide how to respond." },
] as const;

export function SystemsDeconstruction() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(0);
  const [ready, setReady] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [selection, setSelection] = useState<number | null>(null);
  const visibleAct = acts[hasFocus && act === 0 ? 1 : act];
  const selected = selection ?? (act === 2 ? 4 : 2);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const markers = Array.from(root.querySelectorAll("[data-bts-marker]"));
    const layout = window.matchMedia("(min-width: 52rem) and (min-height: 47rem) and (prefers-reduced-motion: no-preference)");
    let observer: IntersectionObserver | undefined;

    const observe = () => {
      observer?.disconnect();
      setReady(layout.matches);
      if (!layout.matches) {
        setAct(0);
        return;
      }

      // Observe a single horizontal line so reversing direction selects the
      // same act at the same scroll position, even after a viewport resize.
      const line = Math.round(window.innerHeight * 0.4);
      observer = new IntersectionObserver((entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting);
        const marker = entering.at(-1);
        if (marker) setAct(markers.indexOf(marker.target));
      }, { rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px` });
      markers.forEach((marker) => observer?.observe(marker));
    };

    observe();
    window.addEventListener("resize", observe);
    layout.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
      layout.removeEventListener("change", observe);
    };
  }, []);

  return (
    <div
      className="mn-bts"
      data-enhanced={ready}
      data-stage={visibleAct.id}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
      onFocus={() => setHasFocus(true)}
      ref={rootRef}
    >
      <div className="mn-bts-scroll">
        <div className="mn-bts-stage">
          <div className="mn-bts-stage-head" aria-hidden="true">
            <span>Beneath the surface</span>
            <span>{visibleAct.label}</span>
          </div>

          <div className="mn-bts-scene">
            <p className="mn-bts-inline-act">Surface</p>
            <div className="mn-bts-interface" aria-label="Representative project inquiry">
              <div className="mn-bts-interface-bar">
                <span>Project inquiry</span><span>Representative interaction</span>
              </div>
              <div className="mn-bts-interface-body">
                <div className="mn-bts-field"><span>Objective</span><strong>Strengthen our digital operation</strong></div>
                <div className="mn-bts-field"><span>Current state</span><strong>The experience and follow-up are disconnected</strong></div>
                <div className="mn-bts-submit"><span>Submit inquiry</span><span aria-hidden="true">→</span></div>
              </div>
            </div>

            <div className="mn-bts-operation">
              <div className="mn-bts-operation-head">
                <span className="mn-bts-inline-act">Revelation</span>
                <span>Connected inquiry</span>
              </div>
              <ol aria-label="Representative connected inquiry workflow" className="mn-bts-flow">
                {workflow.map((item, index) => (
                  <li data-active={selected === index} key={item.label}>
                    <span className="mn-bts-step-label">{item.label}</span>
                    <button
                      aria-describedby={`mn-bts-purpose-${index}`}
                      aria-pressed={selected === index}
                      onClick={() => setSelection(index)}
                      type="button"
                    >{item.label}</button>
                    <p id={`mn-bts-purpose-${index}`}>{item.purpose}</p>
                  </li>
                ))}
              </ol>
              <p className="mn-bts-active-detail" aria-live={selection === null ? "off" : "polite"}>{workflow[selected].purpose}</p>
            </div>

            <div className="mn-bts-resolution">
              <p className="mn-bts-inline-act">Convergence</p>
              <h3>A person can move the work forward.</h3>
            </div>
          </div>
          <p className="mn-bts-caption" aria-hidden="true">{visibleAct.caption}</p>
        </div>

        <div aria-hidden="true" className="mn-bts-markers">
          {acts.map(({ id }) => <span data-bts-marker={id} key={id} />)}
        </div>
      </div>
    </div>
  );
}
