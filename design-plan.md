# White studio integration

Update the existing Next.js portfolio for Mohd Zaheer Uddin. Main action: explore real Python/ML work and contact for internships. Preserve every existing project record, AI product record/status, terminal command, contribution chart, learning milestone, skill, visitor analytics, résumé, legal route and asset. Keep framework, backend and deployment configuration.

Art direction: white studio, black typography, medium blue #3269ce, green #39a866 and yellow #e1b52b. Spacious editorial headings, tactile rim buttons, soft card edges, original floating robot head. The robot has no body, arms, platform or surrounding props. White ceramic shell, glossy black visor, large friendly eyes, a tiny smile, blue ear caps, yellow antenna and green status light. Real Three.js environment lighting; detailed SVG fallback for unavailable WebGL.

Sections: introduction and robot; working desk (existing terminal); input-to-model process (existing DataInstrument); all seven selected projects; all three AI products; about and GitHub contributions; four-step journey; seven skills; contact including original channels plus an email-draft composer; existing live analytics; footer and legal links. Auxiliary routes retain their content.

Motion: existing GSAP section rules, SplitText reveals, project Flip transitions, AI disclosure animation and sticky stack, journey scroll-progress rail, contribution/analytics counters, footer scroll reveal, and magnetic controls stay active. Robot uses isolated Three.js pointer tracking, blinks and gentle floating. Contact composer entrance uses existing Reveal. Offscreen and hidden renderer pauses. Reduced-motion support stays removed per user direction. Mobile changes the hero/desk to single-column, keeps all text in flow, and sizes the robot independently of text. Verify via build/typecheck, source content invariants and browser interactions.

## designs.here source studies applied
Public React/CSS read on 11 December 2026. Licence permits own/client projects and shipping in products; no standalone component redistribution. These are portfolio-specific adaptations, not a component library.
1. /designs/rim-button/ — layered rim/padding backgrounds, inset lighting, press feedback: primary CTA.
2. /designs/button/ — compact inline-flex secondary controls and focus treatment.
3. /designs/badge/ — rounded raised pills: original project technology tags and AI status.
4. /designs/status-dot/ — small indicator beside actual availability and terminal readiness (no fabricated service status).
5. /designs/key-chip/ — tactile keyboard hints in the existing functional terminal.
6. /designs/hero/ — explicit hero/nav hierarchy, measured copy and staged visual.
7. /designs/feature-grid/ — responsive spaced tools grid with coloured icon squares.
8. /designs/bento-grid/ — varied-width about/contribution composition, inset rounded cards.
9. /designs/contact-form/ — labelled fields and character count; real mailto draft handoff, no pretend send.
10. /designs/footer-glow/ — contained footer, grouped links and bottom attribution; adapted to white with a restrained coloured edge.

Previous MotionSites studies remain composition references: character studio, experiments gallery, racing portfolio, living portrait hero and Orvante agency. Preserve genuine portfolio content rather than adding third-party client work or an unrelated image gallery.

## Revision: hero depth and readable motion

User scope: correct reveals, place robot in the hero background only, preserve white theme and all content. No OS reduced-motion branches. Keep native scrolling. Scene clipping and pointer handling must not affect following sections.

Ten MotionSites public previews studied directly in browser on 11 December 2026 (prompt-copy quota prevented copying source):

| Reference under https://motionsites.ai/design/ | Observed principle | Original adaptation |
| --- | --- | --- |
| racing-portfolio | Foreground index anchored against a deep scene | Stable hero copy, separate moving backdrop |
| axon | Technical labels over a large spatial subject | Small mono hero labels, restrained scene grid |
| nature-portfolio | Object field recedes behind readable typography | Right-offset head in perspective, clear text zone |
| vhs-archive | White environment, floor shadows, orderly index | White fog and studio floor, project position track |
| experiments-gallery | Active item is visually distinct in a collection | Sliding project-filter selection, quicker detail transition |
| vasari-vhs-hero | Quiet selection controls above the featured item | Unified recessed filter track |
| laptop-portfolio | Oversized background composition layered with copy | Full hero scene rather than a portrait card |
| vante-ribbon-hero | Wide curved depth and stable peripheral labels | Subtle perspective floor and hero bottom labels |
| living-portrait-hero | A single expressive head is the focal subject | Retain original smiling head, gentle eye/pointer movement |
| 3d-jack-portfolio-hero | Strong type hierarchy, sectional boundaries and character | Plain unclipped headings, short entrances, isolated hero art |

Also inspected Dot Portrait, but its main preview did not finish loading; not counted.

Five additional designs.here public React/CSS implementations read: segmented-control (measured sliding selection), progress-bar (labelled numeric position track), field-states (reserved inline validation messages and aria-describedby), accordion (compact caret and short disclosure), horizon-grid (bounded full-bleed canvas, transparent perspective grid, clear copy zone). No extra GPU renderer: floor added to existing Three scene and CSS fallback.

Motion corrections: remove line splitting/masks/rotation on headings; group section heading and description; 12px entrances at 0.5s, no long cascades; force completed state on leaving below, never reverse-hide text. Hero text and action sequence stays under 0.8s. Project details use 0.3–0.4s transitions. Learning copy stays readable while rail progresses. Footer text stays visible while its decorative signature shifts slightly. Scene is absolute inside hero, clipped, non-interactive, offscreen-paused.

QA: desktop/mobile/tablet, fast and reverse scroll, anchor jumps, repeat navigation, project filters and links, accordion reversal, form invalid state, no content deletion, build/typecheck. WebGL visual check may remain blocked by cloud GPU; report it accurately.

## Confirmed mobile composition, 11 December
User confirmed: centered head behind the headline; text and controls in front; roughly one screen with all hero copy; smooth page scrolling from hero to footer, not a scroll-driven 3D scene. Remove robot scroll coupling. Keep native touch momentum and ease wheel/anchor navigation across the entire document. Mobile hero uses a bounded absolute scene, centered camera and a white readability veil; no separate portrait row or 330px top spacer. Content stays in normal flow and can expand on short screens.

Five further public React examples inspected: hero-grid (ruled stage behind foreground copy), notch-toolbar (bottom-attached functional terminal command dock), timeline (connected numbered milestone cards without invented completion statuses), cta-banner (accent contact panel with dotted lower edge), mobile-nav (compact drop-over panel and staggered links retaining existing focus trap/Escape). Adapt the patterns to the existing portfolio; preserve every content record and destination. Verify mobile scene/headline overlap, all hero controls within a typical screen, navigation, full-page scroll, reverse scroll and build.

## Robot voice and scrolled navigation
Add self-hosted Kokoro-82M clips (Puck/Michael blend, lightly lowered pitch): welcome on load when permitted, otherwise first gesture; second playful line after 50 seconds of visible homepage time, once per page visit. Pause on hidden tabs/routes, prevent overlapping clips, expose a persistent compact mute/replay control with captions. Do not change existing content or scene placement. No microphone, browser speech service, external runtime model or speech API. Repair navigation placement after scrolling, active section tracking, menu sizing, focus restoration and section scrolling before deploying.

Navigation diagnosis and final implementation: body overflow locking displaced the sticky header. Keep document overflow unchanged, contain wheel/touch/scroll keys inside the open menu, preserve inert/focus handling, and measure the header for panel placement. Active section tracking scans all nav targets rather than relying on incomplete IntersectionObserver entry batches.

## Hero voice correction
User removed the greeting/replay button and requested a cute, polished assistant voice rather than deep speech. Regenerate clips with British Kokoro Fable/Lewis blend at natural pitch, use Ha ha ha ha syllables, and version URLs to avoid stale cached audio. Attempt greeting automatically only when hero is visible; ordinary gesture fallback obeys browser autoplay restrictions without adding a play button. Stop greeting on hero exit. Keep the existing50second follow-up, captions and a mute control during speech.

## Footer themes and single greeting — 11 December 2026
Current scope supersedes the two-clip behavior above: only “Hi! I'm Zaheer.” remains. Audio downloads from server markup with preload auto; immediate hero playback has no intentional delay. Browser autoplay restrictions and saved mute remain respected. No play/replay button or 50-second cue.
Footer-only Light/Dark switch persists preference. Semantic paper/ink tokens carry the existing composition into dark mode without inverting images, robot materials or accent colours. A 640ms GSAP diagonal katana wipe swaps theme under its cover; overlay is portalled to body, pointer-transparent, and cleaned up. Rapid repeated clicks cannot overlap transitions.

## Final dark-theme audit
Resolve late component CSS conflicts with scoped theme polish. Retain white/black text and original blue/green/yellow accents. Use dark surface separation and black shadows. Keep secondary routes and restored tabs synced to the saved footer preference. Preserve all data, links, content and motion; improve hover, focus, error, print and narrow layouts.


## Katana and AI content revision — 11 December 2026
One-second GSAP transition now shows a detailed SVG katana, blade trail and separating old-theme panels. The theme changes at 400ms. Original procedural 950ms swish/metal audio is self-hosted, triggered by the switch and independently mutable with a saved footer preference. Audio and animation stop/settle on hidden tabs and cleanup. Stable button targets use colour and small icon movement rather than target scaling.
AI-first positioning is reflected in hero, About, skills, terminal, metadata and résumé. LoopProof and Qofeno Labs remain listed as abandoned; AgentX Code is actively improving. All seven original project records remain. Robot detailing adds ear rings, fasteners, a sensor and speaker perforations; lighting, exposure and environment intensity adapt to both themes.
Browser verification: visible katana captured during the transition; audio playback advanced without error; mute paused playback; light/dark switch completed. Mobile hero has no horizontal overflow at 320px and 375px. Production build and TypeScript pass. The cloud browser has WebGL disabled, so actual GPU rendering cannot be visually certified here; the fallback is visible.


## Refined katana reveal
Replace the oversized blue blade with a slimmer steel blade and wrapped dark handle. A 460ms anticipation/swing leaves a viewport-aligned diagonal trail. At 520ms, native View Transition snapshots reveal the real new-theme page outward from the cut over 900ms, without covering content with blank panels. Older browsers retain the diagonal shutter fallback. Pending-transition guard prevents overlap; hidden/unmount cleanup skips native transitions. Browser checks captured both swing and diagonal old/new page boundary, with clean final states in both directions. Production build and TypeScript passed.
