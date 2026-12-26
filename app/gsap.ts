"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);
// Lenis converts ticker seconds to milliseconds, including long frames.
if (typeof window !== "undefined") {
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
export { gsap, ScrollTrigger, useGSAP };
