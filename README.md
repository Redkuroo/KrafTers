# KrafTers Digital Printing Services

A product catalog and inquiry website built with React, Vite, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist`. `npm run lint` checks the code.

## Edit the catalog

All products, categories, and occasions live in `src/data/catalog.ts`.

- **Add a product:** copy an existing entry in `products` and give it a unique `slug`. Use `placeholder: { illustration: 'generic', tone: 'blush' }` until photos are ready.
- **Add photos:** put compressed WebP files in `public/images/products/` and list them. The first image is the main one, and two or more images create a gallery.

  ```ts
  images: [
    { src: '/images/products/mugs-1.webp', alt: 'White mug printed with a floral design' },
  ],
  ```

- **Add confirmed details:** replace `null` in `specs` and fill in `customization` and `styles`. Empty values show "To be confirmed by KrafTers". To override one spec, write `specs: { ...unconfirmed, minimumOrder: '...' }`.
- **Homepage:** `featured: true` shows a product in the featured grid (up to five). A `spotlight` line adds it to the spotlight.
- **Categories and occasions:** add an entry to `categories` or `occasions`, then reference its `id` on products.

## Contact details

Add confirmed contact methods to `contactMethods` in `src/data/site.ts`. With more than one method, the quote form lets visitors choose.

## Design tokens

Edit `assets/design-tokens.json`, then run `npm run tokens`. `npm run tokens:check` looks for hardcoded values. Brand rules are in `docs/brand-guidelines.md`.

## Deployment

This is a single-page app, so the host must serve `index.html` for every route. Configuration for Netlify (`public/_redirects`) and Vercel (`vercel.json`) is included.
