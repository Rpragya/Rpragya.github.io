"use client";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePortfolioMotion } from "./motion-settings";

function Squirrel() {
  return <svg viewBox="0 0 110 90" fill="none" aria-hidden="true"><g className="squirrel-tail ambient-loop"><path d="M47 61C13 70 1 46 9 22 14 7 35 4 43 18c6 11-1 23-12 19 3 13 20 10 26 23Z" fill="#aa744e" stroke="#d4a77a" strokeWidth="1.4" /><path d="M40 58C19 58 12 38 20 25c5-8 17-8 16 1" stroke="#e1bc8f" strokeWidth="5" strokeLinecap="round" /></g><g className="squirrel-body"><path d="M41 67c-2-19 10-32 24-27 15 4 23 23 12 33-11 10-32 7-36-6Z" fill="#ad7c55" /><ellipse cx="65" cy="61" rx="10" ry="15" fill="#dec59f" /><path d="M66 45c-4-12 1-21 12-23l4-13 8 12c15 0 21 16 10 24-9 5-26 9-34 0Z" fill="#bd8b60" /><path d="m80 24 3-9 4 9" fill="#dfba91" /><circle cx="94" cy="31" r="3" fill="#211a17" /><circle cx="95" cy="30" r=".8" fill="#fff5df" /><path d="m105 37 3 2-4 2" fill="#423026" /><path d="m73 55 12-5m-25 24-13 5m27-6 11 5" stroke="#aa754d" strokeWidth="6" strokeLinecap="round" /><path d="M83 47c4 2 9 2 13-1" stroke="#6a442d" strokeWidth="1.4" strokeLinecap="round" /></g></svg>;
}

export default function WoodlandCursor() {
  const { ambientEnabled } = usePortfolioMotion();
  const [visible, setVisible] = useState(false);
  const [chasing, setChasing] = useState(false);
  const x = useMotionValue(0); const y = useMotionValue(0); const facing = useMotionValue(1);
  const followX = useSpring(x, { stiffness: 75, damping: 18, mass: .8 });
  const followY = useSpring(y, { stiffness: 75, damping: 18, mass: .8 });
  const previousX = useRef(0);
  useEffect(() => {
    if (!ambientEnabled) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    let initialized = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reset = () => { setVisible(false); setChasing(false); document.body.classList.remove("has-woodland-cursor"); initialized = false; };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || document.hidden) { reset(); return; }
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable=true], [data-native-cursor]")) { reset(); return; }
      if (Math.abs(event.clientX - previousX.current) > 2) facing.set(event.clientX > previousX.current ? 1 : -1);
      const tx = Math.max(2, Math.min(window.innerWidth - 90, event.clientX + (facing.get() === 1 ? -83 : 25)));
      const ty = Math.max(2, Math.min(window.innerHeight - 78, event.clientY + 17));
      if (!initialized) { followX.jump(tx); followY.jump(ty); initialized = true; }
      previousX.current = event.clientX;
      x.set(tx); y.set(ty); setVisible(true); setChasing(true); document.body.classList.add("has-woodland-cursor");
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setChasing(false), 150);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("blur", reset); media.addEventListener("change", reset);
    return () => { window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", reset); document.removeEventListener("visibilitychange", reset); window.removeEventListener("blur", reset); media.removeEventListener("change", reset); if (timer) clearTimeout(timer); reset(); };
  }, [ambientEnabled, x, y, followX, followY, facing]);
  return ambientEnabled && visible ? <m.div className={`woodland-follower${chasing ? " is-chasing" : ""}`} style={{ x: followX, y: followY }} aria-hidden="true"><m.div style={{ scaleX: facing }}><Squirrel /></m.div></m.div> : null;
}
