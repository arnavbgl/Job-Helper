# Job Helper — Get Set Go and Take It 💼

A job portal for candidates and recruiters: browse and save job listings,
apply in a few clicks, post jobs for your company, and track everything from
your own dashboard.

**Live demo:** https://job-helper-two.vercel.app

## Features

- **Landing page** with featured companies and FAQs
- **Authentication & onboarding** — sign in with Clerk, then pick your role (candidate or recruiter)
- **Job listings** — browse open roles, open a job for full details, and save jobs for later
- **Apply flow** — apply to a job and see your applications under *My Jobs*
- **Recruiter tools** — add your company, post a job, and manage the jobs you created
- **Protected routes** — listing, posting and dashboard pages require sign-in
- **Dark theme** UI built with Tailwind CSS and shadcn/ui components

## Tech stack

- **Frontend:** React 18 + Vite, React Router
- **UI:** Tailwind CSS, shadcn/ui (Radix UI), Lucide icons, Embla carousel
- **Auth:** Clerk (`@clerk/clerk-react`)
- **Database & storage:** Supabase (`@supabase/supabase-js`) — jobs, companies, applications and company logos
- **Forms & validation:** React Hook Form + Zod
- **Deployment:** Vercel

## Run locally

```bash
npm install
cp .env.example .env   # then fill in your own keys
npm run dev
```

You will need:

1. A [Clerk](https://clerk.com) application — copy its publishable key, and
   add a JWT template named `supabase` so the app can talk to Supabase with
   the signed-in user's token.
2. A [Supabase](https://supabase.com) project with tables for jobs, companies
   and applications, plus a storage bucket for company logos — copy the
   project URL and anon key.

If any required variable is missing, the app shows a setup message listing
what to add instead of a blank page.

## Environment variables

See [`.env.example`](.env.example) (names only — never commit real values):

| Variable | Purpose |
| --- | --- |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key for authentication |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |

## Scripts

```bash
npm run dev      # start the Vite dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```
