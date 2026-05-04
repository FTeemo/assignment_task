# Coding Interview Assessment — Solutions

This repository contains solutions for four tasks in a coding interview assessment.

## Repository Structure

```
.
├── A/                  # Task A — Mystic Waves (Python)
├── B/                  # Task B — CargoCraft Fleet (Python)
├── C/                  # Task C — Xero API Questions (Markdown)
├── frontend/           # Frontend Task — E-Commerce PDP (React + TypeScript)
└── README.md           # This file
```

---

## Task A — Mystic Waves

**Problem**: Given `x` and `n`, compute the sum of alternating `x, -x, x, -x, ...` for `n` terms.

**Solution**: O(1) — return `x` if `n` is odd, `0` if `n` is even.

```bash
python3 A/solution.py < input.txt
```

See [A/README.md](A/README.md) for details.

---

## Task B — CargoCraft Fleet

**Problem**: Type A (4 units) + Type B (6 units). Given total `n`, find min and max number of crafts.

**Solution**: O(1) — reduce `4a + 6b = n` to `2a + 3b = n/2`, greedily maximize Type B for min and Type A for max.

```bash
python3 B/solution.py < input.txt
```

See [B/README.md](B/README.md) for details.

---

## Task C — Xero API Questions

**Format**: Written answers in Markdown.

Covers five scenario-based questions about Xero Accounting API:
- C1: Proving API connection works (GET /connections)
- C2: Debugging when /connections works but GET /Invoices fails
- C3: Endpoint for checking invoices
- C4: Checking a specific invoice
- C5: Handling HTTP 429 (rate limiting) with retry + backoff

See [C/answers.md](C/answers.md) for full answers.

---

## Frontend Task — E-Commerce PDP

**Stack**: React 18 + TypeScript + Vite

A Product Detail Page with:
- Variant selection (Color × Storage, 9 SKUs)
- Dynamic price/stock updates
- Quantity control (min 1, max = stock)
- Add-to-cart with toast notification and cart badge
- Loading, error, and out-of-stock states
- Mock API with simulated latency
- Analytics event tracking (page_view, variant_change, add_to_cart)
- Unit tests with Vitest + React Testing Library

```bash
cd frontend
npm install
npm run dev      # Start dev server
npm test         # Run tests
```

See [frontend/README.md](frontend/README.md) for full documentation.

---

## Key Assumptions Across All Tasks

| Task | Assumption |
|------|-----------|
| A | Input values within stated constraints (x, n ≤ 10, t ≤ 100). Simple stdin/stdout. |
| B | n ≤ 10^18 fits in Python's arbitrary-precision int. O(1) greedy adjustment works because gcd(2,3)=1. |
| C | Answers based on Xero API public documentation. Standard OAuth 2.0 auth flow assumed. |
| Frontend | Product ID hardcoded for demo. Cart is ephemeral (not persisted). Images from picsum.photos. |
