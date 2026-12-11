# Motion manifest

Existing GSAP motion system remains responsible for page reveals, text entrances, magnetic controls, project transitions, disclosures, counters and journey progress. Original content and interactive controls remain intact.

RobotHead owns a separate Three.js render loop: pointer-following head rotation, gentle floating, short blinks and antenna movement. Delta time is capped; pixel ratio capped at 1.6. Intersection and document visibility pause rendering; effect cleanup releases renderer, geometry, materials, environment and listeners. A GSAP animated SVG head is used when WebGL cannot initialize.

No operating-system reduced-motion branch is added, per explicit user instruction. Existing manual animation controls are preserved.
