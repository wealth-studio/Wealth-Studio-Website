# Wealth Studio portfolio

The existing portfolio layout and visual styling are retained. Next.js App Router supplies the secure server endpoints and private admin pages; the public portfolio markup remains in `index.html`, with its stylesheet and browser interactions in `styles.css` and `script.js`.

## Local setup

1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local` and fill in the values below. Do not commit `.env.local`.
3. Install packages with `pnpm install` (or `npm install`).
4. Apply `supabase/migrations/20261211000100_portfolio_admin.sql` in your Supabase project's SQL Editor.
5. Start locally with `pnpm dev` and visit `http://localhost:3000`.

## Required services and credentials

- **Supabase:** Create a project. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` using the project URL and publishable key. The contact submission route also needs `SUPABASE_SECRET_KEY`, stored only in server environment variables; it is used only to call a narrow rate-limited database function and never reaches browser code. The admin dashboard uses the visitor's session and RLS, not this secret key.
- **Admin account:** In Supabase Authentication settings, disable public signups. In the Supabase Dashboard, create the one user for `ADMIN_EMAIL` (`wealthstudioofficial@gmail.com`). After the migration, run the one-time SQL below to add that Auth user to the private admin allowlist. No public registration route exists.
- **Resend:** Create an account, verify a sending domain, create an API key, then set `RESEND_API_KEY`, `RESEND_FROM` (an address on the verified domain), and `CONTACT_NOTIFICATION_EMAIL`.
- **Rate-limit salt:** Set `CONTACT_RATE_LIMIT_SALT` to a random secret of at least 32 characters. It is used to hash the request IP before the database applies its limit; the raw IP is not stored.
- **Site URL:** Set `NEXT_PUBLIC_SITE_URL` to the local URL during development and the production URL after deployment.

One-time admin allowlist SQL (run after creating the Auth user):

```sql
insert into private.admin_users (user_id)
select id from auth.users
where lower(email) = lower('wealthstudioofficial@gmail.com')
on conflict (user_id) do nothing;
```

Changing `ADMIN_EMAIL` later also requires adding the corresponding Supabase Auth user to `private.admin_users` and removing the old user.

## Security model

- Contact submissions go through a server route with bounded request size, server-side Zod validation, same-origin verification, a honeypot, minimum form-completion time, and an atomic five-per-15-minute database rate limit. The write RPC is executable only by the server's secret-key role; callers with the public key cannot bypass the route's rate limit.
- The public route cannot read, update, or delete inbox rows.
- Admin sessions use Supabase SSR cookies. Every admin page/action checks the verified Auth user, configured email, and private admin allowlist. Admin APIs use the session-scoped client; RLS enforces read/update/delete rules inside PostgreSQL.
- Resend credentials and the IP-hash salt are server-only. Email notification follows database save, so a Resend outage does not discard a submitted message; the visitor is told the message was saved and the notification failed.
- To extend later, add separate tables and policies for newsletter subscriptions, project inquiries, or client accounts rather than broadening public access to the contact inbox.

## Vercel deployment

Import this repository into Vercel with the project root set to `Wealth-Studio-Portfolio`. Vercel detects Next.js automatically. Add every `.env.example` value in **Project Settings → Environment Variables** (use the production domain for `NEXT_PUBLIC_SITE_URL`), then deploy. Do not deploy until the Supabase migration, Auth user/allowlist, Resend domain, and environment variables are configured.

## Feature verification

Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` before deployment. Contact delivery and admin data operations also require a configured Supabase project and Resend domain; verify those end to end with the real environment before going live.
