---
name: Duo Security
category: identity
domains: duo.com
support: not-possible
risk: high
confirm: unknown
status: documented
sources: https://help.duo.com/s/article/3013?language=en_US, https://duo.com/docs/administration-admins
---

## Steps

1. Do not try to edit the address: the email of a manually created Duo administrator cannot be changed.
2. Ask the user before going on. An **Owner** administrator must add a new administrator with the new address.
3. Sign in as the new administrator and confirm access works.
4. Only then delete the old administrator.

## Done when

The new administrator can sign in to the Admin Panel.

## Gotchas

- Only the **Owner** role can create, edit or delete administrators.
- Directory-synced administrators get the new email from the source directory instead.
- The email is the sign-in username, so single sign-on must be checked for the new address.
- This covers the Admin Panel; ordinary Duo users are managed by their organization.
