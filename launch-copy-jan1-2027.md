# January 1, 2027 launch copy handoff

Ready-to-copy launch text for the January 1, 2027 Founding Offer, preview instructions for the live site, and one open date confirmation for The Winter Heirloom.

## January 1, 2027 Instagram post

Copy and paste the text below verbatim for the January 1, 2027 announcement post.

```text
A new year. A beautiful beginning.

To celebrate the beginning of Luxton Floral Co., we’d love to extend a little something special to those joining us from the very beginning.

Today only, join our Floral List and receive an exclusive 10% off a future Signature Collection of your choosing.

No expiration date. Simply save it for a collection that speaks to you.

Join the Floral List through the link below, and don’t forget to follow along for all the beautiful things to come.

Here’s to a year of beautiful blooms, meaningful moments and flowers just because.

With love,
Luxton Floral Co.

Offer available to those who join the Floral List on January 1, 2027. Personalized discount codes are valid for one-time use toward a Signature Collection.
```

## Founding Member confirmation message

Copy and paste the text below for the welcome message sent to visitors who join the Floral List on January 1, 2027. Increment the `BLOOM-001` code sequentially for each founding signup (`BLOOM-001`, `BLOOM-002`, `BLOOM-003`).

```text
Thank you for being part of our beautiful beginning!

As a little token of our appreciation, please enjoy 10% off a future Signature Collection of your choosing.

Your exclusive code: BLOOM-001

Your code has no expiration date, so save it for a collection that speaks to you.

This offer is personalized, non-transferable and valid for one-time use toward any Signature Collection, excluding Seasonal Edits, custom commissions and delivery fees.
```

## Preview the January 1 offer mode

The landing page activates the Founding Offer banner and sequential `BLOOM-001` confirmation automatically when the visitor's local date is January 1, 2027.

To preview the January 1 experience on any date, append `?promo=jan1` to the site URL.

```text
https://sanchezthecoder.github.io/luxton-floral-co/?promo=jan1
```

In this static preview, entries and sequential codes are saved in each visitor's own browser local storage. Before January 1, 2027 goes live to customers, connect a shared form backend (such as Formspree, a Cloudflare Worker, or a Google Sheet webhook) so Luxton Floral Co. receives every signup in one shared list and issues globally unique `BLOOM-001`, `BLOOM-002`, `BLOOM-003` codes across visitors.

## Open confirmation for Luxton Floral Co.

The client notes list two different date sets for **The Winter Heirloom** (The Winter Wreath Collection).

- **2027 Floral Calendar section:** Preorders Open November 8, Pickup & Delivery December 3–4.
- **Signature Collections section:** Preorders Open November 5, Pickup & Delivery November 26–27.

The site currently uses **November 8** and **December 3–4** from the 2027 Floral Calendar. If the studio prefers **November 5** and **November 26–27**, update the `winter-heirloom` entry in `data/calendar-2027.js` plus its two static HTML fallback copies in `index.html` (under `#signature` and `#calendar`).
