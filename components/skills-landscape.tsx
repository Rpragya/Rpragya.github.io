import Link from "next/link";
import type { CSSProperties } from "react";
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

function TechNode({ name, className = "", style }: { name: string; className?: string; style?: CSSProperties }) {
  const tech = technologies.find(item => item.name === name)!;
  const content = <><TechGlyph name={name} /><span>{name}</span></>;
  return tech.href.startsWith("https") ? <a className={`tech-node ${className}`} style={style} href={tech.href} target="_blank" rel="noopener noreferrer" aria-label={`${name}: view work evidence`}>{content}</a> : <Link className={`tech-node ${className}`} style={style} href={tech.href} aria-label={`${name}: view work evidence`}>{content}</Link>;
}

export default function SkillsLandscape() {
  return <>
    <div className="skills-orbit"><div className="orbit-center"><PRMark /><p>A toolkit,<br /><em>put to work.</em></p><span className="mono">SELECT A TOOL TO SEE THE EVIDENCE</span></div>{technologies.map((tech, index) => {
      const angle = (index / technologies.length) * Math.PI * 2 - Math.PI / 2;
      return <TechNode name={tech.name} key={tech.name} className="orbit-tech-node" style={{ "--node-x": `${50 + Math.cos(angle) * 41}%`, "--node-y": `${50 + Math.sin(angle) * 39}%` } as CSSProperties} />;
    })}</div>
    <div className="tech-map-heading"><p className="mono overline">CONNECTED IN PRACTICE</p><h3>The <em>tech stack</em> I use.</h3></div>
    <div className="tech-map"><svg className="tech-connections" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6"><path d="M180 110 C300 110 300 170 440 170" /><path d="M180 220 C310 220 310 290 440 290" /><path d="M180 330 C320 330 300 290 440 290" /><path d="M480 170 C600 170 580 110 740 110" /><path d="M480 290 C600 290 600 330 740 330" /><path d="M480 410 C600 410 580 220 740 220" /><path d="M780 110 C900 110 900 110 1040 110" /><path d="M780 220 C930 220 910 220 1040 220" /><path d="M780 330 C910 330 910 410 1040 410" /><path d="M780 440 C920 440 930 330 1040 330" /></g><g fill="none" stroke="#aba0c4" strokeWidth="1.5" strokeDasharray="24 210"><path d="M180 110 C300 110 300 170 440 170" /><path d="M480 170 C600 170 580 110 740 110" /><path d="M780 220 C930 220 910 220 1040 220" /></g></svg>{columns.map(column => <div className="tech-map-column" key={column.label}><p className="mono">{column.label}</p><div>{column.names.map(name => <TechNode name={name} key={name} />)}</div></div>)}</div>
    <div className="skill-evidence">{skillGroups.map(group => <article key={group.label}><h3>{group.label}</h3><p>{group.description}</p><div>{group.evidence.map(item => item.href.startsWith("https") ? <a href={item.href} className="text-link" key={item.label} target="_blank" rel="noopener noreferrer">{item.label}</a> : <Link href={item.href} className="text-link" key={item.label}>{item.label}</Link>)}</div></article>)}</div>
  </>;
}
