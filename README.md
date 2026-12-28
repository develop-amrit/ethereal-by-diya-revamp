# Ethereal By Diya — Website Revamp Concept

A static multi-page redesign concept for **[etherealbydiya.in](https://etherealbydiya.in/)** preserving the brand's original logo, favicon, and core palette (`#7A1735` maroon, `#ED2B5F` rose, `#B23156` berry, `#FFFFFF` white) while fixing the SEO, mobile UX, and conversion gaps found in the site audit.

## Pages Included
- `index.html` — Wide desktop homepage with color-blocked bands, category jump strip, asymmetric collections bento, bestsellers shelf, crochet banner, resin art cross-link, reviews, and blog preview
- `collections.html` — All 12 active collections with occasion filters, category tabs, price sorting, and clean ASCII URL slugs
- `resin.html` — Dedicated `@resin.by.ethereal` studio page with the flower packing and courier guide shown upfront
- `blogs.html` — 6 practical gift guides readable in a slide-over article reader (replacing the empty `/blogs/news` page)
- `about.html` — Diya Parwani's studio story since 2022 with studio photography and both Instagram handles
- `faq.html` — Unified delivery timelines (`4–6 days` making, `7–12 working days` Pan-India delivery) with accordion layout and `FAQPage` JSON-LD
- `contact.html` — Agra studio details, WhatsApp (`+91 87557 10071`), business email (`hello@etherealbydiya.in`), studio hours, and enquiry form

## Interactive Features
- **Before vs After Audit drawer** (top bar) comparing 8 concrete fixes between the live site and this rebuild, with an inline label toggle
- **On-page personalisation drawer** with variant tiers, optional text inputs, flower preservation packing tips, and WhatsApp preview checkbox
- **Persistent Gift Bag & Wishlist** stored in `localStorage` across all 7 pages, with a Gift Note field and free gift-wrapping progress bar
- **Hover/tap color-changing navbar pills** with distinct active-page color borders
- **Live search** across products

## Run Locally
No build step required. Open `index.html` directly or serve the folder with:

```bash
python -m http.server 4173
```

## Notes
- Checkout, newsletter, and contact form submissions are demo-only (toast confirmations) so the site can be previewed safely before wiring back to Shopify.
- Existing product imagery and brand logo belong to Ethereal By Diya.
