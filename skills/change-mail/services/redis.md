---
name: Redis
category: developer
domains: redis.io, redislabs.com
support: not-possible
risk: medium
confirm: unknown
status: documented
sources: https://redis.io/docs/latest/operate/rc/accounts/account-settings/, https://support.redislabs.com/hc/en-us/articles/35803952249362-Change-the-Email-Address-on-an-Account
---

## Steps

The email address of an existing Redis Cloud account cannot be changed. The documented workaround creates a second user:

1. Sign in as an **Owner** and open **Access Management**.
2. Add the new address as a user with an administrator role.
3. Accept the invitation from the new address's inbox and sign in.
4. Only after the new user works, remove the old one.

## Done when

The new user can sign in and manage the organization, and the old user is gone.

## Gotchas

- Removing the old user too early can lose access.
- For Vercel-integrated accounts the email comes from Vercel and must be changed there.
