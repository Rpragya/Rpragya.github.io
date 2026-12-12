"use client";

import Link from "next/link";
import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import TechConnections from "./tech-connections";
import { usePortfolioMotion } from "./motion-settings";
import { profile, skillGroups } from "@/lib/content";
import TechGlyph from "./tech-glyph";
import PRMark from "./pr-mark";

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
  { label: "FRONTEND & UI", names: ["React", "Next.js", "Tailwind CSS", "Figma"] },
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
  const { reduced } = usePortfolioMotion();
  const base = index / technologies.length * Math.PI * 2 - Math.PI / 2;
  const left = useTransform(progress, value => `${50 + Math.cos(base + (reduced ? 0 : value * Math.PI * 1.4)) * 41}%`);
  const top = useTransform(progress, value => `${50 + Math.sin(base + (reduced ? 0 : value * Math.PI * 1.4)) * 39}%`);
  return <m.div className="orbit-tech-position" style={{ left, top }}><TechNode name={name} /></m.div>;
}

export default function SkillsLandscape() {
  const orbit = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: orbit, offset: ["start end", "end start"] });
  return <>
    <div className="skills-orbit" ref={orbit}><div className="orbit-center"><PRMark /><p>A toolkit,<br /><em>put to work.</em></p><span className="mono">SELECT A TOOL TO SEE THE EVIDENCE</span></div>{technologies.map((tech, index) => <OrbitTechnology key={tech.name} name={tech.name} index={index} progress={scrollYProgress} />)}</div>
    <div className="tech-map-heading"><p className="mono overline">CONNECTED IN PRACTICE</p><h3>The <em>tech stack</em> I use.</h3><p className="tech-flow-caption">Interfaces, languages and systems, connected in practice.</p></div>
    <div className="tech-map" ref={map}><TechConnections container={map} />{columns.map(column => <div className="tech-map-column" key={column.label}><p className="mono">{column.label}</p><div>{column.names.map(name => <TechNode name={name} nodeId={name} key={name} />)}</div></div>)}</div>
    <div className="skill-evidence">{skillGroups.map(group => <article key={group.label}><h3>{group.label}</h3><p>{group.description}</p><div>{group.evidence.map(item => item.href.startsWith("https") ? <a href={item.href} className="text-link" key={item.label} target="_blank" rel="noopener noreferrer">{item.label}</a> : <Link href={item.href} className="text-link" key={item.label}>{item.label}</Link>)}</div></article>)}</div>
  </>;
}
