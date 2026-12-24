---
name: New Relic
category: developer
domains: newrelic.com
support: self-serve
risk: medium
confirm: unknown
status: documented
sources: https://docs.newrelic.com/docs/accounts/accounts/account-maintenance/account-email-settings/, https://docs.newrelic.com/docs/accounts/accounts-billing/account-setup/troubleshoot-new-relics-password-email-address-login-problems/, https://docs.newrelic.com/docs/accounts/accounts-billing/account-setup/multiple-user-records/
---

## Steps

1. Open **User preferences** and click **Email**.
2. Enter the new address and save.

## Done when

User preferences show the new address.

## Gotchas

- Signing in with Google or GitHub is matched on email address: changing it on either side stops that login from working.
- Each organization keeps its own user record. Update the address in every record.
- SSO/SAML users: update the user details in **User Management** (or via NerdGraph), then the same address in the identity provider, and test the login.
