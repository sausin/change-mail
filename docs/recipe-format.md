# Recipe format

One service = one file: `skills/change-mail/services/<slug>.md`. The filename (lowercase, hyphens) is the slug.

```markdown
---
name: Example Shop
category: shopping
domains: example.com, example.co.uk
change_url: https://www.example.com/account/email
support: self-serve
risk: low
confirm: new-link
status: documented
sources: https://help.example.com/change-email
---

## Steps

1. Open the change URL. If it redirects, go to **Account → Profile → Email**.
2. Enter the new address and save. The current password is required.
3. Open the confirmation link sent to the new address.

## Done when

The profile page shows the new address with no "pending" label.

## Gotchas

- Accounts created with "Sign in with Google" must set a password first.
```

## Fields

| Field | Required | Values |
|---|---|---|
| `name` | yes | The name people know it by |
| `category` | yes | `identity` `finance` `government` `health` `work` `developer` `social` `messaging` `shopping` `travel` `food` `entertainment` `gaming` `education` `news` `utilities` `other` |
| `domains` | yes | Registrable domains the service really uses for its site **and its account emails**, comma-separated. Confirmation links are checked against this list, so never list a domain you have not seen a source for. The first one is the main site and must be unique to this recipe |
| `change_url` | no | Deep link to the page where the change starts. `https`, on one of `domains`. Leave it out if you are not sure |
| `support` | yes | `self-serve` (user can do it), `contact-support` (a human at the service must), `not-possible` |
| `risk` | yes | `low`: annoying to lose. `medium`: holds money, purchases, work or personal data. `high`: losing it could cost savings, legal identity, or access to *other* accounts |
| `confirm` | yes | What completes the change: `new-link`, `new-code`, `old-link`, `old-code`, `both` (old and new), `none`, `unknown` |
| `status` | yes | `documented`: written from the service's help pages. `verified`: someone completed the change by following it |
| `verified_on` | if verified | `YYYY-MM-DD` of the last successful run |
| `sources` | yes | Official help pages, comma-separated. For a verified recipe with no public docs, write `first-hand` |

## Writing rules

- **Say what a person would see**, using the site's own labels in bold. No CSS selectors: they break, and agents do not need them.
- **Do not guess.** Write `unknown`, or leave the optional field out. An honest gap beats a confident wrong step.
- **No email addresses, personal data or screenshots of accounts.** Use "the new address" and "the old address".
- Links must be on the service's own `domains` or on a domain in `sources`.
- Keep it under 60 lines. Record only what is specific to this service; the skill already knows the general flow.
