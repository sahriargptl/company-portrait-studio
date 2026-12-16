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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Static export (user's hosting has no Node.js)

- The site must stay fully prerenderable: every route is listed in `pages` in vite.config.ts, with no server functions, loaders that need a server, or client-only content. Why: the user hosts a plain HTML/PHP copy elsewhere.
- `bun scripts/export-static.ts <dir>` builds that copy: scripts are stripped, links become `*.html`, images are downloaded to `images/`, and `/contact` becomes `contact.php` with `scripts/contact-handler.php` prepended. Add a new route to both `pages` and the script's `PAGES` map.
- Anything interactive must work without React in the export (the script adds only the mobile-menu toggle). The contact form's field names must match `scripts/contact-handler.php`.
