"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function ShareCaseStudy() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(window.location.href); setStatus("Link copied"); }
    catch { setStatus("Copy the URL from your browser’s address bar."); }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3000);
  }
  return <div className="share-case"><button className="control-button" onClick={copy}>{status === "Link copied" ? <Check size={15} /> : <Copy size={15} />}Copy case-study link</button><span role="status">{status}</span></div>;
}
