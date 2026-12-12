"use client";
import type { CSSProperties } from "react";

function TropicalLeaf({ fern = false }: { fern?: boolean }) {
  if (fern) return <svg viewBox="0 0 160 350" fill="none" aria-hidden="true"><path d="M83 345C77 215 98 125 80 7" stroke="#506851" strokeWidth="2" />{Array.from({ length: 12 }, (_, index) => {
    const y = 35 + index * 24; const reach = Math.sin((index + 1) / 13 * Math.PI) * 62;
    return <g key={index} fill={index % 2 ? "#24382e" : "#31473a"}><path d={`M82 ${y + 22} Q${80 - reach} ${y + 2} ${80 - reach - 4} ${y - 13} Q${64 - reach / 2} ${y - 9} 82 ${y + 22}`} /><path d={`M84 ${y + 29} Q${85 + reach} ${y + 1} ${87 + reach} ${y - 15} Q${98 + reach / 2} ${y - 5} 84 ${y + 29}`} /></g>;
  })}</svg>;
  return <svg viewBox="0 0 200 350" aria-hidden="true"><path d="M101 344C97 290 94 257 97 228" stroke="#607759" strokeWidth="3" fill="none" /><path d="M99 248C32 221 4 169 19 100L61 139 27 73C40 31 66 9 99 7L103 87 119 12C153 18 177 45 184 74L142 126 190 104C200 163 170 224 99 248Z" fill="#2d4535" /><path d="M99 246 99 25M99 167 37 96M99 201 29 154M99 125 59 57M101 176 174 83M102 212 177 150M102 121 145 45" stroke="#6c805549" strokeWidth="2" fill="none" /></svg>;
}

function Butterfly() {
  return <svg viewBox="0 0 70 55" aria-hidden="true"><g className="butterfly-wing butterfly-wing-left ambient-loop"><path d="M34 27C21-4-3 1 5 24c2 8 9 8 15 9C2 39 16 58 34 31Z" fill="#b5a0c6" /><path d="M30 24 12 11M27 29l-14-4M28 35l-8 9" stroke="#51415c" strokeWidth="1.5" /></g><g className="butterfly-wing butterfly-wing-right ambient-loop"><path d="M36 27C49-4 73 1 65 24c-2 8-9 8-15 9 18 6 4 25-14-2Z" fill="#c4b38b" /><path d="m40 24 18-13m-15 18 14-4m-15 10 8 9" stroke="#5c4a35" strokeWidth="1.5" /></g><path d="M35 20v20m-1-19-5-8m7 8 5-8" fill="none" stroke="#b9ad94" strokeWidth="2" strokeLinecap="round" /></svg>;
}

export default function GardenAtmosphere({ active }: { active: boolean }) {
  return <div className="garden-atmosphere" data-running={active} aria-hidden="true">
    {[0,1,2,3,4,5].map(index => <div className={`garden-frond frond-${index} ambient-loop`} key={`leaf-${index}`} style={{ "--breeze-delay": `${index * -1.8}s`, "--breeze-duration": `${9 + index}s` } as CSSProperties}><TropicalLeaf fern={index % 2 === 0} /></div>)}
    {[{ x: 12, y: 25, d: 1 }, { x: 73, y: 24, d: -1 }, { x: 36, y: 73, d: 1 }, { x: 81, y: 66, d: -1 }, { x: 19, y: 60, d: 1 }].map((fly, index) => <div className={`butterfly-flight butterfly-${index} ambient-loop`} key={`fly-${index}`} style={{ left: `${fly.x}%`, top: `${fly.y}%`, "--flight-direction": fly.d, "--flight-delay": `${index * -5}s`, "--flight-duration": `${22 + index * 3}s` } as CSSProperties}><Butterfly /></div>)}
    {Array.from({ length: 10 }, (_, index) => <i key={`mote-${index}`} className="garden-mote ambient-loop" style={{ left: `${8 + (index * 29) % 85}%`, top: `${17 + (index * 17) % 67}%`, animationDelay: `${index * -.7}s` }} />)}
  </div>;
}
