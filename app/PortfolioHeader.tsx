"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { MotionLink } from "./MotionElements";
import { usePortfolioMotion } from "./MotionPreferences";
import "./navigation-motion.css";

const navigation = [["Work", "#work"], ["AI projects", "#ai-era"], ["About", "#about"], ["Journey", "#journey"], ["Skills", "#skills"], ["Résumé", "/resume"], ["Contact", "#contact"]] as const;

/** One navigation tree serves both breakpoints; only the mobile curtain is modal. */
export default function PortfolioHeader() {
  const { reduced } = usePortfolioMotion();
  const headerRef = useRef<HTMLElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);
  const [compact, setCompact] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [currentSection, setCurrentSection] = useState("");

  useEffect(() => {
    const query = window.matchMedia("(max-width: 64rem)");
    const update = () => { setCompact(query.matches); setMobile(false); };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const sections = navigation.filter(([, href]) => href.startsWith("#"))
      .map(([, href]) => document.querySelector<HTMLElement>(href)).filter((node): node is HTMLElement => Boolean(node));
    let previous = "";
    let headerHeight = 0;
    let offsets: number[] = [];
    const update = () => {
      const position = window.scrollY + headerHeight + 100;
      let current = "";
      for (let i = 0; i < sections.length; i++) {
        if (offsets[i] <= position) current = "#" + sections[i].id;
      }
      if (current === previous) return;
      previous = current;
      setCurrentSection(current);
    };
    // Anchor positions are stable between layout changes. Keep the scroll
    // handler free of forced layout reads and redundant React updates.
    const measure = () => {
      const y = window.scrollY;
      offsets = sections.map(section => y + section.getBoundingClientRect().top);
      const height = headerRef.current?.offsetHeight ?? 70;
      if (headerHeight !== height) {
        headerHeight = height;
        headerRef.current?.style.setProperty("--header-height", height + "px");
      }
      update();
    };
    const resize = new ResizeObserver(measure);
    if (headerRef.current) resize.observe(headerRef.current);
    const main = document.querySelector("main");
    if (main) resize.observe(main);
    window.addEventListener("scroll", update, { passive: true });
    ScrollTrigger.addEventListener("refresh", measure);
    measure();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      ScrollTrigger.removeEventListener("refresh", measure);
    };
  }, []);

  useGSAP(() => {
    const desktop = window.matchMedia("(min-width: 64.001rem)").matches;
    const parts = desktop ? ".brand, .navigation-item, .header-actions" : ".brand, .header-actions";
    const targets = gsap.utils.toArray<HTMLElement>(parts, headerRef.current!).filter(node => node.offsetWidth);
    gsap.from(targets, {
      y: -12, opacity: .18, duration: .63, stagger: .042,
      ease: "power3.out", clearProps: "transform,opacity",
    });
  }, { scope: headerRef });

  // One reversible pose for the sheet, links and hamburger. Repeated taps
  // retarget the playhead from its current position, including midway through closing.
  useGSAP(() => {
    const nav = navRef.current;
    const layer = layerRef.current;
    if (!compact || !nav || !layer) return;
    const timeline = gsap.timeline({ paused: true, defaults: { ease: "none" } });
    timeline
      .fromTo(".navigation-shade", { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
      .fromTo(nav, { yPercent: -102 }, { yPercent: 0, duration: 1, ease: "power2.out" }, 0)
      .fromTo(".navigation-link-label", { yPercent: 105 }, {
        yPercent: 0, duration: .45, stagger: .041, ease: "power2.out",
      }, .22)
      .fromTo(".navigation-caption, .navigation-note, .navigation-number, .navigation-arrow",
        { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: .55 }, .34)
      .to(".menu-line-first", { y: 3.5, duration: .34 }, 0)
      .to(".menu-line-last", { y: -3.5, duration: .34 }, 0)
      .to(".menu-line-first", { rotation: 45, duration: .55 }, .28)
      .to(".menu-line-last", { rotation: -45, duration: .55 }, .28);
    menuTimeline.current = timeline;
    return () => {
      menuTimeline.current = null;
      layer.style.removeProperty("visibility");
    };
  }, { scope: headerRef, dependencies: [compact], revertOnUpdate: true });

  useLayoutEffect(() => {
    const layer = layerRef.current;
    const timeline = menuTimeline.current;
    if (!compact || !timeline || !layer) return;
    const goal = mobile ? 1 : 0;
    if (mobile) {
      layer.style.visibility = "visible";
      if (navRef.current) navRef.current.scrollTop = 0;
    }
    const distance = Math.abs(goal - timeline.time());
    if (!distance) {
      if (!mobile) layer.style.visibility = "hidden";
      return;
    }
    const motion = timeline.tweenTo(goal, {
      duration: (mobile ? .68 : .4) * Math.sqrt(distance),
      ease: mobile ? "power1.out" : "sine.inOut",
      onComplete: () => {
        if (!mobile) layer.style.visibility = "hidden";
      },
    });
    return () => { motion.kill(); };
  }, [compact, mobile]);

  useGSAP(() => {
    if (compact || !navRef.current) return;
    const nav = navRef.current;
    const marker = nav.querySelector<HTMLElement>(".nav-current");
    if (!marker) return;
    // Align to the stationary item, independent of the link's magnetic movement.
    // Scaling a 1px underline keeps the animation entirely off the layout path.
    const align = () => {
      const current = nav.querySelector<HTMLElement>('[aria-current="location"]')?.parentElement;
      if (!current?.offsetWidth) {
        gsap.killTweensOf(marker);
        gsap.set(marker, { opacity: 0 });
        return;
      }
      const outer = nav.getBoundingClientRect();
      const inner = current.getBoundingClientRect();
      gsap.to(marker, {
        x: inner.left - outer.left + 10, scaleX: Math.max(0, inner.width - 20),
        opacity: 1, duration: reduced ? 0 : .6, ease: "expo.out", overwrite: true,
      });
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(nav);
    const active = new MutationObserver(align);
    active.observe(nav, { attributes: true, attributeFilter: ["aria-current"], subtree: true });
    return () => { observer.disconnect(); active.disconnect(); gsap.killTweensOf(marker); };
  }, { scope: headerRef, dependencies: [compact, reduced], revertOnUpdate: true });

  useLayoutEffect(() => {
    if (!compact || !mobile) return;
    const nav = navRef.current;
    let touchY = 0;
    // Preserve viewport width and scroll position. Changing root/body overflow
    // triggers responsive reflow and ScrollTrigger refresh in the long page.
    const mayScroll = (target: EventTarget | null, delta: number) => {
      if (!nav || !(target instanceof Node) || !nav.contains(target)) return false;
      return delta < 0 ? nav.scrollTop > 0 : nav.scrollTop + nav.clientHeight < nav.scrollHeight - 1;
    };
    const wheel = (event: WheelEvent) => {
      if (event.cancelable && !event.ctrlKey && !mayScroll(event.target, event.deltaY)) event.preventDefault();
    };
    const touchStart = (event: TouchEvent) => { touchY = event.touches[0]?.clientY ?? 0; };
    const touchMove = (event: TouchEvent) => {
      if (!event.cancelable || event.touches.length !== 1) return;
      const nextY = event.touches[0].clientY;
      if (!mayScroll(event.target, touchY - nextY)) event.preventDefault();
      touchY = nextY;
    };
    const keyScroll = (event: KeyboardEvent) => {
      const steps: Record<string, number> = { ArrowDown: 40, ArrowUp: -40, PageDown: 300, PageUp: -300, Home: -Infinity, End: Infinity, " ": event.shiftKey ? -300 : 300 };
      if (!(event.key in steps) || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === " " && event.target instanceof Element && event.target.closest("button")) return;
      event.preventDefault();
      if (nav) nav.scrollTop += Number.isFinite(steps[event.key]) ? steps[event.key] : steps[event.key] > 0 ? nav.scrollHeight : -nav.scrollHeight;
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: false });
    document.addEventListener("keydown", keyScroll);
    const mainAndFooter = Array.from(document.querySelectorAll<HTMLElement>(".portfolio-foreground, .underpage-footer"));
    const previousInert = mainAndFooter.map(node => node.inert);
    mainAndFooter.forEach(node => { node.inert = true; });

    window.dispatchEvent(new CustomEvent("portfolio:menu-state", { detail: { open: true } }));
    // Focus waits for no visual animation: the curtain never delays keyboard access.
    navRef.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      document.removeEventListener("keydown", keyScroll);
      mainAndFooter.forEach((node, index) => { node.inert = previousInert[index]; });
      window.dispatchEvent(new CustomEvent("portfolio:menu-state", { detail: { open: false } }));
    };
  }, [compact, mobile]);

  const closeMenu = (restoreFocus = false) => {
    if (restoreFocus) menuRef.current?.focus({ preventScroll: true });
    setMobile(false);
  };

  return <header ref={headerRef} className="site-header" data-menu-open={compact && mobile}
    role={compact && mobile ? "dialog" : undefined} aria-modal={compact && mobile ? true : undefined}
    aria-label={compact && mobile ? "Site navigation" : undefined}
    onKeyDown={event => {
      if (!compact || !mobile) return;
      if (event.key === "Escape") { event.preventDefault(); closeMenu(true); }
      if (event.key !== "Tab") return;
      const targets = Array.from(headerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []).filter(node => !node.closest('[inert]'));
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }}>
    <Link href="#top" className="brand" aria-label="Mohd Zaheer Uddin — home" data-sound onClick={() => closeMenu()}>
      <BrandMark /><span><span className="full-name">Mohd </span>Zaheer<span className="full-name"> Uddin</span></span>
    </Link>
    <div ref={layerRef} className="navigation-layer">
      <div className="navigation-shade" aria-hidden="true" onClick={() => closeMenu(true)} />
      <nav ref={navRef} className="desktop-nav navigation-surface" id="primary-navigation"
        aria-label="Primary navigation" aria-hidden={compact && !mobile ? true : undefined}
        inert={compact && !mobile ? true : undefined} data-menu-surface={compact ? "mobile" : "desktop"}
        data-menu-present={mobile} data-scroll-native>
        <span className="navigation-caption">Explore the portfolio</span>
        {navigation.map(([label, href], index) => <span key={label} className="navigation-item" data-destination={href}>
          <Link href={href} className="nav-link" aria-current={currentSection === href ? "location" : undefined}
            data-sound onClick={() => closeMenu(compact)}>
            <span className="navigation-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className="navigation-link-mask"><span className="navigation-link-label">{label}</span></span>
            <span className="navigation-arrow" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span>
          </Link>
        </span>)}
        <span className="nav-current" aria-hidden="true" />
        <span className="navigation-note">AI, Python &amp; things I’m building.</span>
      </nav>
    </div>
    <div className="header-actions">
      <MotionLink className="studio-header-contact" href="#contact" onClick={() => closeMenu()}>Let’s talk <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg></MotionLink>
      <button ref={menuRef} className="mobile-menu-button" aria-controls="primary-navigation" data-sound type="button"
        onClick={() => setMobile(value => !value)} aria-expanded={mobile} aria-label={mobile ? "Close navigation" : "Open navigation"}>
        <span className="menu-glyph" aria-hidden="true"><span className="menu-line-first" /><span className="menu-line-last" /></span>
      </button>
    </div>
  </header>;
}
