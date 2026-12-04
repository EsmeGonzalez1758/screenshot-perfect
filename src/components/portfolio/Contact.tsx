import { Bell, Mail, MessageCircle, Send } from "lucide-react";
import { contact, isFilled } from "@/data/portfolio";
import { Reveal, SectionTitle } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionTitle eyebrow="Hablemos" title="Contacto" />
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal><ContactVisual /></Reveal>
        <Reveal delay={120}>
          {/* Formulario visual: se conectará al Backend en la siguiente etapa. */}
          <form className="glass-card space-y-4 p-6" onSubmit={(e) => e.preventDefault()}>
            <p className="text-sm text-muted-foreground">{contact.availability}</p>
            {isFilled(contact.location) && <p className="text-sm text-accent">{contact.location}</p>}
            <Field id="name" label="Nombre" />
            <Field id="email" label="Correo electrónico" type="email" />
            <Field id="subject" label="Asunto" />
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Mensaje</label>
              <textarea id="message" name="message" rows={5} className="w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
            </div>
            <button type="submit" disabled title="El envío se activará en la siguiente etapa" className="btn-iris inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground disabled:cursor-not-allowed">
              <Send className="h-4 w-4" /> Enviar
            </button>
            <p className="text-center text-xs text-muted-foreground">El envío de mensajes se activará próximamente.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ id, label, type = "text" }: { id: string; label: string; type?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} name={id} type={type} className="w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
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
