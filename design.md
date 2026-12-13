---
name: luxton-floral-co-design-guidelines
description: "Marketing and pre-launch landing page specification for Luxton Floral Co. (@luxtonfloralco), built with local variable fonts with a warm West Texas editorial palette and typography."
metadata:
  version: "5.2.0"
  foundation: "https://vercel.com/design.md"
  stylesheet: "styles.css"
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

Combine the sunlit West Texas interior, The Collection Index, The Almanac and At the Worktable. Use cotton paper (#fcf8f0), linen (#f1e9dc), walnut (#271e16), espresso (#302a21), muted olive (#43482d) and warm clay (#795137). Keep burgundy confined to the flowers. Keep the Permian Basin setting visible through materials and light, with a flat prairie horizon and restrained ranch details. Use Cormorant Garamond for the masthead, headlines, dates and founder’s note. Keep Geist for functional text. Preserve the system dark theme on reading surfaces and maintain fixed foreground contrast over photography.

Use local research only to inform original imagery. Never source third-party photographs for the website. Keep illustrations separate from claims about actual studio premises or products.

- **Opening** — Use a two-line Luxton Floral Co. wordmark in walnut on linen alongside the Stanton window. On phones, set the wordmark on one line above the photograph. Lead into the collections with the opening year and a collection button plus a secondary link to the date finder. Keep the window as the first photograph. Use manual cover navigation and no autoplay. Use Updates in the masthead. On phones, frame the jar and window together and set the headline below the photograph.
- **Collections** — Let customers choose an occasion. Keep the selected occasion synchronized with swipes, keyboard navigation, and calendar links. Show the full arrangement with its seasonal note and both dates on desktop. Reserve the photo grid for the four seasonal studies. Keep preorder and fulfillment dates separate. Each photograph opens a keyboard-accessible gallery with dates and a photo-only mode. Keep the last viewed arrangement in focus when closing. On phones, center one signature study at a time with native swipe, arrow buttons and a position count. Use an image and aligned dates side by side for each seasonal edit on phones. Give occasion buttons thumbnail previews on larger screens and support arrow, Home and End keys. Reveal the section navigation as the hero scrolls away. Allow sharing from the viewer using the canonical design URL. Always provide a copy fallback. Respect reduced motion for the galleries, navigation and calendar. Imagery is illustrative.
- **Calendar** — Offer a date finder showing exact or adjacent pickup windows. A date match never promises availability. Start the calendar with seven preorders. Offer a single calendar download for all seven, using the same event IDs as individual downloads. Update the cover’s next preorder date using Central time and the release calendar. Retain Signature, Edits and All dates. Expand each row for the other milestone, the collection link and a calendar download. Use the same all-day preorder event for all entry points. Include fulfillment dates in the description and never infer a time or mark a preorder as placed. Desktop previews change on hover or focus and stay on the selected flower while its row is open. On phones, show thumbnails in the preorder list and in the expanded detail for other filters.
- **Studio** — Follow the calendar directly with Brooke’s note and the cut stems on worn wood. Keep her linked name free of symbols. Show the note first on phones.
- **Preorder questions and updates** — Keep the expandable answers readable without JavaScript. The public updates section links to Instagram. Use espresso and ivory for the closing section and footer. Keep the local-only form behind `?preview=form` and the January offer behind `?promo=jan1` until a shared signup and code service exists. Never treat a calendar download as a reservation.
- **Publishing** — Keep the canonical URL, social links, structured data, image sitemap and calendar links aligned with the deployed site. Serve the variable fonts from `assets/fonts/` alongside their licenses. The runtime stylesheet includes the site's skip link and typography so the shared report stylesheet is unnecessary.

## Maintenance

Regenerate both 156px and 384px thumbnail variants in assets/thumbs when replacing an arrangement photograph. Keep release IDs stable in `data/calendar-2027.js`. Match each release to an article with the same ID in `index.html`. Keep the fallback titles and dates synchronized for visitors without JavaScript. Check portrait and landscape layouts, dark mode, all filters, inline dates and links when changing the calendar. Test swiping the enlarged viewer separately from the collection strip, including a return from the calendar to a specific collection. Keep the shared `assets/vercel-brand.css` unchanged.
