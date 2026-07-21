# MSITU — Furniture E-commerce (React + TypeScript)

A fully responsive furniture storefront with a customer-facing shop and an
admin dashboard for managing the catalog (add/edit/delete products, photos,
descriptions, prices, and sale pricing).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  types/              Shared TypeScript types (Product, Category, Cart, etc.)
  data/                Category + seed product data
  context/
    ProductContext.tsx  Catalog state + CRUD (add/update/delete product)
    CartContext.tsx      Cart state (add/remove/qty, drawer open state)
  components/
    Header.tsx           Top nav, logo, cart icon, mobile menu
    SwatchRail.tsx        Category filter (the design's signature element —
                          wood-tone material swatches instead of generic pill tabs)
    ProductCard.tsx       Grid card with sale ribbon + low-stock flag
    ProductModal.tsx      Product detail overlay with quantity + add to cart
    CartDrawer.tsx        Slide-in cart summary + checkout button
    ProductMedia.tsx       Renders uploaded photo, or a duotone placeholder
                          with a category icon when no image is set
    AdminProductForm.tsx  Slide-over form for adding/editing a product
    Icons.tsx             Hand-drawn monoline icon set (no icon library needed)
  pages/
    Storefront.tsx        Hero, swatch filter, sale toggle, product grid
    AdminDashboard.tsx     Stats, product table, add/edit/delete
  App.tsx                 Routes + layout shell
  main.tsx                Entry point — wraps App in providers + router
  index.css               Design tokens (CSS variables) + all component styles
```

## Notes on the current implementation

- **State is in-memory (React context), not persisted.** Refreshing the page
  resets the catalog and cart back to the seed data. To persist products
  across sessions, wire `ProductContext` up to a backend (see below) or to
  `localStorage`/IndexedDB.
- **Images:** the admin form accepts a photo upload and stores it as a data
  URL in memory. For a production app, upload to an object store (S3,
  Cloudflare R2, Supabase Storage, etc.) and store the resulting URL instead.
- **Checkout** is a placeholder button — no payment integration is wired up.
- **Auth:** the `/admin` route is open to anyone. Before shipping, gate it
  behind real authentication (e.g. a login page + protected route) so only
  staff can add or remove products.

## Suggested next steps for a real backend

Swap the in-memory `ProductProvider` for one that calls your API, e.g.:

```ts
useEffect(() => {
  fetch("/api/products").then(r => r.json()).then(setProducts);
}, []);
```

and have `addProduct` / `updateProduct` / `deleteProduct` call `POST` /
`PUT` / `DELETE` endpoints instead of mutating local state directly.

## Design system

Colors, type, and layout are defined as CSS variables at the top of
`src/index.css` — change `--walnut`, `--brick`, `--linen`, etc. to retheme
the whole app in one place. Fonts: **Fraunces** (display), **Work Sans**
(body), **IBM Plex Mono** (prices and labels), loaded via Google Fonts in
`index.html`.
