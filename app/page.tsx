"use client";

import { gsap, useGSAP } from "./gsap";
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import LiveStats from "./LiveStats";
import ProjectDisclosures from "./ProjectDisclosures";
import DataInstrument from "./DataInstrument";
import ProjectExplorer from "./ProjectExplorer";
import LearningJourney from "./LearningJourney";
import PortfolioHeader from "./PortfolioHeader";
import Meadow from "./Meadow";
import PixelIllustration from "./PixelIllustration";
import RobotHead from "./RobotHead";
import RobotVoice from "./RobotVoice";
import ContactComposer from "./ContactComposer";
import { contactEmail } from "./contact";
import UnderpageFooter from "./UnderpageFooter";
import { scrollToPortfolioSection } from "./portfolio-scroll";
import { usePortfolioMotion } from "./MotionPreferences";
import { AnimatedMetric, CopyLabel, HeadingWords, MotionButton, MotionLink, MotionSection, Reveal, SectionHeading, SectionTitle } from "./MotionElements";
import { ArrowDown, ArrowUpRight, Check, Code, GithubLogo, LinkedinLogo, Sparkle, Brain, Copy, TerminalWindow, ChartBar, GridFour, Browser, GitBranch, BracketsAngle, TreeStructure } from "@phosphor-icons/react";

type Contribution = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const projects = [
  ["01", "House Price Prediction", "Regression", "Predicting house prices with Python and a practical ML workflow.", ["Python", "pandas", "NumPy", "scikit-learn"], "https://housepriceprediction-rqo8ykwgldxbpemwl6kvok.streamlit.app/", "https://github.com/SohailKhan0525/HousePricePrediction"],
  ["02", "Global Earthquake Prediction", "Classification", "An applied classification project exploring earthquake prediction.", ["Python", "pandas", "NumPy", "scikit-learn"], "https://github.com/SohailKhan0525/Global-Earthquake-Prediction", "https://github.com/SohailKhan0525/Global-Earthquake-Prediction"],
  ["03", "Heart Disease Prediction", "Logistic regression", "A Streamlit app turning a classification model into an interactive experience.", ["Python", "scikit-learn", "Streamlit"], "https://heartdiseaseml-4zrcurmudxpfxbwygcuyytm.streamlit.app/", "https://github.com/SohailKhan0525/HeartDiseaseML"],
  ["04", "Student Management", "Python app", "A practical student management application with a hosted interface.", ["Python", "Streamlit"], "https://studentmanagementproject-ulj54ytmcyj55upzakbzhn.streamlit.app/", "https://github.com/SohailKhan0525/StudentManagementProject"],
  ["05", "Student Pass / Fail Predictor", "Classification", "A small interactive application for predicting student outcomes.", ["Python", "scikit-learn", "Streamlit"], "https://studentfailpasspredictor-hjymwbpsp4bksec9ycb2xz.streamlit.app/", "https://github.com/SohailKhan0525/StudentFailPassPredictor"],
  ["06", "Bank Management", "Python app", "A practical project focused on application logic and Python fundamentals.", ["Python", "Streamlit"], "https://bankmanagementproject-brt9pt282uavy8ddzzy7ql.streamlit.app/", "https://github.com/SohailKhan0525/BankManagementProject"],
  ["07", "File Handling", "Python CLI", "A focused project for everyday file operations and application code.", ["Python", "OOP", "pathlib", "JSON"], "https://github.com/SohailKhan0525/File_Handling_Project", "https://github.com/SohailKhan0525/File_Handling_Project"],
] as const;

const toolIcons = [TerminalWindow, Brain, ChartBar, GridFour, Browser, GitBranch, BracketsAngle, Sparkle, TreeStructure];
const skills = [["Python", "Primary language"], ["scikit-learn", "ML workflows"], ["pandas", "Data analysis"], ["NumPy", "Numerical computing"], ["Streamlit", "Interactive apps"], ["Git / GitHub", "Version control"], ["HTML / CSS / JS", "Web foundations"], ["AI tools & agents", "Research, design & development"], ["AI workflows", "Prompting, review & iteration"]];

const aiEra = [
  {
    id: "agentx",
    name: "AgentX Code",
    tag: "Open-source CLI",
    status: "Actively improving",
    blurb: "I renamed AI AgentX CLI to AgentX Code. The original command-line tool passed 26,000 downloads on npm. I’m still working on it.",
    why: "I use coding agents to try changes, then test how they feel in the terminal. The project is open source.",
    stack: ["Node.js", "npm", "CLI tooling"],
  },
  {
    id: "loopproof",
    name: "LoopProof",
    tag: "SaaS product",
    status: "Abandoned",
    blurb: "I wanted solo founders to collect and publish testimonials, then turn approved feedback into draft social posts with AI.",
    why: "I shaped the spec and explored the build with AI coding agents. I’ve decided to move on and leave room for new ideas. The work stays here as part of my learning.",
    stack: ["Next.js", "Appwrite", "Cloudflare Pages", "Gemini API", "Clerk"],
  },
  {
    id: "qofeno",
    name: "Qofeno Labs",
    tag: "Web tools platform",
    status: "Abandoned",
    blurb: "I planned a home for 1,000+ web tools. Simple jobs would run in serverless functions, with containers handling PDFs, images and media.",
    why: "I explored the architecture with AI and got about 85% of the way through the build before deciding to move on.",
    stack: ["React", "Vite", "Appwrite", "Azure Container Apps", "Cloudflare"],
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
  const [history, setHistory] = useState<string[]>(["$ whoami", "Mohd Zaheer Uddin", "CSIT undergraduate", "I build apps with Python, machine learning and AI."]);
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

  // The changing hint is decorative. It never writes into the visitor’s command.
  useGSAP(() => {
    const root = terminalRef.current;
    const field = root?.querySelector<HTMLInputElement>(".terminal-input");
    if (!root || !field || !ready || input) return;
    const examples = ["projects", "skills", "about", "help", "ai"];
    const timeline = gsap.timeline({
      repeat: -1,
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
    });
    for (const word of examples) {
      const letters = { count: 0 };
      timeline.to(letters, { count: word.length, duration: .65, ease: "none", onUpdate: () => {
        if (document.activeElement !== field) field.placeholder = "Try “" + word.slice(0, Math.round(letters.count)) + "”";
      } }).to({}, { duration: 3 });
    }
    const focus = () => { timeline.pause(); field.placeholder = "Type a command…"; };
    const blur = () => { if (timeline.scrollTrigger?.isActive) timeline.resume(); };
    if (document.activeElement === field) focus();
    field.addEventListener("focus", focus);
    field.addEventListener("blur", blur);
    return () => {
      field.removeEventListener("focus", focus);
      field.removeEventListener("blur", blur);
      field.placeholder = "Type a command…";
    };
  }, { scope: terminalRef, dependencies: [ready, Boolean(input)], revertOnUpdate: true });

  const output = (cmd: string) => cmd === "help"
    ? ["help      show commands", "about     current focus", "projects  selected work", "ai        AI projects and their current status", "skills    current toolkit", "contact   jump to contact", "clear     clear terminal"]
    : cmd === "about" || cmd === "whoami"
      ? ["Mohd Zaheer Uddin", "CSIT undergraduate", "I build apps with Python, machine learning and AI."]
      : cmd === "projects" || cmd === "ls"
        ? projects.map(p => `${p[0]}  ${p[1]}`)
        : cmd === "ai"
          ? [...aiEra.map(a => `${a.name} — ${a.status}`), "scroll to \"Building with AI\" section for the full story"]
          : cmd === "skills"
          ? ["Python · scikit-learn · pandas · NumPy", "Streamlit · Git/GitHub · HTML/CSS/JS", "AI tools · coding agents · prompting & iteration"]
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
      <div className="terminal-top"><div className="terminal-top-left"><span aria-hidden="true" className="window-dots"><i/><i/><i/></span><span className="terminal-tab">zaheer@portfolio</span></div><span className="terminal-status"><i /> {ready ? "ready" : "booting"}</span></div>
      <div className="terminal-screen">
        <div className="terminal-boot" aria-live="polite">{bootLines >= 1 && <div><b>portfolio@zaheer</b>:~$ ./start.sh</div>}{bootLines >= 2 && <div><span>{ready ? "profile loaded. terminal ready." : "loading profile…"}</span></div>}</div>
        <div ref={historyRef} className="terminal-history" aria-live="polite" aria-label="Terminal output">{history.slice(-14).map((line, i) => <div key={`${line}-${i}`} className={`terminal-line ${line.startsWith("$ ") ? "terminal-command" : "terminal-output-line"}`}>{line}</div>)}</div>
        <form className="terminal-form" dir="ltr" onSubmit={submit}><span className="terminal-prompt" aria-hidden="true">$</span><input className="terminal-input" type="text" dir="ltr" value={input} onChange={e => setInput(e.target.value)} onKeyDown={key} disabled={!ready} placeholder={ready ? "Type a command…" : "booting…"} aria-label="Terminal command" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} /><MotionButton type="submit" className="terminal-submit" aria-label="Run command" disabled={!ready || !input.trim()}><ArrowUpRight size={18} aria-hidden="true" /></MotionButton></form>
        <div className="terminal-help"><span><kbd>↑↓</kbd> history / <kbd>Tab</kbd> complete / <kbd>Enter</kbd> run</span><div className="terminal-quick" role="group" aria-label="Quick terminal commands">{["help", "projects", "ai", "skills", "about"].map(cmd => <MotionButton key={cmd} type="button" className="terminal-chip" disabled={!ready} aria-label={`Run ${cmd} command`} onClick={() => runCommand(cmd)}>{cmd}</MotionButton>)}</div></div>
      </div>
      
    </div>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);
  const linkedin = "https://www.linkedin.com/in/mohd-zaheer-uddin-166b3b356/";

  const copyEmail = async () => {
    requestClickSound();
    try { await navigator.clipboard.writeText(contactEmail); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch { window.location.href = `mailto:${contactEmail}`; }
  };

  return (
    <div className="site-shell studio-site">
      <RobotVoice />
      <PortfolioHeader />
      <div className="portfolio-foreground">
      <a className="skip-link" href="#top">Skip to content</a><main id="top" tabIndex={-1}>
        <MotionSection id="intro" className="greeting">
          <Reveal><span className="availability"><i aria-hidden="true" />Open to internships</span></Reveal>
          <h1 aria-label="Hi, I’m Zaheer.">
            <PixelIllustration name="hello" />
            <PixelIllustration name="glint" />
            <span className="greeting-words"><HeadingWords>Hi, I’m</HeadingWords></span>{" "}
            <span aria-hidden="true" className="face-slot"><span className="face-entrance"><RobotHead /></span></span>{" "}
            <span className="greeting-words"><HeadingWords>Zaheer.</HeadingWords></span>
          </h1>
          <Reveal>
            <p className="greeting-bio">I’m a CSIT student building <strong><Code weight="bold"/> Python apps</strong> and <strong><Brain weight="duotone"/> ML models.</strong><br className="desktop-break" /> I use <strong><Sparkle weight="fill"/> AI</strong> from the first sketch to the last bug fix.</p>
          </Reveal>
          <Reveal className="greeting-actions" sequence>
            <MotionLink className="action action-ink" data-sound href="#work">See my work <ArrowDown weight="bold" /></MotionLink>
            <MotionButton className="action" type="button" onClick={copyEmail}>
              <CopyLabel copied={copied}><span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span> {copied ? <Check /> : <Copy />}</CopyLabel>
            </MotionButton>
          </Reveal>
        </MotionSection>

        <MotionSection id="desk" className="vista" aria-label="Interactive portfolio terminal">
          <Meadow />
          <Reveal className="shell-window" variant="panel"><Terminal /></Reveal>
        </MotionSection>

        <MotionSection id="process" className="section-pad">
          <Reveal className="process-story" sequence>
            <PixelIllustration name="house" />
            <SectionTitle>From data to an app.</SectionTitle>
            <p>How much might a house cost? I start with sales data, train a model and build a page where you can try it.</p>
            <MotionLink href={projects[0][5]} target="_blank" rel="noreferrer" className="story-link">Try the house price predictor <ArrowUpRight/></MotionLink>
          </Reveal>
          <DataInstrument />
        </MotionSection>

        <MotionSection id="work" className="section-pad section-block">
          <SectionHeading art={<PixelIllustration name="folder" />} title="Selected projects">Seven projects you can run or explore on GitHub.</SectionHeading>
          <ProjectExplorer projects={projects} />
        </MotionSection>
        <MotionSection id="ai-era" className="section-pad section-block ai-era">
          <SectionHeading art={<PixelIllustration name="chip" />} title="Building with AI">One tool I’m still improving and two ideas I’ve moved on from.</SectionHeading>
          <ProjectDisclosures items={aiEra} />
        </MotionSection>
        <MotionSection id="about" className="section-pad section-block">
          <div className="about-grid">
            <Reveal className="about-copy" sequence>
              <PixelIllustration name="cap" />
              <SectionTitle>About me</SectionTitle>
              <p>I’m Mohd Zaheer Uddin, a CSIT undergraduate. I like taking a question I can answer in Python and turning it into something someone else can try.</p>
              <p>I use AI to research ideas, sketch interfaces and write code. If two tools give me different answers, I change the prompt, compare the results and test the code myself.</p>
              <p>I’m learning when to keep refining a model, when to fix the interface and when to let an idea go.</p>
            </Reveal>
            <Contributions />
          </div>
        </MotionSection>
        <MotionSection id="journey" className="section-pad section-block">
          <SectionHeading art={<PixelIllustration name="sprout" />} title="What I’m learning">I started with Python. Now I’m learning what it takes to put an app in someone else’s hands.</SectionHeading>
          <LearningJourney />
        </MotionSection>
        <MotionSection id="skills" className="section-pad section-block">
          <SectionHeading title="Tools I use" />
          <div className="tool-shelf">
            {skills.map(([name, desc], i) => {
              const Icon = toolIcons[i];
              return <Reveal key={name} delay={(i % 3) * .05} variant="slide">
                <article><Icon weight="duotone" size={38} aria-hidden="true"/><div><h3>{name}</h3><p>{desc}</p></div></article>
              </Reveal>;
            })}
          </div>
        </MotionSection>
        <MotionSection id="contact" className="section-pad section-block">
          <Reveal className="send-note" sequence>
            <PixelIllustration name="letter" />
            <SectionTitle>Let’s talk.</SectionTitle>
            <p>I’m open to internships and collaborations.</p>
            <MotionLink className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}</MotionLink>
            <div className="social-actions">
              <MotionButton className="action action-ink" type="button" onClick={copyEmail}>
                <CopyLabel copied={copied}>{copied ? "Email copied" : "Copy email"} {copied ? <Check /> : <Copy />}</CopyLabel>
              </MotionButton>
              <MotionLink className="action" data-sound href={linkedin} target="_blank" rel="noreferrer"><LinkedinLogo /> LinkedIn</MotionLink>
              <MotionLink className="action" data-sound href="https://github.com/SohailKhan0525" target="_blank" rel="noreferrer"><GithubLogo /> GitHub</MotionLink>
            </div>
          </Reveal>
          <div className="vista"><Meadow /><Reveal className="note-window" variant="panel"><ContactComposer email={contactEmail} /></Reveal></div>
        </MotionSection>
      </main>

      <LiveStats />

      </div>
      <UnderpageFooter linkedin={linkedin} />
    </div>
  );
}
