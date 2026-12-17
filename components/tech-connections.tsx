"use client";
import { useEffect, useState, type CSSProperties, type RefObject } from "react";
import { useInView } from "framer-motion";
import { buildConnection } from "@/lib/motion-geometry";
import { usePortfolioMotion } from "./motion-settings";

const connections = [
  ["React", "TypeScript"], ["React", "JavaScript"], ["Next.js", "TypeScript"], ["Tailwind CSS", "JavaScript"], ["Figma", "TypeScript"],
  ["TypeScript", "Django REST"], ["JavaScript", "Phaser"], ["JavaScript", "WebView"], ["Python", "Django REST"], ["Python", "PostgreSQL"],
  ["Django REST", "Postman"], ["PostgreSQL", "Docker"], ["Phaser", "Git"], ["WebView", "Git"], ["Vite", "JavaScript"],
];

export default function TechConnections({ container }: { container: RefObject<HTMLDivElement | null> }) {
  const [geometry, setGeometry] = useState({ width: 1200, height: 520, paths: [] as { id: string; d: string }[] });
  const inView = useInView(container, { margin: "120px" });
  const { ambientEnabled } = usePortfolioMotion();
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let frame = 0; let disposed = false;
    const update = () => {
      if (disposed) return;
      const canvas = element.getBoundingClientRect();
      if (!canvas.width || !canvas.height) return;
      const nodes = new Map(Array.from(element.querySelectorAll<HTMLElement>("[data-map-node]")).map(node => [node.dataset.mapNode, node.getBoundingClientRect()]));
      const paths = connections.flatMap(([from, to]) => {
        const a = nodes.get(from); const b = nodes.get(to);
        const geometry = a && b ? buildConnection(a, b, canvas) : null;
        return geometry ? [{ id: `${from}-${to}`, d: geometry.d }] : [];
      });
      const next = { width: canvas.width, height: canvas.height, paths };
      setGeometry(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    const schedule = () => { if (disposed) return; cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(element); element.querySelectorAll<HTMLElement>("[data-map-node]").forEach(node => observer?.observe(node));
    window.addEventListener("resize", schedule, { passive: true });
    document.fonts?.ready.then(schedule); schedule();
    return () => { disposed = true; cancelAnimationFrame(frame); observer?.disconnect(); window.removeEventListener("resize", schedule); };
  }, [container]);
  return <svg className="tech-connections measured-connections" data-flow-running={inView && ambientEnabled} viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">{geometry.paths.map((path, index) => <g key={path.id}><path className="connection-base" d={path.d} /><path className="connection-current ambient-loop" d={path.d} pathLength="100" style={{ "--flow-delay": `${index * -.57}s`, "--flow-duration": `${3.8 + index % 4 * .6}s` } as CSSProperties} /><path className="connection-particle ambient-loop" d={path.d} pathLength="100" style={{ "--flow-delay": `${index * -.57}s`, "--flow-duration": `${3.8 + index % 4 * .6}s` } as CSSProperties} /></g>)}</svg>;
}
