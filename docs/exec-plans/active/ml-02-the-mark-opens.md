# ML-02 — The Mark Opens

Replace the ML-01B Systems acts with a scroll-played film of the Mariner Nexus mark (DEC-049). Branch from ML-01B tip `9c10a28`. Production baseline remains `dc432a6` / `dpl_D7ckiKngdbxydCcjMhJSayDjgZRg`.

## Scope
1. Look development from the Codex v2 model (`MarinerNexus_Logo_3D_v2.blend`), approved by the owner.
2. Render 132 frames per cut (16:9 desktop, 9:16 portrait), encode to WebP over `--mn-env-depth`.
3. `SystemsFilm` client island: pinned stage, canvas, monotone time remap with holds, act and step state written only on change, static three-still fallback.
4. Checkpoint review on desktop and phone, both directions; protected Preview.

## Out of scope for this pass
- Nexus continuity (core becoming the Nexus centre) and Nexus height reduction.
- Arrival and Conversion bookend stills.
- Work-card morph and headline reveals (parked on `codex/ux-01-morph-and-reveals`).

## Review evidence
Local production build, typecheck, lint, 12 site tests and 63 WDS tests passed. Checkpoints at 0–100% through the stage were captured at 1725×962 and 390×844 and reviewed visually; zero runtime or console errors across a full down-and-up traversal. Reduced motion and JavaScript-free delivery render the three-still layout with all copy and every workflow step.

| Viewport | ML-01B Systems | ML-02 Systems | Page total |
| --- | ---: | ---: | ---: |
| 1725 × 962 | 3,207 px | 3,398 px | 14,197 px |
| 390 × 844 | 1,816 px | 2,851 px | 14,062 px |

Frame payload: desktop 132 × ~19 KB (2.5 MB), portrait 132 × ~11 KB (1.4 MB), loaded only near the section.

Protected Preview: https://mariner-nexus-mll4p2qxf-garymariner-7562s-projects.vercel.app (commit `5da0300`). **HUMAN REVIEW REQUIRED.**
