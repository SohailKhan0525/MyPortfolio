"use client";

import { gsap, useGSAP } from "./gsap";
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import LiveStats from "./LiveStats";
import ProjectDisclosures from "./ProjectDisclosures";
import DataInstrument from "./DataInstrument";
import ProjectExplorer from "./ProjectExplorer";
import LearningJourney from "./LearningJourney";
import PortfolioHeader from "./PortfolioHeader";
import RobotHead from "./RobotHead";
import RobotVoice from "./RobotVoice";
import ContactComposer from "./ContactComposer";
import UnderpageFooter from "./UnderpageFooter";
import { scrollToPortfolioSection } from "./portfolio-scroll";
import { usePortfolioMotion } from "./MotionPreferences";
import { AnimatedHeading, AnimatedMetric, CopyLabel, MotionButton, MotionLink, MotionSection, Reveal, SectionHeading, SectionTitle } from "./MotionElements";
import { ArrowDown, ArrowUpRight, Briefcase, Check, Code, GithubLogo, LinkedinLogo, PaperPlaneTilt, Sparkle } from "@phosphor-icons/react";

type Contribution = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const projects = [
  ["01", "House Price Prediction", "Regression", "Predicting house prices with Python and a practical ML workflow.", ["Python", "pandas", "NumPy", "scikit learn"], "https://housepriceprediction-rqo8ykwgldxbpemwl6kvok.streamlit.app/", "https://github.com/SohailKhan0525/HousePricePrediction"],
  ["02", "Global Earthquake Prediction", "Classification", "An applied classification project exploring earthquake prediction.", ["Python", "pandas", "NumPy", "scikit learn"], "https://github.com/SohailKhan0525/Global-Earthquake-Prediction", "https://github.com/SohailKhan0525/Global-Earthquake-Prediction"],
  ["03", "Heart Disease Prediction", "Logistic regression", "A Streamlit app turning a classification model into an interactive experience.", ["Python", "scikit learn", "Streamlit"], "https://heartdiseaseml-4zrcurmudxpfxbwygcuyytm.streamlit.app/", "https://github.com/SohailKhan0525/HeartDiseaseML"],
  ["04", "Student Management", "Python app", "A practical student management application with a hosted interface.", ["Python", "Streamlit"], "https://studentmanagementproject-ulj54ytmcyj55upzakbzhn.streamlit.app/", "https://github.com/SohailKhan0525/StudentManagementProject"],
  ["05", "Student Pass / Fail Predictor", "Classification", "A small interactive application for predicting student outcomes.", ["Python", "scikit learn", "Streamlit"], "https://studentfailpasspredictor-hjymwbpsp4bksec9ycb2xz.streamlit.app/", "https://github.com/SohailKhan0525/StudentFailPassPredictor"],
  ["06", "Bank Management", "Python app", "A practical project focused on application logic and Python fundamentals.", ["Python", "Streamlit"], "https://bankmanagementproject-brt9pt282uavy8ddzzy7ql.streamlit.app/", "https://github.com/SohailKhan0525/BankManagementProject"],
  ["07", "File Handling", "Python CLI", "A focused project for everyday file operations and application code.", ["Python", "OOP", "pathlib", "JSON"], "https://github.com/SohailKhan0525/File_Handling_Project", "https://github.com/SohailKhan0525/File_Handling_Project"],
] as const;

const skills = [["Python", "Primary language"], ["scikit learn", "ML workflows"], ["pandas", "Data analysis"], ["NumPy", "Numerical computing"], ["Streamlit", "Interactive apps"], ["Git / GitHub", "Version control"], ["HTML / CSS / JS", "Web foundations"], ["AI tools & agents", "Research, design & development"], ["AI workflows", "Prompting, review & iteration"]];

const aiEra = [
  {
    id: "loopproof",
    name: "LoopProof",
    tag: "SaaS product",
    status: "Abandoned",
    blurb: "An abandoned testimonial-tool concept for solo founders and indie hackers: collect feedback, approve and embed it, then use AI to draft social posts from approved testimonials.",
    why: "I shaped the spec and explored the build with AI coding agents. I’ve decided to move on and leave room for new ideas. The work stays here as part of my learning.",
    stack: ["Next.js", "Appwrite", "Cloudflare Pages", "Gemini API", "Clerk"],
  },
  {
    id: "qofeno",
    name: "Qofeno Labs",
    tag: "Web tools platform",
    status: "Abandoned",
    blurb: "An abandoned platform concept for 1,000+ web tools. The plan combined serverless functions for lightweight jobs with cloud containers for PDF, image and media processing.",
    why: "I used AI to explore the architecture and reached roughly 85% of the planned build. I’m no longer working on it. Sometimes moving forward means letting an idea go and carrying the lessons with you.",
    stack: ["React", "Vite", "Appwrite", "Azure Container Apps", "Cloudflare"],
  },
  {
    id: "agentx",
    name: "AgentX Code",
    tag: "Open-source CLI",
    status: "Actively improving",
    blurb: "Previously AI AgentX CLI, now AgentX Code: an open-source tool published on npm. The earlier CLI reached 26,000+ downloads, and I’m continuing to improve it.",
    why: "I’m refining the experience, testing AI-assisted changes and making it better one iteration at a time. The code remains public, and the project is still evolving.",
    stack: ["Node.js", "npm", "CLI tooling"],
  },
] as const;

function requestClickSound() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("portfolio:click-sound"));
}

function Contributions() {
  const [days, setDays] = useState<Contribution[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    fetch("https://github-contributions-api.jogruber.de/v4/SohailKhan0525?y=last", { cache: "no-store" })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        if (!alive) return;
        const items = Array.isArray(data.contributions) ? data.contributions as Contribution[] : [];
        setDays(items);
        setTotal(Number(data.total?.lastYear ?? items.reduce((s, d) => s + d.count, 0)));
      })
      .catch(() => { if (alive) setFailed(true); })
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);
  const active = days.filter(d => d.count > 0).length;
  const streak = useMemo(() => {
    let n = 0;
    for (const d of [...days].sort((a, b) => b.date.localeCompare(a.date))) {
      if (d.count) n++;
      else if (n) break;
    }
    return n;
  }, [days]);
  return (
    <Reveal className="surface activity-card" sequence variant="panel">
      <div className="activity-head">
        <div>

          <h3>{loading ? "Loading activity…" : failed ? "GitHub activity unavailable" : `${total} contributions`}</h3>
          <p>Public contribution activity from the last 12 months.</p>
        </div>
        <MotionLink className="button button-secondary" data-sound href="https://github.com/SohailKhan0525" target="_blank" rel="noreferrer"><GithubLogo size={17} /> GitHub <ArrowUpRight size={15} /></MotionLink>
      </div>
      <div className="activity-stats">
        <div><strong>{loading || failed ? "–" : <AnimatedMetric value={total} />}</strong><span>Contributions</span></div>
        <div><strong>{loading || failed ? "–" : <AnimatedMetric value={active} />}</strong><span>Active days</span></div>
        <div><strong>{loading || failed ? "–" : <AnimatedMetric value={streak} />}</strong><span>Current streak</span></div>
      </div>
      {!failed && <><div className="contribution-grid" aria-label="GitHub contribution activity">
        {days.slice(-182).map(day => <span key={day.date} className={`level-${day.level}`} title={`${day.count} contributions · ${day.date}`} />)}
      </div>
      <div className="activity-legend"><span>Less</span>{[0, 1, 2, 3, 4].map(level => <i key={level} className={`level-${level}`} />)}<span>More</span></div></>}
    </Reveal>
  );
}

function Terminal() {
  const { reduced } = usePortfolioMotion();
  const commands = ["help", "about", "projects", "ai", "skills", "contact", "clear"];
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["$ whoami", "Mohd Zaheer Uddin", "CSIT undergraduate, AI-assisted builder", "building with AI, Python and web tools."]);
  const [index, setIndex] = useState(-1);
  const [ready, setReady] = useState(false);
  const [bootLines, setBootLines] = useState(0);
  const historyRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduced || !terminalRef.current) return;
    const lines = terminalRef.current.querySelectorAll('.terminal-line, .terminal-boot > div');
    if (lines.length) gsap.fromTo(Array.from(lines).slice(-4), { y: 6, opacity: .55 }, { y: 0, opacity: 1, stagger: .035, duration: .3, clearProps: 'transform,opacity' });
  }, { scope: terminalRef, dependencies: [history, bootLines, reduced], revertOnUpdate: true });

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setBootLines(1), 180),
      window.setTimeout(() => setBootLines(2), 360),
      window.setTimeout(() => setReady(true), 520),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, []);

  useEffect(() => {
    const node = historyRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [history]);

  const output = (cmd: string) => cmd === "help"
    ? ["help      show commands", "about     current focus", "projects  selected work", "ai        AI projects and their current status", "skills    current toolkit", "contact   jump to contact", "clear     clear terminal"]
    : cmd === "about" || cmd === "whoami"
      ? ["Mohd Zaheer Uddin", "CSIT undergraduate, AI-assisted builder", "building with AI, Python and web tools."]
      : cmd === "projects" || cmd === "ls"
        ? projects.map(p => `${p[0]}  ${p[1]}`)
        : cmd === "ai"
          ? [...aiEra.map(a => `${a.name} — ${a.status}`), "scroll to \"Building with AI\" section for the full story"]
          : cmd === "skills"
          ? ["Python · scikit learn · pandas · NumPy", "Streamlit · Git/GitHub · HTML/CSS/JS", "AI tools · coding agents · prompting & iteration"]
          : cmd === "contact"
            ? ["Opening contact section…"]
            : [`command not found: ${cmd}`, `type "help" to see available commands`];

  const runCommand = (value: string) => {
    const cmd = value.trim().toLowerCase();
    if (!cmd || !ready) return;
    requestClickSound();
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      setIndex(-1);
      return;
    }
    setHistory(h => [...h, `$ ${value.trim()}`, ...output(cmd)].slice(-100));
    setInput("");
    setIndex(-1);
    if (cmd === "contact") scrollToPortfolioSection("contact");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const key = (e: KeyboardEvent<HTMLInputElement>) => {
    const items = history.filter(x => x.startsWith("$ ")).map(x => x.slice(2));
    if (e.key === "Tab" && !e.shiftKey && input.trim()) {
      const match = commands.find(c => c.startsWith(input.trim().toLowerCase()) && c !== input.trim().toLowerCase());
      if (match) { e.preventDefault(); setInput(match); }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      const n = Math.min(index + 1, items.length - 1);
      setIndex(n);
      setInput(items[items.length - 1 - n] ?? "");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (index <= 0) {
        setIndex(-1);
        setInput("");
      } else {
        const n = index - 1;
        setIndex(n);
        setInput(items[items.length - 1 - n] ?? "");
      }
    }
  };

  return (
    <div ref={terminalRef} className="hero-terminal-real" dir="ltr">
      <div className="terminal-top"><div className="terminal-top-left"><span className="terminal-tab">portfolio.py</span><span className="terminal-title">zsh: portfolio</span></div><span className="terminal-status"><i /> {ready ? "ready" : "booting"}</span></div>
      <div className="terminal-screen">
        <div className="terminal-boot" aria-live="polite">{bootLines >= 1 && <div><b>portfolio@zaheer</b>:~$ ./start.sh</div>}{bootLines >= 2 && <div><span>{ready ? "profile loaded. terminal ready." : "loading profile…"}</span></div>}</div>
        <div ref={historyRef} className="terminal-history" aria-live="polite" aria-label="Terminal output">{history.slice(-14).map((line, i) => <div key={`${line}-${i}`} className={`terminal-line ${line.startsWith("$ ") ? "terminal-command" : "terminal-output-line"}`}>{line}</div>)}</div>
        <form className="terminal-form" dir="ltr" onSubmit={submit}><span className="terminal-prompt" aria-hidden="true">$</span><input className="terminal-input" type="text" dir="ltr" value={input} onChange={e => setInput(e.target.value)} onKeyDown={key} disabled={!ready} placeholder={ready ? "type a command…" : "booting…"} aria-label="Terminal command" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} /><MotionButton type="submit" className="terminal-submit" aria-label="Run command" disabled={!ready || !input.trim()}><ArrowUpRight size={18} aria-hidden="true" /></MotionButton></form>
        <div className="terminal-help"><span><kbd>↑↓</kbd> history / <kbd>Tab</kbd> complete / <kbd>Enter</kbd> run</span><div className="terminal-quick" role="group" aria-label="Quick terminal commands">{["help", "projects", "ai", "skills", "about"].map(cmd => <MotionButton key={cmd} type="button" className="terminal-chip" disabled={!ready} aria-label={`Run ${cmd} command`} onClick={() => runCommand(cmd)}>{cmd}</MotionButton>)}</div></div>
      </div>
      <div className="terminal-bottom"><span>Portfolio shell v1.1</span><span>Type or tap a command</span></div>
    </div>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);
  const email = "sohailkhannnn.0525@gmail.com";
  const linkedin = "https://www.linkedin.com/in/mohd-zaheer-uddin-166b3b356/";

  const copyEmail = async () => {
    requestClickSound();
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return (
    <div className="site-shell studio-site">
      <RobotVoice />
      <div className="portfolio-foreground">
      <PortfolioHeader />
      <a className="skip-link" href="#top">Skip to content</a><main id="top" tabIndex={-1}>
        <div className="folio-line section-pad"><span>Mohd Zaheer Uddin / Portfolio</span><span>AI, code &amp; working ideas</span><span>2026</span></div>
        <MotionSection id="intro" className="hero studio-hero section-pad"><div className="hero-copy"><span className="hero-kicker"><i /> CSIT undergraduate · Open to internships</span><span className="studio-intro-label">Hi, I’m Zaheer.</span><AnimatedHeading>I turn ideas into software with AI.</AnimatedHeading><Reveal delay={0.16}><p className="hero-description">I use AI across research, design and development, backed by Python, machine learning and web skills.</p></Reveal><Reveal delay={0.24}><div className="hero-actions"><MotionLink className="button button-primary" data-sound href="#work">See the work <ArrowDown size={17} /></MotionLink><MotionButton className="text-button" data-sound type="button" onClick={copyEmail}><CopyLabel copied={copied}>{copied ? "Email copied" : "Copy email"} {copied ? <Check size={16} /> : <PaperPlaneTilt size={16} />}</CopyLabel></MotionButton></div></Reveal><Reveal delay={0.32}><div className="proof-row"><span>7 projects</span><span>AI + Python + ML</span><span>Open to internships</span></div></Reveal></div><div className="studio-robot-scene" aria-hidden="true"><div className="hero-horizon" /><RobotHead /><div className="hero-scene-clearing" /></div><div className="robot-caption"><span>HELLO, HUMAN.</span><span>A little curiosity goes a long way.</span></div></MotionSection>
        <MotionSection id="desk" className="studio-desk section-pad section-block"><div className="desk-intro"><span className="studio-eyebrow">THE WORKING DESK / 01</span><SectionTitle>Go on. Try a command.</SectionTitle><p>The terminal is part of the portfolio. Explore my projects, toolkit, and what I’m building.</p><a className="studio-text-link" href="#work">Or jump straight to the work <ArrowDown size={18}/></a></div><Reveal className="hero-art" delay={0.16} variant="panel"><div className="terminal-caption"><span>01 / The working desk</span><ArrowDown size={18} aria-hidden="true" /></div><Terminal /><p className="hero-note">Try <b>help</b>, <b>projects</b>, <b>skills</b>, or <b>about</b>.</p></Reveal></MotionSection>
        <MotionSection id="process" className="studio-process section-pad"><div className="hero-process"><span className="process-caption">From a question<br />to something that works.</span><DataInstrument /></div></MotionSection>
        <MotionSection id="work" className="section-pad section-block"><SectionHeading title="Selected projects">Select a project to see the app and its source code.</SectionHeading><ProjectExplorer projects={projects} /></MotionSection>
        <MotionSection id="ai-era" className="section-pad section-block ai-era"><SectionHeading title="Building with AI">AI is part of my everyday workflow—from exploring ideas to building and improving them. Here’s the honest status of my experiments: two I’ve moved on from, and one I’m still developing.</SectionHeading><ProjectDisclosures items={aiEra} /></MotionSection>
        <MotionSection id="about" className="section-pad section-block"><SectionHeading title="About me" /><div className="about-grid"><Reveal className="about-copy" sequence><p>I’m a CSIT undergraduate and an AI-first builder. I enjoy discovering what tools can do, then turning that knowledge into useful software.</p><p className="about-detail">I use AI throughout my process: researching ideas, exploring designs, working with coding agents and improving what I build. I’m confident with AI tools, and I like shaping prompts, comparing results and iterating until things work.</p><p className="about-detail">Python, machine learning, data analysis and web development give me a foundation to keep learning. Not every experiment becomes a finished product. I’m learning when to keep improving an idea, and when to move on to the next one.</p><div className="about-facts"><span><Briefcase size={17} /> Open to internships</span><span><Code size={17} /> Python + ML</span><span><Sparkle size={17} /> AI-assisted building</span></div></Reveal><Contributions /></div></MotionSection>
        <MotionSection id="journey" className="section-pad section-block"><SectionHeading title="What I’m learning">From Python fundamentals to models, apps, and deployment.</SectionHeading><LearningJourney /></MotionSection>
        <MotionSection id="skills" className="section-pad section-block"><SectionHeading title="Tools I use">The languages, libraries and AI workflows I build with.</SectionHeading><div className="skills-grid">{skills.map(([name, desc], i) => <Reveal key={name} delay={i * 0.045} variant="slide"><article className="skill-card surface"><span className="skill-index">0{i + 1}</span><strong>{name}</strong><span>{desc}</span></article></Reveal>)}</div></MotionSection>
        <MotionSection id="contact" className="section-pad section-block"><div className="surface contact-card"><Reveal variant="panel"><SectionTitle>Let’s build something.</SectionTitle><span className="contact-section-label">Get in touch</span><p>I’m open to internships and collaborations. Email me or connect on LinkedIn.</p></Reveal><Reveal className="contact-actions" sequence><MotionLink className="contact-email" href={`mailto:${email}`}>{email}</MotionLink><MotionButton className="button button-primary" data-sound type="button" onClick={copyEmail}><CopyLabel copied={copied}>{copied ? "Email copied" : "Copy email"} {copied ? <Check size={17} /> : <PaperPlaneTilt size={17} />}</CopyLabel></MotionButton><MotionLink className="button button-secondary" data-sound href={linkedin} target="_blank" rel="noreferrer"><LinkedinLogo size={17} /> LinkedIn</MotionLink><MotionLink className="button button-secondary" data-sound href="https://github.com/SohailKhan0525" target="_blank" rel="noreferrer"><GithubLogo size={17} /> GitHub</MotionLink></Reveal></div><Reveal className="composer-wrap" variant="panel"><ContactComposer email={email} /></Reveal></MotionSection>
      </main>

      <LiveStats />

      </div>
      <UnderpageFooter linkedin={linkedin} />
    </div>
  );
}
