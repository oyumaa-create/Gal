# Formula Hub

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion. Supabase backend arrives in Phase 2.

## Run
    npm install
    npm run dev      # http://localhost:3000

## Status
- Phase 1 (done): design system, navbar, responsive dashboard shell, MN/EN i18n structure.
- Dashboard panels show empty states; no fake data. They fill in as backend phases land.
- Pages for later phases are labelled placeholders.

## Adding text
Add the key to both languages in `src/lib/i18n/dictionary.ts`, then use `t("key")`.
