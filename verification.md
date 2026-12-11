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
