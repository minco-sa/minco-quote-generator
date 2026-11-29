# MINCO website (minco.sa rebuild)

Single-page React + TypeScript + Tailwind site, bundled to one self-contained HTML file.

- `src/content.ts`: all copy (EN/AR), systems, projects, contact details and `config`
  (`quoteWebhook` for the RFQ form, `estimatorUrl` for the Estimator link).
- `src/site.css`: design tokens (`--accent` etc.) and layout.
- `src/App.tsx`: pages (`#home`, `#about`, `#services`, `#systems`, `#projects`, `#contact`).
- `src/images.ts`: MINCO's own images from minco.sa, resized to WebP and embedded.
- `bundle.html`: built output; deploy it as `index.html` on any static host.

```
pnpm install
pnpm dev                                   # local dev server
bash <web-artifacts-builder>/scripts/bundle-artifact.sh   # rebuild bundle.html
```

RFQ form: when `config.quoteWebhook` is set, the form POSTs JSON
`{ event: "website_rfq", source, lang, submitted_at, name, company, email, mobile, project, location, scope, notes }`
(n8n / Make / Odoo). When empty, it shows a copy-ready message plus a WhatsApp link.
