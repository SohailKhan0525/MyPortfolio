"use client";

import { gsap, useGSAP } from "./gsap";
import { AnimatedMetric, HeadingWords, MotionSection, Reveal } from "./MotionElements";
import { usePortfolioMotion } from "./MotionPreferences";
import { useCallback, useEffect, useRef, useState } from "react";

type Stats = {
  updated: number;
  days: { date: string; views: number }[];
  today: number;
  month: number;
  unique: number;
  uniqueToday: number;
};

const fmt = (n: number) => n.toLocaleString("en-IN");

export default function LiveStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [, tick] = useState(0);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/analytics", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json() as Partial<Stats> & { configured?: boolean };
      const { today, month, unique, uniqueToday, days } = data;
      // Keep the previous complete reading through an interrupted refresh.
      if (!data.configured || !Array.isArray(days) || !days.length ||
          typeof today !== "number" || typeof month !== "number" ||
          typeof unique !== "number" || typeof uniqueToday !== "number") return;
      setStats({ today, month, unique, uniqueToday, days, updated: Date.now() });
    } catch {}
  }, []);

  // Count every page load (a 15s throttle ignores rapid refreshes). Visit once with ?notrack to exclude your own browser; ?track to undo.
  useEffect(() => {
    let counted = false;
    try {
      const q = new URLSearchParams(window.location.search);
      if (q.has("notrack")) localStorage.setItem("portfolio-notrack", "1");
      if (q.has("track")) localStorage.removeItem("portfolio-notrack");
      const last = Number(sessionStorage.getItem("portfolio-counted-at") ?? 0);
      if (!localStorage.getItem("portfolio-notrack") && Date.now() - last > 15000) {
        let vid = localStorage.getItem("portfolio-vid");
        if (!vid) { vid = crypto.randomUUID(); localStorage.setItem("portfolio-vid", vid); }
        counted = true;
        fetch("/api/analytics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ vid }), keepalive: true })
          .then(r => { if (r.ok) sessionStorage.setItem("portfolio-counted-at", String(Date.now())); })
          .catch(() => {})
          .finally(load);
      }
    } catch {}
    if (!counted) load();
  }, [load]);

  // Live refresh every 8s while the tab is visible.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") load();
      tick(n => n + 1);
    }, 8000);
    return () => window.clearInterval(id);
  }, [load]);

  return stats ? <VisitChart stats={stats} /> : null;
}

function VisitChart({ stats }: { stats: Stats }) {
  const { ready, reduced } = usePortfolioMotion();
  const chart = useRef<HTMLDivElement>(null);
  const chartEntered = useRef(false);
  useGSAP(() => {
    if (!chart.current || !ready || reduced || chartEntered.current) return;
    gsap.fromTo(chart.current.querySelectorAll(".vs-bars i"),
      { scaleY: 0.05, transformOrigin: "center bottom" },
      {
        scaleY: 1, duration: 0.7, stagger: 0.018, ease: "power3.out",
        scrollTrigger: {
          trigger: chart.current, start: "top 92%", once: true,
          onEnter: () => { chartEntered.current = true; },
        },
      });
  }, { scope: chart, dependencies: [ready, reduced, stats.days.length], revertOnUpdate: true });

  const { days } = stats;
  const max = Math.max(1, ...days.map(d => d.views));
  const secs = Math.max(0, Math.round((Date.now() - stats.updated) / 1000));
  return (
    <MotionSection id="analytics" className="section-pad vs-section">
      <Reveal className="surface vs-card" sequence>
        <div className="vs-head">
          <div>
            <h3 aria-label="Site visits"><HeadingWords>Site visits</HeadingWords></h3>
          </div>
          <span className="vs-updated">{secs < 5 ? "updated just now" : `updated ${secs}s ago`}</span>
        </div>

        <div className="vs-grid">
          <div className="vs-stat"><span>Today</span><strong><AnimatedMetric value={stats.today} /></strong><small>page views</small></div>
          <div className="vs-stat"><span>This month</span><strong><AnimatedMetric value={stats.month} /></strong><small>page views</small></div>
          <div className="vs-stat"><span>Unique visitors</span><strong><AnimatedMetric value={stats.unique} /></strong><small>this month · {fmt(stats.uniqueToday)} today</small></div>
        </div>
        <div ref={chart} className="vs-chart" role="img" aria-label="Page views per day for the last 30 days">
          <div className="vs-bars">
            {days.map((d, i) => (
              <i key={d.date} className={i === days.length - 1 ? "is-today" : ""} title={`${d.date}: ${d.views} views`} style={{ height: `${Math.max(3, (d.views / max) * 100)}%` }} />
            ))}
          </div>
          <div className="vs-axis"><span>30 days ago</span><span>daily page views</span><span>today</span></div>
        </div>
      </Reveal>
    </MotionSection>
  );
}
