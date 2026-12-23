---
name: Okta
category: identity
domains: okta.com
support: self-serve
risk: high
confirm: unknown
status: documented
sources: https://support.okta.com/help/s/article/how-do-i-update-my-email-in-okta-org?language=en_US, https://support.okta.com/help/s/launch-kit-for-okta-admins/end-user-faqs?language=en_US, https://developer.okta.com/docs/guides/pwd-optional-change-email/react/main/
---

## Steps

1. In the organization's Okta dashboard, click your name in the top menu and choose **Settings**.
2. In **Personal Information**, click **Edit**.
3. Change the email field offered there and save. If the primary email cannot be edited, stop and ask the user to contact their Okta administrator.

## Done when

**Personal Information** shows the new address.

## Gotchas

- Okta accounts are usually managed by an employer or school, and each organization is a separate login.
- If Active Directory or another system is the source of the profile, the primary email cannot be edited in Okta.
- Changing the primary email does not change the username used to sign in; only an admin can change that.
- The secondary email is a separate field from the primary one.
