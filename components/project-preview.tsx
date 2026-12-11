import Image from "next/image";
import type { Project } from "@/lib/content";

export default function ProjectPreview({ project, full = false }: { project: Project; full?: boolean }) {
  if (project.image) return <div className={`project-image${full ? " full-preview" : ""}`}><Image src={project.image} alt={project.imageAlt || project.name} width={project.imageWidth || 1366} height={project.imageHeight || 780} sizes={full ? "(max-width: 760px) 94vw, 1200px" : "(max-width: 760px) 88vw, 620px"} /></div>;
  return <div className={`architecture-preview architecture-${project.slug}`}>
    <div className="diagram-heading"><span className="mono">{project.name === "MAP" ? "MIRANA / FACTORY SYSTEMS" : "MIRANA / INTERACTIVE SYSTEMS"}</span><span className="diagram-cross" aria-hidden="true">+</span></div>
    <div className="architecture-title">{project.name === "MAP" ? <>The work<br /><em>behind the work.</em></> : <>Built for<br /><em>the way we play.</em></>}</div>
    <ol className="architecture-nodes">{project.flow?.map((step, index) => <li key={step}><span className="node-line" aria-hidden="true" /><span className="mono">{step}</span>{index < 3 && <span className="node-connector" aria-hidden="true" />}</li>)}</ol>
    <span className="diagram-disclosure mono">SANITIZED SYSTEM VIEW</span>
  </div>;
}
