---
name: MongoDB Atlas
category: developer
domains: mongodb.com
support: self-serve
risk: medium
confirm: unknown
status: documented
sources: https://www.mongodb.com/docs/atlas/security/manage-your-mongodb-atlas-account/
---

## Steps

1. Open **Manage your MongoDB Account**.
2. Click **Change Email Address** under the current address.
3. Enter the new address and your password, and complete MFA if asked.
4. Complete the verification email sent to the new address.

## Done when

The account shows the new address and the pending-change banner is gone.

## Gotchas

- With Google SSO, unlink it first. For accounts registered with Google, Google manages the email and Atlas cannot change it.
- The new address cannot belong to another account or a deleted one.
- Atlas for Government accounts cannot change their email address.
- With federated login, ask your company's administrator.
