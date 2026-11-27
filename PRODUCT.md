# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary user (shopper):** Mobile Instagram shoppers arriving from a small bakery's link-in-bio who want to browse the weekly menu, pick sizes or build a custom cake, and place an order quickly via WhatsApp or Instagram DM without creating an account or entering card details.
- **Secondary user (storefront operator):** Small Instagram bakery owners and home cake studios who rebrand the single-file config and deploy a static storefront for their own business.

## Product Purpose

A white-label, mobile-first cake storefront template for small Instagram bakeries and home cake studios. It turns Instagram link-in-bio visits into structured, pre-filled WhatsApp messages or clipboard-ready Instagram DM receipts, eliminating back-and-forth order clarification and avoiding Shopify or payment-gateway fees.

Success means a shopper can go from landing on the page to sending a complete, itemized order (items, sizes, plaque text, pickup/delivery choice, date, and total) in under a minute on a phone, and a baker can rebrand the template from one config file and host it statically.

## Positioning

Purpose-built for Instagram-native bakeries that take orders over chat rather than full e-commerce checkouts: combines a visual menu, a 3-step custom cake builder, and an order bag that outputs a formatted WhatsApp (`wa.me`) or Instagram DM receipt, backed by single-file white-label configuration (`src/config/shopConfig.ts`) and free static hosting.

## Operating Context

- **Entry & device:** Predominantly mobile traffic coming from an Instagram profile link-in-bio.
- **Ordering rhythm:** Weekly bake slots, explicit lead-time windows (e.g., same-day for jars/gift boxes, 24h–48h notice for whole and custom cakes), and manual confirmation by the baker in WhatsApp or Instagram DM.
- **Fulfillment:** Local studio pickup or local delivery with a configurable flat fee and free-delivery threshold.
- **Hosting:** Static Vite SPA (`vercel.json` preconfigured for Vercel); no backend database, user accounts, or online payment processor.
- **Repo boundary:** This record covers the root storefront template (`/home/espresso/cake-store`). The `keika/` subdirectory is a separate client build (`@keika.eg`) outside this document's scope.

## Capabilities and Constraints

- **Confirmed capabilities:**
  - Single-file white-label configuration in `src/config/shopConfig.ts` (brand name, tagline, Instagram handle/URL, WhatsApp number, display phone, currency symbol, city label, next open bake slot, lead-time notice, pickup neighborhood/hours, delivery fee, and free-delivery threshold).
  - Filterable weekly menu (`All`, `Whole Cakes`, `Jars & Gift Boxes`, `Gluten-Friendly`) with a detail modal for size/tier selection, allergens, serving temperature, lead time, and optional plaque inscription.
  - Scroll-assembled cake showcase (`ScrollCakeStory`).
  - 3-step Custom Cake Studio (tier/size, flavor combo, plaque inscription and style note) with finished vs. inside/slice preview, add-to-bag, and direct WhatsApp inquiry.
  - Order bag drawer (`CartDrawer`) with quantity editing, pickup vs. local delivery toggle, preferred date, optional customer name, 1-tap `Order via WhatsApp` (`wa.me`), and 1-click `Copy for Instagram DM`.
- **Technical constraints:**
  - Static frontend only (React 19, TypeScript, Tailwind CSS v4, GSAP, Vite); no server-side checkout, authentication, or payment gateway.
  - All merchant-specific branding, currency formatting, contact details, and fulfillment rules must remain centralized in `src/config/shopConfig.ts`.
- **Explicitly undecided:**
  - Final merchant brand identity, live pricing, real testimonials, and real studio photography (provided per bakery deployment).

## Evidence on Hand

- Working storefront template in `src/` with demo catalog and review structures in `src/data/cakes.ts`, white-label config in `src/config/shopConfig.ts`, and demo photography in `public/images/`.
- **Demo placeholders (not real merchant proof):** The "Velvet Crumb" brand name, `@velvetcrumb.cakes` handle, phone number, menu items/prices, customer testimonials (`TESTIMONIALS`), and summary metrics (`4.9`, `140+`, `98%`) are template placeholders. Future work must not invent additional claims or present placeholder reviews and metrics as verified live business proof.

## Product Principles

1. **Fast link-in-bio to chat handoff:** Every browsing and customization path should resolve cleanly into an accurate, ready-to-send WhatsApp or Instagram DM order summary.
2. **Single-file white-labeling:** Keep merchant identity, currency, bake-slot notices, and delivery rules centralized in `src/config/shopConfig.ts` so bakeries can rebrand without editing component code.
3. **Upfront order clarity:** Surface sizes, servings, lead times, allergens, and pickup vs. delivery fees clearly before handoff to minimize DM back-and-forth.
4. **Static-first simplicity:** Preserve zero-backend static deployability; do not introduce accounts, databases, or payment-gateway dependencies.

## Accessibility & Inclusion

- Preserve existing keyboard and motion safeguards: skip-to-menu link, Escape-to-close drawer/modal behavior, and `prefers-reduced-motion` guards on GSAP animations.
- No formal regulatory compliance tier (beyond baseline web accessibility) has been specified yet.
