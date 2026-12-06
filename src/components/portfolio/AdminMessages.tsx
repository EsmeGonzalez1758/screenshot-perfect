import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Mail, MailOpen, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import type { Tables } from "@/integrations/supabase/types";

export function AdminMessages() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Tables<"contact_messages"> | null>(null);
  const [busy, setBusy] = useState(false);
  const messages = useQuery({ queryKey: ["admin", "messages", page, filter], queryFn: async () => {
    let q = supabase.from("contact_messages").select("*", { count: "exact" }).order("created_at", { ascending: false }).order("id");
    if (filter === "unread") q = q.eq("is_read", false);
    const result = await q.range(page * 20, page * 20 + 19);
    if (result.error) throw new Error("No se pudieron cargar los mensajes.");
    return { rows: result.data, count: result.count ?? 0 };
  } });
  async function mark(row: Tables<"contact_messages">) {
    setBusy(true);
    const res = await supabase.from("contact_messages").update({ is_read: !row.is_read }).eq("id", row.id).select("id").single();
    setBusy(false);
    if (res.error) { toast.error("No se pudo cambiar el estado."); return; }
    if (selected?.id === row.id) setSelected({ ...row, is_read: !row.is_read });
    void queryClient.invalidateQueries({ queryKey: ["admin"] });
  }
  async function remove(row: Tables<"contact_messages">) {
    if (!window.confirm(`¿Eliminar el mensaje «${row.subject}»?`)) return;
    setBusy(true);
    const res = await supabase.from("contact_messages").delete().eq("id", row.id).select("id").single();
    setBusy(false);
    if (res.error) { toast.error("No se pudo eliminar el mensaje."); return; }
    if (selected?.id === row.id) setSelected(null);
    toast.success("Mensaje eliminado.");
    void queryClient.invalidateQueries({ queryKey: ["admin"] });
  }
  return <div>
    <div className="mb-6 flex items-center justify-between gap-4"><h2 className="font-display text-2xl">Mensajes</h2><select aria-label="Filtrar mensajes" value={filter} onChange={(e) => { setFilter(e.target.value); setPage(0); }} className="rounded-md border border-input bg-background px-3 py-2 text-sm"><option value="all">Todos</option><option value="unread">Pendientes</option></select></div>
    {messages.isPending ? <p className="text-muted-foreground">Cargando mensajes…</p> : messages.isError ? <div><p role="alert" className="text-destructive">{messages.error.message}</p><Button variant="outline" onClick={() => void messages.refetch()}>Reintentar</Button></div> : <>
      {messages.data.rows.length === 0 && <p className="py-12 text-center text-muted-foreground">No hay mensajes {filter === "unread" ? "pendientes" : "recibidos"}.</p>}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="divide-y divide-border">{messages.data.rows.map((m) => <article key={m.id} className="flex gap-3 py-4"><Button variant="ghost" className="h-auto min-w-0 flex-1 justify-start whitespace-normal px-2 text-left" onClick={() => setSelected(m)}><div className="w-full min-w-0"><div className="flex items-center gap-2">{m.is_read ? <MailOpen className="shrink-0 text-muted-foreground" /> : <Mail className="shrink-0 text-brand-cyan" />}<span className="truncate font-medium">{m.subject}</span></div><p className="mt-1 truncate text-xs text-muted-foreground">{m.name} · {new Date(m.created_at).toLocaleDateString("es-MX")}</p></div></Button><Button variant="ghost" size="icon" title="Eliminar mensaje" aria-label={`Eliminar mensaje ${m.subject}`} disabled={busy} onClick={() => void remove(m)}><Trash2 /></Button></article>)}</div>
        {selected && <article className="min-w-0 border-l border-border pl-5"><p className="mb-2 text-xs text-brand-cyan">{selected.is_read ? "Leído" : "Pendiente"} · {new Date(selected.created_at).toLocaleString("es-MX")}</p><h3 className="break-words text-xl font-medium">{selected.subject}</h3><p className="mt-3 break-words text-sm">{selected.name}</p><a className="break-all text-sm text-primary" href={`mailto:${selected.email}`}>{selected.email}</a><p className="my-6 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{selected.message}</p><Button variant="outline" disabled={busy} onClick={() => void mark(selected)}><Check />{selected.is_read ? "Marcar pendiente" : "Marcar leído"}</Button></article>}
      </div>
      <div className="mt-6 flex items-center justify-end gap-3"><span className="text-xs text-muted-foreground">{messages.data.count} mensajes · Página {page + 1}</span><Button variant="outline" size="icon" aria-label="Página anterior" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Página siguiente" disabled={(page + 1) * 20 >= messages.data.count} onClick={() => setPage(page + 1)}><ChevronRight /></Button></div>
    </>}
  </div>;
}