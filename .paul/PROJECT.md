# CPAforGTA — Project Charter

## Core Value
A slick, modern, professional website that gives Sofia Smith's accounting firm a credible, fast, beautifully designed online presence — turning website visitors into clients.

## What We're Building
A static marketing website for **Sofia Smith, CPA, CMA, B.A.S.** — an accounting and tax firm serving the GTA, York Region, and Vaughan since 1997.

## Source Material
- **Existing site:** https://www.cpaforgta.ca
- **Firm name:** Sofia Smith, CPA, CMA, B.A.S.
- **Tagline:** "Accounting & Tax services since 1997" / "PEACE OF MIND accounting"
- **Phone:** 416-399-6199
- **Email:** sofia@cpaforgta.ca
- **Services:** Tax (corporate & personal), Accounting (financial statements), Consulting (succession planning), Special Situations
- **Service area:** GTA, York Region, Vaughan
- **Industries:** Construction, IT consultants, partnerships, joint ventures, sole proprietorships

## Pages
1. Home
2. About Us
3. Client Services
4. Contact

## Tech Stack
| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (static export) | Vercel-native, fast, SEO-ready |
| Styling | Tailwind CSS v4 | Utility-first, pairs perfectly with Next.js |
| Language | TypeScript | Type safety |
| UI Design | Claude Design (claude.ai/design) | AI-generated polished prototypes |
| Hosting | Vercel | Static deploy, CDN, instant previews |
| Images | Next.js `<Image>` + WebP | Optimized, fast-loading |

## Design Direction
- Slick, modern, professional
- Trustworthy / premium accounting firm aesthetic
- Designed in Claude Design first, then implemented
- Mobile-first, fast (Lighthouse 95+)

## Constraints
- No CMS
- No dynamic server-side features
- Static pages only
- Must be fast
