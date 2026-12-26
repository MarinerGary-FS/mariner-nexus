# Mariner Nexus Redesign — Decision Log

This file prevents settled architecture and strategy from being repeatedly reopened.

## DEC-001 — Internal category
**Decision:** Mariner Nexus is internally classified as a Digital Systems Studio.  
**Public use:** Do not make the category label the primary external identity.  
**Reason:** Preserve clarity while allowing Mariner Nexus to become the memorable brand.

## DEC-002 — Service architecture
**Decision:** Strategy × Experience × Systems.  
**Reason:** Reflects the real delivery model without creating an agency-style menu.

## DEC-003 — AI positioning
**Decision:** AI remains an internal production capability and is not marketed as a client service pillar.  
**Reason:** Protect operating capacity and avoid entering custom AI consultancy.

## DEC-004 — Audience model
**Decision:** Create → Evolve → Transform, layered with decision roles.  
**Reason:** Client need/state matters more than industry or organization size.

## DEC-005 — Primary navigation
**Decision:** Capabilities | Work | Approach | Company | Start a Project.  
**Rejected:** large service mega-menu, industries page, pricing page, public Lab at launch.

## DEC-006 — Acquisition
**Decision:** `/start` replaces generic Contact and begins the client journey.  
**Persistence V1:** Google Workspace.  
**Reason:** Structured, maintainable acquisition without premature CRM/database development.

## DEC-007 — Visual identity
**Decision:** Architectural neutral environment with Mineral Teal as a functional signal family. Client colors may temporarily take over project sections.  
**Rule:** Neutral = environment; signal = activity; client = identity.

## DEC-008 — Experience curve
**Decision:** Restraint → Expression → Structure → Peak → Restraint.  
**Reason:** Serious before spectacular; corporate discipline returns after the Nexus.

## DEC-009 — Nexus implementation
**Decision:** Start with DOM/SVG.  
**Rejected for V1 requirement:** immediate Three.js/WebGPU implementation.  
**Revisit:** Only after the SVG/DOM experience meets interaction, mobile, accessibility, and performance goals.

## DEC-010 — CMS/database
**Decision:** No custom CMS/database in V1. Use typed repository content for Mariner Nexus case studies.  
**Reason:** Avoid unnecessary maintenance infrastructure.

## DEC-011 — Public GitHub
**Decision:** Do not link public GitHub from the Mariner Nexus website.  
**Reason:** Protect proprietary/client implementation details and avoid positioning as a developer portfolio.

## DEC-012 — Reusable skills
**Decision:** Maintain separate reusable Website Delivery and Codex Web Engineering skills.  
**Reason:** Reuse quality/process across client projects without imposing Mariner Nexus-specific aesthetics.

## DEC-013 — Silent compromise
**Decision:** Prohibited.  
**Behavior:** If approved experience conflicts with accessibility, performance, compatibility, or security, Codex must report the conflict and propose the strongest compliant alternative.

## DEC-014 — Canonical repository doctrine
**Decision:** `docs/mariner-nexus-redesign/` is the canonical product and implementation specification for the redesign, and the concise root `AGENTS.md` is its operating entry point.  
**Migration treatment:** Pre-existing root-level and `docs/*.md` doctrine remains in place during Phase 00 as historical evidence, but conflicting statements are non-governing and must not silently override the canonical redesign specification.  
**Reason:** The repository previously depended on duplicated and, in one case, workstation-local doctrine. Canonical repository-relative documentation makes strategy reviewable, portable, and enforceable without deleting migration evidence before review.

## DEC-015 — Phase 01 framework baseline
**Decision:** Upgrade to the current stable Next.js 16 release at the beginning of Phase 01 as an isolated migration step. Validate the migration before visual work begins.

## DEC-016 — Legacy route preservation
**Decision:** Preserve legacy URLs through permanent redirects after, and only after, their destinations exist.  
**Mappings:** `/services` → `/capabilities`; `/about` → `/company`; `/contact` → `/start`; `/case-studies` → `/work`; `/case-studies/[slug]` → the corresponding `/work/[slug]`.

## DEC-017 — V1 inquiry system
**Decision:** Google Sheets is the V1 inquiry source of truth; email is notification.  
**Excluded:** CRM, custom database, and acquisition dashboard.

## DEC-018 — Semantic visual tokens
**Decision:** Neutral = Environment; Mineral Teal = Activity; Client Color = Identity.  
**Implementation:** Tune and accessibility-test final production values in browser during Phase 01.

## DEC-019 — Typography evaluation
**Decision:** Begin with Geist Sans as the dominant primary family and Source Serif 4 as a restrained selective counterpoint.  
**Constraint:** Do not substitute without reporting the recommendation.

## DEC-020 — Initial public work authorization
**Decision:** Undugu is the first approved flagship public transformation case study.  
**Constraint:** Other client case studies require explicit authorization before publication.

## DEC-021 — Superseded doctrine archive
**Decision:** Preserve superseded doctrine under `docs/archive/superseded/` without canonical precedence. `docs/mariner-nexus-redesign/` is authoritative. Root and assistant-specific guidance must resolve to the same source.

## DEC-022 — V1 legal routes
**Decision:** Include restrained `/privacy` and `/terms` pages appropriate to website and inquiry use. Client contractual terms remain separate.

## DEC-023 — Phase 01A framework baseline
**Decision:** Pin the Phase 01A baseline to Next.js 16.3.2, React 19.2.8, React DOM 19.2.8, and `eslint-config-next` 16.3.2. Use the ESLint flat configuration and direct CLI because `next lint` is removed in Next.js 16.
**Deferred:** Cache Components and React Compiler remain disabled until a later approved need justifies them.
**Repository guidance:** Set `agentRules: false` in `next.config.mjs` so Next.js does not append generated instructions to the approved concise root `AGENTS.md`. Next.js version-specific implementation guidance remains available under `node_modules/next/dist/docs/` and official documentation.

## DEC-024 — Phase 01B visual foundation baseline
**Decision:** Establish the production visual foundation with Nexus White `#F7F8F6`, Silver `#E9EDEB`, Structural Gray `#CBD2CE`, Graphite `#242B28`, and Nexus Black `#0B100E` as environmental neutrals. Use Mineral Teal REST `#607870`, ACTIVE `#006B58`, SIGNAL `#00A483`, and SETTLE `#D5E4DE` only for activity and state communication. Client identity remains a scoped token contract and does not alter the global environment.
**Typography:** Geist Sans is the dominant interface and display family. Source Serif 4 is limited to selective editorial counterpoint, loaded only at weights 400 and 600 without priority preloading.
**Spatial system:** Use a fluid type and spacing scale, a `90rem` maximum content container, fluid gutters, and a 12-column desktop / 8-column tablet / 4-column mobile grid.
**Responsive composition:** Tablet layouts must use the eight-column grid to create intentional composition rather than inherit enlarged mobile stacks. Mobile action groups may change geometry and treatment to preserve clear primary/secondary choreography instead of wrapping desktop siblings unchanged.
**Material and access:** Surfaces use restrained borders, shallow elevation, and environmental contrast rather than decorative effects. Keyboard focus uses the SIGNAL value with a 2px outline and 4px offset. Browser contrast, reduced-motion, and responsive validation are required whenever these values materially change.
**Review surface:** `/foundation-preview` is a noindex, non-sitemap review route for validating primitives independently. It is not a canonical public route and must be removed or explicitly retained before launch hardening.

## DEC-025 — Phase 01C corporate shell and route migration
**Decision:** Use one restrained global shell with server-rendered navigation/footer structure and a single client navigation boundary for pathname state, accessible menu control, focus containment, and Escape restoration.
**Desktop:** At `1100px` and wider, expose Mariner Nexus, Capabilities, Work, Approach, Company, and the restrained Start a Project action directly.
**Tablet:** From `768px` through `1099px`, preserve direct Mariner Nexus and Start a Project access while placing the four exploration routes in a controlled two-column architectural menu panel. Tablet does not inherit the desktop row or mobile full-height menu.
**Mobile:** Below `768px`, expose Mariner Nexus and an explicit menu control. The viewport-height menu uses numbered structural links, contains keyboard focus while open, restores focus on Escape, locks background scrolling, and keeps Start a Project as a restrained terminal action.
**Route migration:** Activate permanent redirects for `/services` → `/capabilities`, `/about` → `/company`, `/contact` → `/start`, `/case-studies` → `/work`, and `/case-studies/undugu` → `/work/undugu`. Preserve the remaining legacy detail pages without redirect until each corresponding client project is explicitly authorized and its canonical `/work/[project]` destination is ready.
**Route publication:** `/work/[project]` is statically established with Undugu as the only authorized project. Unknown project slugs return not found.
**Metadata:** Use the approved Strategy × Experience × Technology positioning in the root and all new canonical route metadata. The sitemap lists canonical V1 routes only; `/foundation-preview` remains noindex and robots-disallowed.

## DEC-026 — Phase 02 corporate-core composition
**Decision:** The understandable corporate experience uses content, typography, structural lines, light/dark environmental shifts, and active whitespace only. It does not depend on imagery, motion, or an advanced interaction to explain Mariner Nexus.
**Homepage:** Establish the sequence Arrival → Recognition → Interconnected Disciplines → Confidence. Public recognition language describes the visitor’s situation without exposing CREATE / EVOLVE / TRANSFORM labels. The three disciplines use one connected architectural band rather than independent service cards.
**Corporate routes:** `/capabilities` progresses through the disciplines as one sequence; `/approach` uses a continuous eight-step method; `/company` remains truthful to a founder-led company and does not imply staff or scale that does not exist.
**Responsive composition:** Desktop uses strong cross-grid relationships; tablet uses intentional offsets on the eight-column system; mobile changes reading order and action geometry to preserve rhythm rather than merely stacking reduced desktop blocks.
**Inquiry presentation:** Phase 02 `/start` uses native labeled controls outside a submitting form so Enter or browser behavior cannot leak inquiry content into a URL or endpoint. The online submission action remains visibly unavailable until secure Google Workspace persistence is authorized and implemented; email is the current active path.
**Typography:** Source Serif 4 appears only once as a selective company-philosophy counterpoint. Geist Sans carries all primary corporate communication.

## DEC-027 — Phase 03 public-work architecture
**Decision:** Public transformation records use a typed repository model with an explicit authorization allowlist and a separate publication status. A record is routable only when both controls approve it; Phase 03 authorizes Undugu only.
**Narrative:** Work follows See it → Understand it → Experience it live. Finished media leads, followed by Client, Situation, Objective, Strategy, Experience, Systems, Transformation, and a secure external live-project action.
**Content integrity:** Public claims must be supported by approved project facts or observable production evidence. Unverified legacy claims, metrics, platform details, attribution, and operational outcomes remain unpublished until Gary supplies or authorizes evidence.
**Client identity:** Project colors are scoped through record-level custom properties. They may identify the client inside its transformation record but may not replace the global Mariner Nexus environment.
**Media and runtime:** Use controlled local media with `next/image`, known dimensions, responsive sizes, and deliberate alternatives. Transformation records remain static and complete without an iframe, live-site dependency, new client JavaScript, or a new package.

## DEC-028 — Phase 04A client-identity takeover
**Decision:** Implement client takeover as a reusable project boundary with semantic identity tokens and four environmental states: Mariner, entering, active, and releasing. The boundary enhances server-rendered content; it does not own project content, navigation, routing, or media.
**Controller:** Use one small Client Component with Intersection Observer, passive viewport listeners, and requestAnimationFrame-bounded measurement. State changes only when the boundary crosses an authority threshold; native scrolling remains untouched.
**Visual authority:** Entry begins with project signal and structure, active state may influence scoped surfaces and project systems, and release restores Mariner neutrals and Mineral Teal. Global navigation remains Mariner Nexus throughout Phase 04A.
**Identity contract:** Every approved project explicitly configures `primary`, `secondary`, `surface`, `surfaceStrong`, `text`, `textMuted`, `signal`, and `border`. Pairings require project-by-project contrast validation; the system does not derive or blindly trust arbitrary colors.
**Responsive behavior:** Desktop uses layered surface/structure authority, tablet uses a restrained directional surface relationship, and mobile uses a direct vertical identity sequence. Reduced-motion removes interpolation while preserving the same identity states and content.
**Approved experience principles:** Client identity gains authority in proportion to project depth. The return to Mariner Nexus coincides with the return from proof to possibility. Adaptability is demonstrated through environmental behavior rather than explained through marketing copy.

## DEC-029 — Phase 04B Work Portal and responsive proof
**Work Portal:** Treat the project media and transformation statement as one direct navigation environment. Coordinate existing takeover proximity with CSS hover/focus authority; do not add portal JavaScript, intercept navigation, or introduce a route-transition layer.
**Responsive proof:** Use one manual Desktop / Tablet / Mobile demonstration in the Undugu Experience section. Native `aria-pressed` buttons prioritize user agency and calm inspection over an automatic or looping presentation.
**Authenticity:** Every responsive state uses a controlled capture of the real production Undugu experience at the corresponding display context. Do not use device hardware, arbitrary cropping, or one screenshot scaled into three labels.
**Responsive presentation:** Desktop may vary the presentation width to expose spatial relationships; tablet uses an intentional intermediate frame; mobile uses full available page width so the captured interface—not a simulated device dimension—communicates composition.
**Performance:** Portal behavior adds no client runtime. The responsive control is one route-local state island; alternate optimized captures remain non-priority and no new dependency is permitted.
**Signal-system handoff:** Focus indication, active/current state, and Mariner signal behavior must remain visually distinguishable as the global Signal System evolves. Accessibility focus may not become indistinguishable from decorative or interaction signal states.

## DEC-030 — Phase 04C Signal, context, and Thread architecture
**Approved governing principles:** Signal indicates state. Thread indicates relationship. Context indicates location. Connectivity should be felt before it is consciously noticed.
**Signal grammar:** REST is quiet structural availability, ACTIVE is pointer or selectable interaction, SIGNAL is a meaningful response/connection, and SETTLE is the stable acknowledged structure. Mineral Teal remains functional and may not become a generic decorative surface treatment.
**State distinction:** Keyboard focus retains the global 2px SIGNAL outline with 4px offset. Hover uses a partial entering rule, current route uses `aria-current="page"` plus a persistent node and full rule, and contextual/Thread signal uses labeled state or connected node geometry. These states may share the Mineral Teal family but not the same visual treatment.
**Context controller:** Keep context enhancement inside the existing navigation client boundary. Pathname supplies the immediate and no-JavaScript current-route fallback; semantic `data-navigation-context` sections enhance it through one Intersection Observer using a narrow center reading band. The previous valid context persists through boundary gaps to prevent flicker; no scroll listener, percentage, progress bar, or live-region announcement is permitted.
**Mariner Thread:** Use one server-rendered, `aria-hidden` architectural line-and-node primitive only beside content that names the relationship. Phase 04C authorizes Strategy–Experience–Systems connection, the Approach method, Mariner-to-project proof, and continuation toward inquiry. Project-colored Thread behavior is scoped to an approved identity boundary and returns to Mariner semantics outside it.
**Motion and performance:** CSS state transitions only; reduced motion makes changes immediate. No new dependency, global render loop, continuous measurement, route transition, or content-hydration requirement.

## DEC-031 — Phase 05 Systems grammar and deconstruction
**Approved governing principle:** Systems sophistication is measured by operational effectiveness, not infrastructure complexity.
**Operational grammar:** Node represents a named entity; Connection represents a stated relationship; Flow represents ordered movement; State represents inactive, active, complete, or selected/current status; Signal continues to indicate Mariner activity. Thread evolves into Connection and Flow rather than spawning a separate diagram language.
**Truthful demonstration:** Use the approved V1 inquiry pattern—interaction → validation → structured Google Workspace record → notification → human follow-up—as a representative delivery-capability model. Explicitly state that public inquiry persistence remains separately gated; do not imply the demonstration is the currently active website backend.
**Rendering boundary:** Server-render the complete Systems story, semantic ordered flow, signature statement, and Capabilities disclosure. Limit enhancement to one homepage Client Component owning one disconnecting Intersection Observer and native `aria-pressed` node selection. No SVG, graph package, animation library, request, scroll listener, or render loop.
**Responsive grammar:** Desktop may expose one horizontal spatial flow. Tablet preserves the full sequence with wider intermediate vertical architecture. Mobile uses a direct vertical operational path. Content parity is required; spatial parity is not.
**Environment:** Descend through Nexus White, Silver, Structural Gray, Graphite, and Nexus Black to communicate movement beneath the interface. Dark contrast and reduced-motion comprehension take precedence over atmospheric subtlety.

## DEC-032 — Phase 06 Nexus architecture
**Implementation:** The first production Nexus uses typed repository data, semantic DOM nodes, and an `aria-hidden` SVG line layer. DOM/SVG already achieves the approved explanatory and reorganization objective; Phase 06 does not evaluate or introduce advanced spatial graphics.
**Adaptability model:** Keep a stable union of meaningful node IDs mounted. Strategy, Experience, Systems, and Outcome persist across states and change position/relationship while objective-specific Audience, Content, Platform, Data, and Operation nodes enter only when relevant. Objective selection must reorganize one architecture rather than replace it with unrelated diagrams.
**Objectives:** Authorize Build something new, Transform what exists, Connect the experience, and Explore what’s possible. The default state remains Strategy × Experience × Systems → useful outcome. Scoped nodes are explicitly marked and never imply automatic inclusion.
**Semantics:** Objective and node controls use native buttons and `aria-pressed`; a textual ordered relationship sequence is authoritative on mobile and the static default remains complete without JavaScript. SVG lines are visualization only. Focus, selection, signal, and settled architecture remain visually and semantically distinct.
**Motion and state:** Keep state local to the Nexus: selected objective, selected node, and a short reorganizing/settled phase. CSS moves nodes for 620ms after deliberate input, then the architecture becomes still. Reduced motion settles immediately. No Observer, global store, request, scroll listener, continuous animation, or render loop.
**Responsive and release:** Desktop uses the full spatial field, tablet a compressed grouped field, and mobile an ordered vertical relationship path from objective to outcome. The environmental peak releases from Nexus Black through Graphite and Silver into the existing Approach reassurance.
**Approved closure principles:** The Nexus reorganizes capability rather than merely changing content. Persistent core nodes create trust while surrounding architecture demonstrates adaptability. Visionary interaction is strongest when the visitor understands why it changed. The peak clarifies possibility rather than advertising technical complexity.
**V1 advanced graphics:** Do not add Three.js, WebGL, or WebGPU in V1 unless future testing identifies a specific experience limitation that DOM/SVG cannot solve.

## DEC-033 — Phase 07 inquiry architecture
**Journey:** Release from the Nexus into a concise eight-step Approach reassurance, a quiet possibility pause, and one light-environment Start a Project decision. The homepage summarizes the method; `/approach` remains authoritative for its complete explanation.
**Interaction:** `/start` uses five conversational groups—Objective, Context, Direction, Contact, Review—with backward navigation, retained responses, semantic errors, deliberate focus movement, and an optional Work path only after success. It asks for no budget or service SKU.
**Server boundary:** Use `POST /api/inquiries` as a bounded Route Handler because explicit HTTP semantics, payload limits, integration testing, and replaceable adapters are stronger here than coupling persistence to a Server Action. Client validation supports the conversation; the repository-owned typed server schema is authoritative.
**Persistence:** Google Sheets remains the only V1 source of truth. A small server-only adapter signs a service-account JWT with Node crypto and calls the Sheets REST API directly. No Google SDK, CRM, database, webhook intermediary, or client credential is added.
**Notification:** Use the repository's previously identified Resend mechanism through its HTTPS API, with no Resend package. Notification is attempted only after persistence and its failure does not invalidate a stored inquiry. Preview notification is independently disabled by default.
**Environment safety:** Production and Preview require separate Sheet IDs/ranges and notification destinations/enablement. Development follows Preview configuration only when explicitly provided. Missing persistence configuration returns a controlled failure; it never logs inquiry content or reports false success.
**Abuse baseline:** Enforce a 14 KB request ceiling, server validation/max lengths, HTTP(S)-only stored URLs with no fetching, honeypot, 2.5-second timing floor, in-flight client lock, stable submission key, ten-minute duplicate window, and five-attempt per-instance rate window. Distributed durable rate limiting and CAPTCHA remain deferred until evidence justifies them.
**Analytics and privacy:** Acquisition events contain event/state enums only—never contact details or open text. Submission begins a human-reviewed project conversation, not marketing enrollment or a contractual engagement.
**Legacy endpoint:** `/api/contact` is retired with `410 Gone`; its prior GoHighLevel, webhook, console-PII, and email-first behavior is non-canonical.

## DEC-034 — Phase 07 live operational configuration
**Decision:** The Phase 07 acquisition pipeline was live verified on 2026-08-22. Google Sheets is the V1 acquisition source of truth, with separate and isolated Preview and Production Sheets and Vercel environment configuration.
**Notification:** Production notifications route to `info@marinernexus.com` from the verified sender `inquiries@marinernexus.com`. Preview test notifications route to `gary.mariner@gmail.com` unless intentionally reconfigured. Email remains secondary: a notification failure after successful persistence must not delete, duplicate, or fail the stored inquiry.
**Infrastructure boundary:** The existing Google Cloud project, dedicated service account, approved Sheets, Resend configuration, and Vercel variables are authoritative. Operational documentation may record non-secret routing identifiers, but never Sheet IDs, API keys, private-key material, or service-account credentials.

## DEC-035 — Phase 08 launch hardening boundary
**Public route safety:** Remove the obsolete `/foundation-preview` implementation and unauthorized legacy case-study detail implementations before launch. Preserve the five approved direct permanent redirects, including `/case-studies/undugu` → `/work/undugu`; all other unauthorized project details return 404.
**Security headers:** Enforce nosniff, frame denial, strict-origin referrer handling, camera/microphone/geolocation denial, and HSTS. Defer CSP enforcement until a Report-Only policy can be observed against the release candidate and Vercel services without launch risk.
**Release:** A Vercel Preview tied to the final release commit is the release candidate. Production promotion and DNS changes require explicit final approval; rollback preserves the inquiry infrastructure.

## DEC-036 — Contextual-navigation collision correction
**Decision:** At desktop widths, assign Brand, Context, Primary Navigation, and Actions independent grid tracks. Context owns a fixed 6.5rem secondary region before primary navigation rather than absolute viewport centering. Tablet/mobile retain the existing three-region composition.
**Constraint:** Context changes may update text and signal state but may not change track geometry, overlap primary labels, add a header row, or shift the primary navigation. The measured context-to-navigation separation is 24px at the 1440, 1280, and 1100 launch widths.

## DEC-037 — Client Takeover Engine
**Decision:** Replace the coarse four-state palette takeover with a reusable six-state experience boundary: Mariner, Introduction, Influence, Takeover, Release, and Return. The controller remains one small progressive-enhancement island using Intersection Observer, passive viewport listeners, and requestAnimationFrame-bounded measurement; native scrolling remains untouched.
**Experience contract:** Every authorized project must explicitly define an `experienceProfile` covering display-family role, display weight/tracking, section rhythm, surface radius, CTA geometry, media dominance, transition duration, and takeover intensity in addition to its approved visual identity. These are expressive dimensions, not interchangeable style presets, and require project-specific authorship and validation.
**Undugu expression:** Undugu uses Source Serif 4 as an expressive display voice inside its boundary, Geist Sans for body/interface text, community-first production imagery, generous editorial rhythm, rounded gathering-like surfaces, purple identity depth, and pill-shaped participation actions. No unapproved font, image, claim, or client is introduced.
**Authority boundary:** Mariner owns the global shell, route context, accessibility behavior, continuation, and trust. The client owns the transformation-record canvas while active. Release and Return visibly restore Mariner authority; client styling remains strong and legible without JavaScript, while reduced motion removes interpolation rather than identity.

## DEC-038 — Living Interface containment
**Decision:** Living Interfaces use a reusable containment/accessibility boundary with intentionally coded, project-specific creative implementations. They are not iframes, remote embeds, screenshot hotspots, videos, device mockups, generic renderers, or theme presets.
**Undugu fragment:** Reconstruct the current production Undugu homepage hero as semantic DOM using approved copy, logo, gathering photography, Playfair Display, DM Sans, navigation, CTA language, and genuine responsive relationships. The production assets are optimized and stored locally so rendering never depends on Undugu runtime availability.
**Interaction:** The server-rendered fragment owns content, imagery, and layout. One replaceable client island owns only the authentic mobile menu disclosure. Client navigation and actions are explicit external links opening the real Undugu destination in a new tab; the later “Experience Undugu Live” action remains the canonical project-level external path.
**Performance:** Preserve the opening screenshot as the eager route LCP and lazy-load the deeper Living Interface photograph. Replace the former responsive screenshot selector so desktop/tablet/mobile proof images are not redundantly loaded alongside the reconstruction. Project fonts and styles remain route/scoped; no dependency is introduced.

## DEC-039 — Global typography and public-contact integrity
**Readability:** Every visible word must remain fully readable at every supported viewport. Typography owns an explicit grid region; text may not collide with adjacent copy, clip at viewport or section boundaries, disappear beneath fixed/sticky UI, or rely on overflow masking to conceal a layout defect.
**QA:** Major-route reviews include desktop, tablet, and mobile composition plus Chromium and representative Safari font-metric inspection. A lightweight rendered bounding-box audit supplements—without replacing—visual review. Every future major-phase report must state `Typography/content integrity: PASS / FAIL`.
**Public contact:** `info@marinernexus.com` is the canonical general public contact and recoverable-inquiry fallback. `inquiries@marinernexus.com` remains the distinct verified transactional sender and is not presented as the general public address. Historical reports may preserve superseded configuration when they accurately record their time.

## DEC-040 — Responsive Performance architecture
**Same interface:** Responsive Performance operates on the one server-rendered Undugu Living Interface. It does not switch screenshots, duplicate semantic trees, render device mockups, or maintain separate desktop/tablet/mobile implementations.
**Progression:** A route-local controller uses six Intersection Observer markers—Wide, Compressing, Intermediate, Reorganizing, Narrow, and Settled—to select staged architecture. The controlled canvas transitions continuously between widths; container queries reorganize navigation, typography, imagery, CTAs, columns, and sequence at stable thresholds. Native document scrolling remains authoritative.
**Sticky boundary:** The presentation is sticky only inside its bounded section. Global horizontal containment uses `overflow-x: clip` rather than a hidden overflow scroll container so native sticky positioning remains standards-based without enabling horizontal page scrolling.
**Access and fallback:** DOM order and focus targets never change. Reduced motion removes geometry interpolation while preserving staged compositions. Without JavaScript the completed EA-02 interface renders as a normal responsive section. Mobile begins with a readable lateral structural overview and resolves to the native stacked interface.
**QA:** The canonical content-integrity audit retains its 117 route/width baseline and adds representative EA-03 Wide through Settled transformation states. Transitional composition is now a permanent responsive QA obligation.

## DEC-041 — Nexus Crescendo rendering and identity architecture
**Rendering:** Amplify the flagship Nexus with semantic DOM, advanced decorative SVG, and CSS spatial depth. Ten bounded nodes and four deterministic topologies do not justify Canvas, WebGL, Three.js, a graph package, a parallel semantic tree, or a continuous render loop. Graphics may increase comprehension and emotional amplitude but never own meaning.
**Objective behavior:** Build, Transform, Connect, and Explore retain Strategy, Experience, and Systems as persistent core intelligence while contextual nodes, relationship topology, and the human or organizational outcome visibly reorganize. User selection is authoritative after entry; rapid input cancels stale settlement and the last deliberate choice wins.
**Homepage crescendo:** The representative Systems flow now hands off through Experience → System → Outcome and states that changing the objective changes the architecture. Nexus remains a dark settled peak; the previous light release and local CTA are removed because EA-06 owns the contrast and release.
**Identity:** Use the approved compact metallic Mariner mark materially at the full-bleed peak, desaturated into the Nexus environment so a single Mineral Teal convergence signal retains semantic authority. Preserve the other core logo assets, archive the legacy hero video/blue-orbit treatment as historical expression, and keep Mineral Teal at maximum semantic authority only for active relationships, selected state, convergence, and settled outcome.
**Responsive/access:** Desktop uses full spatial topology, tablet uses a grouped objective deck and bounded field, and mobile uses an independently composed vertical operational architecture. The complete four-objective model remains available without JavaScript; reduced motion resolves immediately.
**Permanent QA doctrine:** A flagship interaction must justify rendering complexity through communication value, not implementation novelty. A visual peak must preserve semantic comprehension at maximum amplitude. Objective-driven systems must visibly reconfigure when the objective changes. Advanced graphical layers may enhance meaning but may never become the sole carrier of meaning.

## DEC-042 — Total Release and final homepage conversion
**Release architecture:** The actual EA-05 peak resolves inside the existing Nexus island through three bounded states—peak, resolving, and released—driven by Intersection Observer markers in a short native-scroll boundary. Thread relationships converge into one controlled path; contextual architecture, peak-scale identity, and Mineral Teal authority recede before a solid architectural plane restores Nexus White. There is no scroll listener, frame loop, lock, snap, new dependency, eager media, or continued offscreen animation.
**Corporate return:** Replace the directly superseded post-Nexus eight-step reassurance, separate possibility pause, and duplicate final-question composition with one uncontained corporate canvas. `/approach` remains the authoritative method explanation and the restrained site footer remains unchanged. The final hierarchy is `Possibility` → `What could yours become?` → one concise objective statement → `Start a Project` → quiet reassurance.
**Continuity:** The homepage action navigates immediately to the operationally verified `/start` inquiry, whose first question continues the same objective-led conversation. Existing PII-free `start_project_cta` analytics remains bounded to the enum source `final_conversion`; no acquisition, persistence, notification, route, or production configuration changes.
**Responsive/access:** Desktop uses strong asymmetric whitespace, tablet reduces the release interval proportionally, and mobile collapses complexity vertically into a touch-forward action. Reduced motion removes the sticky transition and presents an immediate settled-light resolution; without JavaScript, the complete semantic Nexus is followed naturally by the server-rendered possibility and conversion content.

## DEC-043 — Range of Worlds authorization boundary
**Registry:** One typed registry may contain internal audit entries for all candidate projects, but public output is derived only from entries with explicit authorization. A full record requires `PUBLISHED`, authorized public display, authorized case study, published narrative data, and a complete experience profile. A `FEATURED` project may later appear on `/work` without a detail route only after public-display authorization. `HELD` entries remain absent.
**Current classification:** Undugu, Serene Origins, Sovereign Blueprint Consulting, Awakening, and GaryMariner.com are `PUBLISHED` with explicit public-display and full-record authorization. GaryMariner.com received explicit authorization and canonical narrative truth on 2026-08-23; `/work/gary-mariner` is emitted for review. Public Mariner attribution verifies authorship but does not itself establish historical facts outside the approved record.
**Truth boundary:** Live-site copy, metrics, testimonials, and visible systems may inform the audit but may not become Mariner transformation claims without verified provenance and approval. No additional project route, sitemap entry, metadata record, or homepage proof is emitted from audit evidence alone.
**Implementation gate:** Multi-world surface architecture, homepage Range integration, and identity profiles begin after classification review. This preserves the EA-06 homepage release and the existing 176/176 Content Integrity baseline while authorization remains unresolved.

## DEC-044 — Range hierarchy and Systems reconvergence
**Work hierarchy:** `/work` presents Awakening, GaryMariner.com, Sovereign Blueprint Consulting, Serene Origins, and Undugu as authored environments rather than one dominant portal followed by secondary records. Awakening receives the strongest atmospheric opening; Gary is an individual identity command surface; Sovereign remains sharp and structural; Serene remains private and calm; Undugu retains its rounded 501(c)(3) nonprofit organization · brotherhood · community · movement · participation expression without controlling the entire portfolio hierarchy.
**Homepage contrast:** Range of Worlds begins on a light identity field so it is read as a deliberate change from the preceding dark corporate Systems model. Its four surfaces use authentic project fragments and concise identity signals rather than a generic card treatment. The statement “The same starting point does not require the same digital answer.” is the governing idea.
**Reconvergence:** Range resolves into a bounded graphite handoff—Different surfaces. One architectural discipline.—before the existing Systems escalation resumes. The resulting amplitude is Corporate 2 → Range 5–7 → Systems 8.5 → Nexus 10 → Release 1 → Conversion 2.
**Protection:** This refinement does not modify Nexus behavior, the EA-06 release, the final conversion sequence, project authorization status, or public-route derivation.
**Final correction:** The expanded 250/250 Content Integrity matrix is the canonical minimum; future work may add states but may not remove or weaken this baseline. It includes GaryMariner.com at all canonical widths, identity/release/reduced-motion states, and JavaScript-free direct-route fallbacks. The corrected five-world EA-07 state received final approval on 2026-08-23. Production deployment and Website Delivery System implementation remain separately gated.

## DEC-041 — Interface Deconstruction architecture
**Continuity:** Interface Deconstruction extends the one mounted Undugu Living Interface rather than swapping to a duplicate reconstruction or appending an unrelated workflow diagram. The authentic “Experience the Movement” action becomes the source signal; meaningful client layers recede while the existing Node / Connection / Flow / State grammar emerges from that source.
**Truth boundary:** Undugu’s visible interface and real outbound participation action are actual client evidence. Interaction → Intent → Structure → System → Notification → Human Action → Useful Outcome is explicitly a generalized Mariner capability demonstration, not a claim about Undugu’s production backend. The model terminates in participation moving forward, not technology.
**Identity handoff:** Undugu purple and expressive type remain authoritative through Intact, Signal, and Separation. Graphite, Geist Sans, and Mineral Teal progressively take authority through Relationship, System, Handoff, and Mariner. Mineral Teal indicates active relationship and validated flow only.
**Rendering boundary:** Server-render the interface and complete operational model. Extend the existing route-local controller with one additional disconnecting Intersection Observer over seven bounded markers. Use one decorative SVG path with five nodes; no dependency, request, scroll listener, layout measurement, animation loop, canvas, or advanced graphics stack is permitted.
**Access and fallback:** DOM reading order remains source → model → outcome. Receded source controls become inert and assistively hidden only when they do not own focus; focus keeps the source stable and usable. Reduced motion makes stages immediate. Without JavaScript, the intact interface is followed by the complete static operational model.
**QA doctrine:** Any visual deconstruction must preserve semantic continuity between source interface and revealed system. Dynamic identity transitions require typography containment and color-contrast testing at intermediate states. Operational diagrams must terminate in a human or organizational outcome rather than technology for its own sake. The canonical audit now contains 142 checks.

## DEC-045 — ARC-01 release certification boundary
**Decision:** The accumulated EA-01 through EA-07 system is classified `GO WITH DOCUMENTED NON-BLOCKERS` at ARC-01 Preview deployment `dpl_4xyL3TPoarFfDn38CzPWHc6mZRws`, implementation source `106768f`. Production promotion remains a separate explicit authorization; current Production and the known-good rollback deployment remain untouched.
**Corrections:** Release certification corrected visible-label accessible names, project-identity contrast, and a verified Work initialization repaint. It did not redesign the approved worlds, alter Nexus or EA-06 release, flatten the canonical amplitude, change inquiry architecture, or add dependencies.
**Permanent gates:** Preserve the 250/250 Content Integrity minimum, five-world authorization/truth matrix, thirteen canonical sitemap routes, full responsive and accessibility review, and whole-homepage amplitude assessment. Synthetic performance variance must be evaluated with layout stability, blocking time, runtime health, Production comparison, and later real-user evidence rather than a single score.
**Non-blockers:** Firefox and Edge were unavailable under the existing Phase 08 exception. Protected Preview visual access required authenticated CLI verification, with visual captures from the identical committed production build. Variable mobile-throttled Work LCP warrants post-launch Speed Insights observation but is not accompanied by material CLS, long tasks, or runtime errors.
**Production closeout:** Gary authorized promotion of the approved candidate on 2026-08-23. Vercel created READY Production deployment `dpl_EGjSRmSBdDyTPLzwFfxA1pdDJfpe` from implementation `106768f`; thirteen-route, redirect, authorization, interaction, inquiry-configuration, overflow, console, and runtime-log smoke certification passed. Rollback remains `dpl_3f14kF1yWzYcM79LrLrFmQJt8tFq`.
**Observability decision:** Vercel Speed Insights is `DEFER — optional post-launch observability`, deferred by owner pending cost/benefit review. The launch baseline remains mobile 0.98 / LCP 2.42 s, desktop 0.98 / LCP 1.10 s, CLS 0, and TBT 0 ms. Variable mobile Work LCP remains a non-blocking post-launch observation. Analytics and CSP remain deferred as classified by ARC-01; no paid observability service may begin without explicit authorization.

## DEC-046 — Intelligence positioning, Jacob publication, and social identity
**Public model:** Mariner Nexus now presents one connected operating model: Strategy → Experience → Systems → Intelligence. Intelligence means source-aware evidence, structured context, provenance, and decision support. It is not autonomous judgment, an autonomous-AI-agency position, or a promise that every engagement contains AI or automation. Any predictive, model-assisted, or automated runtime capability remains separately scoped, evidenced, risk-reviewed, and authorized.
**Jacob publication:** Jacob Mariner is approved for public display and full publication as Transformation Record 06, an Athlete Intelligence Platform. Published facts must remain traceable to their stated source class and provenance. Self-reported, athlete-published, team-published, and third-party performance evidence may not be silently conflated. Operating-now capability and future-state automation must be visually and verbally distinct; a future state may not be represented as live functionality.
**Social identity:** Use one reusable, route-aware 1200×630 OpenGraph identity architecture with stable direct image URLs for Home, Capabilities, Work, and Jacob Mariner. Each card receives purpose-specific hierarchy and copy within the Mariner Nexus visual system. Generic AI imagery, device mockups, dashboard screenshots, and decorative SaaS motifs are prohibited.
**Routes and QA:** Jacob brings the canonical public inventory to 14 routes and the published transformation-record set to six. The existing 250/250 Content Integrity result remains the minimum non-regression baseline; the current release must expand route/state coverage for Jacob, verify source and future-state boundaries, test direct OpenGraph image responses and consuming metadata, and complete desktop, tablet, mobile, keyboard/focus, reduced-motion, JavaScript-free, representative Safari, Chromium runtime, sitemap, robots, structured-data, and performance review.
**Precedence:** This decision prospectively supersedes the three-discipline and internal-only-AI positions in DEC-002, DEC-003, DEC-025, and DEC-026, plus the five-record/thirteen-route release state in DEC-043 through DEC-045. Those entries remain unchanged as historical records of their approved states.

## DEC-047 — ML-01 Beneath the Surface rendering and choreography
**Rendering:** Rebuild the homepage Systems Deconstruction as one bounded native-scroll sequence using semantic DOM, a decorative SVG connection field, CSS perspective/transforms, and one Intersection Observer controller. Interface, Intent, Structure, Operation, Signal, Human Action, and Resolution remain the named stages. Meaning stays in HTML; SVG never owns content or focus.
**Rejected alternatives:** A rendered image sequence adds asset/decode cost and hides semantic architecture without delivering necessary photographic motion. WebGL/WebGPU/Three.js adds GPU, accessibility, mobile thermal, reduced-motion, and verification cost without improving the operational explanation. Those approaches remain unapproved and require explicit owner authorization after DOM/SVG review.
**Access and fallback:** Native scrolling remains authoritative. Desktop uses a full spatial field, tablet a shallower intermediate composition, and mobile a vertical cutaway. Keyboard focus reveals the complete operable field and keeps the global 2px SIGNAL focus treatment. Reduced motion removes the sticky sequence and exposes the resolved static architecture. Without JavaScript, all six operational steps and the resolution remain visible in normal flow.
**Performance:** No runtime dependency, asset request, font, media sequence, scroll listener, layout-measurement loop, or continuous animation loop is introduced. Geometry changes use transform-only choreography. Production-build scroll verification recorded CLS `0.000018` desktop, `0.000033` tablet, and `0.01649` mobile with zero long tasks or runtime errors across fifteen checkpoints.
**Security baseline:** Preview work updates exact-pinned `next` and `eslint-config-next` from `16.3.4` to `16.5.1` and refreshes in-range transitive packages because the verified production baseline became subject to critical 2026 advisories. Final `npm audit` reports zero vulnerabilities. This security patch does not change public scope, navigation, acquisition, inquiry, Nexus, or Work architecture.
**Release boundary:** ML-01 stops at an isolated Vercel Preview. Production deployment `dpl_D7ckiKngdbxydCcjMhJSayDjgZRg`, its public aliases, and rollback deployments remain untouched. Identity, meaning, impact, and Production promotion remain **HUMAN REVIEW REQUIRED**.

## DEC-048 — ML-01B Cinematic Continuity

Surface, Revelation and Convergence replace the extended Systems sequence from DEC-047. The same representative inquiry moves into a single operational assembly. Its submit signal meets the workflow, and a continuous line carries the human outcome into the Nexus approach. The Nexus retains the homepage’s highest amplitude.

At larger viewports, one Intersection Observer uses a viewport-relative line to choose the visible act, in either direction. The act also controls its caption. Keyboard focus reveals the operable workflow with native buttons and visible focus. Smaller and short viewports, reduced motion and JavaScript-free delivery present the same model in document order with every step explained inline.

HTML and CSS preserve type, semantics and the existing visual vocabulary without a frame sequence or a GPU renderer. Delivery ends at protected Preview review.

## DEC-049 — ML-02 The Mark Opens

**Owner approval (2026-12-08):** Leo approved the creative direction "The Mark Opens", Mineral Teal for the core, the Codex-built v2 model of the mark, and the v2 look-development stills, and authorized a prototype at protected Preview.

**Supersedes:** DEC-041's retirement of the 3D mark and its blue `hero-loop.mp4` treatment, for this sequence only. The retired video stays unused. The mark returns as a new render: brushed steel in the graphite Systems environment with a Mineral Teal core, so the signal colour keeps its meaning. DEC-048's DOM-only Systems acts are replaced by this sequence on the ML-02 branch; ML-01 and ML-01B remain intact for comparison.

**Concept:** The homepage gains one recurring object. In Systems the mark's nine machined parts separate front to back while the five representative workflow steps are named, then close around the core as it ignites and the camera enters it, handing off to the Nexus. One resolution line replaces three.

**Rendering:** Pre-rendered offline (Blender Cycles) as a 132-frame sequence in a 16:9 cut and a 9:16 portrait cut, drawn to a 2D canvas from native scroll through a monotone time remap with holds. No WebGL, Three.js, WebGPU, smooth-scroll or animation dependency ships to visitors. Frames load coarse-to-fine only within about 1.5 viewports, painting stops off screen, and the first frame is a static poster.

**Access and fallback:** Without JavaScript, with reduced motion, or below a 34rem viewport height, the section renders three stills (closed, opened, lit) with all copy and every workflow step in document order. Text is semantic HTML over the image.

**Release boundary:** Protected Preview only. Production, its aliases and the ML-01/ML-01B candidates are untouched. Creative acceptance and any release are **HUMAN REVIEW REQUIRED**.

## DEC-050 — ML-03 The Nexus reassembles the mark

**Owner approval (2026-12-08):** Leo rejected the "Live architecture · Settled" graph and its crescendo, asked for the rest of the homepage to reach the Systems film's quality, and approved the plan "Homepage Plan: One Object, Every Scene" starting with the Nexus (Phase A).

**Concept:** The parts of the mark are the architecture. Each Nexus node keeps one fixed part (Objective = core, Strategy = top frame, Experience = blades, Systems = pillars, Intelligence = chevrons, Content = side frames, Audience = bottom frame, Platform or Operation = base block, Data = chamber). Choosing an objective gathers the parts into the closed mark and opens them into that objective's arrangement, placed from the existing node coordinates in `content/nexus.ts`. Parts an objective does not need stay inside the mark. The outcome is a point of light, not a part. Relationships are hairlines behind the parts.

**Supersedes:** the graph presentation of DEC-032 and the crescendo and release band of DEC-041, on this branch only. The Nexus objective, node, connection, description and outcome data are unchanged.

**Rendering:** Pre-rendered offline from the approved v2 model: a hub frame plus 13 frames per objective, 16:9 and portrait cuts, WebP with alpha, drawn to a 2D canvas over live SVG connections. No WebGL or animation dependency ships.

**Access and fallback:** Labels are buttons with the node description as their accessible name; the relationship sequence is an ordered list for assistive technology; changes are announced politely. Reduced motion shows each objective's final frame with no transition. Without JavaScript the existing static objective list renders.

**Release boundary:** Protected Preview only. **HUMAN REVIEW REQUIRED.**

## DEC-051 — ML-03B The mark at rest and the mark closing

**Owner approval (2026-12-08):** Leo approved the full-site plan ("everything on the site is selling") and Phase B.

**Concept:** The homepage opens on the closed mark at rest in the light studio, settling into place once on load (about 0.8 s, never repeated, skipped when the visitor arrives mid-page). Every page's closing scene shows the mark's parts closing into the finished mark as the visitor scrolls in, in the light studio on light closings and the graphite studio on dark ones: the page ends where the homepage began.

**Rendering:** Pre-rendered from the approved v2 model: Arrival 24 frames, closing 30 frames per tone, 720 px square WebP with alpha so the contact shadow sits on any light surface. Drawn to a 2D canvas; the final frame is the static image. No new dependency.

**Access and fallback:** Decorative (`aria-hidden`); reduced motion and no JavaScript show the finished mark. Headline text renders before the image and stays the largest element.

**Release boundary:** Protected Preview only. **HUMAN REVIEW REQUIRED.**

## DEC-052 — ML-03D The work enters through the mark, in each client's own identity

**Owner approval (2026-12-08):** Leo asked to better showcase the work and approved the Work page plan (hex aperture into client chapters). On review he asked that each piece of work look like the client's world, not Mariner Nexus (example: Awakening).

**Concept:** Each client is a chapter. Their real site first appears through a hexagonal window, the core of the mark, centred on a Mariner graphite stage. As the visitor scrolls, the window opens into a large framed screen and the chapter leaves graphite for the client's own world: their surface, ink, signal colour, display type (serif or sans, weight, tracking) and button shape, taken from the record's existing approved `visualIdentity` and `experienceProfile`. The copy (record number, headline, summary, what we built, open the record, visit the live site) and a phone view arrive once the window is open. Five chapters, in the existing index order.

**Supersedes:** the stacked world-preview list on `/work`, on this branch only. Intro, metadata, JSON-LD and the dark closing with the closing mark are unchanged. Record content and order are unchanged.

**Motion:** Native scroll only. On wide screens the chapter's stage is sticky for 150svh while the window opens; on phones the stack is not pinned and the window opens as it enters. No horizontal scroll, no new dependency. Clip-path and transform only.

**Access and fallback:** Each chapter is an `article` labelled by its headline; the progress marks are real anchor links with `aria-current`; the live-site link announces a new tab. Copy revealed on focus. Reduced motion and no JavaScript render every chapter open, in the client's identity, without pinning.

**Release boundary:** Protected Preview only. **HUMAN REVIEW REQUIRED.**

## DEC-053 — Records live in the client's world

**Owner feedback (2026-12-08):** Leo: the work "still looks like Mariner Nexus instead of that page" (example: Awakening).

**Finding:** The Phase 04A takeover rules key on state names (`entering`, `active`, `releasing`) that `ProjectIdentityBoundary` no longer emits (`introduction` … `return`), so on every record except Undugu (which has its own profile rules) the client identity never applied beyond a faint tint.

**Decision:** Inside a Transformation Record the Mariner tokens (canvas, ink, lines, signal) are re-pointed at the record's approved `visualIdentity`, so the whole record renders in the client's surface, ink, accent and border, with their display type (serif or sans, weight, tracking) and button shape from `experienceProfile`. Light and dark client worlds are detected from the surface luminance; the systems band uses the client's darkest colour. Jacob's own black opening and intelligence record keep their bespoke styling. The Mariner context bar above and the Mariner closing scene below stay Mariner: the bookends are ours, the record is theirs.

**Unchanged:** record content, order, routes, metadata and the Nexus data model.

**Release boundary:** Protected Preview only. **HUMAN REVIEW REQUIRED.**

## DEC-054 — Show the live sites as they are today, and how they flow

**Owner feedback (2026-12-08):** Leo: showcase the real websites, which have changed (Serene Origins, GaryMariner.com), and make each record flow like the client's actual site.

**Decision:** All five live homepages were captured fresh on 8 December 2026 (desktop 1600×1000, phone 900×1400, full length) and replace the old captures (new file names so no cache serves the old ones). Each client's identity was re-read from the live site: Serene Origins is now light cream and sage with Cormorant Garamond; GaryMariner.com near-black with #5B7FFF and Newsreader; Jacob Mariner dark with Impact (Anton where Impact is not installed); Undugu white and deep purple with Playfair Display; Awakening blush and plum with Fraunces. The client display faces load only on Work and record pages (`lib/client-fonts.ts`).

Every record gains a **site walk** after its opening: the full-length capture of the live homepage travels through a browser frame as the visitor scrolls (native scroll, transform only), so the record shows the real site's flow from top to bottom, with the capture date and a link to the live site. Reduced motion and no JavaScript turn the frame into an ordinary scrollable window.

**Open:** Serene Origins' live site now presents a seven-ingredient botanical blend, while its record text still describes a private support membership. The record copy needs Leo's facts before it is rewritten.

**Release boundary:** Protected Preview only. **HUMAN REVIEW REQUIRED.**

## DEC-055 — Start becomes the homepage's last scene

**Owner approval (2026-12-08):** Leo chose to follow the audit's full order, starting with Start.

**Decision:** Start opens on the mark at rest (the homepage arrival clip). The unchanged inquiry sits on its own raised surface beside an honest account of what happens after Submit (recorded in our workspace, reviewed first, then a direct conversation; no reply-time promise), and the page ends on the five clients' live captures linking to their records. On phones the form comes first.

**Unchanged:** the inquiry steps, fields, validation, Google Workspace persistence, email notification, confirmation copy and privacy notice.

**Release boundary:** Protected Preview only. **HUMAN REVIEW REQUIRED.**

## DEC-056 — Capabilities: one mark, four lit parts (ML-03F)

- Date: 2026-12-08. Status: built on `claude/project-thread-0hd2a9`, awaiting Leo's review.
- Capabilities is rebuilt as four discipline scenes beside a sticky stage that crossfades the mark to the part each discipline owns: Strategy the frame, Experience the blades, Systems the pillars and base, Intelligence the chevrons and core. Renders are pre-rendered stills in `public/disciplines/` (render script `/mnt/project-files/ml-03/disciplines.py`). Native scroll only; no WebGL.
- Each scene: the existing capability statement, three plain outcomes, the full capability list on demand (`details`), and one real proof linking to a live record (Serene Origins, Jacob Mariner film, Undugu, Jacob Mariner provenance). Proof lines restate only what each record already says.
- The intelligence boundary note, the systems map, the thread and the dark close are kept. Desktop scene sequence ~3,400 px. Phones show each part inline; short viewports and reduced motion drop the sticky stage and transitions.

## DEC-057 — Records told in four beats, Jacob first (ML-03G)

- Date: 2026-12-08. Status: Jacob Mariner built on `claude/project-thread-0hd2a9`, awaiting Leo's review; the other four records follow once the pattern is approved.
- Each record becomes four beats after the opening: 01 Before, 02 The idea, 03 What we built (including the live site walk), 04 What changed (transformation, before/now comparison, role, live link). Components in `components/work/RecordStory.tsx`; the client's identity colours and display font carry every beat, with beat 04 inverted.
- No record facts were added or removed. For Jacob, all seven evidence sources remain (three behind "more sources"); the future architecture stays explicitly labelled "not operating now" behind a disclosure; the opening's duplicate device captures were dropped because the site walk shows the live homepage.
- Jacob's record went from ~17,000 px of article to ~7,500 px on desktop. The site walk inside a record is 170svh.

## DEC-058 — Student-athlete consultation invitation on Jacob's record

- Date: 2026-12-08. Leo's ask: after Jacob's record, ask visitors whether they have a student athlete who should have a page like this, and offer a consultation.
- `StudentAthleteOffer` (components/work/RecordStory.tsx) follows beat 04 and links to `/start?for=student-athlete`.
- The inquiry form only prefills an editable first line of the objective when that parameter is present. Validation, submission, Workspace persistence and email notification are unchanged.
- A dedicated student-athlete service page is proposed separately and is not built until Leo approves it.
- 2026-12-08 addendum: the pattern now covers Undugu, Serene Origins, Gary Mariner and Awakening as well (`RecordBefore/Idea/Built/Changed`). Records run about 6,600 to 7,600 px on desktop, down from 12,900 to 22,000. Undugu's long living-experience sequence (~8,700 px) is replaced by the live site walk; `UnduguLivingExperience.tsx` is kept in the repo, so it can come back. On light identities the inverted close uses the client's text colour as its background.

## DEC-059 — Student-athlete recruiting sites page

- Date: 2026-12-08. Leo approved the plan in the Claude Doc "Student-athlete sites: proposed page".
- New route `/student-athletes` with seven scenes: arrival, the scattered problem, six things the athlete gets, Jacob Mariner's live site walk in Jacob's identity, three steps, what we will not do, and the consultation close. CTAs go to `/start?for=student-athlete` (DEC-058).
- The doc's recommended defaults apply: no main-navigation item (linked from Jacob's record, the Work close and the Capabilities close); no pricing; no ongoing-updates promise ("Grow" step dropped); all sports, with Jacob as the only proof. Added to the sitemap with its own OG card.
- Also corrected stale OG cards left from the Sovereign removal: Work now says five records, and Jacob's card says Record 05.

## DEC-060 — Every record offers what was done for that client

- Date: 2026-12-08. Leo's standing direction: visitors connect with a record and may want the same done for them, so every record should offer it.
- Each record ends with a tailored offer after beat 04 (`lib/record-offers.ts`, `RecordOfferBlock`): Jacob → student athletes, Undugu → nonprofits and movements, Serene Origins → product launches, Awakening → retreats and events, Gary Mariner → leaders and professionals. Each offer opens `/start?for=<key>`, which pre-fills an editable first line of the objective. Submission, persistence and notification are unchanged.
- Record openings now show the client's whole live homepage. Leo flagged that the cropped Undugu hero lost its impact.

## DEC-061 — Visual QA pass: impact first

- Date: 2026-12-08. Leo's standing direction: anything that weakens visual impact is a failure.
- Every page was checked at 1440×900 and 390×844 for cropping, overflow, broken images and contrast.
- Fixes:
  - **Homepage Range of Worlds rebuilt.** It shows all five worlds, including the missing Gary Mariner, as whole 16:10 captures in each client's colours, with labels below the image instead of over it. Each card links to its record. The stale Serene "Privacy · Calm" label is replaced.
  - **Generic gradients removed** from the Range-to-Systems bands, the Systems depth and the Nexus close. They are now solid environment colours with clean cuts.
  - **Shadow edge removed.** The closing mark clips had a cropped shadow edge; they are now feathered with a mask.
- Still flat, by plan: Approach and Company are the next phases in Leo's chosen order.

## DEC-062 — Approach: the method assembles the mark

- Date: 2026-12-08. This builds the approved concept (concept-4-approach) and follows Leo's order (Approach after records).
- The eight steps sit beside a sticky stage. As each step reaches the reading line, one part of the mark lands:
  - Understand → the core
  - Define → the chamber
  - Architect → the pillars and base
  - Create → the blades
  - Connect → the chevrons
  - Refine → the frame sides
  - Launch → the frame closes and the mark is complete
  - Evolve → the mark comes alive
- The film is 64 pre-rendered frames: `public/approach-film/{d,m}`, rendered by `/mnt/project-files/ml-03/approach_film.py`. Native scroll scrubs a canvas, with no WebGL.
- Step text is unchanged. With reduced motion or without JavaScript, the page shows the finished mark beside the ordinary list. The film runs about 4,100 px on desktop and 3,400 px on phone.

## DEC-063 — Company leads with the founder

- Date: 2026-12-08. Leo chose to show a founder photo on Company.
- Company now runs: arrival, then a founder scene ("Led by Gary Mariner", existing copy, linking to Gary's record), then philosophy, then the operating model, each principle paired with a lit render of the mark. After that comes "Five clients. Five different worlds." (live captures linking to each record), and the dark close.
- The repo's existing `public/founder/gary-mariner-ii.png` carries a "Remini, Generated with AI" watermark, so it is not used. Until Leo supplies or picks the photo, the founder scene shows the complete mark. Set `FOUNDER_PHOTO` in `app/company/page.tsx` once the photo arrives.

## DEC-064 — Work opens on the mark's core; founder photo placed

- Date: 2026-12-08
- Status: Built on preview for owner review
- Decision: The Work index intro is a graphite scene with the finished mark at rest (public/mark/close-dark/f30.webp). On wide screens, native scroll moves the view into the mark's hexagonal core: the mark scales around the core and fades, leaving the core outline at exactly the size of the first chapter's hexagon window; the intro then clears and the first chapter's window rises into that outline and opens (components/work/WorkIntro.tsx; the first chapter's opening now starts once pinned). Phones, reduced motion and no JavaScript show the mark at rest beside the headline. Nothing is pinned against the visitor's will and nothing moves sideways.
- Company: FOUNDER_PHOTO now uses the unwatermarked original portrait Leo supplied (public/founder/gary-mariner.webp). The watermarked repo and network-page copies are not used.

## DEC-065 — Record numbers follow the Work order

- Date: 2026-12-08. Feedback (via Leo): the Work page opened on "05", so the numbers read out of order.
- The record numbers now match the curated Work order, so the page reads 01 to 05: Jacob 01, Awakening 02, Gary 03, Serene Origins 04, Undugu 05. Jacob's share card says Record 01. The order itself is unchanged.

## DEC-066 — Light and dark theme; WCAG 2.2 AA pass

- Date: 2026-12-08. Leo asked for a light/dark theme and an ADA pass; plan "E" approved.
- Theme: a header switch (components/theme/ThemeToggle.tsx). An inline script in app/layout.tsx resolves `data-theme` before first paint, from the visitor's saved choice or else the system setting, and follows system changes until the visitor chooses. Dark rules key only on `:root[data-theme="dark"]`, which re-points the light Mariner tokens to graphite. Dark scenes (films, closings) are unchanged. Records and Work chapters keep each client's identity in both themes. In dark mode, the light-lit mark clips (arrival-light, close-light) give way to the graphite close-dark render. Without JavaScript the site stays light.
- Accessibility: axe-core (WCAG 2.0/2.1/2.2 A and AA rules) on 14 pages in both themes, plus manual checks: 320 px reflow, keyboard focus and target size. Fixes: film step numbers' contrast, the Nexus button names now include their visible text, 24 px minimum targets for footer, ledger and Start links, and visible focus on form fields. Result: no axe violations on any page in either theme.

## DEC-067 — Homepage: less scrolling, more to do (plan A + B + D)

- Date: 2026-12-08. Feedback from Leo's wife: too much scrolling and reading, and nothing that involves the visitor. Leo chose "E, then A + B + D".
- D: "What are you building?" (components/home/WhatAreYouBuilding.tsx) replaces the Recognition list and the Range of Worlds. It offers five answers (student athlete, event, professional presence, product launch, nonprofit). Each answer brings forward the client we built that for, shown whole in their colours, with "Start yours" (/start?for=…, the DEC-060 prefill) and "See what we built". It uses accessible tabs (arrow keys, Home and End), panel swipe on touch, and a one-line swipeable answer row on phones. It is skippable.
- B: the four disciplines are a swipe deck on phones (scroll-snap, with no takeover of page scroll); intro and footer paragraphs removed.
- A: the Systems film runs over 220svh instead of 300svh. The descent and close are tightened.
- Result: the homepage goes from about 10,800 to about 7,250 px on desktop, and from about 12,000 to about 7,600 px on phones. axe is still clean in both themes.

## DEC-068 — Prototype: the disciplines move sideways (owner-requested exception)

- Date: 2026-12-08. Leo asked whether the site could scroll right to left. The doctrine bans scroll hijacking and mandatory horizontal scroll, so this is a prototype of the allowed form, for Leo's review.
- The homepage disciplines (components/home/DisciplineTrack.tsx): on wide screens with motion allowed, the section holds while the visitor's ordinary downward scroll carries five panels from right to left (sticky + transform). Wheel, keys, touch and scrollbar are never intercepted, and all content stays in reading order for assistive technology. Phones get a native swipe rail with snap points, and reduced motion gets the same rail.
- Not applied site-wide. Records and Work keep their structure, per the feedback.

## DEC-069 — The sideways homepage (owner override, preview)

- Date: 2026-12-09. Leo clarified that he wants the homepage itself to travel right to left, not one section. This overrides the doctrine's horizontal-scroll ban for the homepage on wide screens, at the owner's explicit request.
- components/home/HorizontalRail.tsx: the homepage is a row of full-screen panels (opening, What are you building?, the disciplines, Beneath, the Systems film, the Nexus, the close). The visitor's ordinary scroll (wheel, trackpad, keys, scrollbar) moves the row sideways. No input is intercepted.
- The Systems film panel is wider than the screen: it holds while the row passes, and its film receives the progress, so it plays as before. The Nexus stays interactive.
- A position indicator shows the panel labels and a progress bar, and jumps to any panel. Keyboard focus brings off-screen items into view. The DOM stays in reading order for screen readers. axe is clean in both themes.
- Phones, short screens and reduced motion keep the vertical page (the swipe rail and decks from DEC-067/068). The footer follows the row.
- The previous vertical homepage stays in history (commit before this one) for comparison.

## DEC-070 — One film across the sideways homepage (preview)

- Date: 2026-12-10. Leo felt the Beneath the surface film read as a stand-alone feature and asked for its impact across the whole scroll, without carrying the 3D mark everywhere.
- The film's scene strip now runs across every panel (movement on the left; scene number and name on the right, with the film's own act while it plays). The film's private strip is hidden in the sideways view so there is one strip.
- Every panel moves with the scroll the way the film does: copy rises out of a slot as the row carries it in, renders light up and settle and dim as they leave, and the closing mark scrubs with its sideways entrance. The film fades up out of the dark as it arrives and back into it as the Nexus takes over. Panel borders are gone.
- The disciplines take the film's graphite stage (all sizes), so the descent begins there: surface (opening, your project), beneath (disciplines, the question, the film), the architecture (Nexus), back to the surface (the close).
- Motion is tied to native scroll only. Phones, short screens and reduced motion are unchanged. axe is clean in both themes at every panel position.

## DEC-071 — The disciplines as one held scene; spacing and legibility in the sideways view (preview)

- Date: 2026-12-10. Leo asked for the disciplines to keep moving instead of swiping card to card: parts of the mark drop in or light up as the words fade out and the next words fade in. He also flagged cramped top and bottom spacing and text that is hard to read for people with low vision.
- On wide screens the disciplines panel is now a held scene, like the Systems film. The mark stays in place; as the row moves, each discipline's part drops into place and lights (pre-rendered layers from the same camera: public/disciplines/layers, base render with every part dark plus one lit layer per discipline and the whole). Earlier parts stay, dimmed, so the mark builds up; the close shows the whole mark lit. The words hand over in place. Keyboard focus moves the row to the right beat. Phones keep the swipe rail.
- Every panel keeps clear room under the scene strip and above the position bar; big type is capped by screen height as well as width. Checked with a fit script at 1288×718, 1280×800, 1440×900 and 1920×1080: no text crosses into the strip or the bar.
- Legibility: in the sideways view the scene strip, kickers, captions, film step numbers and Nexus labels are at least 13px (most 14px) and quiet text is brighter. The Nexus is no longer shrunk (it was at 74%); it now sits beside its question at full size.
- axe is clean in both themes, and the stage containers clip rather than hide, so focusing an item can't shift them.

## DEC-072 — Capabilities, Approach and Company as sideways scenes (preview)

- Date: 2026-12-11. After the homepage release Leo asked for the same treatment on Capabilities, Approach and Company. Records, Work and Start stay vertical, per the earlier feedback.
- All three pages use the homepage's HorizontalRail on wide screens (same scene strip, position bar, scroll-tied motion, room above and below, legibility floor). Phones, short screens and reduced motion keep the vertical pages unchanged.
- Capabilities: intro, then the four disciplines as one held scene on the graphite stage: the mark builds part by part (shared LayeredMark component), the words and three outcomes on the left, the proof from a live record on the right. Then the information map, open as its own scene, and the close.
- Approach: the existing assembly film (DEC-062) is a held scene driven by the row's progress; one step on stage at a time beside the mark as it assembles.
- Company: intro, leadership (founder photo), philosophy, operating model, the five worlds, and the close as panels.
- Checks: no text crosses the strip or bar at 1288×718, 1280×800, 1440×900 and 1920×1080; axe clean in both themes at every stop; keyboard focus brings every item on stage.

## DEC-073 — One closing scene on every page (2026-12-11)

- **Context:** Leo flagged that the closing screens were not uniform: the mark was large on Work and small on the Homepage, Approach and Company, and the words were laid out differently on each.
- **Decision:** A shared `ClosingScene` component (components/corporate/ClosingScene.tsx) now closes the Homepage, Capabilities, Approach, Company, Work and Student-athletes. Each close has the same layout: the mark at full presence beside the words, then a kicker, a headline, a lead, one filled primary action, quiet secondary links and an optional note. On phones the mark sits above the words. Pages differ only in tone (dark, silver or light) and copy.
- **Details:** The object is scaled 1.38× inside its masked box, because the renders leave wide margins. In the sideways view the headline is capped by viewport height. The homepage keeps `TrackedStartLink source="final_conversion"`. Copy is unchanged, except the Work close ("Different identities. One standard of rigor.") and a shortened Capabilities lead.
- **Checks:** fit is clear at four sizes; axe is clean in both themes, vertical and sideways (except the known seam); phones show no overflow.

## DEC-074 — Three new records, and Mariner Tri-State leads Work (2026-12-20 / 2026-12-26)

- **Context:** Leo approved showcasing Mariner Tri-State Limousine, Living Memory (its patent is his) and The Man's Bible (his own platform), released 2026-12-20 as records 06–08. On 2026-12-26 he agreed that Tri-State should lead Work.
- **Decision:** Work order is Mariner Tri-State, Jacob Mariner, Awakening, GaryMariner.com, Serene Origins, Undugu, Living Memory, The Man's Bible. Record numbers follow Work order (DEC-065), so they run 01–08 in that order.

## DEC-075 — Usability pass (2026-12-26)

- **Context:** Leo asked for real usability problems to be fixed without changing the site's look or message. An audit of all 17 pages gave ten ranked findings; Leo approved items 1 to 9. Item 10 (re-compressing the light mark frames) was not approved, so `public/mark` is untouched.
- **Start form:** the submit result sits with the buttons, so it is on screen when a send fails. Buttons stay focusable while sending. Continue moves focus to the first field with an error, and each error sits under its own field. Field lines and placeholders use darker palette colors. Copy, validation rules, the API and stored data are unchanged.
- **Homepage:** the opening's Start a Project uses the closing scenes' filled button (`mn-closing__primary`), with the same words and order. Each end of the scene strip takes the tone of the panel under it, so it stays readable over the Systems film and at every seam.
- **Approach on phones and tablets:** resting steps are at 80% opacity instead of 38% and 62%, and the reading line is lower (77% of the screen height instead of 55%), so a step lights while its words are visible. The frames and their pacing are unchanged; they start earlier along with the step.
- **Touch and labels:** small links and buttons have 44px touch areas. Exceptions: the eight record markers on Work share the phone's width (38 × 44px at 375px), and the Nexus diagram labels on tablets sit closer than 44px. `--mn-type-caption` and the label sizes in use have a 13px floor.
- **Menu:** the page behind the open menu no longer scrolls. The lock is on the root, because the root is what scrolls.
- **Performance:** no new libraries, images or requests.
