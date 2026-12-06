import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

// Client-only gate: sessions are stored in the browser, including on GitHub Pages.
// Supabase RLS independently authorizes every read/write behind this UI.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    const role = await supabase.rpc("is_portfolio_admin");
    if (role.error || !role.data) throw redirect({ to: "/auth" });
  },
  component: () => <Outlet />,
});