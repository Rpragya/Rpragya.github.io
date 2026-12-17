"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { easeInOut, m, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import TechConnections from "./tech-connections";
import { usePortfolioMotion } from "./motion-settings";
import { profile, skillGroups } from "@/lib/content";
import TechGlyph from "./tech-glyph";

const technologies = [
  { name: "React", href: "/work/gotravel/" }, { name: "Next.js", href: "/work/map/" },
  { name: "TypeScript", href: "/work/gotravel/" }, { name: "JavaScript", href: "/work/mirana-app/" },
  { name: "Python", href: "/work/map/" }, { name: "Django REST", href: "/work/map/" },
  { name: "PostgreSQL", href: "/work/map/" }, { name: "Phaser", href: "/work/mirana-app/" },
  { name: "WebView", href: "/work/mirana-app/" }, { name: "Git", href: "/#development-workflow" },
  { name: "Docker", href: "/#development-workflow" }, { name: "Postman", href: "/#development-workflow" },
  { name: "Tailwind CSS", href: "/#overview" }, { name: "Figma", href: "/#experience" },
  { name: "Framer Motion", href: `${profile.github}/Rpragya.github.io` }, { name: "Vite", href: "/work/blurb-books/" },
];
const columns = [
  { label: "FRONTEND & UI", names: ["React", "Next.js", "Tailwind CSS", "Figma", "Vite"] },
  { label: "LANGUAGES", names: ["TypeScript", "JavaScript", "Python"] },
  { label: "SYSTEMS & INTERACTION", names: ["Django REST", "PostgreSQL", "Phaser", "WebView"] },
  { label: "WORKFLOW & DELIVERY", names: ["Git", "Docker", "Postman", "Framer Motion"] },
];

function TechNode({ name, className = "", nodeId }: { name: string; className?: string; nodeId?: string }) {
  const tech = technologies.find(item => item.name === name)!;
  const content = <><TechGlyph name={name} /><span>{name}</span></>;
  return tech.href.startsWith("https") ? <a className={`tech-node ${className}`} data-map-node={nodeId} href={tech.href} target="_blank" rel="noopener noreferrer" aria-label={`${name}: view work evidence`}>{content}</a> : <Link className={`tech-node ${className}`} data-map-node={nodeId} href={tech.href} aria-label={`${name}: view work evidence`}>{content}</Link>;
}

function OrbitTechnology({ name, index, progress }: { name: string; index: number; progress: MotionValue<number> }) {
  const base = index / technologies.length * Math.PI * 2 - Math.PI / 2;
  const turn = useTransform(progress, [0, 1], [0, Math.PI * 1.35]);
  const width = useTransform(progress, [0, .5, .76, 1], [35, 37, 41, 27]);
  const height = useTransform(progress, [0, .4, 1], [40, 40, 12], { ease: easeInOut });
  const x = useTransform(() => `${Math.cos(base + turn.get()) * width.get()}cqw`);
  const y = useTransform(() => `${Math.sin(base + turn.get()) * height.get()}cqh`);
  const scale = useTransform(progress, [.4, 1], [1, .62], { ease: easeInOut });
  return <m.div className="orbit-tech-position" style={{ x, y, scale }}><TechNode name={name} /></m.div>;
}

export default function SkillsLandscape() {
  const track = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const { reduced, paused } = usePortfolioMotion();
  const [canPin, setCanPin] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const animate = canPin && !reduced && !paused;
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 36px", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 175, damping: 28, mass: .8, restDelta: .0005 });
  const orbitProgress = useTransform(progress, [0, .75], [0, 1]);
  const handoff = useTransform(progress, [.41, .75], [0, 1], { ease: easeInOut });
  const orbitOpacity = useTransform(handoff, value => 1 - value);
  const orbitY = useTransform(handoff, [0, 1], [0, -86]);
  const orbitScale = useTransform(handoff, [0, 1], [1, .92]);
  const mapY = useTransform(handoff, [0, 1], [76, 0]);
  const mapScale = useTransform(handoff, [0, 1], [.94, 1]);

  useMotionValueEvent(handoff, "change", value => {
    const next = value >= .5;
    if (next !== showMap) setShowMap(next);
  });
  useEffect(() => {
    const media = window.matchMedia("(min-height: 660px) and (min-width: 360px)");
    const update = () => setCanPin(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return <>
    <div className="skills-journey" data-animated={animate} ref={track}>
      <div className="skills-stage">
        <m.div className="skills-scene skills-orbit-scene" inert={animate && showMap}
          style={{ opacity: animate ? orbitOpacity : 1, y: animate ? orbitY : 0, scale: animate ? orbitScale : 1 }}>
          <div className="section-title-row section-title-centered">
            <h2 id="skills-title">The tools behind <em>the work.</em></h2>
          </div>
          <div className="skills-orbit">
            {technologies.map((tech, index) => <OrbitTechnology key={tech.name} name={tech.name} index={index} progress={orbitProgress} />)}
          </div>
        </m.div>
        <m.div className="skills-scene skills-map-scene" inert={animate && !showMap}
          style={{ opacity: animate ? handoff : 1, y: animate ? mapY : 0, scale: animate ? mapScale : 1 }}>
          <div className="tech-map-heading"><h3>How the <em>tools connect.</em></h3></div>
          <div className="tech-map" ref={map}>
            <TechConnections container={map} />
            {columns.map(column => <div className="tech-map-column" key={column.label}>
              <p className="mono">{column.label}</p>
              <div>{column.names.map(name => <TechNode name={name} nodeId={name} key={name} />)}</div>
            </div>)}
          </div>
        </m.div>
      </div>
    </div>
    <div className="skill-evidence">{skillGroups.map(group => <article key={group.label}><h3>{group.label}</h3><p>{group.description}</p><div>{group.evidence.map(item => item.href.startsWith("https") ? <a href={item.href} className="text-link" key={item.label} target="_blank" rel="noopener noreferrer">{item.label}</a> : <Link href={item.href} className="text-link" key={item.label}>{item.label}</Link>)}</div></article>)}</div>
  </>;
}
