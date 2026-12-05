import type { ComponentType } from "react";
import { SiAndroidstudio, SiBootstrap, SiCss, SiGit, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiPython } from "react-icons/si";
import { BarChart3, FileSpreadsheet, Sparkles } from "lucide-react";
import type { TechKey } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { SectionTitle } from "./Reveal";

const icons: Record<TechKey, ComponentType<{ className?: string }>> = {
  html: SiHtml5, css: SiCss, js: SiJavascript, bootstrap: SiBootstrap, ai: Sparkles, android: SiAndroidstudio,
  mysql: SiMysql, mongodb: SiMongodb, python: SiPython, powerbi: BarChart3, excel: FileSpreadsheet, git: SiGit,
};

export const techIcons = icons;

export function TechMarquee() {
  const { technologies } = usePortfolio();
  const loop = [...technologies, ...technologies];
  return (
    <section aria-label="Tecnologías y herramientas" className="py-20">
      <SectionTitle eyebrow="Stack" title="Tecnologías y herramientas" />
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="animate-marquee flex w-max gap-14 group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => {
            const Icon = icons[t.key as TechKey] ?? Sparkles;
            return (
              <li key={i} aria-hidden={i >= technologies.length} className="flex shrink-0 flex-col items-center gap-3 text-accent transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_14px_var(--primary)]">
                <Icon className="h-12 w-12" />
                <span className="whitespace-nowrap text-sm">{t.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
