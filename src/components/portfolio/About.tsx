import { Briefcase, Code2, Database, GraduationCap, LineChart, Smartphone } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { Reveal, SectionTitle } from "./Reveal";

const interestIcons = [Code2, Smartphone, Database, LineChart];

export function About() {
  const { contact, education, experience, interests, profile, skills } = usePortfolio();
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionTitle eyebrow="Conóceme" title="Acerca de mí" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="glass-card p-6 lg:col-span-2">
          <h3 className="mb-3 text-xl font-semibold">{profile.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{profile.intro}</p>
          <p className="mt-4 leading-relaxed text-accent">{contact.availability}</p>
        </Reveal>
        <Reveal className="glass-card p-6" delay={100}>
          <h3 className="mb-4 text-lg font-semibold">Habilidades</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s) => <li key={s} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-accent">{s}</li>)}
          </ul>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((it, i) => {
          const Icon = interestIcons[i] ?? Code2;
          return (
            <Reveal key={it.title} delay={i * 80} className="glass-card p-5 transition-transform duration-300 hover:-translate-y-1">
              <Icon className="mb-3 h-7 w-7 text-primary" />
              <h4 className="mb-1 font-semibold">{it.title}</h4>
              <p className="text-sm text-muted-foreground">{it.text}</p>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <Timeline title="Experiencia" icon={<Briefcase className="h-5 w-5" />}
          entries={experience.map((e) => ({ key: e.role + e.org, period: e.period, title: e.role, sub: e.org, body: <ul className="list-disc space-y-1 pl-4">{e.items.map((x) => <li key={x}>{x}</li>)}</ul> }))} />
        <Timeline title="Formación académica" icon={<GraduationCap className="h-5 w-5" />}
          entries={education.map((e) => ({ key: e.name, period: `${e.type} · ${e.period}`, title: e.name, sub: e.institution, body: <p>{e.description}</p> }))} />
      </div>
    </section>
  );
}

type Entry = { key: string; period: string; title: string; sub: string; body: React.ReactNode };

function Timeline({ title, icon, entries }: { title: string; icon: React.ReactNode; entries: Entry[] }) {
  return (
    <div>
      <Reveal className="mb-6 flex items-center gap-3">
        <span className="rounded-lg bg-primary/15 p-2 text-primary">{icon}</span>
        <h3 className="text-2xl font-semibold">{title}</h3>
      </Reveal>
      <ol className="relative space-y-6 border-l border-primary/30 pl-6">
        {entries.map((e, i) => (
          <li key={e.key} className="relative">
            <span className="absolute -left-[31px] top-5 h-3 w-3 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            <Reveal delay={i * 60} className="glass-card p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-brand-cyan">{e.period}</p>
              <h4 className="mt-1 font-semibold">{e.title}</h4>
              <p className="text-sm text-accent">{e.sub}</p>
              <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.body}</div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
