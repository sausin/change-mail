---
name: CircleCI
category: developer
domains: circleci.com
support: self-serve
risk: medium
confirm: new-link
status: documented
sources: https://circleci.com/docs/guides/permissions-authentication/manage-email-addresses/
---

## Steps

1. Click your avatar, then **User Settings → Email**.
2. Select **Change email**.
3. Enter the new address, your password and the one-time code from your MFA app.
4. Open the verification link sent to the new address.

## Done when

The new address is verified. Until then CircleCI keeps using the old one.

## Gotchas

- With GitHub or Bitbucket login, addresses are synced from that account; change them there.
- The default notification address is set separately under **User Settings → Notifications**.
- The billing email is separate (**Billing** tab) and only organization admins can edit it.
