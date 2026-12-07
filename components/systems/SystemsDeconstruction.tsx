"use client";

import { useEffect, useRef, useState } from "react";

const sequenceStages = [
  { id: "surface", number: "00", label: "Interface", statement: "A deliberate digital interaction creates a clear signal." },
  { id: "intent", number: "01", label: "Intent", statement: "The request is understood before the operation begins." },
  { id: "structure", number: "02", label: "Structure", statement: "Useful information becomes an organized record." },
  { id: "operation", number: "03", label: "Operation", statement: "Connected systems carry the record to the right place." },
  { id: "signal", number: "04", label: "Signal", statement: "The right person receives context, not another loose message." },
  { id: "action", number: "05", label: "Human action", statement: "A prepared human can respond with judgment and momentum." },
  { id: "resolved", number: "06", label: "Resolution", statement: "Attention becomes a coherent business operation." },
] as const;

type SequenceStage = (typeof sequenceStages)[number]["id"];

const workflow = [
  { number: "01", name: "Intent", entity: "Project objective", purpose: "A person describes what they need to change and what a useful outcome should make possible." },
  { number: "02", name: "Validation", entity: "Input check", purpose: "Required information and safe limits are checked before anything moves forward." },
  { number: "03", name: "Structure", entity: "Workspace record", purpose: "The inquiry becomes an organized Google Workspace record instead of an unstructured message." },
  { number: "04", name: "Signal", entity: "Notification", purpose: "A concise notification carries the right context to the person responsible for review." },
  { number: "05", name: "Human action", entity: "Informed follow-up", purpose: "The system supports a timely, informed response; it does not replace human judgment." },
  { number: "06", name: "Resolution", entity: "Useful outcome", purpose: "The request reaches the organization in a form that can move the work forward." },
] as const;

export function SystemsDeconstruction() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stage, setStage] = useState<SequenceStage>("surface");
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    setEnhanced(true);
    const markers = Array.from(root.querySelectorAll<HTMLElement>("[data-bts-marker]"));
    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting);
      const nextStage = active?.target.getAttribute("data-bts-marker") as SequenceStage | null;
      if (!nextStage) return;
      setStage(nextStage);
      const nextIndex = sequenceStages.findIndex((item) => item.id === nextStage);
      if (nextIndex > 0) setActiveIndex(Math.min(nextIndex - 1, workflow.length - 1));
    }, { rootMargin: "-46% 0px -46% 0px", threshold: 0 });

    markers.forEach((marker) => observer.observe(marker));
    return () => observer.disconnect();
  }, []);

  const sequenceIndex = sequenceStages.findIndex((item) => item.id === stage);
  const activeSequence = sequenceStages[sequenceIndex];

  return (
    <div className="mn-bts" data-enhanced={enhanced} data-stage={stage} ref={rootRef}>
      <div className="mn-bts-scroll">
        <div className="mn-bts-stage">
          <div className="mn-bts-stage-head" aria-hidden="true">
            <span>Beneath the surface</span>
            <span>{activeSequence.number} / {sequenceStages.at(-1)?.number}</span>
          </div>

          <div className="mn-bts-scene">
            <div className="mn-bts-interface" aria-label="Representative project inquiry interaction">
              <div className="mn-bts-interface-bar">
                <span>Project inquiry</span>
                <span>Representative interaction</span>
              </div>
              <div className="mn-bts-interface-body">
                <p className="mn-bts-interface-kicker">A visible interaction</p>
                <div className="mn-bts-field"><span>Objective</span><strong>Strengthen our digital operation</strong></div>
                <div className="mn-bts-field"><span>Current state</span><strong>The experience and follow-up are disconnected</strong></div>
                <div className="mn-bts-submit" aria-hidden="true"><span>Submit inquiry</span><i>→</i></div>
              </div>
            </div>

            <svg aria-hidden="true" className="mn-bts-connections" viewBox="0 0 1200 720">
              <path className="mn-bts-path mn-bts-path--base" d="M600 194 C600 270 198 244 198 382 C198 496 400 482 400 560 C400 632 522 626 600 626 C678 626 800 632 800 560 C800 482 1002 496 1002 382 C1002 244 600 270 600 194" />
              <path className="mn-bts-path mn-bts-path--signal" d="M600 194 C600 270 198 244 198 382 C198 496 400 482 400 560 C400 632 522 626 600 626 C678 626 800 632 800 560 C800 482 1002 496 1002 382 C1002 244 600 270 600 194" />
              <circle cx="600" cy="194" r="6" />
              <circle cx="198" cy="382" r="6" />
              <circle cx="400" cy="560" r="6" />
              <circle cx="600" cy="626" r="6" />
              <circle cx="800" cy="560" r="6" />
              <circle cx="1002" cy="382" r="6" />
            </svg>

            <ol
              aria-label="Representative connected inquiry workflow"
              className="mn-bts-flow"
              onFocusCapture={() => {
                if (!(["operation", "signal", "action"] as SequenceStage[]).includes(stage)) setStage("operation");
              }}
            >
              {workflow.map((item, index) => (
                <li data-active={activeIndex === index} data-complete={index < activeIndex} data-step={index + 1} key={item.name}>
                  <button
                    aria-describedby={`mn-bts-step-${index}-purpose`}
                    aria-pressed={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <span>{item.number}</span>
                    <strong>{item.entity}</strong>
                    <em>{item.name}</em>
                  </button>
                  <p id={`mn-bts-step-${index}-purpose`}>{item.purpose}</p>
                </li>
              ))}
            </ol>

            <div className="mn-bts-resolution">
              <span>Resolved operation</span>
              <strong>Attention becomes momentum.</strong>
              <p>Interface, information, systems, and human judgment move as one connected architecture.</p>
            </div>

            <div className="mn-bts-caption" aria-hidden="true">
              <span>{activeSequence.label}</span>
              <p>{activeSequence.statement}</p>
            </div>
          </div>

          <div className="mn-bts-progress" aria-hidden="true">
            {sequenceStages.map((item, index) => <i data-active={index <= sequenceIndex} key={item.id} />)}
          </div>
        </div>

        <div aria-hidden="true" className="mn-bts-markers">
          {sequenceStages.map((item) => <span data-bts-marker={item.id} key={item.id} />)}
        </div>
      </div>

      <div className="mn-bts-active-detail">
        <span>{workflow[activeIndex].name}</span>
        <p>{workflow[activeIndex].purpose}</p>
      </div>
    </div>
  );
}
