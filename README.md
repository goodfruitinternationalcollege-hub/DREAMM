# DreamSync — Next.js + Firebase E‑commerce Starter

This is a starter project implementing a Next.js e-commerce site (portfolio + shop) with:
- Product pages (FictionZone, E-Pamphlet, Bible Box, Faith Wears)
- Cart and Checkout flow (client-side) with Paystack hooks
- Firebase placeholders (Auth / Firestore / Storage) and Cloud Functions stubs
- Admin dashboard for product CRUD
- Tailwind CSS for responsive UI

## Quickstart
1. Install dependencies: `npm install`
2. Copy `.env.local.example` to `.env.local` and add your keys
3. Run local dev: `npm run dev` and open http://localhost:3000

## Notes
- Cloud Functions are in `/functions` — configure Firebase `functions:config:set paystack.secret="YOUR_SECRET"`
- This starter includes seeded sample data in `/data/products.json` for easy testing.
