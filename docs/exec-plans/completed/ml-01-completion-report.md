# ML-01 — Beneath the Surface Completion Report

## Status

Implementation, local release certification, and isolated Preview verification complete. Production remains untouched. Final identity, meaning, impact, and release judgment remain **HUMAN REVIEW REQUIRED**.

## Verified baseline and isolation

- Production deployment: `dpl_D7ckiKngdbxydCcjMhJSayDjgZRg` (`READY`, target `production`).
- Production source: `dc432a6d859963229fa662ef858ca489f8581f54`.
- Public canonical origin: `https://www.marinernexus.com`.
- Isolated branch: `codex/ml-01-beneath-surface`, created directly from the production implementation commit.
- Production alias movement, configuration mutation, and promotion: not performed.

## Isolated Preview

- Deployment: `dpl_4mvtjFGAV6BEf2DGKbraWNuvc2bw` (`READY`, target `null` / Preview).
- Immutable URL: `https://mariner-nexus-niwbvzd9p-garymariner-7562s-projects.vercel.app`.
- Branch alias: `https://mariner-nexus-git-codex-ml-01-1b7373-garymariner-7562s-projects.vercel.app`.
- Source branch: `codex/ml-01-beneath-surface`.
- Implementation commit: `b61a006b37304e2b1c83b0951bef5530cb37e96c`.
- Protected runtime verification: PASS — authenticated fetch returned `200 OK`, the expected ML-01 semantic payload, deployment marker `dpl_4mvtjFGAV6BEf2DGKbraWNuvc2bw`, and `x-robots-tag: noindex`.

## Delivered experience

- Replaced the prior one-time reveal and linear row with a seven-stage native-scroll sequence: Interface, Intent, Structure, Operation, Signal, Human Action, and Resolution.
- Preserved the existing representative inquiry, Google Workspace truth boundary, human-judgment language, homepage content, navigation, inquiry infrastructure, Range, Nexus, release, and conversion architecture.
- Added an original spatial system in which the visible interface recedes, semantic operational nodes separate into depth, one active relationship travels through the operation, and the sequence resolves to “Attention becomes momentum.”
- Kept workflow nodes as native buttons with `aria-pressed`, purpose descriptions, 2px focus treatment, and deterministic user selection.
- Added independent desktop, tablet, and mobile choreography. Mobile uses a vertical operational cutaway rather than a reduced desktop graph.
- Added a complete reduced-motion composition and a JavaScript-free static architecture with all six steps and the resolution visible.

## Rendering decision

Selected semantic DOM + decorative SVG + CSS spatial depth. Rendered image sequences were rejected for transfer/decode cost, breakpoint asset complexity, and semantic loss. Isolated 3D/WebGL/WebGPU/Three.js was deferred because the communication goal does not require a free camera or volumetric scene. No advanced graphics stack was introduced or approved.

## Implementation boundary

- One existing homepage Client Component owns the bounded observer state and workflow selection.
- One Intersection Observer watches seven full-viewport marker regions; there is no scroll event, requestAnimationFrame loop, layout measurement loop, or smooth-scroll override.
- CSS transforms, opacity, filter, and decorative SVG stroke state perform the choreography.
- The complete semantic workflow and outcome are server-rendered.
- No new runtime asset, media request, font, animation library, WebGL layer, Canvas, or frame sequence.

## Visual and interaction evidence

- Deterministic production-build captures at 0/25/50/75/100% for 1440 × 1000, 1024 × 900, and 390 × 844.
- Checkpoint report: `docs/exec-plans/review-assets/ml-01/checkpoint-report.json`.
- Reduced-motion mobile and JavaScript-free mobile captures included.
- Fifteen checkpoint states mapped as expected: Surface → Structure → Operation → Human Action → Resolution.
- Horizontal overflow: `0` at every checkpoint.
- Runtime errors: `0` on desktop, tablet, and mobile.
- Keyboard: first workflow button receives focus at every viewport; computed focus outline is `2px solid`; focusing the field keeps it visible.
- JavaScript-free: `data-enhanced="false"`, six visible operational steps, visible resolution.

## Performance implications

- Production-build sequence CLS: desktop `0.000018`, tablet `0.000033`, mobile `0.01649`.
- Long tasks during the complete checkpoint traversal: none.
- No added request or runtime package for the experience.
- The implementation adds CSS and a small bounded client-state controller; the dominant delivery increase is stylesheet text, not executable animation runtime or media.
- Review evidence is repository-only and never requested by the public route.

## Validation

- `npm run typegen`: PASS.
- `npm run typecheck`: PASS.
- `npm run lint`: PASS.
- `npm test`: PASS — 12/12.
- `npm run wds:test`: PASS — 63/63.
- `npm run build`: PASS — Next.js 16.5.1, 28/28 static pages.
- `npm audit --audit-level=high`: PASS — 0 vulnerabilities after the exact Next.js security patch and in-range transitive refresh.
- `git diff --check`: PASS.
- ML-01 content integrity: PASS at all 19 explicit stage/width states; no clipping, collision, or overflow.
- Full content-integrity sweep: PASS — 297/297 states, zero clipping, collision, or overflow failures.
- Chromium production-build visual review: PASS at 1440, 1024, and 390 across all checkpoints.
- Reduced motion: PASS.
- JavaScript-free semantic fallback: PASS.
- Keyboard/focus: PASS.
- Representative native Safari production-build review: PASS across Interface, Intent, Signal, and Resolution stages; type containment, sticky behavior, active-path state, and final composition matched Chromium.

## Security maintenance

The verified production baseline used Next.js 16.3.4. The current audit identified critical 2026 advisories affecting that line, including features used by Mariner Nexus. Exact-pinned `next` and `eslint-config-next` are updated to 16.5.1; `npm audit fix` refreshed only compatible transitive packages. The final audit is clean and the full build/test matrix passes.

## Deviations and exclusions

- No WebGL, WebGPU, Three.js, Canvas, image sequence, Lenis, GSAP, or new animation dependency was introduced.
- No production promotion or alias movement is authorized.
- No navigation, positioning, service scope, public proof, acquisition, inquiry persistence, or Nexus architecture was changed.
- No specification deviation or unresolved integrity finding remains in the final candidate.

## Stop condition

Stop condition met. The isolated READY Vercel Preview is verified and recorded above. Stop for **HUMAN REVIEW REQUIRED**. Do not promote to Production.
