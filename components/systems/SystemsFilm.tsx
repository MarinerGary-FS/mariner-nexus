"use client";

import { useEffect, useRef } from "react";

/**
 * ML-02 — The Mark Opens.
 *
 * A pre-rendered film of the Mariner Nexus mark, played by native scroll on a
 * 2D canvas. The mark's layers separate to show the operation beneath an
 * interaction, then close around the core as it ignites.
 *
 * Without JavaScript, with reduced motion, or on short viewports the section
 * renders as three still frames with all copy in the document.
 */

const FRAME_COUNT = 132;
const FRAME_ROOT = "/systems-film";

// The representative workflow named as the layers separate (operational truth
// carried over from ML-01; nothing here implies capability that does not exist).
const workflow = [
  { label: "Project objective", purpose: "A person describes what needs to change and what a useful outcome would make possible." },
  { label: "Input check", purpose: "Required information and safe limits are checked before anything moves forward." },
  { label: "Workspace record", purpose: "The inquiry becomes a structured Google Workspace record." },
  { label: "Notification", purpose: "The person responsible for review receives the context they need." },
  { label: "Informed follow-up", purpose: "The reviewer uses the inquiry context to decide how to respond." },
] as const;

// Scroll progress → film time, written as [progress, film] beats.
// Flat pairs are holds: the film rests while copy is read.
//  0.00–0.07  Act I copy settles over the closed mark
//  0.07–0.20  the mark turns toward the viewer
//  0.20–0.64  Act II: layers separate; each workflow step holds briefly
//  0.64–0.84  Act III: layers close, the core ignites
//  0.84–1.00  the camera enters the core (hand-off to the Nexus)
const BEATS: Array<[number, number]> = [
  [0, 0], [0.07, 0], [0.2, 0.2],
  [0.3, 0.38], [0.36, 0.42], [0.44, 0.5], [0.5, 0.56], [0.58, 0.62], [0.64, 0.64],
  [0.8, 0.86], [0.88, 0.92], [1, 1],
];

// Act and step windows in scroll progress.
// Act 3 is the exit: copy clears so the camera can enter the core.
const ACT_WINDOWS: Array<[number, number]> = [[0, 0.2], [0.2, 0.64], [0.64, 0.87], [0.87, 1.01]];
const STEP_STARTS = [0.24, 0.32, 0.4, 0.48, 0.56];

function createRemap(beats: Array<[number, number]>) {
  // Monotone cubic (Fritsch–Carlson): eases every ramp, never runs backwards.
  const xs = beats.map((b) => b[0]);
  const ys = beats.map((b) => b[1]);
  const n = beats.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (u: number) => {
    const x = Math.min(xs[n - 1], Math.max(xs[0], u));
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

const frameUrl = (cut: string, i: number) => `${FRAME_ROOT}/${cut}/f${String(i + 1).padStart(3, "0")}.webp`;

function loadOrder(count: number) {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (i < 0 || i >= count || seen.has(i)) return;
    seen.add(i);
    order.push(i);
  };
  push(0);
  push(count - 1);
  for (let stride = 32; stride >= 1; stride /= 2) for (let i = 0; i < count; i += stride) push(i);
  return order;
}

export function SystemsFilm() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 34rem)");
    if (!motion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cut = window.innerWidth / window.innerHeight < 0.8 ? "m" : "d";
    const frames: Array<HTMLImageElement | undefined> = new Array(FRAME_COUNT);
    const remap = createRemap(BEATS);
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-film-step]"));
    let lastFrame = -1;
    let lastAct = -1;
    let lastStep = -2;
    let raf = 0;
    let running = false;
    let cancelled = false;
    let loading = false;

    root.dataset.enhanced = "true";
    root.dataset.cut = cut;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      lastFrame = -1;
    };

    const nearest = (i: number) => {
      if (frames[i]) return frames[i];
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (frames[i - d]) return frames[i - d];
        if (frames[i + d]) return frames[i + d];
      }
      return undefined;
    };

    const paint = (i: number, ft: number) => {
      const img = nearest(i);
      if (!img) return;
      const w = canvas.width;
      const h = canvas.height;
      // contain, so the mark is never cropped; the frames carry alpha
      // Wide stages give the copy the left column: the film sits right of centre.
      // The film sits right of centre, recentres while the layers are open
      // (they need the width), and centres fully as the camera enters the core.
      const wide = cut === "d" && canvas.clientWidth >= 1000;
      const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
      const open = clamp01((ft - 0.22) / 0.2) * (1 - clamp01((ft - 0.66) / 0.14));
      const push = clamp01((ft - 0.86) / 0.14);
      const fit = wide ? (0.94 - 0.08 * open) * (1 - push) + push : 1;
      const s0 = Math.min(w / img.naturalWidth, h / img.naturalHeight);
      const s = s0 * fit;
      let dw = img.naturalWidth * s;
      let dh = img.naturalHeight * s;
      let x = (w - dw) / 2 + (wide ? w * 0.14 * (1 - 0.3 * open) * (1 - push) : 0);
      let y = (h - dh) / 2;
      if (cut === "m") {
        // Portrait: enlarge the mark around its own centre (upper third of
        // the stage) and ease back while the layers need the width.
        const k = (1.38 - 0.42 * open) * (1 - push) + 1.15 * push;
        const ax = w / 2;
        const ay = y + dh * 0.36;
        x = ax - (ax - x) * k;
        y = ay - (ay - y) * k;
        dw *= k;
        dh *= k;
      }
      ctx.fillStyle = "#0b100e";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, x, y, dw, dh);
    };

    const load = () => {
      if (loading) return;
      loading = true;
      const queue = loadOrder(FRAME_COUNT);
      const worker = async () => {
        while (!cancelled && queue.length) {
          const i = queue.shift()!;
          await new Promise<void>((resolve) => {
            const img = new Image();
            img.decoding = "async";
            img.onload = () => {
              frames[i] = img;
              if (Math.abs(i - lastFrame) < 8 || lastFrame === -1) lastFrame = -1;
              resolve();
            };
            img.onerror = () => resolve();
            img.src = frameUrl(cut, i);
          });
        }
      };
      for (let k = 0; k < 6; k++) void worker();
    };

    const tick = () => {
      raf = 0;
      if (!running) return;
      // Inside the sideways homepage (DEC-069) the panel controller supplies progress; otherwise it is vertical scroll.
      const external = root.dataset.hzProgress;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = external !== undefined ? Number(external) : Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - vh)));

      const ft = remap(p);
      const frame = Math.min(FRAME_COUNT - 1, Math.round(ft * (FRAME_COUNT - 1)));
      if (frame !== lastFrame) {
        paint(frame, ft);
        if (nearest(frame)) lastFrame = frame;
      }

      const act = ACT_WINDOWS.findIndex(([a, b]) => p >= a && p < b);
      if (act !== lastAct) {
        lastAct = act;
        root.dataset.act = String(act);
      }
      let step = -1;
      for (let k = 0; k < STEP_STARTS.length; k++) if (p >= STEP_STARTS[k]) step = k;
      if (p >= ACT_WINDOWS[2][0]) step = -1;
      if (step !== lastStep) {
        lastStep = step;
        steps.forEach((el, k) => {
          el.dataset.state = k === step ? "active" : k < step ? "passed" : "waiting";
        });
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    size();
    const resize = new ResizeObserver(size);
    resize.observe(canvas);

    // Load once the section is within ~1.5 viewports; draw only while visible.
    const near = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) load();
    }, { rootMargin: "150%" });
    const visible = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start();
      else stop();
    });
    near.observe(root);
    visible.observe(root);

    return () => {
      cancelled = true;
      stop();
      near.disconnect();
      visible.disconnect();
      resize.disconnect();
      delete root.dataset.enhanced;
    };
  }, []);

  return (
    <div className="mn-film" data-act="0" data-hz-scene ref={rootRef}>
      <div className="mn-film-pin">
        <div className="mn-film-poster" aria-hidden="true">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={frameUrl("m", 0)} />
            <img alt="" src={frameUrl("d", 0)} decoding="async" />
          </picture>
        </div>
        <canvas className="mn-film-canvas" ref={canvasRef} aria-hidden="true" />

        <div className="mn-film-copy">
          <p className="mn-film-kicker" aria-hidden="true">
            <span>Beneath the surface</span>
            <span className="mn-film-act-name" data-for="0">Surface</span>
            <span className="mn-film-act-name" data-for="1">Revelation</span>
            <span className="mn-film-act-name" data-for="2">Convergence</span>
          </p>

          <article className="mn-film-act" data-for="0" aria-labelledby="mn-film-surface">
            <figure className="mn-film-still">
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet={frameUrl("m", 0)} />
                <img alt="The Mariner Nexus mark, closed: a machined steel hexagon around a resting core." src={frameUrl("d", 0)} loading="lazy" decoding="async" />
              </picture>
            </figure>
            <p className="mn-film-index">01 · Surface</p>
            <h3 id="mn-film-surface">A person asks for something to change.</h3>
            <p>Every visible interaction sits on an architecture the visitor never sees.</p>
          </article>

          <article className="mn-film-act" data-for="1" aria-labelledby="mn-film-revelation">
            <figure className="mn-film-still">
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet={frameUrl("m", 76)} />
                <img alt="The mark's layers separated in depth, revealing the chamber and core behind them." src={frameUrl("d", 76)} loading="lazy" decoding="async" />
              </picture>
            </figure>
            <p className="mn-film-index">02 · Revelation</p>
            <h3 id="mn-film-revelation">One submission starts a connected operation.</h3>
            <ol className="mn-film-steps" aria-label="Representative connected inquiry workflow">
              {workflow.map((item, index) => (
                <li data-film-step data-state="waiting" key={item.label}>
                  <span className="mn-film-step-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.label}</strong>
                  <span className="mn-film-step-purpose">{item.purpose}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="mn-film-act" data-for="2" aria-labelledby="mn-film-convergence">
            <figure className="mn-film-still">
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet={frameUrl("m", 112)} />
                <img alt="The mark closed again with its core lit in Mineral Teal." src={frameUrl("d", 112)} loading="lazy" decoding="async" />
              </picture>
            </figure>
            <p className="mn-film-index">03 · Convergence</p>
            <h3 id="mn-film-convergence">The experience shouldn’t stop when someone clicks Submit.</h3>
            <p>When information must stay useful over time, an intelligence layer can preserve context for the next human decision.</p>
          </article>
        </div>
      </div>
    </div>
  );
}
