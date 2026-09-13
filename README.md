# SmartManager Sales CRM

A CRM for SmartManager's clinic-management SaaS sales team — Dashboard, Clinics,
Partners, Opportunities (kanban + table), Activities, and Reports — backed by a
shared Supabase (Postgres) database, with live real-time sync so your whole
team sees the same data update as it happens.

## Features

- Full CRUD for Clinics, Partners, Opportunities, and Activities
- **Staff login required** — no one can view or edit data without a valid
  account, and there's no public sign-up (see setup step 3)
- Clinic 360° view — expand any clinic to see its linked opportunities and
  full activity history in one place
- Global quick search (Ctrl/Cmd+K) across all records
- Overdue follow-up badge on the Activities nav item
- Bulk import for Clinics and Partners from a CSV or Excel (.xlsx/.xls) file
- Excel (CSV) and PDF export on every table and report
- Real-time sync — a change one salesperson makes appears for everyone else
  within about a second, powered by Supabase Realtime
- Responsive layout — usable on phones and tablets, with a collapsible
  navigation drawer on small screens

## 1. Create a Supabase project

1. Go to https://supabase.com, sign up (free tier is enough), and create a new project.
2. Wait for it to finish provisioning (~2 minutes).

## 2. Create the database tables

1. In your Supabase project, open **SQL Editor > New query**.
2. Paste in the contents of `supabase-schema.sql` from this folder and click **Run**.
   This creates the `clinics`, `partners`, `opportunities`, and `activities` tables,
   restricts access to signed-in users only, and enables Realtime sync.
3. Optional: if you'd like some sample records to explore the app with, also
   run `supabase-seed.sql` the same way. This is entirely manual — the app
   itself never inserts or re-inserts sample data on its own, so your real
   data is never at risk of being silently overwritten.

## 3. Set up staff logins (important — do this before sharing the app)

By default, Supabase allows anyone to self-register an account. Since this
app should only be usable by your staff, turn that off and add accounts
yourself instead:

1. In Supabase, go to **Authentication > Providers > Email**, and turn
   **off** "Allow new users to sign up." This is the step that makes the app
   staff-only — without it, anyone could create their own login.
2. Go to **Authentication > Users > Add user**, and add one entry per staff
   member (their work email + a temporary password, or use "Send invite
   email" if you've set up email sending). Repeat for everyone who needs
   access.
3. Share the app URL with your staff along with their login email — they can
   set/reset their own password from the "Forgot password?" link on the
   sign-in screen if needed.

Anyone without an account you've created will not be able to see or touch
any data — the login screen is the only way in, and the database itself
rejects requests from anyone who isn't signed in.

## 4. Get your API credentials

In Supabase, go to **Project Settings > API**. You'll need:
- **Project URL** (e.g. `https://xxxxx.supabase.co`)
- **anon public** key

## 5. Configure the app

1. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```
2. Open `.env` and paste in your Project URL and anon key:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

## 6. Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## 7. Deploy it so your team can use it

1. Push this folder to a GitHub repo (make sure `.env` is **not** included —
   `.gitignore` already excludes it).
2. In Vercel or Netlify, "Import Project" from that repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. Add the same two environment variables (`VITE_SUPABASE_URL`,
   `VITE_SUPABASE_ANON_KEY`) in the host's project settings.
5. Deploy. You'll get a live URL you can share with your logged-in sales
   team and partners.

## 8. Deploy to Hostinger

This is a static single-page app (no server-side code), so it's deployed by
building it and uploading the output to your Hostinger web space.

1. Build it locally, with your real `.env` in place:
   ```bash
   npm install
   npm run build
   ```
   This produces a `dist/` folder containing `index.html` and an `assets/`
   folder. It also includes `dist/.htaccess` (from `public/.htaccess`),
   which enables gzip compression, long-term caching for hashed assets, and
   a same-origin fallback to `index.html`.

2. **Upload via hPanel File Manager (works on any plan, no extra setup):**
   - Zip the *contents* of `dist/` (not the `dist` folder itself — zip
     `index.html`, `assets/`, and `.htaccess` directly).
   - In hPanel, go to **Files > File Manager**, open `public_html` (or the
     subfolder for your domain), delete any placeholder files, then
     **Upload** your zip and use **Extract** on it.

   **Or upload via FTP:** In hPanel go to **Files > FTP Accounts** for your
   credentials, then use an FTP client (e.g. FileZilla) to upload the
   contents of `dist/` into `public_html`.

3. Add your domain/subdomain to point at that `public_html` folder (hPanel
   does this automatically for the primary domain; for a subdomain use
   **Domains > Subdomains** first).

4. Since `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are baked into the
   build at build time, there's nothing further to configure on Hostinger
   itself — just re-run `npm run build` and re-upload whenever you change
   `.env` or the app code.

Hostinger's shared/business hosting only serves static files, so keep using
Supabase (not a Hostinger database) as the backend — the app already talks
to Supabase directly from the browser.

## Importing Clinics or Partners from Excel

On the Clinics or Partners page, click **Import** and choose a `.csv`,
`.xlsx`, or `.xls` file. Column headers are matched flexibly (e.g. "Clinic
Name", "clinic_name", and "clinicname" all work) — see the field names
listed on each page's form for what's recognized. Rows missing a name are
skipped; everything else defaults sensibly if a column is missing.

## How real-time sync works

Everyone who opens the deployed URL and signs in reads and writes the same
Supabase tables. Supabase Realtime pushes any insert, update, or delete to
every other open browser automatically — no refresh needed. If one
salesperson moves a deal to "Negotiation," everyone else watching the
Opportunities board sees it update live.

## Your logo

Your SmartManager Clinic logo is already embedded in the app (sidebar mark +
browser tab icon). Anyone can also click the sidebar logo to upload a
different image — that override is saved per-browser and doesn't affect
anyone else.

## Security note

Row Level Security now requires a valid signed-in Supabase user for every
read and write, and public sign-up is off — so access is limited to the
accounts you create. If you want more granular permissions later (e.g.
managers can delete records but reps can't), that's a further step using
Supabase's role/claims system on top of what's here.

## Tech stack

- React + Vite
- Tailwind CSS
- Supabase (Postgres + Realtime + Auth)
- recharts (charts), lucide-react (icons), papaparse + xlsx (spreadsheet import/export)
