"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { registerSectionScroller } from "./portfolio-scroll";
import { createScrollInput, touchOptions } from "./scroll-input";
import "lenis/dist/lenis.css";
import "./smooth-scroll.css";

const native = "[data-scroll-native], textarea, input, select, [contenteditable]";

export default function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const events = new AbortController();
    const { signal } = events;
    let menuOpen = false;
    const input = createScrollInput(speed => { lenis.velocity = speed; });
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      smoothKeyboard: true,
      ...touchOptions,
      respectReducedMotion: false,
      lerp: .082,
      anchors: false, // The portfolio owns history, focus and its sticky header offset.
      prevent: node => node.matches(native),
      virtualScroll: data => {
        if (menuOpen) return false;
        const { event } = data;
        if (event.type.startsWith("touch") && event.target instanceof Element && event.target.closest(native)) return false;
        return input(data);
      },
    });
    root.dataset.scrollEngine = "lenis";
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    const update = () => ScrollTrigger.update();
    lenis.on("scroll", update);
    gsap.ticker.add(tick, false, true);

    const cancel = () => { if (lenis.isScrolling === "smooth") lenis.reset(); };
    const glide = gsap.parseEase("sine.inOut");
    const navigate = (target: HTMLElement) => {
      cancel();
      const header = document.querySelector<HTMLElement>(".site-header");
      const distance = target.getBoundingClientRect().top - (header?.offsetHeight ?? 0) - 16;
      // A numeric destination avoids counting the native CSS scroll margin twice.
      const destination = target.id === "top" ? 0 : window.scrollY + distance;
      lenis.scrollTo(destination, {
        // Limit peak speed on long jumps while keeping nearby links responsive.
        duration: gsap.utils.clamp(.46, 1.45, .44 + Math.sqrt(Math.abs(destination - window.scrollY)) * .011),
        easing: glide,
        onComplete: () => {
          if (!target.isConnected || target.closest("[inert]")) return;
          if (!target.hasAttribute("tabindex") && target.tabIndex < 0) {
            target.setAttribute("tabindex", "-1");
            target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
          }
          target.focus({ preventScroll: true });
        },
      });
    };
    const unregister = registerSectionScroller(navigate);
    document.addEventListener("click", event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      cancel();
      if (anchor.matches(".skip-link, [data-scroll-native]")) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
      let id: string;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      // Capture before Next's Link handler. Its onClick still dismisses the mobile menu.
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, "", url.href);
      navigate(target);
    }, { capture: true, signal });
    document.addEventListener("keydown", event => {
      // Lenis retargets scroll keys during inertia. Tab leaves scrolling to native focus.
      if (event.key === "Tab") cancel();
    }, { capture: true, signal });
    window.addEventListener("portfolio:menu-state", event => {
      menuOpen = Boolean((event as CustomEvent<{open: boolean}>).detail?.open);
      if (menuOpen) cancel();
    }, { signal });
    window.addEventListener("pointerdown", cancel, { passive: true, signal });
    window.addEventListener("touchcancel", cancel, { passive: true, signal });
    window.addEventListener("popstate", cancel, { signal });
    window.addEventListener("hashchange", cancel, { signal });
    document.addEventListener("visibilitychange", cancel, { signal });

    // Lenis observes its own dimensions. Calling resize() here would also
    // reset the scroll target in the middle of a drag or anchor transition.
    const refresh = gsap.delayedCall(.12, () => {
      ScrollTrigger.refresh(true);
    }).pause();
    let height = document.body.offsetHeight;
    const sizes = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.height);
      if (height === next) return;
      height = next;
      refresh.restart(true);
    });
    sizes.observe(document.body);
    return () => {
      events.abort();
      sizes.disconnect();
      refresh.kill();
      unregister();
      gsap.ticker.remove(tick);
      lenis.off("scroll", update);
      lenis.destroy();
      delete root.dataset.scrollEngine;
    };
  }, [pathname]);
  return null;
}
