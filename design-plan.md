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

## December 26, 2026 · The interactive desktop

The homepage helps a hiring manager, collaborator or curious developer meet Zaheer, try his work and get in touch. Keep the live portfolio data, public routes, social card, navigation anchors and personal voice. The primary action opens the seven-project explorer. The second copies his email.

### Observed in Chrome

- Vbase Studio uses an animated example inside a 76.8px Inter headline at 1280px, 15px Geist navigation, a cat and a ghost, then scroll-driven story beats, an editing demonstration, scheduling, questions and a compact final signup. At 390px its heading is 30px and navigation gives way to the main action. Use the inline character, changing examples and progressively disclosed details.
- Dusk uses a 94.7px medium General Sans greeting, a pixel character, inline icons in 17.5px copy, 48px actions, a landscape framing a working demo, use cases, bot conversations, setup, model choices, plans, questions and a matching landscape by the footer. Mobile uses a 48px heading and 32px subheads. Adapt its hierarchy and generous whitespace to the working portfolio shell.
- Original composition in Geist. A friendly 3D head sits between the words of a centered greeting, above the type on narrow screens. A hand-built pixel landscape frames a real terminal. Give software examples concrete names, shorten the personal story, and let tools be recognizable by their icons. Use black and white type with blue, green and yellow accents. Reverse paper and ink and turn day to night with the existing theme control. Retain structure and navigation of résumé, privacy and terms.

### Reading sequence and motion

Use GSAP with scoped cleanup. Mobile retains the same gestures and content. The owner's explicit preference for full motion applies in both OS modes.

| Section and question | Motion, trigger and span | Phone and verification |
|---|---|---|
| #intro · who is this? | Stagger words 22px to rest on load over .72s, Three.js head blinks and follows pointer while in view | centered face peeks over name, check text and actions |
| #desk · can I try it? | Scrub drifting cloud layers across the viewport passage, cycle hints only in the empty shell | crop sky, check command buttons and typing |
| #process · how does a model become an app? | DataInstrument moves a row to a fitted line and output on entry | diagram scales, check three stages |
| #work · what has he built? | Selected content crossfades and project diagram draws on selection | verify selection and source links |
| #ai-era · what is active? | Status rows open on activation, paths draw over 1.25s | verify expanded and collapsed, native reading order |
| #about · how does he use AI? | Stagger paragraphs to rest over .5s, count activity on entry over 1.2s | stack and check loaded or fallback |
| #journey · what is he learning? | Track fills across four milestones with scroll through section | vertical rail, check reverse |
| #skills · which tools? | Stagger icon and text groups 12px to rest on entry over .5s | compact list, check final row |
| #contact · can we work together? | Copy feedback on click over .22s and second cloud passage | verify keyboard and contact links |
| Analytics and footer · what else is available? | Counts on entry, footer signature reveals from 8% over last footer height | normal flow if too tall, check theme and back to top |

## Portfolio motion upgrade · 26 December 2026

Keep all portfolio content, the white and black themes, Geist type, the pixel landscapes and the responsive grid. Recruiters and collaborators should be able to reach a project or the contact form during any animation. Take the restrained pointer feedback and large type entrances the owner identified in the Dennis Snellenberg and Minh Pham references, and adapt them to Zaheer’s existing site.

1. Replace the custom wheel tween with one Lenis instance advanced by GSAP. Keep the document as the scrolling element. Honor menu locks, native touch, nested scrollers, history, terminal commands and skip links.
2. Use a small high-contrast cursor on precise pointers with a ring for controls, a sign for external links and a short magnetic pull. Keep native editing, touch and keyboard behavior.
3. Mask words in headings and use separate transforms for panels and project information. Retain the causal diagrams and their pause buttons outside the artwork. Use transform and opacity for transitions. The owner's latest instruction explicitly keeps motion enabled regardless of system settings.

| Location | Trigger and range | Phone and verification |
|---|---|---|
| Global navigation | Pointer over, ring expands and links pull up to 9px then settle in .65s | native cursor, menu and Escape |
| #intro | First view, masked greeting and head settle in under 1.2s | retain centered head, check focus on CTA |
| #desk and #contact | Scroll through sky, near and far clouds move in opposite directions, window lifts into place | type a command and test form fields |
| #process | Title enters and the model diagram moves from record through fit to output | verify controls remain separate |
| #work | Stagger choices once, hover or focus a project for context | check project selection and touch fallback |
| #ai-era | Cards rise on entry, body appears on opening | check diagram and states |
| #about and #skills | Heading rises as words, copy and icons follow in order | check wrapping and reading order |
| #journey | Rail follows reading progress and panels settle | vertical rail, scroll both ways |
| Activity and footer | Bars scale when visible, signature enters as footer rises | theme switch and keyboard return |
| Résumé, terms, privacy and missing page | Template entrance under one second, headings and body remain readable on navigation | route back, print and check anchors |

Check production build, audit motion declaration, inspect the deployed page at wide, tablet and phone widths, and confirm input and history behavior after navigating away and returning.

## Mobile motion · 27 December 2026

Keep the existing portfolio, themes and routes. Adapt the curved section edge, magnetic button fill and separately moving labels observed on Dennis Snellenberg’s site. A swipe should track the finger directly and glide briefly on release. A fresh gesture must stop the glide. Pinch zoom, horizontal project choices, text input, menu and terminal history retain native control. Motion stays on in both system settings at the owner's request.

| Surface | Change and test |
|---|---|
| All pages | Drive touch and wheel with the same Lenis and GSAP clock. Check interrupted gestures, reverse scroll, anchor positions and navigation. |
| Hero and contact | Masked greeting, shorter phone travel and overlapping stagger. A blue curved fill rises under the label, then leaves through the top. Test press, cancel, focus and hover on dark and light surfaces. |
| Terminal, process and work | Keep cloud parallax. Use the diagram, project rail and detail as independent entrance triggers. Test vertical scrolling over the chooser and horizontal selection. |
| AI, About, journey, tools, activity | Let copy and rows enter near their own viewport boundary, keep timeline progress tied to scrolling, and settle skipped items during quick jumps. |
| Footer | A curved edge flattens over the reveal distance. Stagger the signature in its own mask even on a short screen. Verify complete access to the theme and return links. |

## Scroll illustrations, December 31

Keep the Next.js routes, content, navigation and Lenis input model intact. This pass is scoped to the homepage. A visitor can inspect Zaheer's work and learning journey, use a live demo or compose an email at any scroll position. Use the meadow's square grid, blue sky, green leaves and gold sun as a small illustrated vocabulary on the existing white and black surfaces. Keep Geist typography and the existing grid. Use Linear's work-specific imagery and Vercel's restraint with type as principles.

A thousand individual cells each have one assembly tween and a separate scroll departure. Each scene gets its own silhouette, assembly order and motion. These drawings are decorative companions to the adjacent headings, hidden from assistive technology. Text, buttons and data stay in HTML. One small high-DPI canvas per drawing avoids 1,000 moving DOM nodes. Cap at 2x and draw on timeline changes only. Use the existing GSAP ticker, allow reverse scrolling and skip pins. Retain the user's full-motion setting on every route.

| Area | Start and finish | Mobile and test |
| --- | --- | --- |
| #intro | Timed twin sparkles frame the greeting, then separate as the robot passes the header. | Flank the head. Check 320px phone and tablet alignment and scroll back. |
| #desk | Clouds and hills drift at different rates, flowers rise across the near field. | Keep terminal control geometry fixed and verify keyboard input. |
| #process | A house assembles roof-to-base alongside the predictor explanation. | Center above the title on a narrow screen. Check link. |
| #work | Papers and folder collect above the filters. | Keep selector swipe and project details independent. Verify filtering. |
| #ai-era | Pins connect around a smiling chip. | Keep stack scale and entrance transforms separate. Test disclosures. |
| #about | A graduation cap and tassel resolve above the bio. | Fit one column. Keep live GitHub data independent. |
| #journey | A sprout grows above the existing learning rail. | Check both orientations and rail reversal. |
| #skills | Tools turn and settle as each row rises. | Check single column and direction changes. |
| #contact | A blue envelope with trailing dashes gathers above the address. | Test the links and form focus. |
| #analytics and #portfolio-footer | Keep the chart independent of the visitor API and use the existing curtain to reveal the closing signature. | Check footer reveal, theme switch and back to top on short screens. |

Section art builds during the first third of its trip up the viewport, holds through reading, then leaves close to the header. No new playback loops. Build the scene registry and renderer, integrate into the existing sections, verify the count on real GSAP timelines, then exercise desktop, tablet and touch-sized production builds. The résumé, privacy, terms and missing-page routes keep their existing task-specific layouts.

## January 1, 2027 · Motion on the content itself

Keep the portfolio's real projects, reading order, links, fonts, colors, layouts and routes. The existing pixel art remains a separate decorative layer. Give the actual page content its own choreography. Lead with a rolling name and a quicker bio, let cards land before readers need the controls, and bring the footer in as a closing signature. Keep touch movement shorter, preserve the full-motion preference and leave links available during each entrance.

| Area | GSAP treatment | Phone and verification |
| --- | --- | --- |
| Header and #intro | Stagger the brand and controls, roll letters through masks, lift words and bring in the two actions in sequence during the first second. Part the greeting for the real WebGL head. | Use a compact greeting if WebGL is unavailable. Test on load and on return. |
| #desk | Settle the terminal and introduce its real status, history and command controls in order over about 0.8s. | No simulated wait. Check typing and command execution during the entrance. |
| #process | Open title and explanation, resolve the link and move the working diagram in from the side. | Stack and lift the diagram on phones. Test both scroll directions. |
| #work | Raise the toolbar, cascade project names, and ease the detail card forward. Change projects with directional motion. | Keep the swipe rail functional. Test filters, focus, next, previous and direct selection. |
| #ai-era | Stack cards with staggered metadata and smoothly expand actual details on demand. | Check multiple open records, rapid taps and sticky bounds. |
| #about | Follow each paragraph in reading order and reveal actual GitHub activity only when received. | No dummy numbers. Test success and failed requests. |
| #journey and #skills | Coordinate rail progress, milestone text and tool icons with a stagger across each row. | Trigger each item separately in the phone column. |
| #contact | Roll in the address and actions, then stagger the labeled composer fields. | Keep fields usable on focus and test native text editing. |
| #analytics and #portfolio-footer | Animate actual visit data when available. Bring up the brand, links and settings with the existing signature. | Verify short viewport, theme switching and return to top. |

Use independent timing for travel and opacity. Keep temporary text splits limited to entering items. Let scroll-driven section transitions reverse around the reading area. Test with a production build, inspect the actual GSAP tween targets and timings independently of the decorative drawings, then check mobile scrolling, layout, navigation, keyboard and cleanup. Keep the résumé, policy and error pages task-specific.

## January 1, 2027 · Larger portfolio and motion across routes

People visiting Zaheer’s portfolio should be able to read his work, explore a live project, print the résumé and get in touch on a phone. Keep every project and destination. Set the existing Geist family locally in a stronger weight, expand type and tap targets and preserve a compact first screen. Echo the yellow star pixels with a stepped underline on Zaheer’s name and a yellow arrow disk. Keep white and charcoal pages, black and white type, and blue, green and gold details.

| Surface | Motion and task | Phone and check |
| --- | --- | --- |
| Header and #intro | Larger brand, links and press targets. Masked headline and name stroke settle within the first second. The hero parts around the 3D head and recedes on scroll. | Increase the head and both actions without clipping the name. Test a short viewport and menu. |
| #desk and #process | Reveal the terminal, commands, story text and live diagram. Let the window drift in its sky. | Native transcript scrolling. Verify the predictor link and diagram with no playback UI. |
| #work and #ai-era | Stagger the real project titles and status, lift the panel and animate selection and disclosures. | Observe the rail horizontally, suspend artwork offscreen. Check swiping and multiple disclosures. |
| #about, #journey and #skills | Move biography words, milestone descriptions and icons in reading order. Keep the scrubbed rail. | Stagger each phone row only as it enters. Check legibility while swiping. |
| #contact, #analytics and #portfolio-footer | Raise actions, roll in the address, show real data and reveal the signature. Keep focus immediate. | Test editable fields, back to top and theme switching. |
| /resume | Give each heading, story, project, skill and contact link its own entrance. Keep the print action and outbound links. | Single-column reading and static print. Check long addresses and print while scrolling. |
| /privacy, /terms and 404 | Resolve the route’s own small pixel drawing from shadow to detail to glints. Follow with heading, copy and the working return link. | Keep the complete policy or message legible. Check client navigation and refresh. |

Aim for 5,000 separately scheduled, positive-duration GSAP tweens across the content. Keep illustration, hover, route, scroll and theme effects outside the count. Use 0.5–1s entrances, shorter distances on phones, transform and opacity while scrolling, and temporary spans only during reveals. Full motion is the owner’s choice. Keep navigation, theme choice, sound and application actions. Remove playback buttons. Verify counts on the built HTML, runtime timelines on every page, both themes and the mobile layout.
