---
name: contribute-recipe
description: Turns a finished email change into a new or corrected recipe for the change-mail project and prepares a pull request. Use after a change-mail run that met a missing, outdated or unverified recipe, or when someone wants to add a service to change-mail.
---

# Contribute a Recipe

Share what a run taught you so nobody has to work it out again.

1. **Ask first.** Tell the user which services you would report and that a pull request is public and shows their GitHub name. It reveals that they have an account there. Leave out anything they would rather keep private.
2. **Get the repository:** fork and clone `https://github.com/sausin/change-mail`. Read `docs/recipe-format.md`.
3. **Write or edit** `skills/change-mail/services/<slug>.md`:
   - Record only steps that happened, with the labels the site showed.
   - Set `status: verified` and `verified_on` to the date of the run only if the change was **completed and seen on the account page**.
   - Use the domains the site and its emails really used.
   - If an existing recipe worked unchanged, updating its status and date is a useful contribution too.
4. **Remove personal data.** No addresses, names, account numbers, screenshots, or URLs containing ids or tokens.
5. **Check:** `npm run validate && npm test`.
6. **Show the user the diff.** Open the pull request only after they say yes. One service per pull request is easiest to review; a batch from one run is fine.
