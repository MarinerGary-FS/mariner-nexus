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
To be recorded after checkpoint review.
