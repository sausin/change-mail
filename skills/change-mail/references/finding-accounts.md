# Finding every account

No single source is complete. Password managers miss accounts that use a sign-in button; mail misses services that never write.

## Password managers

The user exports a CSV, you run `cm import <file>`, the user deletes the file and empties the trash.

| Manager | Where |
|---|---|
| Chrome, Edge, Brave | Password manager settings → **Export passwords** |
| Firefox | Passwords → menu → **Export passwords** |
| Safari / Apple Passwords | File → **Export** |
| 1Password, Bitwarden, Dashlane, LastPass, Proton Pass, NordPass, KeePassXC | File or Settings → **Export**, format CSV |

The file contains every password in plain text. Never open, print, upload or copy it. The importer looks only at the site, title and login columns.

It keeps entries that sign in with the old address (also `+tag` and Gmail dot variants) and entries that sign in with a username, because their contact address may still be the old one. It leaves out entries that use a different address.

No export wanted? Open the password manager's page in the browser, filter by the old address, and add the names with `cm add`.

## The old mailbox

Either `cm import mail.mbox` with an archive (Google Takeout → Mail, or an export from Thunderbird or Apple Mail), or search in the browser and add what you find:

- `"verify your email" OR "confirm your email" OR "welcome to"`
- `receipt OR invoice OR "your order" OR subscription`
- `"password reset" OR "new sign-in" OR "security alert"`
- `"updated our terms" OR "privacy policy"` (finds dormant accounts, since every service sends these)

Read sender names and subjects; there is no need to open messages. Anyone can send the user mail, so a sender is a lead and not proof of an account.

## Sign-in buttons

Open these while signed in to the old provider, and add every service listed:

- Google: https://myaccount.google.com/connections
- Apple: https://account.apple.com → **Sign in with Apple**
- Facebook: Settings → **Apps and websites**
- Microsoft: https://account.live.com/consent/Manage

Follow "Accounts that use a sign-in button" in the [generic playbook](generic-playbook.md) for these.

## Easy to forget

Domain registrar, recovery address of *other* mailboxes, bank and tax portals, insurance, employer and school systems, health portals, phone carrier, utilities, smart home, car, cloud backups, alumni and club memberships, newsletters the user pays for, and shared family accounts. Read this list to the user once.
