# ML-01 — Beneath the Surface

## Status

Complete. Production baseline verified on 2026-12-07 as immutable READY deployment `dpl_D7ckiKngdbxydCcjMhJSayDjgZRg`, project `prj_pNmP2WnDPhdsYXYupu7SfOhaliWH`, source commit `dc432a6d859963229fa662ef858ca489f8581f54`, publicly promoted at `https://www.marinernexus.com`. Work is isolated on `codex/ml-01-beneath-surface` created directly from that implementation commit. READY Preview `dpl_4mvtjFGAV6BEf2DGKbraWNuvc2bw` was created from ML-01 implementation commit `b61a006b37304e2b1c83b0951bef5530cb37e96c` and verified with a protected `200 OK` runtime response. Production remains untouched; **HUMAN REVIEW REQUIRED**.

## Mission

Transform the existing homepage Systems Deconstruction into a cinematic, native-scroll experience in which a visible digital interaction separates into a connected business operation, then resolves into informed human action.

## Authority and source of truth

- User-authorized ML-01 brief dated 2026-12-07.
- Root `AGENTS.md` and `docs/mariner-nexus-redesign/` doctrine.
- Existing homepage, navigation, inquiry architecture, Nexus, Range, release, and public positioning remain authoritative.
- Repository detector remains `LEGACY_MODE`; there is no root `.wds` normalized project.
- Production deployment and source are independently verified through Vercel deployment metadata.

## Reference findings

- The Viktor Oddy reference supplies precise choreography vocabulary: pinned sections, scroll-scrubbed transformation, parallax depth, masking, and shared-element continuity. It is not a design source.
- The Himanshu/Scrolltide reference demonstrates material depth, controlled object separation, and decisive product-state transitions. Its 3D aesthetic is not copied.
- The Scrolltide repository contributes a verification discipline: inspect 0/25/50/75/100% scroll checkpoints on desktop and phone, and treat an unchanged/broken pinned stage as a failure.

## Rendering evaluation and decision

### Semantic DOM + decorative SVG + CSS spatial depth — selected

Best communication-to-cost ratio. It preserves selectable text, complete semantic order, progressive enhancement, native focus behavior, deterministic reduced motion, responsive recomposition, and the existing Node / Connection / Flow / State grammar. One small client controller may map bounded scroll markers to named stages; SVG remains decorative.

### Rendered image sequence — rejected

Would deliver frame-specific material control but introduces substantial transfer/decode cost, breakpoint-specific assets, weak semantic continuity, and expensive revision. The experience is an architectural reveal, not photographic motion, so raster frames would hide rather than expose the system.

### Isolated 3D / WebGL / Three.js — deferred, not approved

Could increase surface depth, but the operational meaning does not require free camera movement, lighting, or volumetric geometry. It would add runtime, GPU, accessibility, reduced-motion, mobile thermal, and verification complexity without materially improving comprehension. No WebGL, WebGPU, Three.js, Canvas, shader, or continuous render loop will be introduced without a later explicit owner approval after the DOM/SVG version is reviewed.

## In scope

- Rebuild the existing `SystemsDeconstruction` presentation as one bounded cinematic sequence.
- Preserve the representative inquiry as the unmistakable source object.
- Reveal meaningful layers: Interface, Intent, Structure, Operation, Signal, Human Action, and Resolution.
- Use semantic HTML for all meaning and one decorative SVG connection field for spatial continuity.
- Preserve user-selectable workflow stages; user selection remains authoritative until the sequence advances into another stage.
- Author independent desktop, tablet, mobile, reduced-motion, and no-JavaScript compositions.
- Add deterministic intermediate-scroll visual evidence and expand content-integrity coverage where required.
- Record the material architecture decision and produce an isolated Vercel Preview.

## Non-goals

- No production promotion, alias movement, or production configuration change.
- No navigation, service scope, positioning, inquiry persistence, public claim, Nexus behavior, or acquisition architecture change.
- No AI runtime, database, CMS, auth, new external integration, or new dependency.
- No WebGL, WebGPU, Three.js, Canvas, frame-sequence media, Lenis, GSAP, scroll lock, snap, or scroll hijacking.
- No unrelated refactor.

## Interaction architecture

- Server-render the complete interface, semantic workflow, purpose copy, and resolved outcome.
- A homepage-only Client Component uses Intersection Observer over named marker elements; native document scrolling remains authoritative.
- Desktop uses a bounded sticky stage and depth through transform, opacity, scale, blur, and CSS perspective. Tablet uses a shallower spatial fan with explicit labels. Mobile uses a vertical cutaway sequence, not a reduced desktop diagram.
- The interface shell visually separates into owned layers while its source content remains mounted. The submitted signal becomes the single active relationship threaded through the revealed operation.
- Decorative SVG paths and nodes follow named stage state; they never own meaning or focus.
- Reduced motion removes sticky interpolation and presents a complete resolved architecture with direct, immediate state changes.
- Without JavaScript, the interface is followed by the complete operational model in normal document flow.

## Accessibility and integrity

- Preserve logical Interface → Intent → Structure → Operation → Signal → Human Action → Resolution DOM order.
- Keep controls native, keyboard reachable, and visibly focused; avoid disabled interactive affordances where a static representation is intended.
- Do not make intermediate visual state necessary for comprehension.
- Mark decorative SVG and duplicated spatial labels `aria-hidden`.
- Maintain contrast and typography containment at every intermediate state.
- Preserve minimum touch targets and avoid mandatory horizontal movement.

## Performance budget

- No added asset request, font, dependency, canvas, image sequence, or continuous animation loop.
- One bounded Intersection Observer and CSS custom-property/state changes only.
- No per-frame React state, scroll event, layout measurement loop, or offscreen animation.
- Report route JavaScript/CSS change, long tasks, CLS, and observed mobile behavior against the verified baseline.

## Validation and evidence

- `npm run typegen`
- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run wds:test`
- `npm run build`
- `npm audit --audit-level=high`
- `node scripts/content-integrity-audit.mjs`
- `git diff --check`
- Chromium visual checkpoints at 0/25/50/75/100% of the bounded sequence for 1440 desktop, 1024 tablet, and 390 mobile.
- Keyboard/focus, rapid scroll, resize, reduced-motion, JavaScript-free fallback, console/runtime errors, overflow, text containment, and semantic-order review.
- Representative native Safari review where available.
- Build and route-weight comparison plus CLS/long-task observation.

## Stop condition

Stop at a READY isolated Vercel Preview with implementation and evidence committed on the ML-01 branch. Do not promote or modify Production. Final identity, meaning, impact, and release judgment remain **HUMAN REVIEW REQUIRED**.
