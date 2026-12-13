---
name: luxton-floral-co-design-guidelines
description: "Marketing and pre-launch landing page specification for Luxton Floral Co. (@luxtonfloralco), built on assets/vercel-brand.css with a warm West Texas editorial palette and typography."
metadata:
  version: "4.2.0"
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

## Approved art direction

Combine the sunlit West Texas interior, The Collection Index, The Almanac and At the Worktable. Use warm ivory paper, sand-colored sections, espresso type, terracotta date accents and muted olive actions. Keep the Permian Basin setting visible through materials and light, with a flat prairie horizon and restrained ranch details. Use Cormorant Garamond for the masthead, headlines, dates and founder’s note. Keep Geist for functional text. Preserve the system dark theme on reading surfaces and maintain fixed foreground contrast over photography.

- **Opening** — Use espresso lettering over pale plaster with West Texas in clay italic. Keep the opening date on a muted olive strip. Avoid repeating the windmill as a decorative motif. Preserve the terracotta vase, prairie grasses and distant windmill with dedicated portrait, landscape and panoramic hero photographs.
- **Collections** — Show full arrangements for the three signature photographs and botanical details for the four seasonal studies. Keep preorder and fulfillment dates separate. Each photograph opens a keyboard-accessible full-size gallery. On phones, center one signature study at a time with native swipe, arrow buttons and a position count. Pair seasonal edits in two columns. Keep the section navigation visible after the masthead scrolls away. Imagery is illustrative.
- **Calendar** — Start with seven preorders. Retain Signature, Edits and All dates. Expand each row for the other milestone and a link to the collection. Desktop uses a sticky companion image and phones show the image within the expanded row.
- **Studio** — Pair Brooke’s original quotation with [William Harmon’s American basketflower photograph](https://www.inaturalist.org/observations/216607817), taken in Midland on May 10, 2024. [Original image](https://inaturalist-open-data.s3.amazonaws.com/photos/383081369/original.jpeg) converted to WebP and cropped in CSS. Preserve the visible credit, source, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) link and crop notice. Keep the local field photograph distinct from the illustrative arrangements. Use documented local photography for depictions of place.
- **Floral List** — Preserve the existing local-only form and January offer behavior. No email integration is configured.

## Maintenance

Keep release IDs stable in `data/calendar-2027.js`. Match each release to an article with the same ID in `index.html`. Keep the fallback titles and dates synchronized for visitors without JavaScript. Check portrait and landscape layouts, dark mode, all filters, inline dates and links when changing the calendar. Test swiping the enlarged viewer separately from the collection strip, including a return from the calendar to a specific collection. Keep the shared `assets/vercel-brand.css` unchanged.
