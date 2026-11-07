/*
# Create waitlist table for Portify AI landing page

1. New Tables
- `waitlist`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — the visitor's full name
  - `email` (text, not null, unique) — the visitor's email, used to dedupe sign-ups
  - `created_at` (timestamptz, defaults to now()) — when they joined the waitlist
2. Security
- Enable RLS on `waitlist`.
- Grant INSERT to `anon, authenticated` so the public landing page (no sign-in) can submit entries via the anon key.
- Grant SELECT to `authenticated` (for future admin/authed reads). `anon` gets NO select grant — visitors cannot read other people's sign-ups.
- INSERT policy: allow `anon, authenticated` to insert rows (public waitlist). No SELECT policy for anon, so the table is write-only from the browser.
3. Notes
- This is a single-tenant, no-auth landing page, so the public can submit but cannot read the list.
- Email is unique to prevent duplicate sign-ups; the form handles the duplicate case gracefully.
*/

CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow public (anon) to insert waitlist entries, and authenticated users to read them.
GRANT INSERT ON waitlist TO anon, authenticated;
GRANT SELECT ON waitlist TO authenticated;

-- Public insert: anyone visiting the landing page can join the waitlist.
DROP POLICY IF EXISTS "anon_insert_waitlist" ON waitlist;
CREATE POLICY "anon_insert_waitlist"
ON waitlist FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Authenticated read: only signed-in (admin) users can read the waitlist.
DROP POLICY IF EXISTS "authenticated_select_waitlist" ON waitlist;
CREATE POLICY "authenticated_select_waitlist"
ON waitlist FOR SELECT
TO authenticated
USING (true);
