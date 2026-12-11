# Cinematic data portfolio

Audience: internship recruiters and collaborators. Main task: inspect real Python/ML projects and contact Mohd Zaheer Uddin. Preserve /resume, /privacy, APIs and existing project URLs.

Art direction: graphite #101411, warm white #eeeee6, electric mint #b9f59b; oversized compact sans type, mono research labels, thin ruled grids and open editorial spacing. An original particle manifold expresses scattered data becoming structure. Reference principles: Awwwards 3D gallery's dominant spatial art; existing portfolio's honest technical content; stable text and changing internal illustration from the motion study. No borrowed models or generated images.

## Sections and motion
| Selector | Question/content and layout | GSAP recipe, start → end / trigger | Mobile | Verification |
|---|---|---|---|---|
| #intro | Who? Large statement, spatial sculpture, work CTA | M049 entrance; type y 65 → 0, 1.1s; sculpture assembly 2.4s | Stacked art and type | load, settle |
| #process | How does data become an app? Three labeled stages | M024 assembly; geometry rotation and scatter → coherent form, scroll scrub | smaller scene; natural flow | forward/reverse scroll |
| #work | What has been built? Seven real projects; selectable detail | M003 heading; line reveal and panel transition, .5s | vertical index and detail | filters, all project links |
| #ai-era | How is AI used? Three existing product descriptions | M051 staggered entries .7s | vertical articles | disclosures |
| #about | Who is behind it? Undergraduate and collaboration focus | M004 phrase emphasis; scroll-linked opacity .3 → 1 | natural text flow | scroll/reverse |
| #journey | What is being learned? Four existing stages | M001 rail scaleX 0 → 1; scroll scrub | vertical rail | scroll/resize |
| #skills | Which tools? Seven existing tools | M052 lateral stagger .6s | two-column rows | entry |
| #contact | How to reach out? Email, LinkedIn, GitHub, resume | M049 headline y 40 → 0; .8s | wrapping email | copy, mailto, keyboard |

Reduced-motion mode: explicitly removed at user request, including OS preference. All visitors receive the same animation. Mobile geometry budget reduced, pixel ratio capped at 1.5; no wheel interception. Autoplay settles in 2.4 seconds; subsequent motion follows scrolling. Renderer sleeps when offscreen or document hidden and renders on demand. SVG fallback preserves composition without WebGL. No controls in illustration.

## Illustration storyboard
Scattered points collect on a twisted toroidal manifold around an open core. Layered latitude paths establish depth. Scroll rotates and separates the structure to suggest analysis. Final state is a coherent layered model. Text outside canvas explains Data → Model → Application as conceptual, not a real model visualization. Budget: 1 point cloud (1400 desktop / 700 mobile), 20 line loops, 1 procedural mesh; no textures, shadows or postprocessing.

Build: extract real content; replace root composition; author Three.js scene; scope GSAP lifecycle; remove motion preference overrides; retain native scrolling; verify type/build and browser layouts, route remount, links, keyboard, fallback. Resume and privacy are existing focused documents, exempt from eight-section expansion.
