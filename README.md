# Northern Apple Store

Premium, responsive storefront for MacBook, Mac mini, Mac Studio and accessories. Built as a Vercel-ready Next.js App Router starter with TypeScript, Tailwind CSS and shadcn/ui-style primitives.

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Included

- Homepage with premium-minimal category and featured-product presentation.
- `/shop` catalogue foundation with category filters and keyword search.
- `/products/[slug]` data-driven product detail route with related products.
- Persistent browser cart, cart drawer and cart page.
- Responsive header and navigation.
- `components.json`, `src/components/ui/button.tsx`, and `cn()` utility following shadcn/ui conventions.

## Integration boundaries

The starter intentionally has **no external connection or credentials**.

| Service | Boundary | Configure when ready |
| --- | --- | --- |
| Supabase | `src/lib/supabase/server.ts` and `/api/orders` | Add URL, anon key, server role key; then create an `orders` table/migrations and replace the demo insert payload. |
| PostHog | `src/lib/analytics.ts` | Add public key/host. Cart events are captured only after a key is provided. |
| n8n | `/api/orders` | Add the server-only `N8N_ORDER_WEBHOOK_URL`; verify webhook authentication and checkout/payment validation before enabling it. |

Copy `.env.example` to `.env.local` for local development, and set the same values in Vercel Project Settings → Environment Variables for deployment. Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.

## Vercel

Import the Git repository in Vercel, retain the detected Next.js framework preset, configure environment variables, then deploy. There are no custom build settings required; Vercel will run `npm run build`.

## Before production checkout

1. Implement product/order tables and Row Level Security in Supabase.
2. Validate prices and inventory on the server; do not trust cart values from the browser.
3. Add a payment provider and webhook signature verification.
4. Add consent/privacy treatment before enabling behavioral analytics.
5. Secure the n8n endpoint with an authentication/signature strategy.
