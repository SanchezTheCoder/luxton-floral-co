---
name: luxton-floral-co-design-guidelines
description: "Marketing and pre-launch landing page specification for Luxton Floral Co. (@luxtonfloralco), grounded directly in vercel.com/design.md and assets/vercel-brand.css."
metadata:
  version: "2.0.0"
  foundation: "https://vercel.com/design.md"
  stylesheet: "assets/vercel-brand.css"
  brand_source: "https://www.instagram.com/luxtonfloralco"
---

# Luxton Floral Co. — Design Specification (`design.md`)

Grounded directly in the authoritative visual system, typography, spacing scale, grid, and restraint discipline of [`vercel.com/design.md`](https://vercel.com/design.md) and its published foundation stylesheet [`assets/vercel-brand.css`](assets/vercel-brand.css).

## Brand facts (strictly verified)

- **Studio:** Luxton Floral Co. (`@luxtonfloralco`, `https://www.instagram.com/luxtonfloralco/`)
- **Tagline:** Seasonal blooms. Intentional design. Limited releases. An independent floral studio.
- **Location:** Stanton, Texas (West Texas, `32.1296° N, 101.7890° W`)
- **Background:** Floral design background and a decade spent in weddings and events.
- **Model:** Limited seasonal collections featuring thoughtfully curated, one-of-a-kind designs and arrangements inspired by each season.
- **Launch:** Coming in 2027.
- **Honest boundaries:** Pricing, exact 2027 release dates, street address, and live email backend are not yet announced and are never fabricated.

## Foundation and public API

- Root element: `<body class="vbg-report">` with `assets/vercel-brand.css` linked byte-for-byte after Google Fonts (`Geist` 400..600 and `Geist Mono` 400..600).
- Omit `.vbg-shell` and document masthead chrome (marketing page canvas per `vercel.com/design.md`).
- Page-owned styles live exclusively under `.vbg-custom-*` selectors reading only published `--vbg-*` tokens (`--vbg-surface-primary`, `--vbg-surface-secondary`, `--vbg-surface-contrast`, `--vbg-text-primary`, `--vbg-text-secondary`, `--vbg-text-on-contrast`, `--vbg-text-on-contrast-secondary`, `--vbg-border-subtle`, `--vbg-border-default`, `--vbg-border-strong`, `--vbg-border-on-contrast`, `--vbg-focus`, `--vbg-space-*`, `--vbg-radius-small`, `--vbg-radius`, `--vbg-weight-*`).
- Reuse published primitives unchanged where earned: `.vbg-skip-link`, `.vbg-stat-strip`, `.vbg-stat`, `.vbg-stat-label`, `.vbg-stat-value`, `.vbg-stat-detail`, `.vbg-band[data-tone="contrast"]`, `.vbg-mono`, `.vbg-numeric`.
- Theme follows the visitor's system `prefers-color-scheme` (`#FFFFFF` / `#FAFAFA` / `#171717` light; `#000000` / `#EDEDED` / `#A1A1A1` dark) with no visible theme switcher.

## Marketing page canvas rules

- **Chrome:** 64px header with the Luxton Floral Co. wordmark left, 3 quiet links (`Collections`, `Studio`, `Instagram ↗`), and one 36px primary pill button (`Join the list`) right. Quiet footer with the circular Luxton seal left and studio metadata right.
- **Hero (first viewport at `1440 x 900` and `390 x 844`):**
  - Subtle vertical 12-column structural grid guides behind the hero.
  - Desktop two-column split: `64px/64px` `-0.06em` Geist display headline in columns 1–7; supporting `19px` secondary paragraph and 40px pill action pair (`Join the 2027 list`, `Follow @luxtonfloralco ↗`) in columns 8–12.
  - Directly below in the same viewport: a hairline-framed 12-column botanical diptych (`studio-worktable.jpg` cols 1–7, `hero-arrangement.jpg` cols 8–12) locked to equal height with an honest caption.
  - Mobile (`390 x 844`): `40px` headline, paragraph, pill actions, and the primary sculptural arrangement image immediately visible without clipping or horizontal overflow.
- **Scale:** Hero `h1` `64px/64px` desktop (`40px/42px` mobile) at `--vbg-weight-heading` and `-0.06em` tracking. Section `h2` `48px–52px` desktop (`32px` mobile). Body `16px/24px` (`60–68ch`).
- **Layout:** `1400px` max width, `24px` side margins (`20px` on narrow mobile), 12 columns desktop / 6 tablet / 4 mobile, `24px` gutters. Section padding `96px` desktop / `64px` mobile.
- **Proof and organization:**
  - State key studio proof once at full scale in `.vbg-stat-strip` (`10 years`, `4 seasons`, `2027`).
  - Present the four seasonal releases in an asymmetric hairline-ruled grid (no cards around items; **Spring 2027** spans 7 columns with inaugural context; **Summer**, **Autumn**, and **Winter** occupy balanced ruled cells with zero accidental empty rectangles).
  - Use `.vbg-band[data-tone="contrast"]` for the verbatim founder introduction (with `-0.4em` hanging opening curly quotation mark) beside the semantic studio details table.
- **Copy and restraint:** Zero em dashes, zero all-caps tracked eyebrows, zero decorative pills/badges, zero icon tiles, zero gradients (except a subtle fading 1px hairline), zero drop shadows, zero scroll animations, zero hype adjectives.
