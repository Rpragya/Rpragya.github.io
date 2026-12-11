import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, profile } from "@/lib/content";
import ProjectPreview from "@/components/project-preview";
import PRMark from "@/components/pr-mark";
import ShareCaseStudy from "@/components/share-case-study";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return {};
  return { title: `${project.name} — Pragya Rai`, description: project.description, alternates: { canonical: `/work/${slug}/` }, openGraph: { title: `${project.name} — Pragya Rai`, description: project.summary, url: `/work/${slug}/`, images: project.image ? [{ url: project.image, width: project.imageWidth, height: project.imageHeight, alt: project.imageAlt }] : [{ url: "/images/social-card.png", width: 1200, height: 630 }] } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <><a href="#case-content" className="skip-link">Skip to case study</a><header className="case-nav"><Link href="/#work" className="case-brand"><PRMark /><span>Pragya Rai</span></Link><Link className="text-link" href="/#work">All selected work</Link></header><main id="case-content" className="case-study"><section className="case-intro"><div className="section-topline"><p className="mono overline">{project.kind} / CASE STUDY</p><ShareCaseStudy /></div><h1>{project.name}<span className="silver-period">.</span></h1><p className="case-tagline"><em>{project.summary}</em></p><div className="case-description"><p>{project.description}</p><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="button-row">{project.live && <a className="button button-silver" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo</a>}{project.github && <a className="button button-outline" href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}{!project.live && <span className="internal-label mono">INTERNAL WORK / SANITIZED OVERVIEW</span>}</div></section><figure className="case-preview"><ProjectPreview project={project} full /><figcaption className="mono">{project.previewNote}</figcaption></figure><section className="case-section"><p className="mono overline">OWNERSHIP</p><h2>My contribution.</h2><div className="case-contributions">{project.contribution.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section><section className="case-section case-decision"><p className="mono overline">ONE TECHNICAL DECISION</p><h2>{project.decision.title}</h2><p>{project.decision.text}</p></section><section className="case-section case-outcome"><p className="mono overline">THE RESULT</p><p>{project.outcome}</p></section><nav className="case-next" aria-label="More case studies"><Link href="/#work" className="text-link">Back to selected work</Link><Link href={`/work/${next.slug}/`}><span className="mono">NEXT CASE STUDY</span><strong>{next.name}</strong></Link></nav></main><footer className="case-footer"><p>Have something in mind?</p><a href={`mailto:${profile.email}`}>{profile.email}</a><Link href="/">Pragya Rai — Software Engineer</Link></footer></>;
}
