import { Atom, Braces, Container, Database, Figma, Gamepad2, GitBranch, Globe, Layers3, Network, Route, Workflow, Zap } from "lucide-react";
import type { CSSProperties } from "react";

const glyphs = {
  React: { Icon: Atom, color: "#75c9df" },
  "Next.js": { letters: "N", color: "#ececee" },
  TypeScript: { letters: "TS", color: "#72a6df" },
  JavaScript: { letters: "JS", color: "#dbce79" },
  Python: { letters: "Py", color: "#8eabc8" },
  "Django REST": { letters: "dj", color: "#8ab2a3" },
  PostgreSQL: { Icon: Database, color: "#8da9c5" },
  Phaser: { Icon: Gamepad2, color: "#b59dce" },
  WebView: { Icon: Globe, color: "#a8bcbf" },
  Git: { Icon: GitBranch, color: "#d4a291" },
  Docker: { Icon: Container, color: "#83abcb" },
  Postman: { Icon: Route, color: "#cba08d" },
  "Tailwind CSS": { Icon: Workflow, color: "#78b6c4" },
  Figma: { Icon: Figma, color: "#c2aaa2" },
  "Framer Motion": { Icon: Zap, color: "#b7a5cf" },
  Vite: { Icon: Zap, color: "#ada1d0" },
  "TanStack Query": { Icon: Layers3, color: "#c7b094" },
  Telemetry: { Icon: Network, color: "#9aaeca" },
} as const;

export default function TechGlyph({ name }: { name: string }) {
  const glyph = glyphs[name as keyof typeof glyphs];
  const color = glyph?.color || "#a6b2bd";
  return <span className="tech-glyph" style={{ "--glyph-color": color } as CSSProperties} aria-hidden="true">{glyph && "letters" in glyph ? <span>{glyph.letters}</span> : glyph && "Icon" in glyph ? <glyph.Icon size={20} strokeWidth={1.5} /> : <Braces size={18} strokeWidth={1.5} />}</span>;
}
