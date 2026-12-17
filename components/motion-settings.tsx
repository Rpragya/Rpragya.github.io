"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useScroll, useSpring, m } from "framer-motion";
import { Pause, Play } from "lucide-react";

const MotionSettings = createContext({ paused: false, reduced: false, ambientEnabled: true, toggle: () => {} });
export function usePortfolioMotion() { return useContext(MotionSettings); }

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotionPreference(update: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
function readMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}
function readServerMotionPreference() {
  return false;
}

export function PortfolioMotionProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribeToMotionPreference, readMotionPreference, readServerMotionPreference);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.motionPaused = String(paused || reduced);
    return () => { delete document.documentElement.dataset.motionPaused; };
  }, [paused, reduced]);
  return <MotionSettings.Provider value={{ paused, reduced, ambientEnabled: !paused && !reduced, toggle: () => setPaused(value => !value) }}>{children}</MotionSettings.Provider>;
}

export function MotionControls() {
  const { paused, reduced, toggle } = usePortfolioMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <><m.div className="reading-progress" style={{ scaleX: reduced ? scrollYProgress : progress }} aria-hidden="true" /><button className="ambient-motion-toggle" aria-pressed={paused} aria-label={reduced ? "Reduced motion enabled by your device" : paused ? "Resume ambient motion" : "Pause ambient motion"} disabled={reduced} onClick={toggle}>{paused || reduced ? <Play size={14} /> : <Pause size={14} />}<span>{reduced ? "Reduced motion" : paused ? "Resume motion" : "Pause motion"}</span></button></>;
}

export function ScrollChoreography() {
  const { reduced, paused } = usePortfolioMotion();
  useEffect(() => {
    if (reduced || paused) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        if (typeof element.animate !== "function") continue;
        const animation = element.animate([
          { opacity: .35, transform: "translate3d(0, 34px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: .12 });
    document.querySelectorAll(".section-title-row, .overview-layout, .project-highlights li, .skill-evidence article, .ai-flow li, .foundations > div").forEach(element => observer.observe(element));
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); };
  }, [reduced, paused]);
  return null;
}
