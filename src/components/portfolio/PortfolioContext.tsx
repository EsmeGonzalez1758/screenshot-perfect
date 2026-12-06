import { createContext, useContext, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { fallbackContent, fetchPublicContent, type PortfolioContent } from "@/lib/portfolio-content";

const Ctx = createContext<PortfolioContent>(fallbackContent);
// Never resurrect locally bundled projects after an administrator makes them private.
const firstPaint: PortfolioContent = { ...fallbackContent, projects: [], education: [], experience: [], technologies: [], skills: [], interests: [] };

// The bundled copy paints first (also in the static GitHub Pages export); saved content replaces it once loaded.
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const { data, isError } = useQuery({ queryKey: ["portfolio", "public"], queryFn: fetchPublicContent, staleTime: 60_000, refetchInterval: 60_000, retry: 1 });
  return <Ctx.Provider value={isError ? firstPaint : data ?? firstPaint}>
    {isError && <p role="alert" className="relative z-40 mx-auto mt-20 max-w-6xl px-5 text-sm text-destructive">No se pudo cargar el contenido actualizado. Inténtalo de nuevo más tarde.</p>}
    {children}
  </Ctx.Provider>;
}

export const usePortfolio = () => useContext(Ctx);
