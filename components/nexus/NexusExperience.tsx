"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { nexusChoices, nexusObjectives } from "@/content/nexus";
import type { NexusNodeDefinition, NexusNodeId, NexusObjectiveId } from "@/content/nexus";
import { NEXUS_FILM_FRAMES, NEXUS_FILM_ROOT, nexusStage } from "./nexusStage";
import type { NexusCut } from "./nexusStage";

/*
 * ML-03 — The mark reassembles around the objective.
 * The parts of the Mariner Nexus mark are the architecture. Choosing an objective gathers the parts
 * back into the closed mark and opens them into that objective's arrangement (pre-rendered frames,
 * see DEC-050). Labels, relationships and descriptions remain live text from content/nexus.ts.
 */

type Phase = "closed" | "opening" | "settled" | "reorganizing";
const DEFAULT_OBJECTIVE: NexusObjectiveId = "build";
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const PORTRAIT_QUERY = "(max-width: 47.99rem)";

const frameKey = (objective: NexusObjectiveId, frame: number) => (frame <= 0 ? "hub" : `${objective}/f${String(frame).padStart(2, "0")}`);
const frameSrc = (cut: NexusCut, key: string) => `${NEXUS_FILM_ROOT}/${cut}/${key}.webp`;
const finalFrame = (objective: NexusObjectiveId) => frameKey(objective, NEXUS_FILM_FRAMES);

function connectionPath(from: [number, number], to: [number, number]) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export function NexusExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef(new Map<string, HTMLImageElement>());
  const shown = useRef<string>("hub");
  const animation = useRef<number | null>(null);

  const [objectiveId, setObjectiveId] = useState<NexusObjectiveId>(DEFAULT_OBJECTIVE);
  const [selectedNodeId, setSelectedNodeId] = useState<NexusNodeId | null>(null);
  const [phase, setPhase] = useState<Phase>("settled");
  const [cut, setCut] = useState<NexusCut>("d");
  const [enhanced, setEnhanced] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const objective = nexusObjectives.find((item) => item.id === objectiveId) ?? nexusChoices[0];
  const anchors = nexusStage[cut][objective.id] ?? {};
  const visibleNodes = useMemo(() => new Map(objective.nodes.map((node) => [node.id, node])), [objective]);
  const selectedNode = selectedNodeId ? visibleNodes.get(selectedNodeId) : undefined;

  const load = useCallback((key: string) => {
    const existing = images.current.get(key);
    if (existing) return existing;
    const image = new Image();
    image.decoding = "async";
    image.src = frameSrc(cut, key);
    images.current.set(key, image);
    return image;
  }, [cut]);

  const draw = useCallback((key: string) => {
    const canvas = canvasRef.current;
    const image = images.current.get(key);
    if (!canvas || !image || !image.complete || image.naturalWidth === 0) return false;
    const context = canvas.getContext("2d");
    if (!context) return false;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    context.clearRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    shown.current = key;
    return true;
  }, []);

  const play = useCallback((sequence: string[], fps: number, done: () => void) => {
    if (animation.current) cancelAnimationFrame(animation.current);
    const started = performance.now();
    const step = (now: number) => {
      const index = Math.min(sequence.length - 1, Math.floor(((now - started) / 1000) * fps));
      draw(sequence[index]);
      if (index < sequence.length - 1) animation.current = requestAnimationFrame(step);
      else {
        animation.current = null;
        done();
      }
    };
    animation.current = requestAnimationFrame(step);
  }, [draw]);

  // Decide the cut and whether the stage animates.
  useEffect(() => {
    const motion = window.matchMedia(MOTION_QUERY);
    const portrait = window.matchMedia(PORTRAIT_QUERY);
    const update = () => {
      setCut(portrait.matches ? "m" : "d");
      setEnhanced(motion.matches);
    };
    update();
    motion.addEventListener("change", update);
    portrait.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      portrait.removeEventListener("change", update);
    };
  }, []);

  // A new cut means a new frame set.
  useEffect(() => {
    images.current.clear();
  }, [cut]);

  // Load frames as the stage approaches; open the mark once when it is in view.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !enhanced) return;
    let opened = false;
    setPhase((current) => (current === "settled" && shown.current === "hub" ? "closed" : current));
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const hub = load("hub");
      hub.onload = () => { if (!opened) draw("hub"); };
      for (let frame = 1; frame <= NEXUS_FILM_FRAMES; frame += 1) load(frameKey(DEFAULT_OBJECTIVE, frame));
      nexusChoices.forEach((choice) => {
        for (let frame = 1; frame <= NEXUS_FILM_FRAMES; frame += 1) load(frameKey(choice.id, frame));
      });
    }, { rootMargin: "120% 0px" });
    const inView = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || opened) return;
      opened = true;
      inView.disconnect();
      const current = objectiveId;
      const sequence = Array.from({ length: NEXUS_FILM_FRAMES + 1 }, (_, frame) => frameKey(current, frame));
      setPhase("opening");
      play(sequence, 20, () => setPhase("settled"));
    }, { threshold: 0.45 });
    near.observe(stage);
    inView.observe(stage);
    const resize = new ResizeObserver(() => draw(shown.current));
    resize.observe(stage);
    return () => {
      near.disconnect();
      inView.disconnect();
      resize.disconnect();
      if (animation.current) cancelAnimationFrame(animation.current);
    };
    // objectiveId is read once at entry; later changes are handled by selectObjective.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enhanced, cut, draw, load, play]);

  const selectObjective = (nextId: NexusObjectiveId) => {
    const next = nexusObjectives.find((item) => item.id === nextId);
    if (!next || next.id === objectiveId) return;
    const previous = objectiveId;
    setObjectiveId(nextId);
    setSelectedNodeId(null);
    const settled = () => {
      setPhase("settled");
      setAnnouncement(`${next.label}. ${next.outcome}`);
    };
    if (!enhanced) {
      settled();
      return;
    }
    // Gather the parts back into the mark, then open them around the new objective.
    const gather: string[] = [];
    for (let frame = NEXUS_FILM_FRAMES; frame >= 1; frame -= 2) gather.push(frameKey(previous, frame));
    gather.push("hub");
    const open = Array.from({ length: NEXUS_FILM_FRAMES }, (_, index) => frameKey(nextId, index + 1));
    setPhase("reorganizing");
    play([...gather, ...open], 30, settled);
  };

  const toggleNode = (node: NexusNodeDefinition) => setSelectedNodeId((current) => (current === node.id ? null : node.id));

  return (
    <div className="mn-nx" data-cut={cut} data-enhanced={enhanced} data-nexus-objective={objective.id} data-nexus-phase={phase} ref={rootRef}>
      <div className="mn-nx-panel">
        <div aria-label="Choose an objective" className="mn-nx-objectives" role="group">
          {nexusChoices.map((choice, index) => (
            <button aria-pressed={objective.id === choice.id} key={choice.id} onClick={() => selectObjective(choice.id)} type="button">
              <span>0{index + 1}</span>
              <strong>{choice.label}</strong>
            </button>
          ))}
        </div>
        <div className="mn-nx-detail">
          <p className="mn-nx-summary">{objective.summary}</p>
          <div aria-live="polite" className="mn-nx-selected">
            <span>{selectedNode ? `${selectedNode.label} · ${selectedNode.category}` : "What it makes possible"}</span>
            <p>{selectedNode ? selectedNode.description : objective.outcome}</p>
          </div>
        </div>
      </div>

      <div className="mn-nx-stage" ref={stageRef}>
        <svg aria-hidden="true" className="mn-nx-connections" preserveAspectRatio="none" viewBox="0 0 100 100">
          {objective.connections.map((connection, index) => {
            const from = anchors[connection.from];
            const to = anchors[connection.to];
            if (!from || !to) return null;
            const active = selectedNodeId === null || selectedNodeId === connection.from || selectedNodeId === connection.to;
            return <path d={connectionPath(from, to)} data-active={active} key={`${objective.id}-${connection.from}-${connection.to}`} style={{ "--nx-order": index } as CSSProperties} />;
          })}
        </svg>
        <picture className="mn-nx-still">
          <source media={PORTRAIT_QUERY} srcSet={frameSrc("m", finalFrame(objective.id))} />
          {/* Native img keeps the static frame light; the canvas replaces it when motion is allowed. */}
          <img alt="" decoding="async" height={900} loading="lazy" src={frameSrc("d", finalFrame(objective.id))} width={1600} />
        </picture>
        <canvas aria-hidden="true" className="mn-nx-canvas" ref={canvasRef} />
        {objective.nodes.map((node) => {
          const anchor = anchors[node.id];
          if (!anchor) return null;
          const style = { "--nx-x": `${anchor[0]}%`, "--nx-y": `${anchor[1]}%` } as CSSProperties;
          return (
            <button
              aria-label={`${node.label}, ${node.category}. ${node.description}${node.scoped ? " Scoped capability." : ""}`}
              aria-pressed={selectedNodeId === node.id}
              className="mn-nx-node"
              data-kind={node.id === "objective" ? "objective" : node.id === "outcome" ? "outcome" : "part"}
              data-scoped={node.scoped ?? false}
              data-visible="true"
              key={`${objective.id}-${node.id}`}
              onClick={() => toggleNode(node)}
              style={style}
              type="button"
            >
              <span>{node.category}{node.scoped ? " · when useful" : ""}</span>
              <strong>{node.label}</strong>
            </button>
          );
        })}
      </div>

      <ol aria-label={`${objective.label}: how the architecture connects`} className="mn-sr-only">
        {objective.mobileOrder.map((nodeId, index) => {
          const node = visibleNodes.get(nodeId);
          if (!node) return null;
          const connection = objective.connections.find((item) => item.from === nodeId && objective.mobileOrder[index + 1] === item.to);
          return <li key={nodeId}>{node.label}{connection ? `, ${connection.relation}` : ""}</li>;
        })}
      </ol>
      <noscript>
        <div className="mn-nexus-static">
          {nexusChoices.map((item) => (
            <section key={item.id}>
              <h3>{item.label}</h3>
              <p>{item.summary}</p>
              <ol>{item.mobileOrder.map((id) => { const itemNode = item.nodes.find((candidate) => candidate.id === id); return itemNode ? <li key={id}>{itemNode.label}</li> : null; })}</ol>
              <strong>{item.outcome}</strong>
            </section>
          ))}
        </div>
      </noscript>
      <p aria-live="polite" className="mn-sr-only">{announcement}</p>
    </div>
  );
}
