# Palmetto Group AI — palmettogroup.ai

Source for the [palmettogroup.ai](https://palmettogroup.ai/) static website. This repo is the single source of truth for everything published to the site.

## Structure

```
.
├── index.html                  # Home
├── services/
│   ├── index.html              # Services overview
│   ├── implementation/         # AI Implementation Consulting
│   ├── training/               # AI Training for Teams
│   ├── automation/             # Done-for-You AI Workflows
│   └── fractional/             # Fractional AI Leadership
├── pricing/index.html
├── case-studies/index.html
├── about/index.html
├── insights/index.html
├── contact/index.html
├── assessment/index.html       # AI Operations Assessment intake (multi-step form)
├── assets/
│   ├── css/site.css            # Global styles (brand tokens, type, layout)
│   ├── js/site.js              # Nav + global behavior
│   └── img/                    # Images
├── robots.txt
└── sitemap.xml
```

## Brand tokens

Defined in `assets/css/site.css` under `:root`:

- **Navy** `#1e3a8a` (primary) · **Deep navy** `#0e1a3d` (dark sections / ink)
- **Background** `#fafaf7` warm off-white · **Gold** `#d4a838` accent · **Clay** `#b8472d`
- **Type:** Instrument Serif (display) + Geist (body) + Geist Mono (mono)

Any new page should link `assets/css/site.css` and reuse the existing
`.container`, `.eyebrow`, `.btn`, `.form-field` classes rather than re-styling.

## AI Operations Assessment (`/assessment/`)

Multi-step intake form. Before it goes live, set the form endpoint:

1. Open `assessment/index.html`
2. Find `https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID` in the `<form action>`
3. Replace with your real Formspree (or Web3Forms) endpoint

Submissions email the address configured at that endpoint. Fallback contact
shown on error is `hello@palmettogroup.ai`.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Deploy

Static site — host on Cloudflare Pages, Netlify, or GitHub Pages. Pages are
directory-based (`/services/` → `services/index.html`), so links are root-absolute.
