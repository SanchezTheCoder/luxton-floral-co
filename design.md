---
name: luxton-floral-co-design-guidelines
description: "Marketing and pre-launch landing page specification for Luxton Floral Co. (@luxtonfloralco), built on assets/vercel-brand.css with a warm West Texas editorial palette and typography."
metadata:
  version: "3.0.0"
  foundation: "https://vercel.com/design.md"
  stylesheet: "assets/vercel-brand.css"
  brand_source: "https://www.instagram.com/luxtonfloralco"
---

# Luxton Floral Co. Design Specification (`design.md`)

Grounded in the structural discipline, spacing scale, grid, and accessibility defaults of [`vercel.com/design.md`](https://vercel.com/design.md) and [`assets/vercel-brand.css`](assets/vercel-brand.css), adapted to a warm West Texas editorial visual system for Luxton Floral Co.

## Brand facts (strictly verified)

- **Studio:** Luxton Floral Co. (`@luxtonfloralco`, `https://www.instagram.com/luxtonfloralco/`), founded by Brooke Luxton.
- **Tagline:** Seasonal blooms. Intentional design. Limited releases. An independent floral studio.
- **Location:** Stanton, Texas (West Texas, `32.1296° N, 101.7890° W`).
- **Background:** Floral design background and a decade spent in weddings and events.
- **Model:** Limited seasonal collections featuring thoughtfully curated, one-of-a-kind designs and arrangements inspired by each season.
- **Launch:** Opening in 2027.
- **Honest boundaries:** Pricing, street address, and a live email backend are not yet announced and are never fabricated. All 2027 Signature Collection, Seasonal Edit, and January 1 Founding Offer copy and dates are sourced strictly from `data/calendar-2027.js`.

## Foundation, palette, and surface tokens

- **Root element:** `<body class="vbg-report vbg-custom-page">` with `assets/vercel-brand.css` linked byte-for-byte after Google Fonts (`Cormorant Garamond` 400, 500, italic 400; `Geist` 400..600; `Geist Mono` 400).
- **Canvas:** Omit `.vbg-shell` and document masthead chrome in favor of a full-width editorial landing canvas.
- **Selectors and primitives:** Page-owned styles live exclusively under `.vbg-custom-*` selectors in `styles.css`. Reuse published primitives unchanged where earned: `.vbg-skip-link`, `.vbg-mono`, and `.vbg-numeric`.
- **Theme behavior:** Uses CSS `light-dark()` on `.vbg-custom-page` so surfaces, ink, borders, and focus tokens follow the visitor's system `prefers-color-scheme` with no visible theme switcher.
- **Light surface and ink tokens:**
  - `--vbg-surface-primary`: `#F6F1EA` (warm linen ground)
  - `--vbg-surface-secondary`: `#EFE9DF` (tinted box and promo surface)
  - `--vbg-surface-contrast`: `#1E1A15` (dark espresso studio contrast band)
  - `--vbg-text-primary`: `#241F18` (espresso ink)
  - `--vbg-text-secondary`: `#5D5449` (warm umber secondary ink; also used at `opacity: 1` for input placeholders)
  - `--vbg-text-on-contrast`: `#F4EFE6`
  - `--vbg-text-on-contrast-secondary`: `#B5AB9D` (also used for `.vbg-custom-contrast-link:focus-visible` outlines against the dark contrast band)
  - `--vbg-border-subtle`: `#E5DDD2` (decorative hairlines)
  - `--vbg-border-default`: `#D6CCC0` (structural grid and frame hairlines)
  - `--vbg-border-strong`: `#9C8F80` (quiet underline accents)
  - `--vbg-custom-border-control`: `#857869` (interactive control borders on `.vbg-custom-input`, `.vbg-custom-pill--secondary`, and inactive `.vbg-custom-filter`; >= 3.1:1 contrast against both `#F6F1EA` and `#EFE9DF`)
  - `--vbg-border-on-contrast`: `#3A332A`
  - `--vbg-focus`: `#4A5442`
  - `--vbg-color-error`: `#8E2B1F`
- **Dark surface and ink tokens:**
  - `--vbg-surface-primary`: `#13110E` (deep warm charcoal ground)
  - `--vbg-surface-secondary`: `#1B1814` (elevated dark box surface)
  - `--vbg-surface-contrast`: `#1B1814` (studio contrast band)
  - `--vbg-text-primary`: `#F2ECE3`
  - `--vbg-text-secondary`: `#ADA396` (also used at `opacity: 1` for input placeholders)
  - `--vbg-text-on-contrast`: `#F4EFE6`
  - `--vbg-text-on-contrast-secondary`: `#ADA396` (also used for `.vbg-custom-contrast-link:focus-visible` outlines)
  - `--vbg-border-subtle`: `#2A251F`
  - `--vbg-border-default`: `#3B342B`
  - `--vbg-border-strong`: `#6B6154`
  - `--vbg-custom-border-control`: `#786D5F` (interactive control borders; >= 3.1:1 contrast against both `#13110E` and `#1B1814`)
  - `--vbg-border-on-contrast`: `#3B342B`
  - `--vbg-focus`: `#A3AD93`
  - `--vbg-color-error`: `#EEA090`

## Typography

- **Display and editorial serif (`--vbg-custom-serif`):** `"Cormorant Garamond", Georgia, "Times New Roman", serif` for the hero `h1`, section `h2` headings, proof numerals, collection and edit titles, italic subtitles, ledger month names, founder quotation, confirmation heading, and closing note.
- **UI and body sans (`--vbg-custom-sans`):** `Geist, -apple-system, "system-ui", "Segoe UI", sans-serif` for navigation, section labels, body paragraphs, buttons, calendar dates and milestones, form labels, inputs, and footer metadata.
- **Monospace and tabular numerals:** `.vbg-mono` (`Geist Mono`) and `.vbg-numeric` for coordinates, opening year, calendar dates, and promo codes.
- **Scale:** Hero `h1` `84px` (`1.04` line-height, `-0.022em` tracking) on desktop, `72px` tablet, `42px` mobile. Section `h2` `58px` desktop (`38px` mobile). Body copy `15px` to `16px`.

## Marketing page canvas rules

- **Chrome:** 64px sticky header (56px mobile) with the Luxton Floral Co. wordmark left, 4 quiet links (`Signature`, `Edits`, `Calendar`, `Instagram ↗`), and one 36px primary pill button (`Join the Floral List`) right. Quiet footer with the circular Luxton seal left and studio metadata (`Stanton, Texas`, `Opening 2027`, `Instagram ↗`) right.
- **Hero (first viewport at `1440 x 900` and `390 x 844`):**
  - Desktop two-column split: `84px` `Cormorant Garamond` display headline in columns 1 to 8; supporting `18px/28px` secondary paragraph and `42px` pill action pair (`Join the Floral List`, `Instagram ↗`) in columns 9 to 12.
  - Directly below in the same viewport: a hairline-framed 12-column botanical diptych (`hero-arrangement.jpg` cols 1 to 5, `studio-worktable.jpg` cols 6 to 12) locked to equal height (`clamp(380px, calc(100svh - 420px), 540px)`) with an honest caption.
  - Mobile (`390 x 844`): `42px` serif headline, `16px/24px` lede, two-column `44px` pill actions, and the primary sculptural arrangement image immediately visible without clipping or horizontal overflow. The studio worktable photograph appears as `.vbg-custom-mobile-figure` inside the Seasonal Edit section on mobile.
- **Layout:** `1400px` max width, `24px` side margins (`20px` on mobile at `max-width: 680px`), 12 columns desktop / 6 tablet (`max-width: 1024px`) / stacked mobile (`max-width: 680px`), `24px` gutters. Section padding `104px` desktop / `64px` mobile.
- **Proof and organization:**
  - State key studio proof once at full scale (`3` Signature Collections, `4` Seasonal Edits, `2027` Stanton, Texas) in `.vbg-custom-proof-strip`.
  - Present the 3 Signature Collections and 4 Seasonal Edits in hairline-ruled grids (`.vbg-custom-ruled--three` and `.vbg-custom-ruled--two`, no cards around items) backed by `data/calendar-2027.js` alongside the filterable 12-month 2027 Floral Calendar ledger.
  - Mobile calendar filter buttons keep the 44px touch target from `assets/vercel-brand.css` inside a padded horizontal scroll wrapper so 2px focus rings and 2px offsets never clip.
  - Use `.vbg-custom-contrast-section` for the verbatim founder introduction (with `-0.42em` hanging opening curly quotation mark) beside the semantic studio record table.
- **Copy and restraint:** Zero em dashes or en dashes in prose, zero all-caps tracked eyebrows, zero decorative pills or badges, zero icon tiles, zero gradients, zero drop shadows, zero scroll animations, zero hype adjectives.
