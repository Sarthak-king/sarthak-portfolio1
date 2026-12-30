# Sarthak Choudhary — Personal Portfolio

A modern, minimal, dark-mode personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Interactive 3D Polish**: Cursor-tracking 3D tilt cards with subtle glare sheen (auto-disabled on touch devices and reduced-motion preferences) and a layered orbital Hero frame.
- **Interactive Project Showcase**: Category filtering (`All`, `Hardware & Wireless`, `Software & GUI`), case-study modals with a **simulated dual-node LoRa SOS ↔ ACK demo** and a **working web preview of the MATLAB GUI Calculator** (safe shunting-yard math parser, zero `eval`).
- **Mobile-First Ergonomics**: Clean layouts across `360px`–`1440px+` with zero horizontal overflow, full-width thumb-friendly CTAs on phones, and a frosted navigation drawer.
- **SEO & Social Sharing**: Complete meta tags, Open Graph preview (`public/images/og-preview.png`), Twitter Card, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.
- **Deployment Ready**: Pre-configured with `vercel.json`, `netlify.toml`, `public/_redirects`, `.env.example`, and [DEPLOYMENT.md](DEPLOYMENT.md).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization

All editable content lives in **`src/data/portfolioData.js`**:
- Profile photo → place inside `public/images/` and set `profileImage`.
- Resume PDF → replace `public/resume/Sarthak_Choudhary_Resume.pdf`.
- Projects → append items to `projects` (filter categories derive automatically).
- Contact links → update `socialLinks` and set `isPlaceholder: false`.
- Live contact form → set `VITE_CONTACT_FORM_ENDPOINT` (see `.env.example`) or `contactForm.endpoint`.
