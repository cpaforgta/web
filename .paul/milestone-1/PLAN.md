# Milestone 1 — Launch-Ready Website

> **Goal:** A slick, modern, professional static website for Sofia Smith CPA — live on Vercel, fast, and ready to convert visitors into clients.

**Status:** PLANNING  
**Started:** 2026-05-17

---

## Phase 1 — UI Design in Claude Design
**Owner:** You (in claude.ai/design)  
**Status:** Not started

### What to do
Use Claude Design to generate polished visual prototypes for all four pages before any code is written. This is the design source of truth.

### Design Brief to use in Claude Design
> "Design a professional, modern accounting firm website for Sofia Smith CPA, serving the Greater Toronto Area since 1997. Brand feel: trustworthy, premium, clean — think high-end financial services. Pages needed: (1) Home — hero with tagline 'PEACE OF MIND accounting', services overview, CTA to contact; (2) About — Sofia's bio, credentials (CPA, CMA, B.A.S.), personal commitment statement; (3) Services — Tax (corporate & personal), Accounting (financial statements), Consulting (succession planning), Special Situations; (4) Contact — phone 416-399-6199, email sofia@cpaforgta.ca, service area GTA/York Region/Vaughan. Use Toronto skyline imagery. Mobile-first layout."

### Pages to design
- [ ] Home (hero, services grid, CTA section)
- [ ] About Us (bio, credentials, photo)
- [ ] Client Services (service cards with descriptions)
- [ ] Contact (contact details, service area map)

### Acceptance Criteria
- [ ] All 4 pages have finalized design in Claude Design
- [ ] Color palette and typography decided
- [ ] Design exported / handoff bundle ready for implementation
- [ ] You've confirmed: "Design is approved, ready to build"

---

## Phase 2 — Project Scaffold
**Owner:** Claude Code  
**Status:** Not started  
**Depends on:** Phase 1 approved design (color palette + typography needed)

### What to build
Bootstrap the Next.js 15 project with all tooling configured so Phase 3 can hit the ground running.

### Steps
1. `npx create-next-app@latest cpaforgta --typescript --tailwind --app --no-src-dir --import-alias "@/*"`
2. Configure static export in `next.config.ts`: `output: 'export'`
3. Set up global CSS with design tokens (colors, fonts from Claude Design output)
4. Install dependencies:
   - `lucide-react` — icons
   - `clsx` — conditional classes
   - `next-sitemap` — sitemap generation
5. Add Google Fonts (font chosen from design)
6. Create folder structure:
   ```
   app/
     layout.tsx       ← root layout, global nav + footer
     page.tsx         ← Home
     about/page.tsx
     services/page.tsx
     contact/page.tsx
   components/
     ui/              ← Button, Card, Section wrapper
     layout/          ← Header, Footer, Nav
   public/            ← images (already has Toronto _sm.jpg files)
   ```
7. Build Header + Footer components (shared across all pages)
8. Verify: `npm run build` → produces `out/` with no errors

### Acceptance Criteria
- [ ] `npm run dev` starts with no errors
- [ ] `npm run build` produces a static `out/` directory
- [ ] Tailwind v4 configured with design tokens (brand colors, fonts)
- [ ] Header and Footer render correctly on all breakpoints
- [ ] TypeScript strict mode passes with no errors

---

## Phase 3 — Build All Pages
**Owner:** Claude Code  
**Status:** Not started  
**Depends on:** Phase 2 scaffold complete

### Pages

#### Home (`app/page.tsx`)
- Hero section: Toronto skyline image, firm name, tagline "PEACE OF MIND accounting", CTA button → Contact
- Services overview: 4 service cards (Tax, Accounting, Consulting, Special Situations) with icons
- Trust bar: "Serving GTA since 1997" + credential logos/badges
- CTA section: "Ready to get started?" → phone + email

#### About (`app/about/page.tsx`)
- Sofia's photo (placeholder until supplied)
- Headline: "Sofia Smith, CPA, CMA, B.A.S."
- Bio: commitment to personal attention, PEACE OF MIND accounting
- Credential badges: CPA, CMA, B.A.S.
- Service area: GTA, York Region, Vaughan

#### Client Services (`app/services/page.tsx`)
- Intro heading + subtext
- 4 service sections (full descriptions, not just cards):
  1. **Tax Services** — Corporate and personal tax returns
  2. **Accounting Services** — Financial statements preparation
  3. **Consulting Services** — Succession planning and advisory
  4. **Special Situations** — Specialized accounting needs
- Industry focus list: Construction, IT consultants, Partnerships, Joint ventures, Sole proprietorships
- CTA at bottom → Contact

#### Contact (`app/contact/page.tsx`)
- Heading: "Get in Touch"
- Phone: 416-399-6199 (clickable `tel:` link)
- Email: sofia@cpaforgta.ca (clickable `mailto:` link)
- Service area: GTA, York Region, Vaughan
- No form (static site — direct contact info only)

### Acceptance Criteria
- [ ] All 4 pages render correctly in dev
- [ ] All pages are mobile-responsive (tested at 375px, 768px, 1280px)
- [ ] Navigation links work between all pages
- [ ] Phone and email links are clickable and correct
- [ ] Toronto images used effectively (hero background, etc.)
- [ ] No placeholder text or dummy content remains
- [ ] `npm run build` still succeeds with no errors

---

## Phase 4 — Polish & Performance
**Owner:** Claude Code  
**Status:** Not started  
**Depends on:** Phase 3 pages complete

### Tasks
1. **Image optimization**
   - Convert Toronto JPGs to WebP if not already
   - Use `next/image` with proper `sizes`, `priority` on hero
   - Verify no layout shift (CLS = 0)

2. **SEO metadata** (per page, in `metadata` export)
   - Title: e.g. "Sofia Smith CPA | Tax & Accounting in GTA"
   - Description tailored per page
   - Open Graph tags (og:title, og:description, og:image)
   - Canonical URLs

3. **Sitemap**
   - Configure `next-sitemap` to generate `sitemap.xml` and `robots.txt`

4. **Accessibility**
   - All images have meaningful `alt` text
   - Color contrast passes WCAG AA
   - Focus states visible on interactive elements
   - Semantic HTML (`<main>`, `<nav>`, `<section>`, `<h1>`–`<h3>` hierarchy)

5. **Performance audit**
   - Run Lighthouse in Chrome DevTools against production build
   - Target: Performance 95+, Accessibility 95+, SEO 100
   - Fix any issues flagged

### Acceptance Criteria
- [ ] Lighthouse Performance ≥ 95
- [ ] Lighthouse Accessibility ≥ 95
- [ ] Lighthouse SEO = 100
- [ ] All pages have unique title + meta description
- [ ] `sitemap.xml` and `robots.txt` present in `out/`
- [ ] No CLS issues on hero image load
- [ ] WCAG AA contrast passes on all text

---

## Phase 5 — Deploy to Vercel
**Owner:** You + Claude Code  
**Status:** Not started  
**Depends on:** Phase 4 passing Lighthouse targets

### Steps
1. Push project to a GitHub repository
2. Connect GitHub repo to Vercel (import project)
3. Vercel auto-detects Next.js, configure:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `out`
4. First deploy — verify all pages load correctly
5. Configure custom domain: `cpaforgta.ca` → Vercel DNS settings
6. Verify HTTPS is active

### Acceptance Criteria
- [ ] Site live on Vercel preview URL
- [ ] All 4 pages accessible and correct on live URL
- [ ] Custom domain `cpaforgta.ca` resolves correctly
- [ ] HTTPS active (green padlock)
- [ ] No broken links or missing images on live site

---

## Summary

| Phase | Description | Owner | Status |
|---|---|---|---|
| 1 | UI Design in Claude Design | You | Not started |
| 2 | Project scaffold | Claude Code | Not started |
| 3 | Build all pages | Claude Code | Not started |
| 4 | Polish & performance | Claude Code | Not started |
| 5 | Deploy to Vercel | You + Claude | Not started |
