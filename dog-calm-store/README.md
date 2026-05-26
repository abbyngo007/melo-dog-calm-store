# PawfulCalm® — Dog Calming & Anxiety Relief Store

A production-quality eCommerce website for a premium Australian dog calming brand. Built with React + Vite + Tailwind CSS.

---

## Quick Start

```bash
# 1. Navigate into the project
cd dog-calm-store

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## Tech Stack

| Tool               | Purpose                                           |
|--------------------|---------------------------------------------------|
| React 18           | UI framework                                      |
| Vite 5             | Dev server & build tool                           |
| Tailwind CSS 3     | Utility-first styling                             |
| React Router 6     | Client-side routing (HashRouter)                  |
| Instrument Serif   | Display typeface (headings, logo)                 |
| Inter              | Body typeface                                     |

---

## Pages

| Route        | Page       | Description                                        |
|--------------|------------|----------------------------------------------------|
| `/`          | Home       | Cinematic video hero + full marketing landing page |
| `/shop`      | Shop       | All products with search, filter & sort            |
| `/bundles`   | Bundles    | 6 curated calming bundles                          |
| `/about`     | About      | Brand story, values & team                         |
| `/faq`       | FAQ        | Categorised accordion Q&A                          |
| `/contact`   | Contact    | Contact form with validation                       |
| `/cart`      | Cart       | Cart with quantities, coupon & order summary       |
| `/checkout`  | Checkout   | Payment integration placeholder (Shopify/Stripe/PayPal) |

Uses `HashRouter` so all routes work locally without server configuration.

---

## Key Features

- Cinematic fullscreen video hero with custom fade-in/out loop
- Embedded nav on homepage (global header hidden on `/`)
- Full product grid with category filter, search and sort
- Product detail modal with tabs (Benefits / Best For / Ingredients)
- Sliding cart drawer with free shipping progress bar
- Bundle cards that add all products in one click
- Cart page with quantity controls, coupon code (`CALM10`) and order summary
- Checkout placeholder with Shopify, Stripe and PayPal integration comments
- Email signup with confirmation state
- Contact form with field validation
- Responsive mobile-first design
- All prices in AUD — free shipping threshold $99 AUD
- Australian trust badges (AU owned, vet reviewed, free $99+ shipping)
- Vet disclaimer on all relevant pages

---

## Project Structure

```
src/
├── components/
│   ├── bundle/
│   │   └── BundleCard.jsx          — Bundle card with add-all-to-cart
│   ├── home/
│   │   ├── Hero.jsx                — Cinematic video hero + embedded nav
│   │   ├── ShopByProblem.jsx       — Problem-based navigation tiles
│   │   ├── FeaturedBundles.jsx     — 3 featured bundle cards
│   │   ├── ProductCategories.jsx   — 6 category cards
│   │   ├── HowItWorks.jsx          — 3-step process + philosophy panel
│   │   ├── Reviews.jsx             — Customer testimonials
│   │   ├── TrustBadges.jsx         — 6 AU trust indicators
│   │   ├── FAQPreview.jsx          — 4 FAQ accordion items
│   │   └── EmailSignup.jsx         — Newsletter signup
│   ├── layout/
│   │   ├── Header.jsx              — Sticky nav (non-home pages only)
│   │   ├── Footer.jsx              — Minimal dark footer
│   │   └── CartDrawer.jsx          — Slide-out cart with shipping progress
│   ├── product/
│   │   └── ProductModal.jsx        — Product detail modal with tabs
│   ├── shop/
│   │   ├── ProductCard.jsx         — Product grid card
│   │   ├── CategoryFilter.jsx      — Rounded-full pill filter
│   │   └── SearchBar.jsx           — Clean search input
│   └── ui/
│       └── CloudBackground.jsx     — Stub (legacy cloud exports kept for compatibility)
├── context/
│   └── CartContext.jsx             — Global cart state (React Context)
├── data/
│   ├── products.js                 — ⭐ Edit products here
│   └── bundles.js                  — ⭐ Edit bundles here
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── Bundles.jsx
│   ├── About.jsx
│   ├── FAQ.jsx
│   ├── Contact.jsx
│   ├── Cart.jsx
│   └── Checkout.jsx               — Payment placeholder
├── styles/
│   ├── fonts.css                  — Google Fonts imports (Instrument Serif + Inter)
│   └── theme.css                  — Custom keyframe animations
├── utils/
│   └── currency.js                — AUD formatting utilities
├── App.jsx                        — Routes + layout
├── main.jsx                       — Entry point
└── index.css                      — Tailwind + component classes
```

---

## Editing Products

Open `src/data/products.js` to add, edit or remove products.

Each product has:
```js
{
  id: 1,                              // Unique number
  name: 'Product Name',
  slug: 'product-slug',
  category: 'pressure-therapy',       // Must match a CATEGORIES id
  categoryLabel: 'Pressure Therapy',
  price: 79.95,                       // AUD
  originalPrice: 94.95,               // null if no sale price
  rating: 4.8,
  reviewCount: 2847,
  emoji: '🧥',                        // Used as the product image
  imgBg: 'bg-neutral-50',             // Card image background
  badge: 'Best Seller',               // null if no badge
  badgeClass: 'bg-neutral-900 text-white',
  inStock: true,
  shortDescription: '...',
  description: '...',
  benefits: ['...'],
  bestFor: ['...'],
  materials: '...',
}
```

---

## Editing Bundles

Open `src/data/bundles.js` to edit bundles.

```js
{
  id: 'b1',
  name: 'Bundle Name',
  slug: 'bundle-slug',
  emoji: '🏠',
  tagline: 'Tagline',
  description: '...',
  productIds: [1, 4, 2],             // Must match product ids
  includes: ['Product Name 1', ...], // Display names
  price: 139.95,                     // AUD
  originalPrice: 174.85,
  savings: 34.90,
  badge: 'Most Popular',             // null if none
  badgeClass: 'bg-neutral-900 text-white',
  bestFor: '...',
}
```

---

## Payment Integration

`src/pages/Checkout.jsx` contains commented instructions for:

- **Shopify Buy SDK** — redirect to hosted Shopify checkout
- **Stripe** — `@stripe/react-stripe-js` with `<PaymentElement />`
- **PayPal** — `@paypal/react-paypal-js` with `<PayPalButtons />`

All three support AUD. Set `currency: 'AUD'` in your configuration.

---

## Replacing Image Placeholders

Products use emoji + neutral backgrounds as placeholder images. To use real images:

1. Add images to `public/images/`
2. In `ProductCard.jsx`, replace the emoji `<span>` with `<img src={`/images/${product.slug}.jpg`} ... />`
3. Do the same in `ProductModal.jsx` and `CartDrawer.jsx`

---

## Build for Production

```bash
npm run build
# Output goes to /dist
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
# Select "Vite" preset, set output directory to "dist"
```

Or connect your GitHub repo to Vercel and it auto-deploys.

### Deploy to Netlify

```bash
npm run build
# Drag the /dist folder to app.netlify.com/drop
```

Or create `netlify.toml`:
```toml
[build]
  command   = "npm run build"
  publish   = "dist"
```

HashRouter means no `_redirects` file is needed for Netlify/Vercel.

---

## Coupon Code

The demo cart includes a working coupon: **`CALM10`** → 10% discount.

To change it, edit the coupon logic in `src/pages/Cart.jsx`.

---

## Currency

All prices are in AUD. Formatting utilities are in `src/utils/currency.js`:

```js
fmtShort(amount)  // → "$44.95"
fmtAUD(amount)    // → "$44.95 AUD"
FREE_SHIPPING_THRESHOLD  // 99 (AUD)
FLAT_SHIPPING            // 9.95 (AUD)
```

---

## Disclaimer

> These products support calm behaviour and comfort but are not a substitute for veterinary advice.

This disclaimer appears on product modals, the shop page, the cart, checkout, and the footer.
