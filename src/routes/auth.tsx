import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, LogIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Acceso privado | Portafolio de Esmeralda" },
    { name: "description", content: "Acceso privado a la administración del portafolio de Esmeralda." },
    { property: "og:title", content: "Acceso privado | Portafolio de Esmeralda" },
    { property: "og:description", content: "Acceso exclusivo para administrar el portafolio profesional." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex,nofollow" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const role = await supabase.rpc("is_portfolio_admin");
      if (!active) return;
      if (role.data) void navigate({ to: "/admin", search: { tab: "summary" }, replace: true });
      else setError("Esta cuenta no tiene permisos para administrar el portafolio.");
    });
    return () => { active = false; };
  }, [navigate]);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const result = await supabase.auth.signInWithPassword({ email: String(fd.get("email") ?? "").trim(), password: String(fd.get("password") ?? "") });
      if (result.error) throw new Error("No se pudo iniciar sesión. Revisa tu correo y contraseña.");
      const role = await supabase.rpc("is_portfolio_admin");
      if (role.error || !role.data) {
        await supabase.auth.signOut();
        throw new Error("Esta cuenta no tiene permisos para administrar el portafolio.");
      }
      await navigate({ to: "/admin", search: { tab: "summary" }, replace: true });
    } catch (err) { setError(err instanceof Error ? err.message : "No se pudo iniciar sesión."); }
    finally { setBusy(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12">
    <div className="w-full max-w-sm">
      <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" /> Volver al portafolio</Link>
      <LockKeyhole className="mb-5 h-8 w-8 text-primary" />
      <p className="mb-2 font-display text-sm text-brand-cyan">ES · Administración</p>
      <h1 className="mb-8 font-display text-3xl font-semibold">Acceso privado</h1>
      <form className="space-y-5" onSubmit={login}>
        <div><label htmlFor="login-email" className="mb-2 block text-sm">Correo electrónico</label><Input id="login-email" name="email" type="email" required autoComplete="username" /></div>
        <div><label htmlFor="login-password" className="mb-2 block text-sm">Contraseña</label><div className="relative"><Input id="login-password" name="password" type={visible ? "text" : "password"} required autoComplete="current-password" className="pr-12" /><Button type="button" variant="ghost" size="icon" title={visible ? "Ocultar contraseña" : "Mostrar contraseña"} aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} className="absolute right-0 top-0" onClick={() => setVisible(!visible)}>{visible ? <EyeOff /> : <Eye />}</Button></div></div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button className="w-full" disabled={busy} type="submit"><LogIn /> {busy ? "Ingresando…" : "Iniciar sesión"}</Button>
      </form>
    </div>
  </main>;
}