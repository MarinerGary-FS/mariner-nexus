# ML-01B — Cinematic Continuity

Revise the Systems section on a branch from verified ML-01 commit `b61a006b37304e2b1c83b0951bef5530cb37e96c`. Production baseline is `dc432a6d859963229fa662ef858ca489f8581f54`.

Three acts carry the representative inquiry through Surface, Revelation and Convergence into the Nexus. Preserve the site's operational truth, visual identity and navigation. Use the existing interaction island, semantic HTML and CSS. Review the whole homepage in both directions, compare scroll distances, record desktop and mobile playback and check accessibility, performance and existing functionality.

Stop at the protected Vercel Preview for human review.

## Review evidence

Measured the complete Systems section on both local production builds after font load. The reproduction uses the same viewport for both commits. The brief’s 8,682 px reference was measured in a different review setup.

| Viewport | ML-01 | ML-01B |
| --- | ---: | ---: |
| 1440 × 1000 | 8,919 px | 3,278 px |
| 1024 × 900 | 7,896 px | 3,045 px |
| 390 × 844 | 7,383 px | 1,816 px |

See [the checkpoint measurements](../review-assets/ml-01b/report.json), [desktop recording](../review-assets/ml-01b/desktop-homepage.webm) and [mobile recording](../review-assets/ml-01b/mobile-homepage.webm). Each recording traverses the complete homepage down and back up at a steady pace. The checkpoint review adds pauses at the source interface, assembly and handoff.

Chromium and headless WebKit rendered the three viewport sizes. Desktop and tablet reverse scrolling returned to the same acts at the same checkpoints. The inline workflow on mobile, short viewports and reduced motion presents each description directly. Native Safari could not be tested because the Mac was locked.

Local production build, type generation, typecheck, lint, 75 tests and dependency audit passed. Keyboard operation, reduced-motion and JavaScript-free fallbacks, a Nexus objective change and Start a Project navigation passed. Chromium recorded zero runtime exceptions and zero long tasks during checkpoint traversal. Observed CLS was under 0.001 at all three measured viewports. The visual change adds no runtime packages or media requests.

The 297-state integrity sweep reported four clipped-text findings from screen-reader-only descriptions and four Undugu overlap measurements. The audit now distinguishes visually clipped descriptions from rendered copy, and all 19 Systems states passed the corrected targeted run. The Undugu measurements did not reproduce in isolated checks at the four affected widths on either baseline or candidate.

## Protected Preview

[Implementation Preview](https://mariner-nexus-hswyflsqt-garymariner-7562s-projects.vercel.app) is READY at deployment `dpl_GkgrKDSW3vCP24YTQ4msNv5yf5vu` from `924d38d33fcbf523bb9a2aa44b62c0fb6324ef81`. An unauthenticated request redirected to Vercel authentication. An authenticated request returned HTTP 200 with the ML-01B content and a noindex header. The public production origin served deployment `dpl_D7ckiKngdbxydCcjMhJSayDjgZRg`.

**HUMAN REVIEW REQUIRED** for creative acceptance and any release decision.
