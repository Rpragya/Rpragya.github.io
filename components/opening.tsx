"use client";

import Image from "next/image";
import { m, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, BriefcaseBusiness, Cpu, House, Layers3, Mail, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";
import PRMark from "./pr-mark";
import GardenAtmosphere from "./garden-atmosphere";
import { usePortfolioMotion } from "./motion-settings";

const links = [
  { id: "home", label: "Home", Icon: House }, { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "work", label: "Work", Icon: Layers3 }, { id: "skills", label: "Skills", Icon: Cpu },
  { id: "applied-ai", label: "AI Lab", Icon: Sparkles }, { id: "contact", label: "Contact", Icon: Mail },
];

export default function Opening() {
  const ref = useRef<HTMLElement>(null);
  const { reduced, ambientEnabled } = usePortfolioMotion();
  const sceneInView = useInView(ref);
  const [active, setActive] = useState("home");
  const [entered, setEntered] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const nameScale = useTransform(progress, [0, .62], [1, reduced ? 1 : .18]);
  const nameY = useTransform(progress, [0, .62], [0, reduced ? 0 : -145]);
  const nameOpacity = useTransform(progress, [0, .3, .6], [1, 1, reduced ? 1 : 0]);
  const logoRotate = useTransform(progress, [0, .62], [0, reduced ? 0 : 65]);
  const uiScale = useTransform(progress, [0, .7], [reduced ? 1 : .76, 1]);
  const uiY = useTransform(progress, [0, .7], [reduced ? 0 : 70, 0]);
  const uiOpacity = useTransform(progress, [0, .35, .72], [reduced ? 1 : .09, reduced ? 1 : .2, 1]);
  const uiFilter = useTransform(progress, [0, .68], [reduced ? "blur(0px)" : "blur(7px)", "blur(0px)"]);
  const backgroundScale = useTransform(progress, [0, 1], [1.16, reduced ? 1.16 : 1]);
  const backgroundY = useTransform(progress, [0, 1], [0, reduced ? 0 : 50]);
  useMotionValueEvent(scrollYProgress, "change", value => setEntered(value > .6));
  useEffect(() => {
    setHydrated(true);
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }); }, { rootMargin: "-10% 0px -50% 0px", threshold: 0 });
    links.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const enter = (event: KeyboardEvent) => {
      if (event.key === "Enter" && !event.ctrlKey && !event.altKey && event.target === document.body && window.scrollY < window.innerHeight * .7) {
        event.preventDefault(); document.getElementById(reduced ? "landing-title" : "landing")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
      }
    };
    window.addEventListener("keydown", enter);
    return () => { observer.disconnect(); window.removeEventListener("keydown", enter); };
  }, [reduced]);

  return <>
    <nav className="floating-dock" aria-label="Main navigation"><a className="dock-brand" href="#home" aria-label="Pragya Rai, back to top"><PRMark /></a><div className="dock-links">{links.map(({ id, label, Icon }) => <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? "location" : undefined}><span className="dock-icon"><Icon size={18} strokeWidth={1.35} /></span><span className="dock-label">{label}</span></a>)}</div></nav>
    <header id="home" className="opening opening-journey" ref={ref}>
      <span id="landing" className="landing-scroll-target" />
      <div className="opening-stage">
        <m.div className="hero-landscape" style={{ y: backgroundY, scale: backgroundScale }} aria-hidden="true"><Image src="/images/moonlit-garden.webp" alt="" fill sizes="100vw" preload /><div className="hero-vignette" /></m.div>
        <GardenAtmosphere active={sceneInView && ambientEnabled} />
        <div className="opening-top"><a href="#home" className="opening-signature"><PRMark /><span>Pragya Rai</span></a><span className="mono">SOFTWARE ENGINEER · PUNE, INDIA</span></div>
        <div className="ambient-ui ambient-ui-left" aria-hidden="true"><span className="mono">INTERFACES / SYSTEMS / PLAY</span><div><i /><i /><i /></div><span>Thoughtfully connected.</span></div><div className="ambient-ui ambient-ui-right" aria-hidden="true"><PRMark /><span className="mono">DESIGNED TO FEEL.<br />ENGINEERED TO WORK.</span></div>
        <m.div className="opening-title" style={{ scale: uiScale, y: uiY, opacity: uiOpacity, filter: uiFilter }} inert={!entered && !reduced && hydrated} aria-hidden={!entered && !reduced && hydrated}>
          <a className="hero-capsule" href="#work"><span className="capsule-dot" aria-hidden="true" />SELECTED WORK<span className="capsule-divider" />Interfaces. Systems. Play.</a>
          <h2 className="opening-statement" id="landing-title" tabIndex={-1}><span>Built with <span className="silver-text">intent.</span></span><em>Engineered with care.</em></h2>
          <p className="opening-caption">Hello, I’m <strong>Pragya Rai</strong>, a Software Engineer.<br />I turn complex workflows into thoughtful digital experiences.</p>
          <div className="hero-actions"><a className="button button-glass" href="#overview">Explore portfolio <ArrowDown size={16} /></a><a className="hero-contact-link" href="#contact">Let’s connect</a></div>
        </m.div>
        <m.div className="entrance-name-scene" style={{ scale: nameScale, y: nameY, opacity: nameOpacity }} inert={entered && !reduced} aria-hidden={entered && !reduced}>
          <m.div className="entrance-mark" style={{ rotateY: logoRotate }}><PRMark /></m.div>
          <p className="entrance-role mono">SOFTWARE ENGINEER / PUNE, INDIA</p>
          <h1 className="entrance-name" aria-label="Pragya Rai">{Array.from("PRAGYA RAI").map((letter, index) => <span className="intro-name-letter" key={index} style={{ "--letter-index": index } as CSSProperties} aria-hidden="true">{letter === " " ? "\u00a0" : letter}</span>)}</h1>
          <p className="entrance-note"><em>A little curiosity. A world of possibilities.</em></p>
          <a className="entrance-enter" href={reduced ? "#landing-title" : "#landing"}>Scroll to step inside <ArrowDown className="ambient-loop" size={17} /></a>
        </m.div>
        <div className="opening-bottom mono"><span>THOUGHTFUL ON THE SURFACE. ENGINEERED UNDERNEATH.</span><span>SCROLL TO EXPLORE</span></div>
      </div>
    </header>
    <noscript><style>{`.opening-journey{height:auto!important}.opening-stage{height:auto!important;position:relative!important;display:flex;flex-direction:column}.entrance-name-scene,.opening-title{position:relative!important;opacity:1!important;transform:none!important;filter:none!important;min-height:100vh}.landing-scroll-target{top:0!important}`}</style></noscript>
  </>;
}
