/*
# Tighten waitlist grants (least privilege)

1. Changes
- Revoke excess SELECT, UPDATE, DELETE from `anon` on `waitlist`.
- Keep INSERT for `anon, authenticated` (public sign-ups).
- Keep SELECT for `authenticated` only (future admin reads).
2. Notes
- RLS already blocks anon reads (no SELECT policy for anon), but the grant
  was still present. This removes it so anon can only insert, never read,
  modify, or delete waitlist entries.
*/

REVOKE SELECT, UPDATE, DELETE ON waitlist FROM anon;
