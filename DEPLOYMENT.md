# Deployment Guide — Sarthak Choudhary Portfolio

Your portfolio is pre-configured for **Vercel**, **Netlify**, and any static host serving Vite's `dist/` output.

## Pre-Deployment Checklist

1. **Update personal placeholders** in `src/data/portfolioData.js`:
   - Email address, LinkedIn URL, GitHub URL (set `isPlaceholder: false`)
   - Profile photo (`public/images/profile.jpg` → `profileImage: '/images/profile.jpg'`)
   - Project screenshots & repo/demo links when ready
2. **Replace your resume PDF**:
   - Swap `public/resume/Sarthak_Choudhary_Resume.pdf` with your final resume.
3. **Update your domain for SEO**:
   - Replace `https://your-portfolio-domain.com/` in:
     - `index.html` (`canonical`, `og:url`)
     - `public/robots.txt`
     - `public/sitemap.xml`
4. **Connect live contact form (optional)**:
   - Create a free form on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
   - Add `VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/YOUR_ID` in your hosting provider's Environment Variables (or paste it into `contactForm.endpoint` in `src/data/portfolioData.js`).

## Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite** (`npm run build` → `dist`) and applies `vercel.json`.
4. Add `VITE_CONTACT_FORM_ENDPOINT` under **Environment Variables** if using a live form.
5. Click **Deploy**.

## Deploy to Netlify

1. Push this folder to GitHub (or drag-and-drop the built `dist/` folder in Netlify Drop).
2. In Netlify, choose **Import from Git** — `netlify.toml` and `public/_redirects` automatically configure build & SPA routing.
3. Add `VITE_CONTACT_FORM_ENDPOINT` under **Site configuration → Environment variables**.
4. Click **Deploy site**.

## Local Production Verification

```bash
npm run build
npm run preview
```
