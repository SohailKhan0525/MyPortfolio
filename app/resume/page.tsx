"use client";

import Link from "next/link";
import { contactEmail } from "../contact";
import ReaderArt from "../ReaderArt";
import { ArrowLeft, ArrowUpRight, Printer } from "@phosphor-icons/react";

const projects = [
  ["House Price Prediction", "Regression", "Python, pandas, NumPy, scikit learn"],
  ["Global Earthquake Prediction", "Classification", "Python, pandas, NumPy, scikit learn"],
  ["Heart Disease Prediction", "Logistic regression", "Python, scikit learn, Streamlit"],
  ["Student Management", "Python app", "Python, Streamlit"],
  ["Student Pass / Fail Predictor", "Classification", "Python, scikit learn, Streamlit"],
  ["Bank Management", "Python app", "Python, Streamlit"],
  ["File Handling", "Python CLI", "Python, OOP, pathlib, JSON"],
];

export default function ResumePage() {
  return (
    <main className="resume-shell reader" data-reader="resume">
      <div className="resume-top">
        <Link href="/" className="text-button"><ArrowLeft size={22} aria-hidden="true" /> Back to portfolio</Link>
        <div className="resume-heading">
          <h1>Mohd Zaheer Uddin</h1>
          <p>CSIT undergraduate · AI&#8209;assisted development, Python &amp; Machine Learning</p>
        </div>
        <ReaderArt page="resume" />
        <div className="resume-actions">
          <button className="button button-secondary" onClick={() => window.print()}><Printer size={22} aria-hidden="true" /> Print</button>
          <Link className="button button-primary" href="https://github.com/SohailKhan0525" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={22} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="resume-sheet">
        <section className="resume-section"><h2>Profile</h2><div><p>CSIT undergraduate using AI tools and coding agents across research, design and software development, with a foundation in Python, machine learning, data analysis and web development. Confident with prompting, evaluating outputs and iterating on AI-assisted work.</p><p className="resume-intro-secondary">Currently seeking internship opportunities to learn from real engineering teams, contribute to useful projects, and strengthen ML fundamentals.</p></div></section>
        <section className="resume-section"><h2>Projects</h2><div className="resume-list">{projects.map(([name, type, stack]) => <article className="resume-item" key={name}><h3>{name}</h3><p className="resume-meta">{type} · {stack}</p></article>)}</div></section>
        <section className="resume-section"><h2>AI projects</h2><div className="resume-list"><article className="resume-item"><h3>AgentX Code</h3><p>Previously AI AgentX CLI. Open-source npm tool; actively improving. The earlier CLI reached 26,000+ downloads.</p></article><article className="resume-item"><h3>LoopProof &amp; Qofeno Labs</h3><p>Abandoned experiments in testimonials and web tools. Preserved as part of my learning while I explore new ideas.</p></article></div></section>
        <section className="resume-section"><h2>Skills</h2><div className="resume-skills">{["Python", "scikit learn", "pandas", "NumPy", "Streamlit", "Git / GitHub", "HTML / CSS / JavaScript", "Next.js", "AI tools & coding agents", "Prompting & iteration"].map((skill) => <span key={skill}>{skill}</span>)}</div></section>
        <section className="resume-section"><h2>Learning</h2><div className="resume-list"><article className="resume-item"><h3>Python foundations</h3><p>OOP, file handling, JSON, pathlib.</p></article><article className="resume-item"><h3>Data stack</h3><p>pandas and NumPy for analysis and numerical work.</p></article><article className="resume-item"><h3>Machine learning</h3><p>Regression, classification, and scikit learn workflows.</p></article></div></section>
        <section className="resume-section">
          <h2>Links</h2>
          <div className="resume-list resume-links">
            <p>GitHub: <a href="https://github.com/SohailKhan0525" target="_blank" rel="noreferrer">github.com/SohailKhan0525</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/mohd-zaheer-uddin-166b3b356/" target="_blank" rel="noreferrer">linkedin.com/in/mohd-zaheer-uddin-166b3b356/</a></p>
            <p>Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
          </div>
        </section>
      </div>
    </main>
  );
}
