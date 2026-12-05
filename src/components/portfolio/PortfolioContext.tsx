import { createContext, useContext, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { fallbackContent, fetchPublicContent, type PortfolioContent } from "@/lib/portfolio-content";

const Ctx = createContext<PortfolioContent>(fallbackContent);

// The bundled copy paints first (also in the static GitHub Pages export); saved content replaces it once loaded.
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const { data } = useQuery({ queryKey: ["portfolio", "public"], queryFn: fetchPublicContent, staleTime: 60_000, retry: 1 });
  return <Ctx.Provider value={data ?? fallbackContent}>{children}</Ctx.Provider>;
}

export const usePortfolio = () => useContext(Ctx);
