import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export function Intro({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(1);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 300 : 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setPct(Math.max(1, Math.round(p * 100)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        setTimeout(onDone, reduce ? 50 : 500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${leaving ? "opacity-0" : "opacity-100"}`}
      aria-label="Cargando portafolio"
      role="status"
    >
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative font-display text-7xl font-bold text-gradient">{profile.initials}</div>
      <div className="relative mt-8 h-1 w-56 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-linear-to-r from-brand-violet via-primary to-brand-cyan" style={{ width: `${pct}%` }} />
      </div>
      <p className="relative mt-3 font-display text-sm tabular-nums text-muted-foreground">{pct}%</p>
    </div>
  );
}
