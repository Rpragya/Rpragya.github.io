"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, BriefcaseBusiness, Cpu, House, Layers3, Mail, Sparkles } from "lucide-react";
import PRMark from "./pr-mark";

const links = [
  { id: "home", label: "Home", Icon: House },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "work", label: "Work", Icon: Layers3 },
  { id: "skills", label: "Skills", Icon: Cpu },
  { id: "applied-ai", label: "AI Lab", Icon: Sparkles },
  { id: "contact", label: "Contact", Icon: Mail },
];

export default function Opening() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, .8], [0, reduce ? 0 : -145]);
  const titleOpacity = useTransform(scrollYProgress, [0, .25, .85], [1, 1, reduce ? 1 : 0]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-10% 0px -50% 0px", threshold: 0 });
    links.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const enter = (event: KeyboardEvent) => {
      if (event.key === "Enter" && !event.ctrlKey && !event.altKey && event.target === document.body && window.scrollY < window.innerHeight * .5) {
        event.preventDefault();
        document.getElementById("overview")?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
        document.getElementById("overview-title")?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", enter);
    return () => { observer.disconnect(); window.removeEventListener("keydown", enter); };
  }, [reduce]);

  return <>
    <nav className="floating-dock" aria-label="Main navigation"><a className="dock-brand" href="#home" aria-label="Pragya Rai, back to top"><PRMark /></a><div className="dock-links">{links.map(({ id, label, Icon }) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}><span className="dock-icon"><Icon size={18} strokeWidth={1.35} /></span><span className="dock-label">{label}</span></a>)}</div></nav>
    <header id="home" className="opening" ref={ref}>
      <m.div className="hero-landscape" style={{ y: backgroundY }} aria-hidden="true"><Image src="/images/moonlit-garden.webp" alt="" fill sizes="100vw" preload /><div className="hero-vignette" /></m.div>
      <div className="opening-top"><a href="#home" className="opening-signature"><PRMark /><span>Pragya Rai</span></a><span className="mono">SOFTWARE ENGINEER · PUNE, INDIA</span></div>
      <m.div className="opening-title" style={{ y: titleY, opacity: titleOpacity }}>
        <a className="hero-capsule" href="#work"><span className="capsule-dot" aria-hidden="true" />SELECTED WORK<span className="capsule-divider" />Interfaces. Systems. Play.</a>
        <h1><span>Built with <span className="silver-text">intent.</span></span><em>Engineered with care.</em></h1>
        <p className="opening-caption">Hello, I’m <strong>Pragya Rai</strong>, a Software Engineer.<br />I turn complex workflows into thoughtful digital experiences.</p>
        <div className="hero-actions"><a className="button button-glass" href="#overview">Explore portfolio <ArrowDown size={16} /></a><a className="hero-contact-link" href="#contact">Let’s connect</a></div>
      </m.div>
      <div className="opening-bottom mono"><span>THOUGHTFUL ON THE SURFACE. ENGINEERED UNDERNEATH.</span><span>SCROLL TO EXPLORE</span></div>
    </header>
  </>;
}
