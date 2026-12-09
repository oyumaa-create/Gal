# Formula Hub

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion + Supabase Auth.

## Run
    npm install
    npm run dev      # http://localhost:3000

## Supabase Auth
1. Create a Supabase project and copy its Project URL and anon/public key.
2. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or the legacy anon key variable).
3. In Supabase, open **Authentication → URL Configuration** and allow `http://localhost:3000/**` as a redirect URL.
4. Restart the dev server, then use `/signup` to create an account or `/login` to sign in.
5. If email confirmation is enabled, confirm the account from the email before signing in.

The public anon key is intended for browser use. Never put a Supabase service-role key in a `NEXT_PUBLIC_` variable or commit it to the repository.

## Status
- Phase 1 (done): design system, navbar, responsive dashboard shell, MN/EN i18n structure.
- Dashboard panels show empty states; no fake data. They fill in as backend phases land.
- Formula browsing supports grade bands (1–5, 6–9, 10–12) and Easy/Medium/Hard filters; difficulty follows the formula's first listed grade.
- Each formula expands to a Mongolian explanation, worked example, and check.
- The shared navigation provides Mongolian/English and light/dark controls across the app; the formula notebook localizes all 210 formula entries and examples.
- Supabase email/password sign-up and sign-in are available.
- Other later-phase pages are labelled placeholders.

## Adding text
Add the key to both languages in `src/lib/i18n/dictionary.ts`, then use `t("key")`.
