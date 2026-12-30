# KrafTers Brand Guidelines v1.0

> Last updated: 2026-12-30
> Status: Draft, pending review by the business

## Quick Reference

| Element | Value |
|---------|-------|
| Business name | KrafTers Digital Printing Services |
| Primary Color | #F750B8 |
| Accent Color | #BE894B |
| Heading Font | Playfair Display |
| Body Font | Inter |
| Voice | Warm, clear, professional, concise |

## 1. Color Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| KrafTers Pink | #F750B8 | rgb(247,80,184) | Primary buttons and brand fills |
| Pink Light | #F972C5 | rgb(249,114,197) | Button hover |
| Blush | #FDE7F4 | rgb(253,231,244) | Soft surfaces |
| Deep Pink | #B0127A | rgb(176,18,122) | Links and pink text on light surfaces |
| Gold | #BE894B | rgb(190,137,75) | Rules, crop marks, small details |
| Deep Gold | #85582A | rgb(133,88,42) | Gold text on light surfaces |
| Warm White | #FBF7F2 | rgb(251,247,242) | Page background |
| Cream | #F4ECE2 | rgb(244,236,226) | Alternate sections |
| Charcoal | #1C1917 | rgb(28,25,23) | Text and the one dark section |
| Muted Text | #6B5E63 | rgb(107,94,99) | Secondary text |
| Success | #1F6B3F | rgb(31,107,63) | Confirmation messages |
| Error | #B42318 | rgb(180,35,24) | Form errors |

### Accessibility

- Charcoal on KrafTers Pink: 5.7:1. Always use charcoal labels on the brand pink. White on pink is only 3.1:1.
- Deep Pink on Warm White: 6.1:1. Deep Gold on Warm White: 5.8:1. Muted Text on Warm White: 5.8:1.
- KrafTers Pink and Gold are about 2.9:1 on Warm White, so keep them decorative there.
- Control borders need 3:1. Every control shows a 3px focus ring.

## 2. Typography

- Headings: Playfair Display, weight 500. Use italic for one or two emphasized words.
- Body and interface: Inter, 16px minimum for body copy, line height 1.6, up to 65 characters per line.
- Labels: Inter semibold, uppercase, wide tracking.

## 3. Wordmark

The site uses a typographic "KrafTers" wordmark with an italic pink "T". Replace it in `src/components/brand.tsx` when an official logo is available.

## 4. Visual language

- The homepage is editorial and asymmetric. The catalog and product pages use a consistent grid with 4:5 images.
- Recurring motifs: gold printer's crop marks and a round pin badge.
- Corners are 8 to 12px on tiles and fields, and fully round on buttons.
- Shadows stay soft. Frosted glass is limited to the navigation and the mobile quote bar.
- Motion is brief and purposeful, and is disabled for visitors who prefer reduced motion.

## 5. Voice

- Write to the customer in plain, friendly sentences.
- Describe what a product is and what it can be used for.
- Avoid superlatives, buzzwords, and urgency tactics.

## 6. Content integrity

- Publish prices, specifications, customization options, reviews, history, and contact details only after the business confirms them.
- Show unconfirmed details as "To be confirmed by KrafTers."
- Keep the "Placeholder image" caption on illustrations.

## 7. Tokens

`assets/design-tokens.json` holds the primitive, semantic, and component tokens. Run `npm run tokens` after editing it.
