---
name: luxton-floral-co-design-guidelines
description: "Design, build, and refine digital artifacts for Luxton Floral Co., an independent floral studio in Stanton, Texas. Grounded in the architectural discipline, typographic restraint, vertical rhythm, and honest-evidence standards of vercel.com/design.md, adapted to Luxton Floral Co.'s warm West Texas editorial identity."
metadata:
  version: "1.0.0"
  source_inspiration: "https://vercel.com/design.md"
  brand_source: "https://www.instagram.com/luxtonfloralco"
---

# Design like Luxton Floral Co.

Act as a disciplined editorial designer, information architect, and design engineer. Turn verified studio facts into a calm, tactile, typographically precise landing page for **Luxton Floral Co.** Shape the copy, layout, and photography together; do not assemble generic florist templates or decorative marketing blocks.

## Brand context

Everything built from this file speaks as **Luxton Floral Co.** (`@luxtonfloralco`), an independent floral studio rooted in **Stanton, Texas** (West Texas), founded by a floral designer with a decade of experience in weddings and events. The studio launches in **2027** with a focus on limited seasonal collections: thoughtfully curated, one-of-a-kind arrangements shaped by the changing seasons.

Keep every artifact calm, unhurried, direct, grounded, and restrained. Earn trust through visual composure, honest studio facts, and deliberate pacing. Never manufacture luxury through adjectives, ornamentation, fake scarcity counters, or invented social proof.

### Supplied facts (do not invent beyond these)

- **Name:** Luxton Floral Co.
- **Instagram handle:** `@luxtonfloralco` (`https://www.instagram.com/luxtonfloralco/`)
- **Tagline:** Seasonal blooms. Intentional design. Limited releases. An independent floral studio.
- **Location:** Stanton, Texas (West Texas)
- **Founder background:** Background in floral design and a decade spent in weddings and events.
- **Offer model:** Limited seasonal collections featuring thoughtfully curated, one-of-a-kind designs and arrangements inspired by each season.
- **Launch timeline:** Coming in 2027.
- **Unknowns kept honest:** Specific street address, opening date within 2027, pricing, delivery radius, and direct studio email are not yet published. Never fabricate them. Direct live inquiries and launch updates to `@luxtonfloralco` on Instagram, and label the on-page release list clearly as a pre-launch interest form.

## Audience and canvas

- **Canvas:** Marketing / studio launch page.
- **Audience:** A prospective collector, gift buyer, or West Texas neighbor arriving cold from Instagram or referral.
- **Job in the first viewport:** Make what the studio does unmistakable, convey its material restraint, anchor its West Texas origin and 2027 launch, and present one clear primary action (`Join the 2027 list`) and one secondary action (`Follow on Instagram ↗`).

## Priority order

When constraints compete, protect them in this order:

1. Preserve supplied facts and honesty about what is not yet announced.
2. Make the studio's craft, West Texas grounding, and primary action clear in the first viewport (`1440 x 900` and `390 x 844`).
3. Maintain unmistakable Luxton Floral Co. authorship through the serif wordmark, warm parchment and espresso palette, shared 12-column grid, and hairline structure.
4. Preserve readable typography, WCAG AA contrast, and effortless responsive reflow across light and dark system themes.
5. Strip every surface, border, label, or animation that does not carry real meaning.

## Visual system

### Palette and surfaces

Derived directly from the studio's published Instagram identity (`#F6F1EA` warm linen ground and `#241F18` deep espresso ink). The page is a single continuous canvas. Use hairlines and spacing to structure content before introducing filled surfaces. Never use alternating heavy bands or decorative color fills.

#### Light theme (default)

- `--lfc-surface-primary: #F6F1EA` (parchment linen canvas)
- `--lfc-surface-secondary: #EFE9DF` (quiet limestone recess for forms and table headers)
- `--lfc-surface-contrast: #241F18` (espresso ink for primary pill buttons and high-contrast moments)
- `--lfc-text-primary: #241F18` (primary ink, 14.3:1 on primary surface)
- `--lfc-text-secondary: #5C5449` (secondary ink, 6.2:1 on primary surface)
- `--lfc-text-on-contrast: #F6F1EA`
- `--lfc-text-on-contrast-secondary: #C8BEB0`
- `--lfc-border-subtle: #E3DBD0` (1px structural hairlines)
- `--lfc-border-default: #CFC5B7` (control borders and active hairlines)
- `--lfc-border-strong: #241F18`
- `--lfc-accent-botanical: #4A5442` (muted dried sage, reserved strictly for focus states and confirmation feedback)

#### Dark theme (`prefers-color-scheme: dark`, implicit, no visible toggle)

- `--lfc-surface-primary: #14120F`
- `--lfc-surface-secondary: #1C1915`
- `--lfc-surface-contrast: #F6F1EA`
- `--lfc-text-primary: #F2ECE3`
- `--lfc-text-secondary: #A9A093`
- `--lfc-text-on-contrast: #14120F`
- `--lfc-text-on-contrast-secondary: #5C5449`
- `--lfc-border-subtle: #28231D`
- `--lfc-border-default: #3A332B`
- `--lfc-border-strong: #F2ECE3`
- `--lfc-accent-botanical: #8F9E83`

### Authorship and wordmark

- Place the Luxton Floral Co. wordmark on the left of the 64px header: `LUXTON` set in refined high-contrast editorial serif (`Cormorant Garamond`, uppercase, regular weight) paired cleanly with `FLORAL CO.` in small tracked sans beneath, matching the published Instagram identity.
- Place the circular studio seal mark in the quiet left corner of the footer.
- Never attach taglines, dates, or page titles directly beside the header wordmark. Preserve clear space equal to the cap height of `LUXTON`.

### Grid and alignment

- Outer container max-width `1400px` with `24px` side margins on desktop (`20px` on narrow mobile).
- `12` columns on desktop, `6` on tablet (`<= 1024px`), `4` on mobile (`<= 640px`), with `24px` gutters.
- Reading prose stays between `58ch` and `66ch`.
- Columns share a top edge and align first baselines. Never leave an accidental empty half-viewport beside left-aligned text.
- Peer capabilities and seasonal collections use a **ruled hairline grid** (`1px` dividers, no cards around individual items), giving the lead item (Spring 2027 inaugural release) greater width and visual consequence.

### Typography

- **Display and section headings:** `Cormorant Garamond`, Georgia, serif. Regular (`400`) and medium (`500`). Italic (`400`) sparingly for botanical emphasis or the founder's note.
- **Interface, body, actions, and metadata:** `Geist`, -apple-system, BlinkMacSystemFont, sans-serif. Regular (`400`) for body, medium (`500`) for controls and labels.
- **Operational identifiers only:** `Geist Mono`, ui-monospace, monospace, used strictly for coordinates (`32.1296° N, 101.7890° W`), release years (`2027`), and quiet tabular markers. Never set full sentences in monospace.

#### Type scale

| Role | Desktop | Mobile | Line height | Tracking | Family |
| --- | --- | --- | --- | --- | --- |
| Hero display (`h1`) | `64px` | `40px` | `1.02` | `-0.025em` | Cormorant Garamond |
| Section heading (`h2`) | `48px` | `32px` | `1.08` | `-0.02em` | Cormorant Garamond |
| Subsection heading (`h3`) | `26px` | `22px` | `1.2` | `-0.015em` | Cormorant Garamond |
| Hero lede | `19px` | `17px` | `1.55` | `-0.01em` | Geist |
| Body copy | `16px` | `16px` | `1.6` | `0` | Geist |
| Compact / form text | `14px` | `14px` | `1.45` | `0` | Geist |
| Label / caption / meta | `13px` | `13px` | `1.4` | `0.01em` | Geist / Geist Mono |

### Vertical rhythm

Every spacing decision comes from the 4px scale (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 120`):

- Within a tight unit (label + value, photo + caption): `8px` to `12px`.
- Between sibling paragraphs or form fields: `16px` to `24px`.
- Between groups within a section: `32px` to `48px`.
- Between major page sections: `96px` to `112px` on desktop, `64px` on mobile, separated by whitespace or a single `1px` hairline.
- A heading always sits at least twice as close to what follows as to what precedes it.
- Give every gap one parent owner (`gap` on flex/grid containers); zero stray default margins on children.

### Pull quotes

Hang the opening curly quotation mark (`“`) outside the left text edge using a dedicated inline `<span class="lfc-hang-quote">“</span>` with a negative `margin-inline-start` (`-0.42em` in Cormorant Garamond) so the first letter aligns strictly with subsequent lines and attribution. Keep the closing mark attached to the final word.

### Actions and chrome

- **Header:** `64px` tall, single row, sticky with subtle hairline separation only when scrolled (or crisp static 1px bottom rule). Wordmark left, at most 4 navigation links (`Collections`, `Practice`, `Founder`, `Instagram ↗`), and one `36px`-tall pill CTA (`Join the list`) right.
- **Hero actions:** One primary filled pill button (`40px` tall, espresso fill, linen text: `Join the 2027 list`) and one secondary hairline pill (`40px` tall: `Follow on Instagram ↗`). Repeat the action pair quietly in the closing section.
- **External links:** Always append `↗`.

### Photography and media

- Use cohesive, quiet, medium-format-style botanical photography lit with soft West Texas daylight against warm limestone and plaster tones that harmonize with `#F6F1EA`.
- Photographs sit flush inside sharp `0px` or restrained `2px` frames with `1px` hairlines where needed. Never apply drop shadows, rounded hero blobs, hover-zoom transforms, or overlaid marketing badges.
- Pair every photograph with a concise, honest caption below it (identifying seasonal preview studies transparently rather than pretending they are past shipped catalog SKUs).

### Motion

Default to stillness. Permit only crisp `150ms` hover/focus color transitions on links and buttons and native smooth scrolling when `prefers-reduced-motion: no-preference`. Zero scroll-reveal animations, zero parallax, zero marquees, zero pulsing status dots.

## Writing rules

- Sentence-case headings throughout.
- Concrete nouns and plain verbs.
- Never use em dashes (`—`). Use commas, colons, parentheses, or separate sentences instead.
- Never use all-caps tracked eyebrows or decorative section numbers (`01`, `02`, `03`) above headings.
- Never write: seamless, effortless, elevate, bespoke luxury, breathtaking, stunning, curated magic, timeless elegance (repeat sparingly only when quoting the studio's own words), supercharge, unleash, or rebuttal rhythms ("Not X. Not Y. Just Z.").
- Never use rhetorical questions or exclamation marks outside direct verbatim quotes from the founder.

## Rejected generated-design reflexes

Reject before shipping:

1. All-caps tracked eyebrows/kickers above every heading.
2. Em dashes anywhere in page copy.
3. Decorative gradients, radial glows, frosted glass panels, or drop shadows.
4. Generic centered hero text stacked above a three-column equal card grid.
5. Pill badges ("Coming 2027", "West Texas", "New") used as metadata decoration.
6. Cards around every seasonal collection or practice item.
7. Icon tiles or decorative inline icons.
8. Fake customer reviews, fabricated addresses, fake pricing, or invented catalog counts.
9. Visible light/dark theme switcher chrome.
10. Unverified scroll animations or image hover zoom.

## Verification checklist (private pre-handoff)

Render and inspect at `1440px` (light and dark) and `390px` (light):

1. First viewport at `1440 x 900` holds the header, hero headline, supporting paragraph, primary and secondary actions, studio provenance line, and botanical lead photograph without clipping.
2. First viewport at `390 x 844` keeps headline, copy, and primary action immediately visible without horizontal overflow.
3. Opening quotation mark hangs cleanly outside the left column edge in the founder's note.
4. Ruled seasonal grid aligns tops and baselines across columns with no stranded gaps.
5. Both light and dark themes maintain crisp contrast and calm hierarchy without broken borders or invisible text.
6. Form validation works cleanly via keyboard and screen reader with honest local confirmation.
