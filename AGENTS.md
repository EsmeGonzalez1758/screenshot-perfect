<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio
- All portfolio content lives in src/data/portfolio.ts; components in src/components/portfolio only render it — keeps data swappable for a future backend/admin.
- Bracketed values like "[TU CORREO]" are user placeholders; isFilled() hides links that still hold one.

## GitHub Pages export
- The static export is gated by PAGES_BUILD=1 in vite.config.ts (base path from VITE_BASE_PATH, prerender enabled); a plain Lovable build must stay untouched because the preview depends on it.
- The deployable folder is .output/public, and the workflow copies its index.html to 404.html so direct routes still resolve on Pages.
- Portfolio media is imported from src/assets, never from a hosted asset URL, so the Pages build carries the bytes itself.
