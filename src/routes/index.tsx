import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Intro } from "@/components/portfolio/Intro";
import { Navbar } from "@/components/portfolio/Navbar";
import { Particles } from "@/components/portfolio/Particles";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { TechMarquee } from "@/components/portfolio/TechMarquee";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { PortfolioProvider } from "@/components/portfolio/PortfolioContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Portafolio | Ingeniera en Sistemas Computacionales" },
      { name: "description", content: "Perfil, formación, experiencia, tecnologías y proyectos de desarrollo web y análisis de datos." },
      { property: "og:title", content: "Portafolio | Ingeniera en Sistemas Computacionales" },
      { property: "og:description", content: "Perfil, formación, experiencia, tecnologías y proyectos de desarrollo web y análisis de datos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [introDone, setIntroDone] = useState(false);
  const done = useCallback(() => setIntroDone(true), []);
  return (
    <PortfolioProvider>
      {!introDone && <Intro onDone={done} />}
      <Particles />
      <Navbar />
      <main className="relative isolate">
        <Hero />
        <About />
        <TechMarquee />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </PortfolioProvider>
  );
}
