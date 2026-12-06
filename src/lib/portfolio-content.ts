// Turns saved portfolio rows into the shape the public sections render.
// The bundled data in src/data/portfolio.ts is the first paint and the fallback when Supabase is unreachable.
import { supabase } from "@/integrations/supabase/client";
import * as fallbackData from "@/data/portfolio";

export const MEDIA_BUCKET = "portfolio-media";

export type Section = "profile" | "contact" | "education" | "experience" | "skills" | "technologies" | "interests" | "projects";

export type ContentRow = {
  id: string;
  section: string;
  data: Record<string, unknown>;
  sort_order: number;
  published: boolean;
};

export type Project = fallbackData.Project;

export type PortfolioContent = {
  profile: typeof fallbackData.profile;
  contact: typeof fallbackData.contact;
  education: { type: string; name: string; institution: string; period: string; description: string }[];
  experience: { role: string; org: string; period: string; items: string[] }[];
  technologies: { key: string; name: string }[];
  interests: { title: string; text: string }[];
  skills: string[];
  projects: Project[];
};

export const fallbackContent: PortfolioContent = {
  profile: fallbackData.profile,
  contact: fallbackData.contact,
  education: fallbackData.education,
  experience: fallbackData.experience,
  technologies: [...fallbackData.technologies],
  interests: fallbackData.interests,
  skills: fallbackData.skills,
  projects: fallbackData.projects,
};

const str = (v: unknown) => (typeof v === "string" ? v : "");
const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** "asset:key" points to a bundled file, "storage:path" to an uploaded one. */
export function fileRefs(rows: ContentRow[]) {
  const paths = new Set<string>();
  for (const r of rows) for (const k of ["image", "photo", "cvUrl", "icon"]) {
    const v = str(r.data[k]);
    if (v.startsWith("storage:")) paths.add(v.slice(8));
  }
  return [...paths];
}

export function resolveFile(ref: string, signed: Record<string, string>) {
  if (ref.startsWith("asset:")) return fallbackData.assetMap[ref.slice(6)] ?? "";
  if (ref.startsWith("storage:")) return signed[ref.slice(8)] ?? "";
  return ref;
}

/** Pure mapping, so it can be tested without a database. Unpublished rows never reach the page. */
export function buildContent(rows: ContentRow[], signed: Record<string, string> = {}): PortfolioContent {
  const live = [...rows].filter((r) => r.published).sort((a, b) => a.sort_order - b.sort_order);
  const of = (s: Section) => live.filter((r) => r.section === s).map((r) => r.data);
  const p = of("profile")[0];
  const c = of("contact")[0];
  return {
    profile: p
      ? { name: str(p["name"]), initials: str(p["initials"]), title: str(p["title"]), intro: str(p["intro"]), photo: resolveFile(str(p["photo"]), signed), primaryCta: str(p["primaryCta"]) || "Ver mis proyectos", secondaryCta: str(p["secondaryCta"]) || "Contactarme", cvUrl: resolveFile(str(p["cvUrl"]), signed) }
      : fallbackContent.profile,
    contact: c
      ? { email: str(c["email"]), linkedin: str(c["linkedin"]), github: str(c["github"]), location: str(c["location"]), availability: str(c["availability"]) }
      : fallbackContent.contact,
    education: of("education").map((d) => ({ type: str(d["type"]), name: str(d["name"]), institution: str(d["institution"]), period: str(d["period"]), description: str(d["description"]) })),
    experience: of("experience").map((d) => ({ role: str(d["role"]), org: str(d["org"]), period: str(d["period"]), items: list(d["items"]) })),
    technologies: of("technologies").map((d) => ({ key: str(d["key"]), name: str(d["name"]) })),
    interests: of("interests").map((d) => ({ title: str(d["title"]), text: str(d["text"]) })),
    skills: of("skills").map((d) => str(d["name"])),
    projects: of("projects").map((d) => {
      const proj: Project = { name: str(d["name"]), description: str(d["description"]), tech: list(d["tech"]), image: resolveFile(str(d["image"]), signed) };
      if (str(d["github"])) proj.github = str(d["github"]);
      if (str(d["demo"])) proj.demo = str(d["demo"]);
      return proj;
    }),
  };
}

export async function signFiles(paths: string[]) {
  if (!paths.length) return {};
  const { data, error } = await supabase.storage.from(MEDIA_BUCKET).createSignedUrls(paths, 300);
  if (error || data?.some((item) => item.error)) throw new Error("No se pudieron cargar los archivos.");
  const out: Record<string, string> = {};
  for (const item of data ?? []) if (item.path && item.signedUrl) out[item.path] = item.signedUrl;
  return out;
}

export async function fetchPublicContent(): Promise<PortfolioContent> {
  const rows: ContentRow[] = [];
  // Read bounded pages rather than silently losing content at the Data API's 1000-row limit.
  for (let offset = 0; ; offset += 200) {
    const { data, error } = await supabase.from("portfolio_content").select("id,section,data,sort_order,published").eq("published", true).order("sort_order").order("id").range(offset, offset + 199);
    if (error) throw new Error("No se pudo cargar el contenido");
    rows.push(...(data ?? []) as ContentRow[]);
    if (!data || data.length < 200) break;
  }
  return buildContent(rows, await signFiles(fileRefs(rows)));
}
