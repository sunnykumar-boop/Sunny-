# Sunny Kumar — Personal Portfolio

**Web Developer · Graphic Designer · Video Editor**  
*Code. Design. Create.*

## Highlights
- **Supabase Backend Connected** (`supabase-config.js`):
  - `sk_portfolio_profile` — Name, email, phone, age, experience, location, bio, resume PDF URL & social links.
  - `sk_portfolio_projects` — Portfolio cards, categories, live URLs & repo URLs (including **Pranny Films**).
  - `sk_portfolio_experiences` — Alternating Experience timeline entries.
  - `sk_portfolio_toolkit` — Skills grouped by `code`, `design`, and `video`.
  - `sk_contact_messages` — Private write-only inbox storing contact form submissions securely via RLS (no public `SELECT`).
- **Editorial Obsidian · Warm Cream · Vermilion** (`#09090b` / `#f4f1ea` / `#ff5c35`) theme with Dark / Light toggle.
- **Live Pranny Films Embed**: Interactive lazy-loaded preview of `https://sunnykumar-boop.github.io/PRANNY-/`.
- **Inline Resume PDF Viewer**: Displays `assets/resume.pdf` directly with Open Full PDF and Download buttons.

## Quick Customization
- Edit any row directly in **Supabase Table Editor** (`sk_*` tables) — the live site syncs automatically on refresh!
- Only the public **publishable key** (`sb_publishable_...`) is used in [supabase-config.js](supabase-config.js). Never put a secret or `service_role` key in frontend code.
- Local fallback values remain inside `PORTFOLIO_CONFIG` in `script.js` so the page still renders instantly offline.
