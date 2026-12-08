"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LazyMotion, domAnimation, m, MotionConfig, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Award, CalendarDays, Check, Copy, Download, Github, GraduationCap, Linkedin, Mail, MapPin, Plus } from "lucide-react";
import { profile, projects, skillGroups } from "@/lib/content";

const navigation = [{ id: "about", label: "About" }, { id: "work", label: "Work" }, { id: "experience", label: "Experience" }, { id: "contact", label: "Contact" }];

function Navigation() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-20% 0px -45% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
    const reset = () => { if (window.scrollY < 200) setActive(""); };
    window.addEventListener("scroll", reset, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", reset); };
  }, []);
  return <nav className="floating-nav" aria-label="Main navigation">
    <a href="#home" className="nav-name" aria-label="Pragya Rai, back to top">Pragya Rai<span className="nav-mark" aria-hidden="true">®</span></a>
    <div className="nav-links">{navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} className={active === item.id ? "active" : ""}>{item.label}</a>)}</div>
  </nav>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <m.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>{children}</m.div>;
}

function Monogram({ small = false }: { small?: boolean }) {
  return <div className={`monogram ${small ? "monogram-small" : ""}`} role="img" aria-label="Pragya Rai PR monogram">
    <span className="monogram-corner" aria-hidden="true">PR / DEVELOPER</span>
    <span className="monogram-letters" aria-hidden="true"><span>P</span><span>R</span></span>
    <span className="monogram-bottom" aria-hidden="true">A little design. A lot of code.</span>
  </div>;
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const leftX = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -150]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 150]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -32]);
  const tiltX = useSpring(0, { stiffness: 110, damping: 22 });
  const tiltY = useSpring(0, { stiffness: 110, damping: 22 });
  return <header id="home" className="hero" ref={ref}>
    <div className="hero-topline"><span>FULL STACK DEVELOPER</span><span className="hero-location"><MapPin size={13} /> PUNE, INDIA</span></div>
    <div className="hero-composition">
      <h1 className="hero-name"><span className="sr-only">Pragya Rai — Full Stack Developer</span>
        <m.span className="first-name" style={{ x: leftX }} aria-hidden="true">Pragya</m.span>
        <m.span className="last-name" style={{ x: rightX }} aria-hidden="true">Rai<span className="name-period">.</span></m.span>
      </h1>
      <m.div className="hero-portrait-wrap" style={{ y: cardY, rotateY: scrollRotate }}>
        <m.div className="hero-portrait" style={{ rotateX: tiltX, rotateY: tiltY }} onPointerMove={event => {
          if (reduced || event.pointerType !== "mouse") return;
          const box = event.currentTarget.getBoundingClientRect();
          tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 22);
          tiltX.set(-((event.clientY - box.top) / box.height - 0.5) * 18);
        }} onPointerLeave={() => { tiltX.set(0); tiltY.set(0); }}>
          <Monogram />
          <span className="hello-sticker" aria-hidden="true">Hi<span>!</span></span>
        </m.div>
      </m.div>
      <m.p className="hero-left-caption" style={{ x: leftX }}>Thoughtful interfaces.<br /><span>Reliable systems.</span></m.p>
      <m.p className="hero-right-caption" style={{ x: rightX }}>I turn ideas into<br />things you can use.</m.p>
    </div>
    <div className="hero-bottom"><a href="#work" className="text-link">Explore selected work <ArrowDown size={17} /></a><span className="hero-note">From interface to infrastructure.</span><span className="hero-year">PORTFOLIO — 2026</span></div>
  </header>;
}

function About() {
  return <section id="about" className="section about-section">
    <Reveal><p className="eyebrow">A little about me</p><div className="section-heading-row"><h2>Built with curiosity.<br /><span className="muted">Backed by code.</span></h2><span className="section-aside">THE PERSON BEHIND THE PIXELS</span></div></Reveal>
    <div className="about-grid">
      <Reveal className="about-copy"><p className="body-large">I’m Pragya, a full stack developer who cares as much about how an application feels as how it works.</p><p>I build scalable, responsive applications and RESTful APIs, moving comfortably from a Figma design to a React interface, and from a business requirement to a Django backend.</p><p>At Mirana Innovations, I work across e-commerce, enterprise workflows and interactive browser games. I like turning complex problems into things that feel simple to use.</p><a className="text-link" href={profile.resume} download><Download size={17} /> A closer look at my résumé</a></Reveal>
      <Reveal className="about-monogram"><Monogram small /><span className="about-card-caption">DESIGN MINDED. DETAIL DRIVEN.</span></Reveal>
    </div>
    <Reveal className="stats"><div><strong>2+</strong><span>YEARS OF<br />EXPERIENCE</span></div><div><strong>20–25<span>%</span></strong><span>FASTER<br />PAGE LOADS</span></div><div><strong>40<span>%</span></strong><span>FEWER<br />RE-RENDERS</span></div><p>Small details.<br />Measurable differences.</p></Reveal>
  </section>;
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 5, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 70, 0]);
  return <article ref={ref} className={`project-card project-${index}`} style={{ "--stack-index": index } as CSSProperties} aria-labelledby={`project-${index}-title`}>
    <div className="project-card-top"><span>{project.category}</span><span>DESIGN & DEVELOPMENT</span></div>
    <div className="project-layout">
      <div className="project-copy"><p className="eyebrow">Featured project</p><h3 id={`project-${index}-title`}>{project.name}</h3><p className="project-tagline">{project.description}</p><p className="project-detail">{project.detail}</p><ul className="project-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.live} target="_blank" rel="noopener noreferrer" className="button" aria-label={`Visit ${project.name} live website (opens in a new tab)`}>Live website <ArrowUpRight size={17} /></a><a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${project.name} source on GitHub (opens in a new tab)`}><Github size={17} /> GitHub</a></div></div>
      <m.div className="project-visual" style={{ rotate, y }}>
        <div className="project-back-sheet back-sheet-one" aria-hidden="true" /><div className="project-back-sheet back-sheet-two" aria-hidden="true" />
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-screenshot" aria-label={`Explore ${project.name} (opens in a new tab)`}><div className="browser-chrome" aria-hidden="true"><span /><span /><span /><p>{new URL(project.live).hostname}</p><ArrowUpRight size={11} /></div><div className="screenshot-crop"><Image src={project.image} alt={project.imageAlt} width={1366} height={780} sizes="(max-width: 760px) 90vw, 60vw" /></div><span className="screenshot-visit">Explore the project <ArrowUpRight size={17} /></span></a>
        <span className="project-image-caption">{project.imageNote} <span>MADE BY PRAGYA</span></span>
      </m.div>
    </div>
  </article>;
}

function Work() {
  return <section id="work" className="section work-section"><Reveal className="work-heading"><div><p className="eyebrow">Ideas, made real</p><h2>Selected work<span className="lavender">.</span></h2></div><p>A few things I’ve enjoyed building.<br />Made to work. Designed to feel right.</p></Reveal><div className="project-stack">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
    <Reveal className="additional-project"><span className="additional-icon"><Plus size={26} strokeWidth={1.2} /></span><div><p className="eyebrow">Also built</p><h3>Medi-Connect</h3></div><p>A doctor appointment platform with real-time scheduling, JWT authentication and role-based access for patients and doctors.</p><div className="additional-stack"><span>MERN STACK</span><span>AWS · CI/CD</span></div></Reveal>
  </section>;
}

function Experience() {
  return <section id="experience" className="section experience-section"><Reveal><p className="eyebrow">Learning by building</p><h2>Experience<span className="lavender">.</span></h2></Reveal><Reveal className="experience-grid"><div className="company"><div className="company-logo" aria-hidden="true">M</div><div><h3>Mirana Innovations</h3><p>Software Developer</p><span><CalendarDays size={15} /> May 2024 — Present</span><span><MapPin size={15} /> Pune, India</span></div></div><div className="experience-details"><p className="experience-intro">From customer-facing experiences to the systems behind them.</p><ul><li>Turned Figma designs into responsive, production-ready React and Next.js e-commerce interfaces.</li><li>Migrated application modules to Next.js, improving page-load performance by <strong>20–25%</strong> and strengthening SEO readiness.</li><li>Built a full stack factory-management workflow with Django REST and PostgreSQL, reducing manual scheduling effort by approximately <strong>30%</strong>.</li><li>Developed <strong>4+ interactive games</strong> with Phaser.js for a smart-toy application, contributing to approximately <strong>20% higher engagement</strong>.</li><li>Collaborated with enterprise clients including Mahindra, and contributed to code reviews, Agile delivery and technical documentation.</li></ul></div></Reveal></section>;
}

function SkillsEducation() {
  return <section id="skills" className="section skills-section"><Reveal><p className="eyebrow">The toolkit & the foundations</p><h2>Always building.<br /><span className="muted">Always learning.</span></h2></Reveal><div className="skills-education-grid"><Reveal className="skill-groups"><h3>Skills</h3>{skillGroups.map(group => <div className="skill-group" key={group.label}><p>{group.label}</p><div className="skill-pills">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</Reveal><Reveal className="education"><h3>Education & certifications</h3><div className="education-item"><GraduationCap size={24} strokeWidth={1.3} /><div><h4>Master of Computer Science</h4><p>Makhanlal Chaturvedi National University</p><span>2022 — 2024</span></div></div><div className="education-item"><GraduationCap size={24} strokeWidth={1.3} /><div><h4>B.Sc. Computer Application</h4><p>Rani Durgawati Vishwavidyalaya</p><span>2018 — 2021</span></div></div><div className="education-item"><Award size={24} strokeWidth={1.3} /><div><h4>Full Stack Web Development</h4><p>MERN Stack · GeeksforGeeks</p><span>Certification</span></div></div></Reveal></div></section>;
}

// Repeating paths keep the wave motion seamless across the full viewport.
function signatureWave(amplitude: number, phase: number) {
  return Array.from({ length: 181 }, (_, index) => {
    const x = -1800 + index * 30;
    const angle = x / 1800 * Math.PI * 2;
    const y = 200 + Math.sin(angle + phase) * amplitude + Math.sin(angle * 2 + phase) * 12;
    return `${index === 0 ? "M" : "L"}${x},${y.toFixed(2)}`;
  }).join(" ");
}

const signatureWaves = [signatureWave(68, 0), signatureWave(90, 2.1), signatureWave(55, 4.2)];

function NameSignature() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05 });
  return <div ref={ref} className={`name-signature${inView ? " is-visible" : ""}`}>
    <nav className="signature-links" aria-label="Footer links">
      <a href={profile.github} target="_blank" rel="noopener noreferrer">[GITHUB]</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">[LINKEDIN]</a>
      <a href={`mailto:${profile.email}`}>[LET’S TALK]</a>
    </nav>
    <div className="signature-stage">
      <svg className="signature-waves" viewBox="0 0 1800 400" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
        {signatureWaves.map((path, index) => <g className={`signature-wave signature-wave-${index}`} key={index}><path d={path} vectorEffect="non-scaling-stroke" /></g>)}
      </svg>
      <p className="signature-name" aria-label="Pragya Rai">PRAGYA RAI</p>
    </div>
    <div className="signature-meta">
      <span>PUNE, INDIA · UTC +05:30</span>
      <span>DESIGNING WITH CODE</span>
      <span>© {new Date().getFullYear()} PRAGYA RAI<br />ALL RIGHTS RESERVED</span>
    </div>
  </div>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyError, setCopyError] = useState(false);
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true); setCopyError(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch { setCopyError(true); }
  }
  return <footer id="contact"><div className="section contact-section"><Reveal><p className="eyebrow">Have something in mind?</p><h2>Let’s work<br className="contact-break" /> together<span className="lavender">.</span></h2></Reveal><Reveal className="contact-grid"><div className="contact-copy"><p>Have a project in mind or looking for a developer to join your team? I’d love to build something great with you.</p><a href={profile.resume} download className="button resume-button"><Download size={19} /> Download résumé <span className="file-type">DOCX</span></a></div><div className="contact-links"><div className="email-row"><a href={`mailto:${profile.email}`}><Mail size={21} strokeWidth={1.4} /><span>{profile.email}</span></a><button onClick={copyEmail} className="copy-button" aria-label={copied ? "Email copied" : "Copy email address"} title={copied ? "Copied" : "Copy email"}>{copied ? <Check size={16} /> : <Copy size={16} />}</button></div><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={21} strokeWidth={1.4} /><span>GitHub</span><ArrowUpRight size={17} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={21} strokeWidth={1.4} /><span>LinkedIn</span><ArrowUpRight size={17} /></a><span className="copy-status" role="status">{copied ? "Email copied to clipboard." : copyError ? "Please select the email address to copy it." : ""}</span></div></Reveal></div><NameSignature /></footer>;
}

export default function Portfolio() {
  return <MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict><a href="#main" className="skip-link">Skip to content</a><Navigation /><Hero /><main id="main"><About /><Work /><Experience /><SkillsEducation /></main><Contact /></LazyMotion></MotionConfig>;
}
