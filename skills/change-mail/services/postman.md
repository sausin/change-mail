---
name: Postman
category: developer
domains: postman.com
support: self-serve
risk: medium
confirm: unknown
status: documented
sources: https://learning.postman.com/docs/getting-started/account/settings, https://support.postman.com/hc/en-us/articles/115003340969-How-do-I-change-my-email-associated-with-my-account-, https://support.postman.com/hc/en-us/articles/10807217409303-I-can-t-update-my-email-for-SSO
---

## Steps

1. Click your avatar in the header, then go to **Settings → Account**.
2. Edit the email and click **Update Email Address**.

## Done when

Account settings show the new address.

## Gotchas

- Enterprise teams with SCIM: an admin must change the address in the identity provider.
- SSO: the Postman email and the identity provider email must match, so the IdP admin may need to align them first.
- "Email already in use" means another Postman account holds the new address. Deleting that account frees it; export its data first.
- Support will not change the address for someone who has lost access to the old one.
- The company billing email is separate: **Team → Billing → Invoices → Edit billing information**.
