"use client";

import Link from "next/link";
import FooterThemeSwitch from "./FooterThemeSwitch";
import BrandMark from "./BrandMark";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { gsap, useGSAP } from "./gsap";
import { playContent } from "./content-motion";
import { usePortfolioMotion } from "./MotionPreferences";
import "./underpage-footer.css";

/** The stationary flow marker makes the under-page reveal independent of sticky geometry. */
export default function UnderpageFooter({ linkedin }: { linkedin: string }) {
  const marker = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLElement>(null);
  const { reduced, ready } = usePortfolioMotion();
  const [size, setSize] = useState({ height: 0, fits: false });
  const enabled = ready && !reduced && size.fits;

  useEffect(() => {
    const node = footer.current;
    if (!node) return;
    const measure = () => {
      const height = Math.ceil(node.offsetHeight);
      const viewport = document.documentElement.clientHeight || window.innerHeight;
      const available = window.visualViewport?.height ?? viewport;
      const fits = height > 0 && height < available - 80;
      setSize(current => current.height === height && current.fits === fits
        ? current : { height, fits });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener("resize", measure, { passive: true });
    window.visualViewport?.addEventListener("resize", measure, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, []);

  useGSAP(() => {
    if (footer.current && marker.current) return playContent(footer.current, marker.current);
  }, { scope: footer });

  useGSAP(() => {
    const start = marker.current;
    const node = footer.current;
    if (!node || !start || !ready || reduced || !size.height) return;
    const curtain = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: start, start: "top bottom",
        end: () => "+=" + Math.min(size.height, window.innerHeight * .88),
        scrub: true, invalidateOnRefresh: true,
      },
    });
    curtain
      .fromTo(start.firstElementChild, { scaleY: 1 }, { scaleY: 0, duration: .88 }, 0)
      .fromTo(".underpage-footer-content", { y: 24 }, { y: 0, duration: 1 }, 0)
      .fromTo(".underpage-footer-rule > span", { scaleX: 0 }, { scaleX: 1, duration: .84 }, .1);
    // The letter masks travel with the footer on short screens. Tie them to
    // their own position there so the word can't finish offscreen.
    const letters = node.querySelectorAll(".footer-signature-letter");
    const folded = { yPercent: 102, rotation: 7, transformOrigin: "0% 100%" };
    if (enabled) {
      curtain.fromTo(letters, folded, {
        yPercent: 0, rotation: 0, stagger: .028, ease: "power2.out", duration: .4,
      }, .36);
    } else {
      gsap.fromTo(letters, folded, {
        yPercent: 0, rotation: 0, stagger: .038, duration: .8, ease: "power4.out",
        scrollTrigger: { trigger: node.querySelector(".footer-signature"), start: "top 94%", once: true },
      });
    }
  }, { scope: footer, dependencies: [enabled, ready, reduced, size.height], revertOnUpdate: true });

  const revealForKeyboard = (event: FocusEvent<HTMLElement>) => {
    if (!enabled || !(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
    const top = marker.current?.getBoundingClientRect().top;
    const viewport = document.documentElement.clientHeight;
    if (top === undefined || top + size.height <= viewport) return;
    window.scrollTo({ top: window.scrollY + top + size.height - viewport, behavior: "instant" });
  };

  return <>
    <div ref={marker} className="footer-reveal-marker" aria-hidden="true"><span /></div>
    <footer ref={footer} id="portfolio-footer" className="underpage-footer" data-reveal={enabled ? "enabled" : "static"} onFocusCapture={revealForKeyboard}>
      <div className="underpage-footer-rule" aria-hidden="true"><span /></div>
      <div className="underpage-footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandMark />
            <div><strong>Mohd Zaheer Uddin</strong><span>AI-assisted building · Python &amp; ML</span></div>
          </div>
          <div className="footer-links">
            <Link href="#work">Work</Link><Link href="#about">About</Link>
            <Link href="#skills">Skills</Link><Link href="#contact">Contact</Link><Link href="/resume">Résumé</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginInlineStart: 4 }}><path d="M6 18 18 6M6 6h12v12" /></svg></a>
            <a href="https://github.com/SohailKhan0525" target="_blank" rel="noreferrer">GitHub <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginInlineStart: 4 }}><path d="M6 18 18 6M6 6h12v12" /></svg></a>
          </div>
        </div>
        <div className="footer-signature" aria-hidden="true">{"ZAHEER".split("").map((letter, index) => <span className="footer-signature-mask" key={index}><span className="footer-signature-letter">{letter}</span></span>)}</div>
        <FooterThemeSwitch />
        <div className="footer-bottom">
          <div><span>© 2026 Mohd Zaheer Uddin.</span><span>Built with Next.js &amp; deployed on Vercel.</span></div>
          <span>Available for internships &amp; collaborations.</span>
          <Link href="#top" className="footer-back-top">Back to top <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7" /></svg></Link>
        </div>
      </div>
    </footer>
  </>;
}
