---
name: Supabase
category: developer
domains: supabase.com
support: self-serve
risk: medium
confirm: both
status: documented
sources: https://supabase.com/docs/guides/troubleshooting/change-email-associated-with-supabase-account-T5eHNT
---

## Steps

1. Go to **Account Settings → Security**.
2. Under **Sign-in methods**, click the edit icon next to your email, enter the new address and save.
3. Within 10 minutes, click the confirmation links sent to both the old and the new address.

## Done when

The new address is shown as the primary email in Account Settings.

## Gotchas

- GitHub or Vercel login: change the primary email at that provider first, then log out of Supabase and back in, and check **Account Settings → Preferences**.
- With single sign-on, the SSO provider manages the email and it cannot be changed in Supabase.
- The CLI and Management API cannot change it; use the Dashboard.
- Changing an end user's email inside your own project is a different thing from your Supabase account.
