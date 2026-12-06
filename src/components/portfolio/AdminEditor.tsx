import { useEffect, useState, type FormEvent } from "react";
import { Upload, Save, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { fields, iconNames, sectionNames, validateContent, validateMedia } from "@/lib/admin-content";
import { MEDIA_BUCKET, resolveFile, signFiles, type ContentRow, type Section } from "@/lib/portfolio-content";

export function AdminEditor({ row, section, onClose, onSaved }: { row: ContentRow | null; section: Section; onClose: () => void; onSaved: () => void }) {
  const [values, setValues] = useState<Record<string, string | string[]>>(() => {
    const out: Record<string, string | string[]> = {};
    for (const f of fields[section]) out[f.key] = row?.data[f.key] as string | string[] ?? (f.kind === "list" ? [] : "");
    return out;
  });
  const [order, setOrder] = useState(row?.sort_order ?? 0);
  const [published, setPublished] = useState(row?.published ?? true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [signed, setSigned] = useState<Record<string, string>>({});
  function change(key: string, value: string | string[]) { setValues((v) => ({ ...v, [key]: value })); }
  useEffect(() => {
    let active = true;
    const paths = Object.values(values).filter((v): v is string => typeof v === "string" && v.startsWith("storage:")).map((v) => v.slice(8));
    void signFiles(paths).then((urls) => { if (active) setSigned(urls); });
    return () => { active = false; };
  }, [values]);

  async function upload(key: string, file: File | undefined) {
    if (!file) return;
    setError(""); setBusy(true);
    try {
      validateMedia(file, key === "cvUrl");
      const extensions: Record<string, string> = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
      const name = `${crypto.randomUUID()}.${extensions[file.type] ?? "bin"}`;
      const result = await supabase.storage.from(MEDIA_BUCKET).upload(name, file, { upsert: false, contentType: file.type });
      if (result.error) throw new Error("No se pudo subir el archivo.");
      change(key, `storage:${name}`);
    } catch (err) { setError(err instanceof Error ? err.message : "No se pudo subir el archivo."); }
    finally { setBusy(false); }
  }
  async function save(e: FormEvent) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      validateContent(section, values);
      if (!Number.isInteger(order) || order < 0 || order > 100000) throw new Error("Revisa el orden de presentación.");
      const body = { section, data: values, sort_order: order, published };
      const result = row
        ? await supabase.from("portfolio_content").update(body).eq("id", row.id).select("id").single()
        : await supabase.from("portfolio_content").insert(body).select("id").single();
      if (result.error) throw new Error("No se pudo guardar. Revisa los campos y tus permisos.");
      onSaved();
    } catch (err) { setError(err instanceof Error ? err.message : "No se pudo guardar."); }
    finally { setBusy(false); }
  }
  return <Dialog open onOpenChange={(open) => { if (!open && !busy) onClose(); }}>
    <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto">
      <DialogHeader><DialogTitle>{row ? "Editar" : "Agregar"} · {sectionNames[section]}</DialogTitle></DialogHeader>
      <form className="space-y-5" onSubmit={save}>
        {fields[section].map((f) => {
          const val = values[f.key];
          const text = typeof val === "string" ? val : "";
          const src = resolveFile(text, signed);
          return <div key={f.key}>
            <label htmlFor={`edit-${f.key}`} className="mb-2 block text-sm font-medium">{f.label}{f.required ? " *" : ""}</label>
            {f.kind === "file" ? <div className="space-y-3">
              {src && (f.key === "cvUrl" ? <a href={src} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Abrir CV actual</a> : <img src={src} alt={f.label} className="h-32 w-full rounded-md border border-border object-contain" />)}
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="outline" asChild disabled={busy}><label><Upload /> {text ? "Reemplazar archivo" : "Subir archivo"}<input id={`edit-${f.key}`} type="file" className="sr-only" disabled={busy} accept={f.key === "cvUrl" ? "application/pdf" : "image/jpeg,image/png,image/webp"} onChange={(e) => void upload(f.key, e.target.files?.[0])} /></label></Button>
                {text && <Button type="button" variant="ghost" size="icon" title="Quitar archivo" aria-label={`Quitar ${f.label.toLowerCase()}`} onClick={() => change(f.key, "")}><X /></Button>}
              </div>
            </div> : f.kind === "list" ? <ListField id={`edit-${f.key}`} values={Array.isArray(val) ? val : []} onChange={(v) => change(f.key, v)} />
              : f.kind === "long" ? <Textarea id={`edit-${f.key}`} rows={5} required={f.required} maxLength={10000} value={text} onChange={(e) => change(f.key, e.target.value)} />
              : section === "technologies" && f.key === "key" ? <select id={`edit-${f.key}`} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={text} required onChange={(e) => change(f.key, e.target.value)}><option value="">Seleccionar icono</option>{Object.entries(iconNames).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select>
              : <Input id={`edit-${f.key}`} type={f.kind === "email" ? "email" : "text"} required={f.required} maxLength={10000} value={text} onChange={(e) => change(f.key, e.target.value)} />}
          </div>;
        })}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-border pt-5">
          <div><label htmlFor="edit-order" className="mb-2 block text-sm">Orden</label><Input id="edit-order" className="w-28" type="number" min={0} max={100000} step={1} value={order} onChange={(e) => setOrder(Number(e.target.value))} /></div>
          {!["profile", "contact"].includes(section) && <div className="flex items-center gap-3"><Switch id="edit-published" checked={published} onCheckedChange={setPublished} /><label htmlFor="edit-published" className="text-sm">Publicado</label></div>}
        </div>
        {error && <p role="alert" className="whitespace-pre-wrap text-sm text-destructive">{error}</p>}
        <div className="flex justify-end gap-2"><Button type="button" variant="outline" disabled={busy} onClick={onClose}>Cancelar</Button><Button disabled={busy} type="submit"><Save />{busy ? "Guardando…" : "Guardar cambios"}</Button></div>
      </form>
    </DialogContent>
  </Dialog>;
}

function ListField({ id, values, onChange }: { id: string; values: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState("");
  const add = () => { if (text.trim()) { onChange([...values, text.trim()]); setText(""); } };
  return <div className="space-y-2">
    {values.map((v, i) => <div key={i} className="flex items-start gap-2 rounded-md border border-border bg-secondary/40 px-3 py-2"><span className="min-w-0 flex-1 break-words text-sm">{v}</span><Button type="button" size="icon" variant="ghost" className="h-6 w-6 shrink-0" title="Quitar" aria-label={`Quitar elemento ${i + 1}`} onClick={() => onChange(values.filter((_, index) => i !== index))}><X /></Button></div>)}
    <div className="flex gap-2"><Input id={id} value={text} maxLength={10000} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} /><Button type="button" variant="outline" size="icon" aria-label="Agregar elemento" title="Agregar" onClick={add}><Plus /></Button></div>
  </div>;
}