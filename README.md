# Proofboard — Freelancer Client Proof System

A production-oriented Next.js website for collecting structured feedback after freelance projects and turning approved responses into high-trust client stories. It supports Supabase Postgres and MongoDB.

## What is included
- High-conversion freelancer proof landing page
- Multi-step feedback flow designed for stronger testimonials
- Client/project/company context
- Technology badges with real tech icons
- Contribution-area capture
- Overall, communication, quality and reliability ratings
- Outcome + measurable impact prompts
- Public testimonial + private improvement notes
- Explicit publishing/name/company/website permissions
- Supabase Postgres persistence via a server-only service-role client
- MongoDB persistence via a shared client singleton (compatibility option)
- Manual approval + featured workflow
- Public testimonials library
- Individual `/stories/[id]` case-study pages
- Private admin dashboard with headline metrics
- Honeypot bot protection
- Responsive dark UI

## Stack
- Next.js 16 App Router
- React 19
- TypeScript
- Supabase JavaScript client / Postgres
- MongoDB Node.js driver
- React Icons / Simple Icons
- Lucide icons
- Server Actions + Zod validation
- Plain CSS for easy branding

## Local setup
1. Copy `.env.example` to `.env.local`.
2. In Supabase, open SQL Editor and run [`supabase/schema.sql`](supabase/schema.sql).
3. Add your Supabase project URL, service-role key, and a long random `ADMIN_KEY`.
4. Keep `FEEDBACK_STORAGE=supabase` to use Supabase. Set it to `mongodb` if you want to use the existing MongoDB database instead. If omitted, Supabase is selected when its variables are present, otherwise MongoDB is used.
5. Install and run:

Keep `SUPABASE_SERVICE_ROLE_KEY` server-only. Do not expose it as a `NEXT_PUBLIC_*` variable or send it to the browser.

```bash
npm install
npm run dev
```

Open:
- `/` — portfolio proof homepage
- `/feedback` — client feedback form
- `/testimonials` — approved stories
- `/admin?key=YOUR_ADMIN_KEY` — private review dashboard

## Vercel deployment
1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Add `FEEDBACK_STORAGE=supabase`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel project environment variables.
4. Deploy.

## Important production hardening
The admin-key approach is intentionally dependency-light. For a public commercial product, replace it with a proper authentication provider, and add server-side rate limiting/CAPTCHA if the feedback URL becomes publicly discoverable.
