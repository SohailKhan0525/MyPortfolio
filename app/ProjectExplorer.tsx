"use client";

import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bank, ChartLine, FolderOpen, GithubLogo,
  Heartbeat, House, Student, WaveSine,
} from "@phosphor-icons/react";
import { Flip } from "gsap/Flip";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { MotionLink } from "./MotionElements";
import { usePortfolioMotion } from "./MotionPreferences";
import ProjectIllustration from "./ProjectIllustration";
import "./project-explorer.css";
import "./explorer-refresh.css";

gsap.registerPlugin(Flip);

type Project = readonly [number: string, title: string, category: string, description: string,
  stack: readonly string[], appUrl: string, sourceUrl: string];
type Filter = "all" | "ml" | "python";
const filters: readonly { id: Filter; label: string }[] = [
  { id: "all", label: "All work" }, { id: "ml", label: "Machine learning" }, { id: "python", label: "Python apps" },
];
const projectIcons = [House, WaveSine, Heartbeat, Student, ChartLine, Bank, FolderOpen];

export function matchesProjectFilter(project: Project, filter: Filter) {
  const application = project[2] === "Python app" || project[2] === "Python CLI";
  return filter === "all" || (filter === "python" ? application : !application);
}

export default function ProjectExplorer({ projects }: { projects: readonly Project[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const filterTrack = useRef<HTMLDivElement>(null);
  const filterPill = useRef<HTMLSpanElement>(null);
  const positionFill = useRef<HTMLSpanElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const { reduced, ready } = usePortfolioMotion();
  const [selection, setSelection] = useState({ filter: "all" as Filter, id: projects[0]?.[0], direction: 1 });
  const visible = projects.filter(project => matchesProjectFilter(project, selection.filter));
  const selected = visible.find(project => project[0] === selection.id) ?? visible[0];
  const index = selected ? projects.indexOf(selected) : -1;
  const visibleIndex = selected ? visible.indexOf(selected) : -1;

  // Keep the pill's layout size constant. Resize and selection both translate
  // and scale it against the selected button without animating its dimensions.
  useEffect(() => {
    const track = filterTrack.current;
    const pill = filterPill.current;
    const active = track?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!track || !pill || !active) return;
    let previous = "";
    const place = (animate: boolean) => {
      const x = active.offsetLeft, y = active.offsetTop;
      const width = active.offsetWidth, height = active.offsetHeight;
      const bounds = [x, y, width, height].join(",");
      if (previous === bounds || !pill.offsetWidth || !pill.offsetHeight) return;
      previous = bounds;
      gsap.to(pill, {
        x, y, scaleX: width / pill.offsetWidth, scaleY: height / pill.offsetHeight,
        opacity: 1, duration: animate && ready && !reduced ? .6 : 0, ease: "expo.out", overwrite: true,
      });
    };
    place(true);
    const observer = new ResizeObserver(() => place(false));
    observer.observe(track);
    track.querySelectorAll("button").forEach(button => observer.observe(button));
    return () => { observer.disconnect(); gsap.killTweensOf(pill); };
  }, [selection.filter, ready, reduced]);
  useEffect(() => {
    const fill = positionFill.current;
    if (!fill || !visible.length) return;
    gsap.to(fill, {
      scaleX: (visibleIndex + 1) / visible.length,
      duration: ready && !reduced ? .6 : 0, ease: "expo.out", overwrite: true,
    });
    return () => { gsap.killTweensOf(fill); };
  }, [visibleIndex, visible.length, ready, reduced]);

  // Leave the hit areas and playback controls still. Touch readers see the
  // repository name immediately instead of having to discover a hover state.
  useGSAP(() => {
    const card = scope.current?.querySelector<HTMLElement>(".project-explorer-detail");
    if (!ready || reduced || !card) return;
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine)", () => {
      const timeline = gsap.timeline({ paused: true, defaults: { duration: .72, ease: "expo.out", easeReverse: true } })
        .to(card.querySelector(".project-card-surface"), { scale: 1.018 }, 0)
        .to(card.querySelector(".project-drawing"), { scale: 1.045, transformOrigin: "50% 50%" }, 0)
        .fromTo(card.querySelector(".project-repo"), { y: 8, opacity: 0 }, { y: 0, opacity: 1 }, 0);
      const update = () => {
        if (card.matches(":hover, :focus-within")) timeline.timeScale(1).play();
        else timeline.timeScale(1.6).reverse();
      };
      const blur = (event: FocusEvent) => {
        if (!card.contains(event.relatedTarget as Node | null) && !card.matches(":hover")) {
          timeline.timeScale(1.6).reverse();
        }
      };
      update();
      card.addEventListener("pointerenter", update);
      card.addEventListener("pointerleave", update);
      card.addEventListener("focusin", update);
      card.addEventListener("focusout", blur);
      return () => {
        card.removeEventListener("pointerenter", update);
        card.removeEventListener("pointerleave", update);
        card.removeEventListener("focusin", update);
        card.removeEventListener("focusout", blur);
      };
    });
    return () => media.revert();
  }, { scope, dependencies: [ready, reduced], revertOnUpdate: true });

  useGSAP(() => {
    if (!ready || reduced || !scope.current) return;
    const compact = window.matchMedia("(max-width: 60rem)").matches;
    const detail = scope.current.querySelector(".project-explorer-detail");
    const choices = scope.current.querySelector(".project-explorer-list");
    if (!detail || !choices) return;
    gsap.fromTo(detail, { y: compact ? 18 : 28, opacity: .45 }, {
      y: 0, opacity: 1, duration: .82, ease: "power4.out", clearProps: "transform,opacity",
      scrollTrigger: { trigger: detail, start: "top 92%", once: true },
    });
    gsap.fromTo(".project-explorer-option", { y: compact ? 12 : 18, opacity: .45 }, {
      y: 0, opacity: 1, duration: .72, stagger: compact ? .026 : .055, ease: "power4.out", clearProps: "transform,opacity",
      scrollTrigger: { trigger: choices, start: "top 91%", once: true },
    });
    gsap.fromTo(".project-explorer-toolbar-rule", { scaleX: 0 }, {
      scaleX: 1, duration: 1, ease: "power3.inOut",
      scrollTrigger: { trigger: scope.current, start: "top 90%", once: true },
    });
  }, { scope, dependencies: [ready, reduced], revertOnUpdate: true });

  useGSAP(() => {
    if (!scope.current || !ready) return;
    if (flipState.current && !reduced) {
      Flip.from(flipState.current, {
        duration: .62, ease: "expo.out", scale: true, nested: true,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .6, ease: "expo.out", clearProps: "opacity,transform" }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
    flipState.current = null;
    if (reduced) return;
    const detail = scope.current.querySelector<HTMLElement>(".project-explorer-detail");
    const belowFold = detail && detail.getBoundingClientRect().top >= window.innerHeight;
    const timeline = gsap.timeline({ defaults: { ease: "expo.out" },
      scrollTrigger: belowFold ? { trigger: detail, start: "top 92%", once: true } : undefined,
    });
    timeline.fromTo(".project-explorer-summary > *", { y: 8, opacity: 0.65 }, {
      y: 0, opacity: 1, duration: .6, stagger: .045, clearProps: "transform,opacity",
    }, 0)
      .fromTo(".project-explorer-illustration", { x: selection.direction * 12, opacity: 0.65 }, {
        x: 0, opacity: 1, duration: .72, clearProps: "transform,opacity",
      }, 0.05);
  }, { scope, dependencies: [selected?.[0], selection.filter, selection.direction, ready, reduced], revertOnUpdate: true });

  function chooseFilter(filter: Filter) {
    if (filter === selection.filter) return;
    if (!reduced && scope.current) {
      const rows = scope.current.querySelectorAll(".project-explorer-choice");
      Flip.killFlipsOf(rows, true);
      flipState.current = Flip.getState(rows);
    }
    const matching = projects.filter(project => matchesProjectFilter(project, filter));
    const next = matching.find(project => project[0] === selection.id) ?? matching[0];
    setSelection({ filter, id: next?.[0], direction: next && projects.indexOf(next) < index ? -1 : 1 });
  }

  function chooseProject(project: Project) {
    if (project[0] === selection.id) return;
    setSelection(current => ({ ...current, id: project[0], direction: projects.indexOf(project) < index ? -1 : 1 }));
  }

  function stepProject(direction: number) {
    const next = visible[visibleIndex + direction];
    if (!next) return;
    chooseProject(next);
  }

  // Keep the selected project in its rail after a filter change or arrow press.
  // Offset measurements ignore the temporary transforms from the Flip animation.
  useEffect(() => {
    const choice = scope.current?.querySelector<HTMLElement>('.project-explorer-option[aria-pressed="true"]')?.parentElement;
    const rail = scope.current?.querySelector<HTMLElement>(".project-explorer-list");
    if (choice && rail && rail.scrollWidth > rail.clientWidth) {
      const left = choice.offsetLeft;
      if (left < rail.scrollLeft || left + choice.offsetWidth > rail.scrollLeft + rail.clientWidth) {
        rail.scrollLeft = left;
      }
    }
  }, [selection.filter, selected]);

  return <div ref={scope} className="project-explorer" data-reduced={reduced}>
    <div className="project-explorer-toolbar">
      <div ref={filterTrack} className="project-explorer-filters" role="group" aria-label="Filter projects">
        <span ref={filterPill} className="project-filter-pill" aria-hidden="true"/>
        {filters.map(filter => <button key={filter.id} type="button" data-sound
          className="project-explorer-filter" aria-pressed={selection.filter === filter.id}
          aria-controls="project-options" onClick={() => chooseFilter(filter.id)}>
          {filter.label}<span>{projects.filter(project => matchesProjectFilter(project, filter.id)).length}</span>
        </button>)}
      </div>
      {selected && <div className="project-explorer-pagination">
        <span>{visibleIndex + 1} of {visible.length}</span>
        <div>
          <button type="button" onClick={() => stepProject(-1)} disabled={visibleIndex === 0} aria-controls="project-detail" aria-label="Previous project"><ArrowLeft size={19} /></button>
          <button type="button" onClick={() => stepProject(1)} disabled={visibleIndex === visible.length - 1} aria-controls="project-detail" aria-label="Next project"><ArrowRight size={19} /></button>
        </div>
      </div>}
      <span className="project-explorer-toolbar-rule" aria-hidden="true" />
    </div>

    {selected ? <div className="project-explorer-layout">
      <div className="project-explorer-index">
        <ul className="project-explorer-list" id="project-options" aria-label="Select a project">
          {projects.map((project, i) => {
            const ProjectIcon = projectIcons[i] ?? FolderOpen;
            return <li key={project[0]} className="project-explorer-choice"
              data-flip-id={`project-${project[0]}`} hidden={!matchesProjectFilter(project, selection.filter)}>
              <button type="button" className="project-explorer-option" data-sound
                data-project-choice={project[0]} aria-pressed={selected[0] === project[0]}
                aria-controls="project-detail" onClick={() => chooseProject(project)}>
                <ProjectIcon className="project-explorer-icon" size={25} weight="duotone" aria-hidden="true" />
                <span className="project-explorer-name"><strong>{project[1]}</strong></span>
                <ArrowRight className="project-explorer-arrow" size={18} aria-hidden="true" />
              </button>
            </li>;
          })}
        </ul>
        <div className="project-position-track" role="progressbar" aria-label="Project position" aria-valuemin={0} aria-valuemax={visible.length} aria-valuenow={visibleIndex+1} aria-valuetext={`Project ${visibleIndex+1} of ${visible.length}`}><span ref={positionFill}/></div>
      </div>

      <article id="project-detail" className="project-explorer-detail" aria-labelledby="selected-project-title">
        <span className="project-card-surface" aria-hidden="true" />
        <div className="project-explorer-content" data-direction={selection.direction}>
          <div className="project-explorer-summary">
            <div className="project-explorer-meta">
              <span>{selected[2]}</span>
              <span className="project-repo">
                <GithubLogo size={17} aria-hidden="true" />{selected[6].split("/").pop()}
              </span>
            </div>
            <h3 id="selected-project-title">{selected[1]}</h3>
            <p className="project-explorer-description">{selected[3]}</p>
            <ul className="project-explorer-stack" aria-label="Technologies">{selected[4].map(technology => <li key={technology}>{technology}</li>)}</ul>
          </div>
          <figure className="project-explorer-illustration">
            <ProjectIllustration index={index} />
          </figure>
        </div>
        {/* The links change with React state immediately; animations never leave stale targets behind. */}
        <div className="project-explorer-actions">
          <MotionLink className="project-explorer-link project-explorer-link-primary" data-sound href={selected[5]} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={20} aria-hidden="true" /></MotionLink>
          <MotionLink className="project-explorer-link project-explorer-link-source" data-sound href={selected[6]} target="_blank" rel="noreferrer"><GithubLogo size={18} aria-hidden="true" /> Source</MotionLink>
        </div>
      </article>
    </div> : <p className="project-explorer-empty">No projects in this category yet.</p>}
    <p className="project-explorer-announcement" role="status" aria-atomic="true">{selected ? `Showing ${selected[1]}` : "No projects in this category yet."}</p>
  </div>;
}
