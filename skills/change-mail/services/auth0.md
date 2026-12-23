---
name: Auth0
category: identity
domains: auth0.com
support: not-possible
risk: high
confirm: unknown
status: documented
sources: https://auth0.com/docs/get-started/manage-dashboard-access/update-dashboard-user-email, https://support.auth0.com/center/s/article/Change-User-Email-Address
---

## Steps

1. Do not look for an email field: a Dashboard user cannot change their own email, in the Dashboard or through the API.
2. Ask the user before going on. The workaround needs a tenant administrator: in **Settings → Tenant Members**, invite the new address.
3. Accept the invite from the new address, ideally in a private window.
4. Only after the new login works, remove the old member.

## Done when

The new address can sign in to every tenant as an administrator.

## Gotchas

- Repeat for each tenant the old address belongs to.
- **User Management → Users** changes end users of an app, not your own Dashboard login.
