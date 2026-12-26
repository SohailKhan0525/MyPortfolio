"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

/** Fixed effects live above the page so neither one changes sticky geometry. */
export default function ChromeEffects() {
  const path = usePathname();
  const lastPath = useRef(path);
  const progress = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(progress.current, { scaleX: 0 }, {
      scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true },
    });
    if (path === lastPath.current || !sheet.current) return;
    lastPath.current = path;
    // Only an actual client route change gets a wipe. Hash navigation stays continuous.
    gsap.fromTo(sheet.current, { y: 0, yPercent: 0 }, {
      yPercent: -101, duration: .71, ease: "power4.inOut", clearProps: "transform",
    });
  }, { dependencies: [path], revertOnUpdate: true });

  return <>
    <div ref={progress} className="scroll-progress" aria-hidden="true" />
    <div ref={sheet} className="route-sheet" aria-hidden="true"><span>Zaheer.</span></div>
  </>;
}
