"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { usePortfolioMotion } from "./motion-settings";
import type { Project } from "@/lib/content";
import ProjectPreview from "./project-preview";
import TechGlyph from "./tech-glyph";

export default function ProjectShowcase({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const { reduced, paused } = usePortfolioMotion();
  const animate = !reduced && !paused;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 38%", "end 72%", "end 18%"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1 / 3, 2 / 3, 1], [.72, 1, 1, .74]);
  const copyY = useTransform(scrollYProgress, [0, 1 / 3, 2 / 3, 1], [40, 0, 0, -60]);
  const highlights = [...project.contribution, { title: project.decision.title, text: project.decision.text }];
  const accents: Record<string, string> = { gotravel: "#a89fc9", "blurb-books": "#bda58d", map: "#94ada5", "mirana-app": "#99abc4" };
  return <article ref={ref} className="showcase-project" style={{ "--project-accent": accents[project.slug] } as CSSProperties}>
    <m.figure className="showcase-visual" style={{ scale: animate ? imageScale : 1 }}><Link className="project-poster" href={`/work/${project.slug}/`} aria-label={`Read ${project.name} case study`}><div className="poster-heading"><p>{project.summary}</p><span className="poster-open" aria-hidden="true"><ArrowUpRight size={21} /></span></div><div className="poster-image"><ProjectPreview project={project} /></div></Link><figcaption className="mono">{project.previewNote}</figcaption></m.figure>
    <m.div className="showcase-copy" style={{ y: animate ? copyY : 0 }}><p className="mono overline">{project.kind}</p><div className="showcase-title"><h3><Link href={`/work/${project.slug}/`}>{project.name}</Link></h3>{project.github && <a className="round-link" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} source on GitHub`}><Github size={20} strokeWidth={1.5} /></a>}</div><p className="showcase-description">{project.description}</p><ul className="project-highlights">{highlights.map(item => <li key={item.title}><svg className="feature-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C14 8 16 10 24 12c-8 2-10 4-12 12C10 16 8 14 0 12 8 10 10 8 12 0Z" fill="currentColor" /></svg><p><strong>{item.title}</strong><span> — {item.text}</span></p></li>)}</ul><div className="tech-badges">{project.stack.map(tag => <span key={tag}><TechGlyph name={tag} /><span>{tag}</span></span>)}</div><div className="project-actions"><Link className="text-link" href={`/work/${project.slug}/`}>Explore case study</Link>{project.live && <a className="text-link" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={15} /></a>}</div></m.div>
  </article>;
}
