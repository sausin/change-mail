---
name: Snyk
category: developer
domains: snyk.io
support: self-serve
risk: medium
confirm: unknown
status: documented
sources: https://support.snyk.io/s/article/Can-I-update-my-email-address, https://support.snyk.io/hc/en-us/articles/360001534978-How-do-I-change-the-email-that-Snyk-uses-to-send-me-notifications-when-connected-to-a-Github-account
---

## Steps

Snyk takes the address from the login provider (such as GitHub, Google or Bitbucket); it cannot be edited in Snyk.

1. Change the primary email at that provider. On GitHub: add it under **Emails**, verify it and make it primary.
2. Log out of Snyk and log back in.

## Done when

Snyk shows the new address.

## Gotchas

- Do not switch to a different login method: Snyk treats each one as a separate user with its own organization.
- If that happens, an admin of the old organization can invite the new address.
