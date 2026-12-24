# Changing an email without a recipe

Works for most sites. Budget about three minutes per service.

## Find the setting

1. Open the site. If signed out, hand the login to the user.
2. Look behind the avatar, name or gear, usually top right: **Account**, **Settings**, **Profile**, **Personal info**, **Login & security**. The email is often an **Edit** or **Change** link next to the current address.
3. Not there? Try, in order:
   - the site's own search or help center for "change email"
   - a web search for `<service> change email address`, trusting only pages on the service's own domain
   - `/account`, `/settings`, `/settings/account`, `/profile` on the same site
4. Still nothing: some services allow it only in their mobile app or through support. Mark `needs_human` and say which.

## Common designs

| You see | Do this |
|---|---|
| An editable field with **Save** | Replace, save, then look for a confirmation notice |
| A list of addresses with **Add email** | Add the new one, verify it, make it **primary**. Leave the old one unless the user asked for its removal |
| The email shown but greyed out | It is managed elsewhere: by single sign-on, an employer or a school. Read the hint next to it |
| "Signed in with Google/Apple/Facebook" | See below |
| The email doubles as an unchangeable username | Look for a separate **contact email** and change that. Tell the user the login name stays |
| "This email is already in use" | The user has a second account on the new address. Stop and ask which one to keep. Never delete or merge accounts |
| Current password required | The user or their password manager fills it |

## Accounts that use a sign-in button

If the account was created with "Sign in with Google" (or similar), changing its contact email does not change how it signs in. When the old provider account closes, the login is gone.

1. Set a password on the service first (**Set password**, or its "forgot password" flow, which the user completes).
2. Change the email.
3. Leave the old sign-in connected until the user has signed in once without it. They do that, and they decide when to disconnect it.

## Confirm

- Look in the new mailbox first, then the old one: many services ask the old address for permission. Check spam.
- Some services log the user out or expect the link to be opened in the same browser. Open it in the same profile.
- Nothing after two minutes: resend once, mark `waiting`, move on.

## Prove it

Reload the settings page. The new address must be shown as the current or primary one, without "pending" or "unverified".
