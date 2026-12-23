---
name: npm
category: developer
domains: npmjs.com
change_url: https://www.npmjs.com/email-edit
support: self-serve
risk: high
confirm: unknown
status: documented
sources: https://docs.npmjs.com/managing-your-profile-settings/, https://docs.npmjs.com/cli/v9/commands/npm-login/
---

## Steps

1. Open the change URL and enter the new address.
2. Complete the password and two-factor prompts.
3. If a verification email arrives, follow it.

## Done when

The account page shows the new address.

## Gotchas

- Two-factor authentication requires an interactive challenge; tokens that bypass 2FA cannot change the email.
- Already published packages keep the old address in their public metadata.
- Without access to the old address, open a support ticket and choose **Reset my email**.
- Command line alternative: `npm profile set email NEW_ADDRESS`.
