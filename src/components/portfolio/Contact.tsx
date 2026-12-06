import { Bell, Mail, MessageCircle, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { isFilled } from "@/data/portfolio";
import { supabase } from "@/integrations/supabase/client";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { usePortfolio } from "./PortfolioContext";
import { Reveal, SectionTitle } from "./Reveal";
import { Button } from "@/components/ui/button";

export function Contact() {
  const { contact } = usePortfolio();
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "ok" | "error"; text?: string }>({ kind: "idle" });
  const requestId = useRef<string | null>(null);
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = contactSchema.safeParse(Object.fromEntries(["name", "email", "subject", "message"].map((k) => [k, String(fd.get(k) ?? "")])));
    if (!parsed.success) {
      const next: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as keyof ContactInput] ??= issue.message;
      setErrors(next);
      setStatus({ kind: "error", text: "Revisa los campos marcados." });
      return;
    }
    setErrors({});
    // Bots usually fill the hidden field or submit instantly.
    if (String(fd.get("website") ?? "") || Date.now() - startedAt.current < 2500) {
      setStatus({ kind: "error", text: "No se pudo enviar. Espera unos segundos e inténtalo de nuevo." });
      return;
    }
    requestId.current ??= crypto.randomUUID();
    setStatus({ kind: "sending" });
    let error: { message: string } | null;
    try {
      const result = await supabase.rpc("submit_contact", { p_request_id: requestId.current, p_name: parsed.data.name, p_email: parsed.data.email, p_subject: parsed.data.subject, p_message: parsed.data.message, p_website: "" });
      error = result.error;
    } catch {
      error = { message: "No se pudo conectar" };
    }
    if (error) {
      setStatus({ kind: "error", text: error.message.includes("Espera") ? "Ya recibimos un mensaje reciente desde este correo. Espera un momento antes de enviar otro." : "No se pudo enviar tu mensaje. Inténtalo de nuevo más tarde." });
      return;
    }
    requestId.current = null;
    form.reset();
    setStatus({ kind: "ok", text: "¡Gracias! Tu mensaje se envió correctamente." });
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionTitle eyebrow="Hablemos" title="Contacto" />
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal><ContactVisual /></Reveal>
        <Reveal delay={120}>
          <form className="glass-card relative space-y-4 p-6" onSubmit={onSubmit} noValidate>
            <p className="text-sm text-muted-foreground">{contact.availability}</p>
            {isFilled(contact.location) && <p className="text-sm text-accent">{contact.location}</p>}
            <Field id="name" label="Nombre" error={errors.name} />
            <Field id="email" label="Correo electrónico" type="email" error={errors.email} />
            <Field id="subject" label="Asunto" error={errors.subject} />
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Mensaje</label>
              <textarea id="message" name="message" rows={5} maxLength={5000} aria-invalid={!!errors.message} className="w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <div className="absolute -left-[9999px]" aria-hidden>
              <label htmlFor="website">Sitio web</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <Button type="submit" disabled={status.kind === "sending"} className="btn-iris inline-flex h-auto w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground disabled:cursor-not-allowed">
              <Send className="h-4 w-4" /> {status.kind === "sending" ? "Enviando…" : "Enviar"}
            </Button>
            {status.text && (
              <p role="status" className={`text-center text-sm ${status.kind === "ok" ? "text-brand-cyan" : "text-destructive"}`}>{status.text}</p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ id, label, type = "text", error }: { id: string; label: string; type?: string; error?: string | undefined }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} name={id} type={type} aria-invalid={!!error} className="w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-md" aria-hidden>
      <div className="absolute inset-[15%] rounded-full bg-brand-violet/30 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-t-xl border border-primary/60 bg-card p-3">
          <div className="rounded-md bg-background p-3 font-mono text-xs leading-relaxed">
            <p className="text-brand-cyan">send(<span className="text-accent">"¡Hola!"</span>)</p>
            <p className="text-muted-foreground">// esperando tu mensaje<span className="animate-blink">▍</span></p>
            <div className="mt-2 h-1.5 w-2/3 rounded bg-primary/60" /><div className="mt-1.5 h-1.5 w-1/2 rounded bg-brand-violet/70" />
          </div>
        </div>
        <div className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-xl bg-secondary" />
      </div>
      <div className="glass-card animate-float absolute left-0 top-[8%] p-3"><Mail className="h-7 w-7 text-primary" /></div>
      <div className="glass-card animate-float-slow absolute right-[4%] top-0 flex items-center gap-2 px-3 py-2 text-xs" style={{ animationDelay: "-2s" }}>
        <MessageCircle className="h-4 w-4 text-brand-cyan" /> Nuevo mensaje
      </div>
      <div className="glass-card animate-float absolute bottom-[6%] right-0 p-3" style={{ animationDelay: "-4s" }}>
        <span className="relative flex">
          <span className="animate-ping-soft absolute inset-0 rounded-full bg-primary/50" />
          <Bell className="relative h-6 w-6 text-accent" />
        </span>
      </div>
      <div className="glass-card animate-float-slow absolute bottom-[14%] left-[4%] p-2.5" style={{ animationDelay: "-1s" }}><Mail className="h-5 w-5 text-brand-cyan" /></div>
      {[["10%", "55%"], ["85%", "45%"], ["50%", "5%"], ["30%", "90%"]].map(([l, t], i) => (
        <span key={i} className="animate-ping-soft absolute h-1.5 w-1.5 rounded-full bg-brand-cyan" style={{ left: l, top: t, animationDelay: `${i * 0.6}s` }} />
      ))}
    </div>
  );
}
