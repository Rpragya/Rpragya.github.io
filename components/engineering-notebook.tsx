"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { notebook } from "@/lib/content";

export default function EngineeringNotebook() {
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setMobile(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function turn(value: number) { setActive(Math.max(0, Math.min(notebook.length - 1, value))); }
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % notebook.length;
    else if (event.key === "ArrowLeft") next = (index + notebook.length - 1) % notebook.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = notebook.length - 1;
    else return;
    event.preventDefault(); setActive(next); tabs.current[next]?.focus();
  }
  return <div className="journal-wrap">
    <div className="notebook-tabs" role="tablist" aria-label="Mirana engineering work">{notebook.map((chapter, index) => <button role="tab" id={`tab-${chapter.id}`} aria-selected={active === index} aria-controls={`panel-${chapter.id}`} tabIndex={active === index ? 0 : -1} key={chapter.id} ref={el => { tabs.current[index] = el; }} onKeyDown={event => onKey(event, index)} onClick={() => turn(index)}>{chapter.label}</button>)}</div>
    <div className="engineering-notebook"><div className="book-stitch" aria-hidden="true" /><div className="binder-rings" aria-hidden="true"><i /><i /><i /></div>
    {notebook.map((chapter, index) => <m.section className="notebook-panel" key={`${chapter.id}-${active === index}`} id={`panel-${chapter.id}`} role={mobile ? "region" : "tabpanel"} aria-labelledby={mobile ? `chapter-${chapter.id}` : `tab-${chapter.id}`} tabIndex={0} hidden={!mobile && active !== index} initial={false} animate={!reduce && !mobile && active === index ? { rotateY: [-8, 0], opacity: [.65, 1] } : { rotateY: 0, opacity: 1 }} transition={{ duration: .45, ease: "easeOut" }}>
      <div className="notebook-spread"><div className="journal-page journal-left"><div className="page-running-head mono"><span>MAY 2024 — PRESENT</span><span>MIRANA INNOVATIONS</span></div><h3 id={`chapter-${chapter.id}`}>{chapter.label}<br /><span>Software engineering notes</span></h3><p className="handwritten journal-intro">{chapter.intro}</p><div className="journal-contributions">{chapter.contributions.map(item => <div className="contribution-note" key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}</div><div className="metric-memo"><span className="paper-tape" aria-hidden="true" /><p className="mono">REPORTED IN MY RÉSUMÉ</p><div className="notebook-metrics">{chapter.metrics.map(metric => <div key={metric.value}><strong>{metric.value}</strong><p>{metric.label}</p></div>)}</div></div></div>
      <div className="journal-page journal-right"><div className="pinned-note"><span className="paperclip" aria-hidden="true" /><p className="mono page-label">{chapter.label.toUpperCase()} / WORKFLOW NOTES</p><ol className="journal-flow">{chapter.flow.map(step => <li key={step.label}><span className="flow-tick" aria-hidden="true">›</span><div><span className="mono">{step.label}</span><h4 className="handwritten">{step.title}</h4></div></li>)}</ol></div><h4 className="journal-decision-title">{chapter.title}</h4><p className="handwritten journal-decision">{chapter.decision}</p><div className="journal-footnote"><span className="journal-stamp">{chapter.label === "MAP" ? "Full stack" : chapter.label === "Mirana App" ? "Interactive" : "Performance"}</span>{chapter.caseSlug ? <Link href={`/work/${chapter.caseSlug}/`}>Read the case study</Link> : <a href="#work">Explore selected work</a>}<p className="mono">SANITIZED NOTES / NO PRODUCTION DATA</p></div></div></div>
    </m.section>)}
    </div>
    <div className="notebook-pagination"><p className="mono">EXPLORE THE CHAPTERS WITH THE TABS OR PAGE CONTROLS</p><div><button className="control-button" onClick={() => turn(active - 1)} disabled={active === 0} aria-label="Previous engineering chapter">Previous</button><span className="mono" role="status" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(notebook.length).padStart(2, "0")}</span><button className="control-button notebook-next" onClick={() => turn(active + 1)} disabled={active === notebook.length - 1} aria-label="Next engineering chapter">Next</button></div></div>
    <aside id="development-workflow" className="workflow-tools" aria-label="Development and debugging workflow"><p className="mono">DEVELOPMENT & DEBUGGING</p><dl><div><dt>Git</dt><dd>Version control & code review</dd></div><div><dt>Docker</dt><dd>Local development environments</dd></div><div><dt>Postman</dt><dd>API inspection & debugging</dd></div></dl></aside>
  </div>;
}
