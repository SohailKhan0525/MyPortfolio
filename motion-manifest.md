# Motion manifest

See motion-manifest.json for the section-by-section contract and verification.md for actual browser observations.

Heading reveals are now plain, unclipped HTML. MotionSection owns short 10–12px entrances with 0.5–0.6s easing; nested reveal targets are excluded. Completed entries stay visible on reverse scroll, focus immediately settles motion, and restored scroll positions skip passed entries. No SplitText line masks remain.

Project filters use a measured sliding selection pill; a labelled position track follows the current project. Project detail transitions are shortened. AI disclosures reverse over 0.28s, and learning copy remains fully visible while its progress rail animates. Footer opacity stays at one.

RobotHead is mounted only inside the hero’s absolute clipped background. A single Three.js scene provides the head, white studio lighting, shadow floor, fog and perspective grid. Pointer rotation, float and blinks are bounded. There is no scroll-driven robot movement. Mobile camera distance fits the head horizontally; the background is centered behind the headline. Rendering pauses outside view or in hidden documents. The animated SVG fallback also pauses offscreen/hidden. Resize and cleanup release listeners, geometry, materials, environment and renderer. No body, arms, or following global robot layer.

User explicitly requested ongoing robot motion and no OS reduced-motion support; that remains the operating choice. Existing manual diagram animation controls are preserved.

Whole-page scroll: GSAP eases wheel movement in 0.46s and section anchors in 0.55–1.15s based on distance. Phone swipes keep native momentum. Independent terminal/project scrolling and keyboard cancellation are preserved.

Voice cues use one HTML audio element and two locally generated Kokoro recordings. Greeting attempts autoplay, defers to first gesture when blocked; second cue follows 50 seconds of visible homepage time and waits for greeting completion. Captions, mute/replay, visibility and route cleanup are implemented. Mobile navigation isolates background input without changing body/root overflow, preserving sticky header and scroll geometry.

Current voice revision: versioned British Fable/Lewis recordings at natural pitch; Ha ha ha ha laughter. Hero visibility gates the automatic greeting and interrupts it on exit. Replay/Hear me UI removed, idle controls hidden. Captions/mute remain during speech; saved mute remains reversible.

Current revision: one preloaded greeting, no follow-up timer. Footer theme switch uses a 640ms GSAP diagonal wipe and blade streak; theme swaps at 320ms. Overlay ignores pointer input and is removed from view when complete. Theme has persistent pre-paint bootstrap and cross-tab preference sync. Three.js fog follows the selected theme; no new scroll-driven scene animation.
