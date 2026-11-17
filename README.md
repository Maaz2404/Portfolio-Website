# Maaz Ahmad — Portfolio / Sales Page

Built with Next.js (App Router) + Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Next.js (auto-detected). No env vars needed.
4. Deploy, then attach your domain `maazahmad.tech` under Project Settings → Domains.

## Before going live

- **Calendly link**: set in `lib/booking.ts` (`CALENDLY_URL`);
  every "Book a call" button uses it.
- **Testimonials**: `app/page.tsx` → `TESTIMONIALS` array — swap the two
  placeholder quotes for real client feedback when you have it.
- **Demo video**: `public/demo.mp4` — swap in an updated cut any time by
  replacing the file (keep the same filename, or update the `<source>` path
  in the case study section of `app/page.tsx`).
- **Profile photo**: `public/profile.png`.
