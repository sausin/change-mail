---
name: HashiCorp
category: developer
domains: hashicorp.com
support: not-possible
risk: medium
confirm: unknown
status: documented
sources: https://support.hashicorp.com/hc/en-us/articles/14041453481363-How-to-Change-HCP-Email-Address, https://developer.hashicorp.com/terraform/cloud-docs/users-teams-organizations/users
---

## Steps

The email of an existing HashiCorp Cloud Platform (HCP) user cannot be changed.

1. Tell the user. For email and password or SSO logins, the workaround is to invite the new address, which creates a new user.
2. For a GitHub login, change and verify the primary email on GitHub so HCP picks it up (the article says some GitHub accounts are still affected by the limit).
3. HCP Terraform is different: click **Profile** in the sidebar and edit the email, then confirm it.

## Done when

The new user or profile shows the new address.

## Gotchas

- An old SSO user can be deleted by the HCP account owner once the new one exists.
