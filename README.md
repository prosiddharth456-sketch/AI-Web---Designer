# SiteCraft AI Pro — Website Studio

SiteCraft AI Pro upgrades the original browser-based website builder with a polished studio interface, reusable business sections, project backups, undo/redo, SEO metadata, hero-image uploads and an optional server-side Gemini integration.

## 1. Run the app (built-in generator)

**Requirements:** Node.js 20 or newer.

```powershell
npm install
npm start
```

Open `http://localhost:3000` in your browser. The built-in industry blueprint generator works without an API key. Running through the local server is recommended; it also makes the optional AI endpoint available.

## 2. Enable real Gemini generation (optional)

1. Copy `.env.example` to `.env`.
2. Add your Gemini API key to `GEMINI_API_KEY` in `.env`.
3. Keep `.env` private and never commit it to Git.
4. Restart the server with `npm start`.

The browser sends prompts to `/api/generate`; the server calls Gemini. The key is not stored in localStorage or exposed in frontend JavaScript. API availability, model access, quotas and billing depend on your Google AI account.

## 3. Current features

- Prompt-driven website generation using built-in industry blueprints; optional Gemini generation through a server-side endpoint.
- Desktop, tablet and mobile preview modes.
- Theme presets, brand/background/text colours, font, corner radius and hero layout controls.
- Inline text editing in the preview and the original text/section controls.
- Add/remove/reorder Pricing, FAQ, Gallery, Team, Statistics and Menu Highlights sections.
- Upload a hero image (up to 3 MB); it is embedded into the exported HTML and project backup.
- SEO page title, meta description and Open Graph metadata.
- Undo/redo with Ctrl+Z and Ctrl+Y (studio state history).
- Export/import editable project JSON.
- Export a standalone HTML website.
- Responsive website output and accessible labels in the studio UI.
- Helmet security headers, JSON request limits and rate limiting on API routes.

## 4. Important limitations — read before publishing

This is an upgraded prototype, not yet a complete commercial SaaS platform.

- The generated contact form is a visual/demo form. It does **not** deliver messages. Connect a trusted form service or your own validated backend before using it for real customers.
- Pricing, FAQ, Team, Gallery, Statistics and Menu Highlights are starter content blocks. Replace every sample item with verified business information.
- The section library currently adds starter blocks; full drag-and-drop canvas editing, arbitrary resizing, multi-page routing and collaborative editing are not implemented.
- Hero image is embedded as a data URL. Large images increase HTML/project file size; optimise images before upload.
- Project backups are downloaded locally. Cloud accounts, cloud project sync, team roles, payment plans, domain management and hosted publishing are not included.
- The generated output should be checked on real devices and tested for accessibility, performance, legal compliance and SEO before production use.

## 5. Suggested production roadmap

1. Add authentication, database-backed projects, user ownership and encrypted storage.
2. Build a schema-driven component editor with drag/drop, duplicate, delete, responsive spacing and undo transactions.
3. Add a real media library, image optimisation and licensed stock/image generation integrations.
4. Implement a secure contact-form delivery service with spam protection and consent handling.
5. Add multi-page routing, navigation management, sitemap/robots generation and structured data.
6. Add automated accessibility, performance, broken-link and responsive QA.
7. Add deployment adapters, custom-domain verification, SSL, backups, billing and audit logs.

## 6. Security notes

- Do not commit `.env` or expose API keys in client-side code.
- Add authentication, CSRF/origin protections, per-user quotas, audit logging and persistent abuse controls before public deployment.
- Configure a restrictive Content Security Policy and HTTPS at the production reverse proxy after deciding which external assets are permitted.
- Review third-party dependencies and keep them updated.
