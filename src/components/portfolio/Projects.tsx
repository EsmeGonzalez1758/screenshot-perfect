import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { usePortfolio } from "./PortfolioContext";
import { Reveal, SectionTitle } from "./Reveal";

export function Projects() {
  const { projects } = usePortfolio();
  return (
    <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionTitle eyebrow="Mi trabajo" title="Portafolio" />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 100}>
            <article className="group h-full overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-2 hover:border-primary/70 hover:shadow-[var(--shadow-glow)]">
              {/* tabIndex permite mostrar los iconos con un toque en móviles */}
              <div tabIndex={0} className="relative aspect-video overflow-hidden outline-hidden">
                <img src={p.image} alt={`Captura de ${p.name}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center gap-5 bg-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label={`GitHub de ${p.name}`} className="rounded-full border border-primary/60 bg-card p-3 text-foreground transition-all hover:scale-110 hover:shadow-[var(--shadow-glow)]">
                      <SiGithub className="h-6 w-6" />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`Ver proyecto ${p.name}`} className="rounded-full border border-primary/60 bg-primary p-3 text-primary-foreground transition-all hover:scale-110 hover:shadow-[var(--shadow-glow)]">
                      <ExternalLink className="h-6 w-6" />
                    </a>
                  )}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => <li key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-accent">{t}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
