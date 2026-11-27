# Velvet Crumb — Instagram Cake Shop Storefront Template

A clean, fast, resale-ready cake store website built specifically for **small Instagram bakeries and home cake studios**, using **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, **Oxlint**, and **Energy Icons** — ready for free static hosting on **Vercel**.

## Why Small Instagram Bakers Love It

- **Rebrand in 2 minutes**: Edit one file — [`src/config/shopConfig.ts`](src/config/shopConfig.ts) — to update the bakery name, `@instagram` handle, WhatsApp phone number, currency (`$`, `EGP`, `£`, etc.), open bake slots, pickup hours, and delivery fee.
- **Zero Shopify or Stripe fees**: Customers build their order bag or design a custom cake, then tap **Order via WhatsApp** (pre-filled itemized receipt) or **Copy for Instagram DM** (1-click copy to paste directly into DMs).
- **Simple, mobile-first Link-in-Bio layout**:
  1. Boutique Hero with 2-photo studio collage & next open bake slot.
  2. Unified Weekly Menu (`All`, `Whole Cakes`, `Jars & Gift Boxes`, `Gluten-Friendly`) with 1-tap add & size/plaque modal.
  3. Smooth GSAP Scroll-Assembled Cake showcase (no heavy scroll-locking).
  4. Effortless 3-step Custom Cake Builder with live Outside/Slice preview and direct WhatsApp ordering.
  5. Clear 3-step "How ordering works" guide, Instagram strip, and compact footer.

## Local Development & Checks

```bash
npm install
npm run dev        # Start local dev server
npm run lint       # Run Oxlint
npm run typecheck  # Strict TypeScript check
npm run build      # Build production dist/
```

## Deploy Free on Vercel

[`vercel.json`](vercel.json) is preconfigured for Vite SPA routing and asset caching:

```bash
npx vercel
```
