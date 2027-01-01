# Verification — hero background and motion correction

Date: 11 December 2026. Baseline: 1f6b61146887043173388ec3b376b1d27c7f6b71.

## Browser evidence
Cloud Chrome, local Next preview, desktop 1348px capture; embedded mobile/tablet frames 390 and 768px (content widths 375/753px due to scrollbar).

- Desktop: one head scene inside #intro, position absolute, parent overflow clip; no editorial line masks. Hero entrances reached data-motion-state=settled.
- Section heading sampled after Work anchor: initial opacity .55 / translateY(12px), then opacity 1 / transform none. After Journey → Work reverse navigation the heading remained settled, opacity 1 / transform none. No masked or cut-off heading lines.
- All four journey text blocks opacity 1 / transform none while the rail tracks reading.
- Python filter selected three original projects. Next project selected Bank Management. Position track changed from Project 1 of 3 to Project 2 of 3. Links retain original destinations.
- LoopProof closed/reopened consecutively: final aria-hidden=false with expanded height. No lost text.
- Blank form submission displayed field-specific errors and did not send email. Invalid email set aria-invalid=true; correcting to test@example.com set false. No email was sent.
- Responsive QA found and fixed a legacy !important hero padding conflict. Final mobile computed padding: 330px 0 75px; foreground copy begins 330px into hero, robot host height 340px. Mobile and tablet screenshots show readable copy below head with no overlap.
- Mobile and tablet body scrollWidth equalled clientWidth (375/753px). Mobile navigation to Skills closed the dialog; robot bounds were above the viewport, not fixed behind following sections.
- Résumé route rendered original content. Back-to-portfolio link returned one robot instance, no line masks, settled H1.
- WebGL unavailable in cloud Chrome (GL_RENDERER Disabled). Animated SVG fallback and perspective CSS floor visually inspected. Actual Three.js lighting/model not visually validated; no GPU performance claim. Added explicit WebGL2 availability check to avoid throwing from renderer initialization.

## Automated checks
Production build and TypeScript passed during implementation. Final release checks recorded by command output. Original projects/skills/AI data compared byte-for-byte against baseline. No project names, descriptions, routes, public assets or backend API implementations removed. Temporary responsive QA page excluded from release.

Reference study and mapping: design-plan.md. MotionSites prompt copy quota was exhausted; ten publicly visible previews studied, no restricted source copied. Five additional designs.here public React/CSS implementations studied and adapted.

Scope exception: user explicitly requests ongoing robot movement and no reduced-motion support. Existing manual animation controls preserved. This targeted revision does not claim the entire legacy repository satisfies a new code-only illustration contract.


## Mobile layering and whole-page scroll revision — 11 December 2026

Confirmed user answers: robot centered behind headline; foreground text/buttons; mostly one mobile screen; smooth page scrolling rather than robot scroll choreography.

Cloud Chrome through CUA, localhost Sites preview:
- Mobile content viewports 375×844 and 320×667; tablet 753×844; desktop 1333×926. Hero scene remains absolute and confined to intro. At 375px, hero bounds y97–821, actions end before y582, proof before y671. At 320px, hero ends y644, actions before y501, proof before y590. Head centered behind headline. No horizontal overflow at either width.
- Corrected older important min-height/padding overrides. Mobile menu starts at y70, all seven links visible on standard screen; Escape closes it and returns focus to toggle. Contact anchor closes menu and arrives y95 below sticky header.
- Wheel easing observed progressing y178→888; later scroll reached footer. Desktop Contact arrived y108. Reverse Journey→Work retained heading opacity1/transform none. Native touch momentum retained; physical-device swipe not simulated.
- New terminal dock help button appended the genuine help output. Timeline retains all four learning descriptions. Yellow contact banner, dotted edge, all contact links and draft form visible, text wraps within padded panel on mobile and desktop.
- Five additional public designs.here React examples read directly: hero-grid, notch-toolbar, timeline, cta-banner, mobile-nav. These are specific adaptations, not claims of copied full websites. Ten MotionSites preview studies from previous revision remain documented in design-plan.md.
- The only page.tsx change is terminal shortcut group semantics: verified exact equality to prior source after that substitution. All portfolio text/data and destinations remain unchanged. No API, resume, privacy, terms, configuration or asset deletions.
- npm run typecheck passed; optimized next build passed; static motion contract audit passed. Browser log sample contained extension metadata errors, not application errors.
- Cloud WebGL is unavailable, so actual GPU rendering remains visually unverified. Fallback verified. Procedural camera now fits narrow aspect ratios; robot scroll listener removed.


## Voice and scrolled navigation — 11 December 2026
- Reproduced the reported menu bug at a scrolled position: body overflow:hidden made sticky header top become -1512 while the nav remained at y70. Header/close button disappeared. Final fix avoids body/root overflow mutation entirely; wheel/touch/key events are contained within the open modal menu, main/footer stay inert, and viewport width stays stable.
- Scroll spy now derives the current section from all navigation targets, throttled with requestAnimationFrame; measured header height positions the mobile panel and bounds its scroll area.
- CUA direct-tap checks at lower sections: opening/closing left scrollY exactly7376; Contact navigation arrived scrollY8228 with contact y94.625, opening menu retained those values and highlighted Contact; header top0. Escape returned focus to the toggle. Locator-click tests initially introduced their own scroll-into-view movement, so final stability evidence uses direct browser taps.
- Two offline Kokoro clips generated with Puck/Michael blend and 5% pitch reduction; hello1.488s/12140bytes, follow-up6.792s/54572bytes. FFmpeg decoding and duration/budget test passed. Actual playback state and captions verified through the HTML audio element. Voice tone is configured, not independently audited by a human listener.
- Real-time delay check: greeting finished, follow-up source remained absent at the intermediate check, then switched and played around50seconds after page load; caption showed the full second line. No overlapping audio element.
- Test iframe with autoplay explicitly denied produced status blocked, time0 and Hear me. Clicking Hear me changed status to speaking, pausedfalse and the greeting caption. Mute/replay tested; stored mute restored an Unmute control after reload.
- Voice tracks visible homepage time, pauses on hidden document and unmount, offers persistent mute/replay and captions; no speech model/API runs on a visitor device. Native mobile swiping remains unchanged outside the open menu.
- npm run typecheck, optimized npm run build, node scripts/test-robot-audio.mjs and static motion audit passed. Existing project, skill, AI-product, contact and legal content preserved.


## Hero greeting and lighter voice — 11 December 2026
Removed replay/Hear me button and idle voice UI. Added hero visibility gate and greeting interruption on hero exit. Regenerated versioned audio using British Fable/Lewis at natural pitch, without deepening; Ha ha ha ha replaces Heh heh.
CUA localhost mobile viewport375×844: new hello-v2 recording played automatically with no interaction, ended at2.3947seconds; only mute exists in DOM, voice UI hidden when idle. Opening /#contact had hero bottom-7409.8, audio srcnull/pausedtrue and hidden voice UI: greeting did not fire outside hero. Existing50second follow-up and browser autoplay restrictions retained.
Typecheck/build passed. Audio decode/budget tests passed: hello-v2 2.424seconds/19628bytes; still-here-v2 9.6seconds/77036bytes. No existing portfolio content or navigation changed. Voice style configured through synthesis settings; not a human listening assessment.

## Single greeting and footer dark theme — 11 December 2026
- Removed follow-up and its timer. Server-rendered hello-v2 audio now uses preload auto. Browser observed readyState4 and ended at2.394667s; only greeting source exists. Audio decoding/budget check passes (19628bytes). No intentional start delay; browser autoplay permissions still govern audible playback.
- Checked desktop dark hero/footer and mobile375px/320px hero, contact, navigation and footer. Content remains present; white ceramic head and coloured accents are preserved. Mobile screenshot shows all hero text/buttons in one screen.
- Footer switch changed dark to light on mobile, completed diagonal wipe, and synchronised another open tab. Desktop reload retained dark preference. Overlay hidden after completion. Fixes include active desktop navigation contrast, yellow badge labels and learning node contrast.
- Preference bootstrap tests cover saved dark/light, invalid values and denied storage. Build and TypeScript checks pass. WebGL remains unavailable in this cloud browser; SVG fallback checked visually, Three.js fog update checked in source/typecheck.

## Full theme and route audit — 11 December 2026
Reviewed homepage sections (hero, terminal, projects, AI cards, About, learning timeline, skills, contact, statistics and footer), résumé, privacy, terms and custom404. Mobile route review used305px content width and820px height; all four secondary routes fit without horizontal overflow. Checked both light and dark screenshots.
Fixed conflicting primary-button hover/focus colours (confirmed computed white text on blue), old green dark accent tokens, pale shadows, dark panel separation, timeline black-on-dark labels, contribution-number sizing, narrow hero caption overlap, form helper wrapping and résumé icon/print styles. Print colours are checked in CSS, not via a physical printout.
Checked Python apps filter returns all3 matching projects, invalid form submit displays readable errors without sending anything, Back to portfolio navigation, keyboard theme switching, cross-tab sync to an already-open résumé, and overlay cleanup. Theme saving now occurs on switch activation; hiding/unmounting completes the pending visual change. Existing portfolio data and voice behavior untouched.
Cloud WebGL unavailable as previously documented; robot fallback checked. External linked project destinations and sending mail are outside this audit.


## Katana and AI content revision — 11 December 2026
One-second GSAP transition now shows a detailed SVG katana, blade trail and separating old-theme panels. The theme changes at 400ms. Original procedural 950ms swish/metal audio is self-hosted, triggered by the switch and independently mutable with a saved footer preference. Audio and animation stop/settle on hidden tabs and cleanup. Stable button targets use colour and small icon movement rather than target scaling.
AI-first positioning is reflected in hero, About, skills, terminal, metadata and résumé. LoopProof and Qofeno Labs remain listed as abandoned; AgentX Code is actively improving. All seven original project records remain. Robot detailing adds ear rings, fasteners, a sensor and speaker perforations; lighting, exposure and environment intensity adapt to both themes.
Browser verification: visible katana captured during the transition; audio playback advanced without error; mute paused playback; light/dark switch completed. Mobile hero has no horizontal overflow at 320px and 375px. Production build and TypeScript pass. The cloud browser has WebGL disabled, so actual GPU rendering cannot be visually certified here; the fallback is visible.


## Refined katana reveal
Replace the oversized blue blade with a slimmer steel blade and wrapped dark handle. A 460ms anticipation/swing leaves a viewport-aligned diagonal trail. At 520ms, native View Transition snapshots reveal the real new-theme page outward from the cut over 900ms, without covering content with blank panels. Older browsers retain the diagonal shutter fallback. Pending-transition guard prevents overlap; hidden/unmount cleanup skips native transitions. Browser checks captured both swing and diagonal old/new page boundary, with clean final states in both directions. Production build and TypeScript passed.

## December 26, 2026 · Interactive desktop redesign

- Inspected the two public reference sites in Chrome through their opening, intermediate and closing sections. Compared their desktop and 390px heading styles, spacing, navigation, icon placement and interaction patterns. Notes are in design-plan.md.
- Local production build with Next 16.4.5 and TypeScript passed, including all seven statically generated pages. The workspace disallows network-interface enumeration so the local Node process used a temporary fallback for that call. No build or runtime shim was added to the repository.
- Static motion audit passed. Checked built HTML for duplicate IDs, missing fragment targets, and controls inside illustrations on /, /resume, /terms and /privacy. All four retained the portfolio social image.
- Tested the first production pass in a connected Chrome browser at CSS viewport sizes 1600×662, 825×1025 and 390×844. Inspected the hero, working shell, illustrated project detail, accordion reflow, timeline, closing section, contact composer and footer. The document fit each measured viewport. The narrow project chooser has its own horizontal scrolling.
- Verified the phone menu moved focus to Work. Selected Python apps, then Next, and saw Bank Management. Opened LoopProof and verified AgentX Code remained expanded. Ran projects in the terminal and saw the file-handling entry at position 07. Switched dark and back to light using the footer, navigated back to the greeting, opened the résumé and returned to the portfolio. Checked keyboard focus and observed no errors in the browser log sample. No mail was sent.
- Follow-up changes after the browser pass include rounder robot eyes and visor, adjusted greeting tracking and spacing, a phone sky crop, typing hints, short-screen disclosure flow, and moving the sticky header outside the footer reveal container. TypeScript, static motion audit and production build passed again. Existing full-motion behavior is deliberate in both system preference modes. An OS preference toggle and physical handset audio playback were not tested.

## December 26, 2026 · Lenis and interaction pass

- The existing product remains a Next.js App Router site with a real document scroller. Installed lenis 1.3.32, with only the root dependency entry and its package added to the lockfile. No new CSS runtime or UI framework.
- Built the production app with TypeScript after each implementation pass. The workspace Node process uses the same local network-interface fallback as the previous build. The fallback is outside the repository.
- In Chrome on the first deployed pass at 1600×732 the root acquired the Lenis class. The pointer's ring entered its hover state over See my work. The computed button translation measured +6.76px and −8.18px on opposite sides and the hit remained on the link. The Work anchor progressed from 1467.5 to 1740.8px, changed the hash and moved focus to the section. A forward wheel event reached 2248.3px, then reversing reached 1490.8px. The browser reported an old Three.js PCFSoftShadowMap warning. The second pass uses PCFShadowMap.
- Motion stays on as requested. Touch scrolling is native, controls keep normal focus behavior, and inputs retain native editing cursors.

## 27 December 2026 · Mobile gestures and reveals

- Inspected the reference home page in Chrome at phone widths. Reviewed the scrolling masthead, circular CTA, compact menu, project sequence, outlined contact buttons, blue hover fill and curved footer edge.
- On the existing portfolio at 390×844, the data diagram started near 1489px, the work section at 1690px and the project panel at 2152px. The narrow contact section spanned about 1383px. These are separate reveal positions.
- Exercised the installed Lenis 1.3.32 with a temporary synthetic touch fixture and a 60Hz clock. All 16 checks passed, covering direct drag, release decay, re-touch, reversal, hold, taps, horizontal and vertical gestures over projects, pinch and zoom, native inputs, noncancelable gestures and terminal edge handoff. The sample swipe moved from 1000 to 1259.6 at lift, 1406.2 after 100ms, 1536 after 300ms and settled at 1597.1. This is a simulation, not a device performance benchmark.
- Production build, TypeScript and static motion audit passed. Chrome at 390×844 showed the greeting and CTA in their entering and settled states and the process heading entering separately from its paragraph. The first dark-theme check also caught a duplicate wave offset from the CSS initial transform. Reset its pixel translation before applying percentage motion.
- Chrome on production at 390×844, dark theme. Followed the terminal, process heading and diagram, project list and detail, AI disclosures, About, activity, four learning stops, tools, contact, analytics and footer. Observed individual entries and zero unsettled tracked entrances at the end. The footer curve moved from scaleY 1 through .315 to 0. Reversing scroll restored the bend and the staggered letter offsets. No horizontal page overflow or console errors observed.
- After the wave fix the primary CTA had 0px wave translation and white text on blue during hover, with the label returning to the theme color on exit. Checked both themes. At 320×569 the menu focused Work and navigated to Contact. The short-screen signature entered in document flow, all letters reached zero offset, and both footer switches and the return link were reachable. Restored dark mode and verified the return link settled at page offset 0. Fixed the orphaned full stop after ML models seen at this width.
- The connected browser tests use responsive Chrome viewports with mouse, wheel and keyboard input. Touch physics were tested separately via simulated events. Physical iOS and Android hardware was not tested.

## December 31, 2026 · GSAP scroll illustrations and touch release

- Built the production app and passed TypeScript, the motion manifest audit and the diagram regression checks. Run `node scripts/check-pixel-motion.cjs` and `node scripts/check-touch-inertia.cjs` with Node 22.18 or later to reproduce the tween count and gesture checks.
- Counted GSAP tween instances on the eight drawings mounted by the home page. Each of 1,000 visible tiles has one entrance and one exit. The tests check duration, unique targets, intermediate frames, final positions and reversal. Existing effects, headings and landscape animation are outside the 2,000 total.
- Repeated three React Strict Mode mount and unmount cycles in a test harness with simulated viewport geometry. All 14 illustration ScrollTriggers, drawing tweens and resize observers were released after each cycle. In Chromium, navigating to the résumé removed the eight canvases and returning restored them.
- Tested the local production site at 390×844, 768×1024 and 1440×900 in Chromium. Checked scroll assembly, release and reversal, both themes, menu navigation, project filters, AI disclosures and footer return. The page fit each width and all tracked reveals settled. Checked rapid menu toggles, Escape, the terminal and contact editing with WebGL and with the fallback robot. Verified primary links with JavaScript disabled. External analytics and font requests were excluded from local tests.
- Simulated touch rates from 30 to 144 Hz, including reversal, hold, pinch and horizontal gestures. In a 390×844 browser swipe the page continued from 394px at lift to 468px at rest. A scroll sweep with the fallback robot painted at most three illustration canvases per frame. The median frame interval was 16.7ms. At 3× CPU slowdown the 95th percentile rose to 50ms. These are emulation results. Physical phones remain untested.

## January 1, 2027 · GSAP on page content

- TypeScript, the Next.js production build and the motion manifest audit passed. The project explorer, animated diagrams, pixel art and touch input regression scripts passed.
- After the build, run `node scripts/check-content-motion.cjs` with jsdom and TypeScript available through `PORTFOLIO_TEST_DEPS`. It reads the home page HTML, runs the actual GSAP timeline builder with both phone and desktop timings and checks unique connected targets, duration, intermediate properties, original text and removal of temporary spans.
- The 2,000 entrance tweens cover 1,000 distinct targets with independent movement and opacity tracks. The greeting accounts for 84, terminal 62, process 82, work 354, AI projects 204, About 214, learning journey 250, skills 526, contact 160 and footer 64. The count excludes decorative drawings, dynamic traffic data, scroll-linked transitions, the header, interactions and repeats. A visitor can skip an entrance by jumping past its section or immediately focusing its controls.
- Tested Chromium at 320×568, 390×844, 768×1024 and 1440×900. Verified document width, hero and footer states and return to top. At 390px and 1440px, checked intermediate transforms and fades from process to contact. On the 390px layout visited every project in the horizontal rail, changed filters, rapidly toggled the menu, dismissed with Escape, ran a terminal command and edited the contact form. Checked the greeting with software WebGL and with WebGL disabled. Also checked the main links and heading with JavaScript off.
- In a separate local run, counted the created GSAP timelines during a full page scroll and a sweep through the project rail. The browser fixture supplied activity and traffic data for the success path. Failed or unavailable requests leave no sample values. The production code has no test data or runtime counter.
- Simulated 30–144 Hz touch input, slow release, holding, direction changes, pinch, horizontal and nested scrolling. In a browser swipe at 390×844 the document moved from 405px at release to 450px and settled at 484px. The automated scroll down and up in headless Chromium without WebGL recorded 16.7ms median and 33.4ms p95 between frames with occasional longer tasks. At threefold CPU slowdown the median reached 33.3ms. This stress test exercises the main thread and excludes physical phone GPU and browser chrome behavior. Also checked navigation to the résumé, back to home and viewport rotation.

## January 1, 2027 · Larger controls and five-page GSAP verification

The count covers entrance animations on actual page content across five screens. Each target has its own motion tween and a separate opacity tween, with distinct timing. The count excludes all drawings, repeat cycles, scroll-linked exits, hover effects, route wipes, WebGL and conditional traffic data. Nothing requires a playback button. Jumping over sections or focusing a control can skip the associated entrance.

| Page | Content targets | GSAP tweens |
| --- | ---: | ---: |
| Portfolio | 1,552 | 3,104 |
| Résumé | 828 | 1,656 |
| Privacy | 60 | 120 |
| Terms | 23 | 46 |
| Missing page | 37 | 74 |
| Total | 2,500 | 5,000 |

- Ran the production build and TypeScript. The content test constructs the timelines against all five built documents, inspects the single connected target and positive duration of each tween, checks both tracks and verifies that the original text returns. The separate tests for touch input, pixel artwork, diagrams, project selection, filtering and accordions passed.
- Counted the timelines again at creation in an instrumented local Chromium session at 390×844 and 1440×900. Traversed the entire page, including the horizontal project rail. Both sessions recorded 5,000 content tweens, zero hidden or zero-size targets and no residual character wrappers. A missing URL returned HTTP 404 and displayed the animated way back. Print media kept all 12 résumé entries visible.
- Inspected the integrated layout, type and controls with both themes, WebGL enabled and disabled, at phone, tablet and desktop sizes. The first geometry check found an extra line while the process heading was split. Aligned type shaping between the spans and restored text and retested at 320, 375, 390, 430, 768, 1025 and 1440 pixels. Tested menu dismissal, navigation to Work, return to top, a terminal command, changing project and filter, expanding and collapsing an AI entry, contact focus and editing, theme persistence and a round trip to the résumé.
- With the final production build in headless Chromium, a simulated phone swipe moved from 416px at release through 462px to 502px at rest. A 13.6-second down/up sweep recorded constant document height and no layout shifts. Frame intervals were 16.7ms median and 33.4ms at the 95th percentile, with occasional longer frames. Under 3× CPU slowdown the 95th percentile rose to 66.8ms on a return sweep. These stress measurements used emulated touch and disabled WebGL. They do not predict a particular phone’s frame rate.
