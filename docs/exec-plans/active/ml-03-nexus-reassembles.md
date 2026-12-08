# ML-03 — The Nexus reassembles the mark (Phase A)

Phase A of the owner-approved plan "Homepage Plan: One Object, Every Scene" (DEC-050). Builds on ML-02 (`claude/project-thread-0hd2a9`). Production baseline remains `dc432a6` / `dpl_D7ckiKngdbxydCcjMhJSayDjgZRg`.

## Scope
1. Replace the "Live architecture · Settled" graph, the "One architecture" crescendo and the "Complexity, resolved" band with one scene: the mark's parts arranged around the chosen objective.
2. Pre-render a hub frame (closed mark, lit core) and 13 frames per objective, 16:9 and portrait cuts, WebP with alpha (`public/nexus-film/{d,m}`), placed from the node coordinates in `content/nexus.ts`.
3. Live text over the frames: node buttons with descriptions, relationship hairlines, objective list, outcome, polite announcements; reduced-motion and no-JS fallbacks.

## Out of scope for this pass
- Phases B–E: Arrival and Conversion bookends, discipline renders, Range of Worlds, whole-page motion pass.
- Label collision tuning per objective (some labels sit close to neighbouring parts in Connect and Explore).

## Review evidence
Typecheck, lint and 12 site tests pass; production build serves locally with zero console errors at 1600×950, 390×844 and 1600×950 reduced motion, including an objective change and a node selection.

| Viewport | Nexus section before | Nexus section after |
| --- | ---: | ---: |
| 1600 × 950 | about 3,720 px | 1,238 px |
| 390 × 844 | not measured | 1,657 px |

Frame payload: desktop 53 frames (1.4 MB), portrait 53 frames (0.9 MB), requested only within about one viewport of the section.

Release boundary: protected Preview only. **HUMAN REVIEW REQUIRED.**
