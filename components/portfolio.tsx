"use client";

import Link from "next/link";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/content";
import Opening from "./opening";
import ProjectGallery from "./project-gallery";
import EngineeringNotebook from "./engineering-notebook";
import PRMark from "./pr-mark";
import SkillsLandscape from "./skills-landscape";
import { PortfolioMotionProvider, MotionControls, ScrollChoreography } from "./motion-settings";
import WoodlandCursor from "./woodland-cursor";

function Overview() {
  return <section className="section overview-section" id="overview" aria-labelledby="overview-title"><span id="about" className="anchor-target" />
    <div className="section-topline"><p className="mono overline">AN ENGINEER, ACROSS THE STACK</p><span className="mono section-context">PUNE, INDIA / SINCE 2024</span></div>
    <div className="overview-layout"><div><h2 id="overview-title" tabIndex={-1}>{profile.intro}</h2><div className="button-row"><a className="button button-silver" href="#work">View Work</a><a className="button button-outline" href={profile.resume} download><Download size={17} />Download Résumé</a></div></div><aside className="overview-aside"><span className="overview-rule" /><p>From the interface people use<br />to the systems they rely on.</p><p className="overview-small">React & Next.js.<br />Python & Django.<br />A little interaction engineering.</p><PRMark /></aside></div>
    <div className="overview-footnote mono"><span>FRONTEND ENGINEERING</span><span>BACKEND & WORKFLOWS</span><span>INTERACTIVE SYSTEMS</span></div>
  </section>;
}

function Work() {
  return <section id="work" className="section work-section" aria-labelledby="work-title"><div className="section-topline"><p className="mono overline">PERSONAL PROJECTS & PRODUCT ENGINEERING</p></div><div className="section-title-row section-title-centered"><h2 id="work-title">Selected <em>work.</em></h2><p>Interfaces, workflows and interactions.<br />Explore the thinking behind the build.</p></div><ProjectGallery /><div className="also-built"><span className="mono">ALSO BUILT</span><h3>Medi-Connect</h3><p>A MERN doctor appointment platform with scheduling, JWT authentication and role-based access.</p><span className="mono">MERN / AWS / CI/CD</span></div></section>;
}

function Experience() {
  return <section id="experience" className="section experience-section" aria-labelledby="experience-title"><div className="section-topline"><p className="mono overline">FIELD NOTES / MAY 2024 — PRESENT</p></div><div className="section-title-row section-title-centered"><h2 id="experience-title">Work <em>experience.</em></h2><p>Software Developer at Mirana Innovations.<br />A look inside the systems and experiences I build.</p></div><EngineeringNotebook /></section>;
}

function Skills() {
  return <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="section-topline"><p className="mono overline">SKILLS IN PRACTICE</p></div><div className="section-title-row section-title-centered"><h2 id="skills-title">The tools behind <em>the work.</em></h2><p>Every tool connects to something I’ve built.<br />Follow the evidence.</p></div><SkillsLandscape /><div className="foundations"><p className="mono">THE FOUNDATIONS</p><div><h3>M.Sc. Computer Science</h3><p>Makhanlal Chaturvedi National University</p><span className="mono">2022 — 2024</span></div><div><h3>B.Sc. Computer Application</h3><p>Rani Durgawati Vishwavidyalaya</p><span className="mono">2018 — 2021</span></div><div><h3>MERN Stack Certification</h3><p>Full Stack Web Development</p><span className="mono">GEEKSFORGEEKS</span></div></div></section>;
}

function AppliedAI() {
  const steps = [
    { label: "Natural-language request", detail: "A reader describes a subject, mood or reading goal." },
    { label: "Catalog search", detail: "Retrieve relevant records from the library’s actual catalog." },
    { label: "Grounded recommendations", detail: "Recommend catalog titles with references and availability context." },
    { label: "Evaluation", detail: "Check retrieval relevance, source grounding and unsupported recommendations." },
  ];
  return <section id="applied-ai" className="section ai-section" aria-labelledby="ai-title"><div className="section-topline"><p className="mono overline">APPLIED AI / ON THE DRAWING BOARD</p><span className="planned-badge mono">Planned</span></div><div className="ai-heading"><h2 id="ai-title">Blurb Books<br /><em>AI Library Assistant.</em></h2><p>A considered next step for book discovery.<br />Designed to recommend from the catalog,<br />with the evidence to explain why.</p></div><ol className="ai-flow">{steps.map(step => <li key={step.label}><span className="ai-connector" aria-hidden="true" /><h3>{step.label}</h3><p>{step.detail}</p></li>)}</ol><p className="ai-disclosure">Planned concept, not a shipped feature. The assistant, retrieval pipeline and evaluation suite have not been implemented.</p></section>;
}

function Contact() {
  return <footer id="contact" className="contact-footer"><div className="section contact-intro"><div className="section-topline"><p className="mono overline">FROM AN IDEA TO SOMETHING REAL</p></div><div className="section-title-row section-title-centered"><h2>Let’s build<br /><em>something useful.</em></h2><p>A thoughtful interface. A reliable system.<br />Or the next thing you’ve been wanting to make.</p><a className="button button-silver contact-cta" href={`mailto:${profile.email}`}><Mail size={18} />Get in touch</a><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a></div><div className="contact-direct-links"><a href={`mailto:${profile.email}`}><Mail size={17} />Email</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a><a href={profile.resume} download><Download size={17} />Résumé</a></div></div><div className="name-signature"><div className="wordmark-hairlines" aria-hidden="true" /><p className="signature-name">PRAGYA RAI</p><div className="signature-meta mono"><span>PUNE, INDIA</span><span>THOUGHTFUL ON THE SURFACE. ENGINEERED UNDERNEATH.</span><a href="#home">BACK TO TOP</a><span>© {new Date().getFullYear()} PRAGYA RAI</span></div></div></footer>;
}

export default function Portfolio() {
  return <PortfolioMotionProvider><MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict><a className="skip-link" href="#main">Skip opening and go to content</a><MotionControls /><WoodlandCursor /><ScrollChoreography /><Opening /><main id="main" tabIndex={-1}><Overview /><Experience /><Work /><Skills /><AppliedAI /></main><Contact /></LazyMotion></MotionConfig></PortfolioMotionProvider>;
}
