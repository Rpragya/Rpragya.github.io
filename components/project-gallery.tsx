"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { m, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutList, Orbit, Pause, Play } from "lucide-react";
import { projects, type Project } from "@/lib/content";
import ProjectPreview from "./project-preview";
import ProjectShowcase from "./project-showcase";
import { usePortfolioMotion } from "./motion-settings";

function OrbitCard({ project, index, depth, progress, reduce, select, pause }: { project: Project; index: number; depth: MotionValue<number>; progress: MotionValue<number>; reduce: boolean; select: (angle: number) => void; pause: () => void }) {
  const turn = useTransform(progress, [0, .3, 1], [reduce ? index * 90 : 0, reduce ? index * 90 : index * 8, index * 90]);
  const fan = useTransform(progress, [0, .45, 1], [reduce ? 0 : (index - 1.5) * 4, (index - 1.5) * 2, 0]);
  return <m.div className="ring-card-position" style={{ rotateY: turn, rotateZ: fan }}><m.div className="ring-card-depth" style={{ z: depth }}>
    <Link href={`/work/${project.slug}/`} className="ring-card" onFocus={event => { if (event.currentTarget.matches(":focus-visible")) select(turn.get()); }} onPointerDown={pause} onClick={pause} aria-label={`Read ${project.name} case study`}>
      <ProjectPreview project={project} /><div className="ring-card-caption"><div><span className="mono">{project.kind}</span><h3>{project.name}</h3></div><span className="ring-card-open">Read case study</span></div>
    </Link>
  </m.div></m.div>;
}

export default function ProjectGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { ambientEnabled } = usePortfolioMotion();
  const inView = useInView(ringRef, { margin: "100px" });
  const [view, setView] = useState<"ring" | "list">("list");
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [mobile, setMobile] = useState(false);
  const rotation = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const depth = useTransform(scrollYProgress, [0, .35, 1], [reduce ? 330 : 0, reduce ? 330 : 40, 330]);
  const listView = view === "list" || Boolean(reduce) || mobile;
  const running = ambientEnabled && !paused && !engaged && !focusWithin && !pageHidden && inView && !listView;
  useAnimationFrame((_, delta) => { if (running) rotation.set(rotation.get() - Math.min(delta, 50) * .0035); });
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setMobile(media.matches);
    const visibility = () => setPageHidden(document.hidden);
    update(); visibility();
    media.addEventListener("change", update); document.addEventListener("visibilitychange", visibility);
    return () => { media.removeEventListener("change", update); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  function selectProject(angle: number) { setPaused(true); rotation.set(-angle); }
  function step(direction: number) {
    const angle = Math.round(rotation.get() / 90) * 90 + direction * 90;
    setPaused(true); rotation.set(angle);
  }

  return <div ref={ref} className={`project-gallery ${listView ? "list-view" : "ring-view"}`}>
    <div className="gallery-toolbar"><p className="gallery-help">{listView ? "Every project. A direct route in." : "A few worlds I’ve helped build. Select one to step inside."}</p><div className="gallery-controls">
      <button className="control-button view-toggle" onClick={() => { setView(listView ? "ring" : "list"); setPaused(true); }} disabled={Boolean(reduce) || mobile} aria-label={listView ? "Show 3D ring view" : "Show project list view"}>{listView ? <Orbit size={16} /> : <LayoutList size={16} />}{listView ? "3D View" : "List View"}</button>
      <button hidden={listView} className="control-button" onClick={() => setPaused(value => !value)} aria-pressed={paused} aria-label={paused ? "Resume project rotation" : "Pause project rotation"}>{paused ? <Play size={15} /> : <Pause size={15} />}{paused ? "Resume" : "Pause"}</button>
    </div></div>
    <div ref={ringRef} className="project-ring" hidden={listView} role="region" aria-roledescription="carousel" aria-label="Selected projects" onPointerEnter={() => setEngaged(true)} onPointerLeave={() => setEngaged(false)} onFocus={() => setFocusWithin(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false); }}>
      <div className="orbital-guide" aria-hidden="true" /><span className="ring-label mono" aria-hidden="true">SELECTED WORK / EXPLORE IN DEPTH</span>
      <div className="ring-perspective"><m.div className="ring-orbit" style={{ rotateY: rotation }}>
        {projects.map((project, index) => <OrbitCard key={project.slug} project={project} index={index} depth={depth} progress={scrollYProgress} reduce={Boolean(reduce)} select={selectProject} pause={() => setPaused(true)} />)}
      </m.div></div>
      <div className="ring-step-controls"><button className="icon-button" onClick={() => step(1)} aria-label="Rotate to previous project"><ChevronLeft size={20} /></button><span className="mono" role="status">{paused ? "ROTATION PAUSED" : "SLOW ORBIT · HOVER TO PAUSE"}</span><button className="icon-button" onClick={() => step(-1)} aria-label="Rotate to next project"><ChevronRight size={20} /></button></div>
    </div>
    <div className="project-list" hidden={!listView}>{projects.map(project => <ProjectShowcase key={project.slug} project={project} />)}</div>
    <noscript><div className="noscript-projects">{projects.map(project => <a href={`/work/${project.slug}/`} key={project.slug}>{project.name} — read case study</a>)}</div></noscript>
  </div>;
}
