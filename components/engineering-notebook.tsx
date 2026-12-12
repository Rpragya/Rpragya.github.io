"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { notebook } from "@/lib/content";
import { usePortfolioMotion } from "./motion-settings";

type Chapter = (typeof notebook)[number];
function JournalPage({ chapter, side, decorative = false }: { chapter: Chapter; side: "left" | "right"; decorative?: boolean }) {
  if (side === "left") return <div className="journal-page journal-left"><div className="page-running-head mono"><span>MAY 2024 — PRESENT</span><span>MIRANA INNOVATIONS</span></div><h3 id={decorative ? undefined : `chapter-${chapter.id}`}>{chapter.label}<br /><span>Software engineering notes</span></h3><p className="handwritten journal-intro">{chapter.intro}</p><div className="journal-contributions">{chapter.contributions.map(item => <div className="contribution-note" key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}</div><div className="metric-memo"><span className="paper-tape" aria-hidden="true" /><p className="mono">REPORTED IN MY RÉSUMÉ</p><div className="notebook-metrics">{chapter.metrics.map(metric => <div key={metric.value}><strong>{metric.value}</strong><p>{metric.label}</p></div>)}</div></div></div>;
  return <div className="journal-page journal-right"><div className="pinned-note"><span className="paperclip" aria-hidden="true" /><p className="mono page-label">{chapter.label.toUpperCase()} / WORKFLOW NOTES</p><ol className="journal-flow">{chapter.flow.map(step => <li key={step.label}><span className="flow-tick" aria-hidden="true">›</span><div><span className="mono">{step.label}</span><h4 className="handwritten">{step.title}</h4></div></li>)}</ol></div><h4 className="journal-decision-title">{chapter.title}</h4><p className="handwritten journal-decision">{chapter.decision}</p><div className="journal-footnote"><span className="journal-stamp">{chapter.label === "MAP" ? "Full stack" : chapter.label === "Mirana App" ? "Interactive" : "Performance"}</span>{decorative ? <span className="journal-read-note">Read the case study</span> : chapter.caseSlug ? <Link href={`/work/${chapter.caseSlug}/`}>Read the case study</Link> : <a href="#work">Explore selected work</a>}<p className="mono">SANITIZED NOTES / NO PRODUCTION DATA</p></div></div>;
}

type PageTurn = { from: number; to: number; forward: boolean; key: number };
export default function EngineeringNotebook() {
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [flip, setFlip] = useState<PageTurn | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const turning = useRef(false);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const { reduced, paused } = usePortfolioMotion();
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setMobile(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => { if (mobile || reduced || paused) { turning.current = false; setFlip(null); } }, [mobile, reduced, paused]);
  function turn(value: number) {
    const next = Math.max(0, Math.min(notebook.length - 1, value));
    if (next === active || turning.current) return;
    if (!mobile && !reduced && !paused) {
      turning.current = true;
      setFlip({ from: active, to: next, forward: next > active, key: Date.now() });
    }
    setActive(next);
  }
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % notebook.length;
    else if (event.key === "ArrowLeft") next = (index + notebook.length - 1) % notebook.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = notebook.length - 1;
    else return;
    event.preventDefault();
    if (turning.current) return;
    turn(next); tabs.current[next]?.focus();
  }
  return <div className="journal-wrap">
    <div className="notebook-tabs" role="tablist" aria-label="Mirana engineering work">{notebook.map((chapter, index) => <button role="tab" id={`tab-${chapter.id}`} aria-selected={active === index} aria-controls={`panel-${chapter.id}`} tabIndex={active === index ? 0 : -1} key={chapter.id} ref={el => { tabs.current[index] = el; }} onKeyDown={event => onKey(event, index)} onClick={() => turn(index)}>{chapter.label}</button>)}</div>
    <div className="engineering-notebook" aria-busy={Boolean(flip)} onPointerDown={event => {
      if (mobile || event.pointerType !== "touch" || (event.target as HTMLElement).closest("a,button")) return;
      gesture.current = { x: event.clientX, y: event.clientY };
    }} onPointerCancel={() => { gesture.current = null; }} onPointerUp={event => {
      const start = gesture.current; gesture.current = null;
      if (!start || mobile) return;
      const dx = event.clientX - start.x; const dy = event.clientY - start.y;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) turn(active + (dx < 0 ? 1 : -1));
    }}><div className="book-stitch" aria-hidden="true" /><div className="binder-rings" aria-hidden="true"><i /><i /><i /></div>
    {notebook.map((chapter, index) => <section className="notebook-panel" key={chapter.id} id={`panel-${chapter.id}`} role={mobile ? "region" : "tabpanel"} aria-labelledby={mobile ? `chapter-${chapter.id}` : `tab-${chapter.id}`} tabIndex={0} hidden={!mobile && active !== index} onKeyDown={event => { if (event.target !== event.currentTarget) return; if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); if (turning.current) return; const next = Math.max(0, Math.min(notebook.length - 1, active + (event.key === "ArrowRight" ? 1 : -1))); turn(next); tabs.current[next]?.focus(); } }}>
      <div className="notebook-spread"><JournalPage chapter={chapter} side="left" /><JournalPage chapter={chapter} side="right" /></div>
    </section>)}
    {flip && <m.div className={`turning-sheet ${flip.forward ? "turn-forward" : "turn-backward"}`} key={flip.key} initial={{ rotateY: 0 }} animate={{ rotateY: flip.forward ? -180 : 180 }} transition={{ duration: .85, ease: [.45, .03, .24, 1] }} onAnimationComplete={() => { turning.current = false; setFlip(null); }} aria-hidden="true" inert><div className="sheet-face sheet-front"><JournalPage chapter={notebook[flip.from]} side={flip.forward ? "right" : "left"} decorative /></div><div className="sheet-face sheet-back"><JournalPage chapter={notebook[flip.to]} side={flip.forward ? "left" : "right"} decorative /></div></m.div>}
    <button className="book-corner corner-previous" disabled={active === 0 || Boolean(flip)} onClick={() => turn(active - 1)} aria-label="Turn left page backward"><span aria-hidden="true">‹</span></button><button className="book-corner corner-next" disabled={active === notebook.length - 1 || Boolean(flip)} onClick={() => turn(active + 1)} aria-label="Turn right page forward"><span aria-hidden="true">›</span></button>
    </div>
    <div className="notebook-pagination"><p className="mono">CLICK A PAGE CORNER, USE THE CONTROLS, OR SWIPE ON A TABLET</p><div><button className="control-button" onClick={() => turn(active - 1)} disabled={active === 0 || Boolean(flip)} aria-label="Previous engineering chapter">Previous</button><span className="mono" role="status" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(notebook.length).padStart(2, "0")}</span><button className="control-button notebook-next" onClick={() => turn(active + 1)} disabled={active === notebook.length - 1 || Boolean(flip)} aria-label="Next engineering chapter">Next</button></div></div>
    <aside id="development-workflow" className="workflow-tools" aria-label="Development and debugging workflow"><p className="mono">DEVELOPMENT & DEBUGGING</p><dl><div><dt>Git</dt><dd>Version control & code review</dd></div><div><dt>Docker</dt><dd>Local development environments</dd></div><div><dt>Postman</dt><dd>API inspection & debugging</dd></div></dl></aside>
  </div>;
}
