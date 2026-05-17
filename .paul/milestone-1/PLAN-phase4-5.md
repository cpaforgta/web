# Phase 4 — Polish & Performance
# Phase 5 — Deploy to Vercel

**Status:** Phase 4 in progress · Phase 5 not started  
**Date:** 2026-05-17

---

## Phase 4 — Polish & Performance

### 4.1 SEO Metadata
Per-page `metadata` exports are already in place. Need to verify and tighten:

- [ ] Home (`app/page.tsx`) — add explicit `metadata` export with title + description
- [ ] All pages have unique, keyword-rich descriptions (not copy-paste)
- [ ] Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`
- [ ] `metadataBase` set in root layout (already done: `https://www.cpaforgta.ca`)
- [ ] Canonical URLs implicit via `metadataBase`

### 4.2 Sitemap & robots.txt
- [ ] Install `next-sitemap`
- [ ] Configure `next-sitemap.config.js` with `siteUrl: 'https://www.cpaforgta.ca'`
- [ ] Add `postbuild` script: `"postbuild": "next-sitemap"`
- [ ] Verify `out/sitemap.xml` and `out/robots.txt` generated after build

### 4.3 Favicon & App Icons
- [ ] Create `/app/favicon.ico` (placeholder or real)
- [ ] Add `apple-touch-icon` and OG image to `/public`
- [ ] Wire up in root `metadata` object

### 4.4 Accessibility
- [ ] All `<Image>` alt text is meaningful (not empty or "image")
- [ ] Color contrast passes WCAG AA (navy on white, gold on navy)
- [ ] Focus styles visible on all interactive elements (links, buttons)
- [ ] `<header>` / `<main>` / `<footer>` semantic structure confirmed
- [ ] No skipped heading levels (h1 → h2 → h3)

### 4.5 Performance
- [ ] Hero images: confirm `_sm.jpg` versions used everywhere (not full-size)
- [ ] Other section images: add `sizes` prop to `<Image>` components
- [ ] No layout shift on hero (overflow-hidden on section confirmed)
- [ ] Review First Load JS — currently ~112 kB for Home, target ≤ 130 kB ✓

### 4.6 Lighthouse Audit
- [ ] Run `npm run build` then serve `out/` with `npx serve out`
- [ ] Lighthouse in Chrome DevTools against localhost
- [ ] Target: Performance ≥ 95, Accessibility ≥ 95, SEO = 100, Best Practices ≥ 95
- [ ] Fix any flagged issues

### Acceptance Criteria — Phase 4
- [ ] All 4 pages have unique title + meta description
- [ ] `sitemap.xml` and `robots.txt` present in `out/`
- [ ] Favicon present
- [ ] Lighthouse Performance ≥ 95 on Home page
- [ ] Lighthouse SEO = 100 on all pages
- [ ] Lighthouse Accessibility ≥ 95 on all pages
- [ ] No console errors in production build

---

## Phase 5 — Deploy to Vercel

### 5.1 GitHub Repository
- [ ] `git init` in project root
- [ ] Create `.gitignore` (already done)
- [ ] Initial commit of all source files
- [ ] Create repo on GitHub (via `gh repo create` or web UI)
- [ ] Push to GitHub

### 5.2 Vercel Project Setup
- [ ] Import GitHub repo into Vercel dashboard (vercel.com/new)
- [ ] Framework: Next.js (auto-detected)
- [ ] Build command: `npm run build` (default)
- [ ] Output directory: `out`
- [ ] Deploy — verify preview URL works

### 5.3 Custom Domain
- [ ] In Vercel: Project → Settings → Domains → Add `cpaforgta.ca` and `www.cpaforgta.ca`
- [ ] Update DNS at domain registrar:
  - `A` record: `@` → Vercel IP (shown in dashboard)
  - `CNAME` record: `www` → `cname.vercel-dns.com`
- [ ] Verify HTTPS active (Vercel provisions automatically)
- [ ] Check both `cpaforgta.ca` and `www.cpaforgta.ca` redirect correctly

### 5.4 Post-Deploy Checks
- [ ] All 4 pages load correctly on live URL
- [ ] Hero slider and parallax work on mobile
- [ ] Phone `tel:` and `mailto:` links work
- [ ] No broken images
- [ ] Run Lighthouse against live URL (not localhost)

### Acceptance Criteria — Phase 5
- [ ] Site live at `https://www.cpaforgta.ca`
- [ ] HTTPS active, no mixed-content warnings
- [ ] All pages accessible with correct content
- [ ] No broken links or missing assets

---

## Sequence

```
Phase 4 (Claude Code does this)
  → npm run build passes clean
  → Lighthouse ≥ 95 confirmed

Phase 5 (you + Claude Code)
  → git init + push to GitHub
  → Import to Vercel
  → Point domain DNS
  → Verify live
```
