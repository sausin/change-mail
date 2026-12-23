---
name: Vultr
category: developer
domains: vultr.com
support: self-serve
risk: medium
confirm: both
status: documented
sources: https://docs.vultr.com/platform/general/profile/update-profile-email-address, https://docs.vultr.com/platform/general/profile/faq, https://docs.vultr.com/support/platform/profile/can-i-change-my-email-address-if-i-use-oauth-or-sso-to-log-in
---

## Steps

1. In the Customer Portal, go to **Account** and select **Profile** under **General**.
2. Under **Personal Information**, click the edit icon next to **Email**.
3. Enter the new address and click **Send Confirmation**.
4. Follow the link in the email sent to the old address and the one sent to the new address.

## Done when

The profile shows the new address.

## Gotchas

- With OAuth login (Google, GitHub) the email cannot be edited in the portal: change it at the provider and Vultr picks it up at the next login.
- With SAML or OIDC SSO, the identity provider administrator must change it.
