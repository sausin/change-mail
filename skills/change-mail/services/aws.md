---
name: AWS (root user)
category: developer
domains: aws.amazon.com, amazon.com, signin.aws
change_url: https://console.aws.amazon.com/billing/home#/account
support: self-serve
risk: high
confirm: new-code
status: documented
sources: https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-root-user-email.html, https://repost.aws/knowledge-center/change-email-address
---

## Steps

1. Sign in as the **root user** (IAM users and roles cannot do this).
2. Choose the account name, then **Account**.
3. Next to **Account details**, choose **Actions → Update email address and password**.
4. Next to **Email address**, choose **Edit**.
5. Enter the new address twice and your current password, then **Save and continue**.
6. Enter the verification code sent to the new address from an address at verify.signin.aws.

## Done when

The account page shows the new root user email.

## Gotchas

- The address cannot already be used by another AWS or Amazon.com account.
- Propagation can take up to four hours.
- Member accounts in AWS Organizations can be changed centrally by the management or delegated admin account.
- AWS recommends a group mailbox for the root user.
