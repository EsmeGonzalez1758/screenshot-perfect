import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileImage, FileText, Trash2, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { MEDIA_BUCKET } from "@/lib/portfolio-content";

export function AdminMedia() {
  const qc = useQueryClient();
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const files = useQuery({ queryKey: ["admin", "files", page], queryFn: async () => {
    const res = await supabase.storage.from(MEDIA_BUCKET).list("", { limit: 20, offset: page * 20, sortBy: { column: "created_at", order: "desc" } });
    if (res.error) throw new Error("No se pudieron cargar los archivos.");
    return res.data;
  } });
  async function open(name: string) {
    const res = await supabase.storage.from(MEDIA_BUCKET).createSignedUrl(name, 300);
    if (res.error) { toast.error("No se pudo abrir el archivo."); return; }
    window.open(res.data.signedUrl, "_blank", "noopener,noreferrer");
  }
  async function remove(name: string) {
    if (!window.confirm("¿Eliminar este archivo? Los archivos en uso no se pueden borrar.")) return;
    setBusy(true);
    // The database independently checks ALL saved references, including unpublished rows.
    const ref = `storage:${name}`;
    const used = await supabase.from("portfolio_content").select("id", { count: "exact", head: true }).or(`data->>image.eq.${ref},data->>photo.eq.${ref},data->>cvUrl.eq.${ref},data->>icon.eq.${ref}`);
    if (used.error || used.count) { setBusy(false); toast.error("Este archivo sigue en uso y no se puede eliminar."); return; }
    const res = await supabase.storage.from(MEDIA_BUCKET).remove([name]);
    setBusy(false);
    if (res.error || res.data.length === 0) { toast.error("No se pudo eliminar el archivo; puede estar en uso."); return; }
    toast.success("Archivo eliminado."); void qc.invalidateQueries({ queryKey: ["admin", "files"] });
  }
  return <div><h2 className="mb-6 font-display text-2xl">Archivos</h2>
    {files.isPending ? <p className="text-muted-foreground">Cargando archivos…</p> : files.isError ? <p role="alert" className="text-destructive">{files.error.message}</p> : <>
      {files.data.length === 0 && <p className="py-12 text-center text-muted-foreground">No hay archivos subidos en esta página.</p>}
      <div className="divide-y divide-border">{files.data.map((f) => <div key={f.id ?? f.name} className="flex items-center gap-3 py-4">{f.name.endsWith(".pdf") ? <FileText className="shrink-0 text-primary" /> : <FileImage className="shrink-0 text-brand-cyan" />}<span className="min-w-0 flex-1 truncate text-sm">{f.name}</span><Button variant="ghost" size="icon" aria-label={`Abrir ${f.name}`} title="Abrir archivo" onClick={() => void open(f.name)}><ExternalLink /></Button><Button variant="ghost" size="icon" aria-label={`Eliminar ${f.name}`} title="Eliminar archivo sin uso" disabled={busy} onClick={() => void remove(f.name)}><Trash2 /></Button></div>)}</div>
      <div className="mt-6 flex justify-end gap-2"><Button variant="outline" size="icon" aria-label="Página anterior" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Página siguiente" disabled={files.data.length < 20} onClick={() => setPage(page + 1)}><ChevronRight /></Button></div>
    </>}
  </div>;
}