import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, LayoutDashboard, UserRound, GraduationCap, Briefcase, Code2, FolderKanban, Mail, FileImage, Heart, LogOut, Plus, Pencil, Trash2, Eye, EyeOff, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { sectionNames } from "@/lib/admin-content";
import type { ContentRow, Section } from "@/lib/portfolio-content";
import { AdminEditor } from "@/components/portfolio/AdminEditor";
import { AdminMessages } from "@/components/portfolio/AdminMessages";
import { AdminMedia } from "@/components/portfolio/AdminMedia";

export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: (search: Record<string, unknown>) => ({ tab: typeof search["tab"] === "string" ? search["tab"] : "summary" }),
  head: () => ({ meta: [
    { title: "Administración | Portafolio de Esmeralda" },
    { name: "description", content: "Administración privada de contenido y mensajes del portafolio profesional." },
    { property: "og:title", content: "Administración | Portafolio de Esmeralda" },
    { property: "og:description", content: "Panel privado del portafolio profesional de Esmeralda." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex,nofollow" },
  ] }),
  component: AdminPage,
});

const menu = [
  { key: "summary", name: "Resumen", icon: LayoutDashboard },
  { key: "profile", name: "Perfil", icon: UserRound }, { key: "contact", name: "Contacto público", icon: Mail },
  { key: "education", name: "Formación", icon: GraduationCap }, { key: "experience", name: "Experiencia", icon: Briefcase },
  { key: "skills", name: "Habilidades", icon: Code2 }, { key: "technologies", name: "Tecnologías", icon: Code2 },
  { key: "interests", name: "Intereses", icon: Heart }, { key: "projects", name: "Proyectos", icon: FolderKanban },
  { key: "messages", name: "Mensajes", icon: Mail }, { key: "files", name: "Archivos", icon: FileImage },
];
function AdminPage() {
  const { tab: rawTab } = Route.useSearch();
  const tab = menu.some((m) => m.key === rawTab) ? rawTab : "summary";
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [leaving, setLeaving] = useState(false);
  async function logout() {
    setLeaving(true);
    await qc.cancelQueries(); qc.clear();
    const res = await supabase.auth.signOut();
    if (res.error) { toast.error("No se pudo cerrar la sesión. Inténtalo otra vez."); setLeaving(false); return; }
    await navigate({ to: "/auth", replace: true });
  }
  return <main className="min-h-screen bg-background">
    <header className="border-b border-border"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5"><div><p className="font-display text-sm text-brand-cyan">ES · Portafolio</p><h1 className="font-display text-2xl font-semibold">Administración</h1></div><div className="flex gap-2"><Button asChild variant="ghost"><Link to="/"><ArrowLeft />Portafolio</Link></Button><Button variant="outline" disabled={leaving} onClick={() => void logout()}><LogOut />Cerrar sesión</Button></div></div></header>
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:grid-cols-[200px_minmax(0,1fr)]">
      <nav aria-label="Administración" className="flex gap-1 overflow-x-auto border-b border-border pb-4 md:flex-col md:border-b-0 md:border-r md:pr-5">{menu.map((m) => <Button asChild key={m.key} variant={tab === m.key ? "secondary" : "ghost"} className="shrink-0 justify-start"><Link to="/admin" search={{ tab: m.key }}><m.icon />{m.name}</Link></Button>)}</nav>
      <section className="min-w-0">
        {tab === "summary" ? <Summary /> : tab === "messages" ? <AdminMessages /> : tab === "files" ? <AdminMedia /> : <ContentList key={tab} section={tab as Section} />}
      </section>
    </div>
  </main>;
}
function Summary() {
  const summary = useQuery({ queryKey: ["admin", "summary"], queryFn: async () => {
    const results = await Promise.all([
      supabase.from("portfolio_content").select("id", { head: true, count: "exact" }).eq("section", "projects"),
      supabase.from("portfolio_content").select("id", { head: true, count: "exact" }).eq("section", "projects").eq("published", true),
      supabase.from("contact_messages").select("id", { head: true, count: "exact" }),
      supabase.from("contact_messages").select("id", { head: true, count: "exact" }).eq("is_read", false),
    ]);
    if (results.some((r) => r.error)) throw new Error("No se pudo cargar el resumen.");
    return results.map((r) => r.count ?? 0);
  } });
  return <div><h2 className="mb-8 font-display text-2xl">Resumen</h2>{summary.isPending ? <p className="text-muted-foreground">Cargando resumen…</p> : summary.isError ? <p role="alert" className="text-destructive">{summary.error.message}</p> : <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">{["Proyectos", "Publicados", "Mensajes", "Pendientes"].map((name, i) => <div key={name} className="border-l-2 border-primary pl-4"><p className="font-display text-4xl text-foreground">{summary.data[i]}</p><p className="mt-2 text-sm text-muted-foreground">{name}</p></div>)}</div>}</div>;
}
function ContentList({ section }: { section: Section }) {
  const qc = useQueryClient();
  const [page, setPage] = useState(0);
  const [editor, setEditor] = useState<{ row: ContentRow | null } | null>(null);
  const [busy, setBusy] = useState(false);
  const rows = useQuery({ queryKey: ["admin", "content", section, page], queryFn: async () => {
    const res = await supabase.from("portfolio_content").select("id,section,data,sort_order,published", { count: "exact" }).eq("section", section).order("sort_order").order("id").range(page * 20, page * 20 + 19);
    if (res.error) throw new Error("No se pudo cargar esta sección.");
    return { rows: res.data as ContentRow[], count: res.count ?? 0 };
  } });
  function refresh() { void qc.invalidateQueries({ queryKey: ["admin"] }); void qc.invalidateQueries({ queryKey: ["portfolio"] }); }
  async function toggle(row: ContentRow) {
    setBusy(true);
    const res = await supabase.from("portfolio_content").update({ published: !row.published }).eq("id", row.id).select("id").single();
    setBusy(false);
    if (res.error) { toast.error("No se pudo cambiar la publicación."); return; }
    toast.success(row.published ? "Contenido oculto." : "Contenido publicado."); refresh();
  }
  async function remove(row: ContentRow) {
    if (!window.confirm(`¿Eliminar «${String(row.data["name"] ?? row.data["title"] ?? row.data["role"] ?? sectionNames[section])}»?`)) return;
    setBusy(true);
    const res = await supabase.from("portfolio_content").delete().eq("id", row.id).select("id").single();
    setBusy(false);
    if (res.error) { toast.error("No se pudo eliminar el contenido."); return; }
    toast.success("Contenido eliminado."); refresh();
  }
  const singleton = section === "profile" || section === "contact";
  return <div>
    <div className="mb-6 flex items-center justify-between gap-3"><h2 className="font-display text-2xl">{sectionNames[section]}</h2>{(!singleton || rows.data?.count === 0) && <Button onClick={() => setEditor({ row: null })}><Plus />Agregar</Button>}</div>
    {rows.isPending ? <p className="text-muted-foreground">Cargando contenido…</p> : rows.isError ? <div><p role="alert" className="text-destructive">{rows.error.message}</p><Button variant="outline" onClick={() => void rows.refetch()}>Reintentar</Button></div> : <>
      {rows.data.rows.length === 0 && <p className="py-12 text-center text-muted-foreground">No hay contenido en esta sección.</p>}
      <div className="divide-y divide-border">{rows.data.rows.map((r) => <article key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-5"><div className="min-w-0"><p className="break-words font-medium">{String(r.data["name"] ?? r.data["title"] ?? r.data["role"] ?? r.data["email"] ?? sectionNames[section])}</p><p className="mt-1 text-xs text-muted-foreground">Orden {r.sort_order}{!singleton && ` · ${r.published ? "Publicado" : "Privado"}`}</p></div><div className="flex gap-1"><Button variant="ghost" size="icon" aria-label={`Editar ${String(r.data["name"] ?? sectionNames[section])}`} title="Editar" onClick={() => setEditor({ row: r })}><Pencil /></Button>{!singleton && <><Button variant="ghost" size="icon" disabled={busy} aria-label={r.published ? "Ocultar contenido" : "Publicar contenido"} title={r.published ? "Ocultar" : "Publicar"} onClick={() => void toggle(r)}>{r.published ? <Eye /> : <EyeOff />}</Button><Button variant="ghost" size="icon" disabled={busy} aria-label="Eliminar contenido" title="Eliminar" onClick={() => void remove(r)}><Trash2 /></Button></>}</div></article>)}</div>
      {!singleton && <div className="mt-6 flex items-center justify-end gap-3"><span className="text-xs text-muted-foreground">{rows.data.count} registros · Página {page + 1}</span><Button variant="outline" size="icon" aria-label="Página anterior" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Página siguiente" disabled={(page + 1) * 20 >= rows.data.count} onClick={() => setPage(page + 1)}><ChevronRight /></Button></div>}
    </>}
    {editor && <AdminEditor row={editor.row} section={section} onClose={() => setEditor(null)} onSaved={() => { setEditor(null); toast.success("Cambios guardados."); refresh(); }} />}
  </div>;
}