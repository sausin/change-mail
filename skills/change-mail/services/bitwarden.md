---
name: Bitwarden
category: identity
domains: bitwarden.com
support: self-serve
risk: high
confirm: new-code
status: documented
sources: https://bitwarden.com/help/product-faqs/, https://bitwarden.com/help/change-members-account-email-and-name/
---

## Steps

1. In the web vault, go to **Settings**, then **My account**, then the **Change email** section.
2. Enter the current master password and the new address, then **Continue**.
3. Enter the verification code sent to the new address.
4. Log out of all Bitwarden apps and log back in with the new address.

## Done when

You can log in with the new address.

## Gotchas

- The email is part of how you log in. Have the master password and two-step recovery code ready; consider exporting a backup first. The user should type the master password.
- Email-based two-step login keeps its own address. Update it separately.
- Paid subscribers should contact Bitwarden to update the billing information.
- Organization accounts using SSO without a master password may need an administrator to make the change.
