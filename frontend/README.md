# E-Commerce Product Detail Page (PDP)

A React + TypeScript product detail page for an e-commerce system, built with Vite.

## Features

- **Product display**: image, name, price, stock status, description
- **Variant selection**: 2 dimensions — Color (3 options) × Storage (3 options) = 9 SKUs
- **Dynamic updates**: price and stock change based on selected SKU
- **Quantity control**: min 1, max = available stock; clamped when SKU changes
- **Add to Cart**: with success feedback toast and live cart badge count
- **State handling**: loading spinner, error state with retry, out-of-stock disabled state
- **Mock API**: simulated network latency (`fetchProductDetail`, `addToCart`)
- **Analytics events**: `page_view`, `variant_change`, `quantity_change`, `add_to_cart` (logged to console)
- **Performance**: `React.memo` on all stateless components, lazy image loading, CSS `aspect-ratio`
- **TypeScript**: strict mode, full type coverage across components, hooks, API, and analytics
- **Unit tests**: Vitest + React Testing Library (QuantityControl, VariantSelector, AddToCart, CartBadge, analytics)

## Project Structure

```
frontend/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── src/
    ├── main.tsx                    # Entry point
    ├── App.tsx                     # Root component with state orchestration
    ├── App.css                     # All styles
    ├── types/
    │   └── product.ts              # TypeScript type definitions
    ├── data/
    │   └── product.json            # Mock product data (9 SKUs)
    ├── api/
    │   └── mockApi.ts              # Mock API functions
    ├── hooks/
    │   └── useProduct.ts           # Core hook: fetch, variant, cart logic
    ├── utils/
    │   └── analytics.ts            # Analytics event tracking
    ├── components/
    │   ├── ProductImage.tsx        # Product image with lazy loading & fallback
    │   ├── ProductInfo.tsx         # Name, price, description
    │   ├── VariantSelector.tsx     # Dimension option buttons
    │   ├── QuantityControl.tsx     # +/- stepper with stock info
    │   ├── AddToCart.tsx           # Add to cart / out of stock button
    │   └── CartBadge.tsx           # Header cart icon with count
    └── test/
        ├── setup.ts
        ├── QuantityControl.test.tsx
        ├── VariantSelector.test.tsx
        ├── AddToCart.test.tsx
        ├── CartBadge.test.tsx
        └── analytics.test.ts
```

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Running Tests

```bash
npm test
```

## Build for Production

```bash
npm run build
npm run preview
```

## Design Decisions

- **React 18 + Vite**: Fast HMR, modern ESM-based bundling.
- **Custom `useProduct` hook**: Encapsulates all state (fetch, variants, cart, notification). Clean separation from UI.
- **`React.memo`**: Applied to all leaf components to avoid unnecessary re-renders.
- **CSS-only**: No CSS framework dependency — keeps bundle lightweight.
- **Mock data**: 9 SKU combinations with varying stock (including 0-stock SKUs) to test edge cases.
- **Notification auto-dismiss**: 3-second toast for add-to-cart feedback.

## Assumptions

- Product ID is hardcoded (`prod-001`) for this demo.
- Mock API delay is 600ms for product fetch, 300ms for add-to-cart.
- Cart state is ephemeral (page refresh resets it).
- Analytics are logged to `console.log`; in production they would be sent to GA4/Mixpanel.
