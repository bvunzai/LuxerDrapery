# LuxerDrapery

Luxer Drapery Designs — a single Next.js app with two front doors:

| Route    | App | Source HTML |
|----------|-----|-------------|
| `/`      | **Storefront** — landing page, product shop, custom-quote calculator, cart, and secure **EcoCash / PayNow mobile checkout** | `luxe_landing.html` |
| `/admin` | **Management dashboard** — customers, quotations, invoices, and activity log backed by MongoDB | `luxer-drapery-db.html` |

## Getting started

```bash
npm install
cp .env.example .env   # then fill in DATABASE_URL and PayNow credentials
npm run dev
```

- Storefront: [http://localhost:3000](http://localhost:3000)
- Dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

**Demo logins (dashboard):** `admin` / `luxer2024` · `staff` / `drapery123`

## PayNow mobile checkout

The storefront checkout uses PayNow's **mobile express checkout** (EcoCash / OneMoney USSD push):

1. Customer adds packages (or a custom quote) to the cart and opens checkout.
2. `POST /api/paynow/initiate` creates the payment and triggers the USSD prompt.
3. The client polls `GET /api/paynow/status` until PayNow confirms the payment.
4. `POST /api/paynow/result` is PayNow's server-to-server callback (verify + persist here).

Set `PAYNOW_INTEGRATION_ID`, `PAYNOW_INTEGRATION_KEY`, and `NEXT_PUBLIC_BASE_URL` in `.env`.
Without real credentials the initiate route returns a clear "PayNow is not configured" error.

## Structure

```
app/
  (store)/        # public storefront — CartProvider + store.css, served at /
  (admin)/admin/  # management dashboard — AppProvider + globals.css, served at /admin
  api/paynow/     # initiate · status · result
  api/…           # customers · quotations · invoices · activity (dashboard)
components/store/  # storefront UI (Nav, Products, Calculator, CartDrawer, PaymentModal…)
components/        # dashboard UI (LuxerApp, LoginScreen, pages…)
lib/               # paynow.ts, products.ts, mongodb, models, …
```

Storefront styles are scoped under a `.luxe-store` wrapper so they never collide
with the dashboard's global stylesheet.
