import { useEffect, useRef } from "react";

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["67,130,223", "170,204,214", "70,71,174", "34,211,238"];
    let w = 0, h = 0, raf = 0;
    type P = { x: number; y: number; r: number; vx: number; vy: number; c: string; a: number };
    let ps: P[] = [];
    const init = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = Math.min(70, Math.round((w * h) / 22000));
      ps = Array.from({ length: n }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * w, y: Math.random() * h,
          r: 0.6 + depth * 2.2,
          vx: (Math.random() - 0.5) * 0.15 * (0.4 + depth),
          vy: (Math.random() - 0.5) * 0.15 * (0.4 + depth),
          c: colors[Math.floor(Math.random() * colors.length)] ?? "67,130,223",
          a: 0.25 + depth * 0.5,
        };
      });
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.beginPath();
        ctx.shadowBlur = p.r * 4;
        ctx.shadowColor = `rgba(${p.c},0.8)`;
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    init();
    draw();
    window.addEventListener("resize", init);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-70" />;
}
