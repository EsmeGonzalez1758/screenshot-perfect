import { Download, UserRound } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";

export function Hero() {
  const { profile } = usePortfolio();
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pt-24 pb-16 md:grid-cols-2">
      <div className="reveal is-visible">
        <p className="mb-3 font-display text-brand-cyan">Hola, soy</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
        <p className="mt-3 font-display text-xl text-gradient sm:text-2xl">{profile.title}</p>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#portfolio" className="btn-iris rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">{profile.primaryCta}</a>
          <a href="#contact" className="btn-iris rounded-full border border-primary/60 px-6 py-3 font-medium text-foreground">{profile.secondaryCta}</a>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-accent hover:text-foreground">
              <Download className="h-4 w-4" /> Descargar CV
            </a>
          )}
        </div>
      </div>
      <HeroVisual />
    </section>
  );
}

function HeroVisual() {
  const { profile } = usePortfolio();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]" aria-hidden>
      <div className="absolute inset-[12%] rounded-full bg-primary/25 blur-3xl" />
      {/* circuitos */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-primary/40">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 120h80l30 30h60" /><path d="M380 90h-70l-25 25h-40" />
          <path d="M30 300h70l30-30h50" /><path d="M370 320h-60l-30-30h-40" />
        </g>
        <g className="fill-brand-cyan">
          <circle cx="20" cy="120" r="4" /><circle cx="380" cy="90" r="4" /><circle cx="30" cy="300" r="4" /><circle cx="370" cy="320" r="4" />
        </g>
      </svg>
      {/* foto */}
      <div className="absolute inset-[20%] overflow-hidden rounded-full border-2 border-primary/60 bg-card shadow-[var(--shadow-glow)]">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover object-top" fetchPriority="high" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <UserRound className="h-16 w-16" />
            <span className="px-6 text-center text-xs">[ESPACIO PARA perfil.jpg]</span>
          </div>
        )}
      </div>
      {/* ventana de código */}
      <div className="glass-card animate-float absolute left-0 top-[6%] w-40 p-3 text-[10px] sm:w-48 sm:text-xs">
        <div className="mb-2 flex gap-1"><span className="h-2 w-2 rounded-full bg-destructive" /><span className="h-2 w-2 rounded-full bg-accent" /><span className="h-2 w-2 rounded-full bg-primary" /></div>
        <pre className="font-mono leading-relaxed text-accent">{`const dev = {\n  web: true,\n  data: "✓",\n};`}</pre>
      </div>
      {/* terminal */}
      <div className="glass-card animate-float-slow absolute bottom-[4%] right-0 w-44 p-3 font-mono text-[10px] sm:w-52 sm:text-xs" style={{ animationDelay: "-3s" }}>
        <p className="text-brand-cyan">$ npm run build</p>
        <p className="text-muted-foreground">✔ listo<span className="animate-blink">▍</span></p>
      </div>
      {/* laptop */}
      <div className="animate-float absolute bottom-[10%] left-[2%] w-28 sm:w-32" style={{ animationDelay: "-1.5s" }}>
        <div className="rounded-t-md border border-primary/60 bg-card p-1.5">
          <div className="h-14 rounded-sm bg-linear-to-br from-brand-deep to-brand-violet p-1.5">
            <div className="mb-1 h-1 w-10 rounded bg-accent/70" /><div className="mb-1 h-1 w-14 rounded bg-primary" /><div className="h-1 w-8 rounded bg-brand-cyan/70" />
          </div>
        </div>
        <div className="h-2 rounded-b-lg bg-secondary" />
      </div>
      {/* panel flotante */}
      <div className="glass-card animate-float-slow absolute right-[2%] top-[14%] w-24 p-2" style={{ animationDelay: "-5s" }}>
        <div className="flex h-10 items-end gap-1">
          {[40, 70, 55, 90, 65].map((v, i) => <div key={i} className="flex-1 rounded-sm bg-linear-to-t from-brand-violet to-primary" style={{ height: `${v}%` }} />)}
        </div>
      </div>
    </div>
  );
}
