# Cold Case Prints

A Vite + React storefront for Cold Case Prints, an evidence-file inspired art print shop.

## Run locally

1. Install Node.js 18 or newer.
2. Copy `.env.example` to `.env`.
3. Fill in the two Supabase values in `.env`.
4. Run `npm install`.
5. Run `npm run dev`.

The shop can still open without Supabase values, but checkout requires them.

## Deploy to Vercel from a ZIP

1. Zip the project folder. Do not include `node_modules`, `dist`, or `.env`.
2. In Vercel, choose **Add New Project** and upload the ZIP.
3. Keep the detected framework as **Vite**.
4. Use these build settings if Vercel asks:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Add these environment variables in Vercel Project Settings → Environment Variables:
   - `VITE_SUPABASE_URL`: your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: your Supabase anon key
6. Redeploy after saving the environment variables.

The included `vercel.json` keeps product pages and browser refreshes working as a single-page app.

## Database setup

The checkout tables are already created in the connected Supabase project. If you deploy this to a different Supabase project, run the SQL in `supabase/migrations/20260812084554_create_orders_tables.sql` in that project's SQL editor before using checkout.

## Useful checks

- `npm run build` creates the production files in `dist`.
- `npm run typecheck` checks the TypeScript files.
- Never upload `.env` or expose a Supabase service-role key in Vercel. This storefront only needs the public anon key.
