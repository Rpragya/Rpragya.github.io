"use client";
import { m, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePortfolioMotion } from "./motion-settings";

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
    let initialized = false;
    let pointer: { x: number; y: number } | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const body = document.body;
    const clear = () => {
      setVisible(false);
      setChasing(false);
      body.removeAttribute("data-portfolio-cursor");
      initialized = false;
      if (timer) clearTimeout(timer);
    };
    const reset = () => { pointer = undefined; clear(); };
    const update = (moving = false) => {
      if (!pointer || document.hidden) { clear(); return; }
      const target = document.elementFromPoint(pointer.x, pointer.y);
      if (!target || target.closest("input, textarea, select, [contenteditable=true], [data-native-cursor], .floating-dock, .ambient-motion-toggle") || document.querySelector(".contact-book:modal")) {
        clear();
        return;
      }
      if (!target.closest(".opening-stage")) {
        if (initialized) clear();
        body.dataset.portfolioCursor = "tech";
        return;
      }
      const { x: px, y: py } = pointer;
      body.dataset.portfolioCursor = "woodland";
      if (moving && Math.abs(px - previousX.current) > 2) facing.set(px > previousX.current ? 1 : -1);
      const tx = Math.max(2, Math.min(window.innerWidth - 90, px + (facing.get() === 1 ? -97 : 24)));
      const ty = Math.max(2, Math.min(window.innerHeight - 72, py + 16));
      if (!initialized) {
        followX.jump(tx);
        followY.jump(ty);
        initialized = true;
        setVisible(true);
      }
      previousX.current = px;
      x.set(tx);
      y.set(ty);
      if (moving) {
        setChasing(true);
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => setChasing(false), 150);
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") { reset(); return; }
      pointer = { x: event.clientX, y: event.clientY };
      update(true);
    };
    const scroll = () => update();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [ambientEnabled, x, y, followX, followY, facing]);
  return ambientEnabled && visible ? (
    <m.div className={`woodland-follower${chasing ? " is-chasing" : ""}`} style={{ x: followX, y: followY }} aria-hidden="true">
      <m.div style={{ scaleX: facing }}>
        <Image className="squirrel-sprite ambient-loop" src="/cursors/squirrel-hd.webp" alt="" width={88} height={64} />
      </m.div>
    </m.div>
  ) : null;
}
