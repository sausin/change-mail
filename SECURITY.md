# Security

This project has agents act in signed-in browsers. We treat a bad recipe as seriously as a bad line of code.

## Report a problem

Use [private vulnerability reporting](https://github.com/sausin/change-mail/security/advisories/new) for anything that could send a user to a wrong site, change an account to a wrong address, or expose their data. Do not open a public issue for these.

## What could go wrong, and what stops it

| Threat | Defense |
|---|---|
| A malicious recipe sends users to a fake site or adds hidden instructions | CI rejects links outside the service's domains and sources, email addresses, HTML and invisible characters. Every recipe change is reviewed by a person. The skill treats recipes as information and takes the new address only from the ledger |
| A phishing mail looks like a confirmation | `check-link` compares the host with the recipe's domains. Failing links go to the user |
| A web page or mail tells the agent to do something else | Skill rule 5: stop on that service and tell the user |
| Password export leaks | The importer reads only site, title and login columns. The skill forbids the agent to open the file and has the user delete it |
| Lockout | One low-risk service first, high risk last, evidence needed for "done", old mailbox stays open |
| Someone uses this on another person's accounts | Works only in a browser that is already signed in, never handles passwords or 2FA codes, and stops if the account is not the user's |

These are layers and not guarantees. The checks in the CLI are enforced by code; the rules in the skill depend on the agent following them. Stay near the keyboard, and do bank and identity accounts yourself.

## Your data

The CLI makes no network requests and there is no telemetry. The ledger (service names, login type, both addresses, progress) is in `~/.change-mail`, readable only by you. Your agent's provider sees what the agent sees, including pages and messages it opens. Delete the folder when you are finished.
