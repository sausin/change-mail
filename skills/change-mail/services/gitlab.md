---
name: GitLab
category: developer
domains: gitlab.com
change_url: https://gitlab.com/-/user_settings/profile
support: self-serve
risk: high
confirm: unknown
status: documented
sources: https://docs.gitlab.com/user/profile/, https://docs.gitlab.com/user/enterprise_user/
---

## Steps

1. Open your avatar menu and select **Edit profile**.
2. Enter the new address in the **Email** field.
3. Select **Update profile settings**.
4. If a verification email arrives, follow it.

## Done when

The profile shows the new address as the email, with nothing marked unconfirmed.

## Gotchas

- The old primary address stays on the account as a secondary email. Commits made with it remain linked.
- Secondary addresses work for password resets but not for signing in.
- The primary email cannot be deleted, only replaced.
- Enterprise users must use an address on a domain their organization has verified.
