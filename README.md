# Maaz Ahmad | Portfolio / Sales Page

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
- **Demo videos**: `public/outreach-demo.mp4` (with `public/outreach-poster.png`)
  and `public/demo.mp4`. Swap in updated cuts any time by replacing the files
  (or updating `CASE_STUDIES` in `app/page.tsx`).
- **Resume files**: `public/Maaz_Ahmad_Resume.pdf` and `public/Maaz_Ahmad_Resume.docx`.
- **Profile photo**: `public/profile.png`.
