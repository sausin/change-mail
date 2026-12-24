---
name: Tailscale
category: developer
domains: tailscale.com
support: not-possible
risk: medium
confirm: unknown
status: documented
sources: https://tailscale.com/docs/reference/messages/console/login-name-change, https://tailscale.com/docs/reference/contact-preferences
---

## Steps

The login email comes from your identity provider, and Tailscale does not document a way to move an account to a different one. Do not change it at the provider expecting Tailscale to follow.

1. To redirect only account notices, open **Contact preferences** in the admin console, set the account changes email, and verify it from the link sent there.
2. To use a different login on a public email domain, the documented option is to create a new tailnet.

## Done when

Contact preferences shows the new address as verified. The login itself is unchanged.

## Gotchas

- A changed login email is detected as a mismatch and blocks access to the admin console. Changing it back at the provider is the documented fix.
- The billing email is a separate setting on the **Billing** page.
