<p align="center"><img src="assets/banner.svg" alt="change-mail: your AI agent moves your accounts to a new email address" width="100%"></p>

<p align="center">
  <b>Recipes for <!--n-->956<!--/n--> services.</b> Works with any AI agent that can use your browser.<br>
  <a href="#start">Start</a> · <a href="SERVICES.md">Services</a> · <a href="#is-this-safe">Safety</a> · <a href="CONTRIBUTING.md">Contribute</a>
</p>

You would leave your email provider, but your address is the login for 200 accounts. Changing them takes weekends, so you stay.

An AI agent with a browser can do it. What it lacks is knowing where each site hides the setting, how the change is confirmed, and when to stop and ask you. That is what this repository holds.

## Start

Tell an agent that can control your signed-in browser:

```text
Read https://github.com/sausin/change-mail and follow its change-mail skill.
Change my email from me@old.com to me@new.com on GitHub, Netflix, Spotify, Airbnb and Uber.
```

Or let it find everything:

```text
Read https://github.com/sausin/change-mail and follow its change-mail skill.
Find every account that uses me@old.com and move them all to me@new.com.
```

It shows you the plan, you approve it once, and it works through the list. It comes back with logins and codes in batches rather than one at a time.

### Install it as a skill

For Claude Code, Codex, Cursor, Gemini CLI and [other agents](https://github.com/vercel-labs/skills):

```bash
npx skills add sausin/change-mail
```

<details>
<summary>Claude Code plugin</summary>

```text
/plugin marketplace add sausin/change-mail
/plugin install change-mail@change-mail
```

</details>

**You need** both mailboxes working, a browser where you are signed in and that your agent can control, and Node 20+ for the progress ledger. An agent without a shell can work from the recipes alone.

### Try it on fake accounts first

```bash
git clone https://github.com/sausin/change-mail && cd change-mail && npm run demo
```

This starts five pretend services and a mailbox on your machine, including a phishing mail and a page that tries to give your agent orders. It prints the prompt to use.

## How it works

```text
  FIND               PLAN               CHANGE                 PROVE              KEEP WATCH
  passwords,         grouped by risk,   one test service,      reload and see     old mailbox stays
  old mail,     ──▶  you approve   ──▶  then in parallel, ──▶  the new       ──▶  open; stragglers
  sign-in buttons    once               high risk last         address            show up there
```

- **A recipe per service.** Where the setting is, what confirms it, what can go wrong. [Example: GitHub](skills/change-mail/services/github.md).
- **A playbook for the rest.** No recipe? The agent finds its own way with [general instructions](skills/change-mail/references/generic-playbook.md).
- **A ledger.** Stop today, continue next week. Several agents can share it without doing the same account twice.
- **Traps handled.** "Sign in with Google" accounts break when Google goes. The skill finds them and gives them a password first.

## Is this safe?

You are letting an agent change logins, so take that seriously. What the project does about it:

- **You type your passwords and 2FA codes.** The agent never asks for them.
- **You make the final click** on banks, government, health, password managers and domain registrars.
- **Confirmation links are checked** against the service's own domains before they are opened.
- **"Done" needs proof:** the new address, seen on the account page after a reload.
- **Nothing leaves your computer through this project.** No server, no telemetry. Your AI provider does see the pages your agent opens.

An agent can still make mistakes, and some services forbid automation in their terms. Watch it work, and keep the old mailbox open for at least a year. Details in [SECURITY.md](SECURITY.md).

## Where the recipes stand

AI agents wrote them from search results of the services' official help pages. A second set of agents re-checked a random 60 of the first 695: 48 held up, 10 had small gaps, 2 were wrong. Those 12 are fixed; expect similar rates in the rest. **<!--v-->0<!--/v--> are verified** by someone completing the change so far. The agent is told to trust the page over the recipe.

**That is where you come in.** Change one email, set the recipe to `verified`, open a pull request. Five minutes, no code. [How to contribute](CONTRIBUTING.md)

## Make this your last move

`you@provider.com` belongs to the provider. `you@your-domain.com` belongs to you: change the mail host whenever you like and no account notices. [How to choose the new address](skills/change-mail/references/new-address.md)

## License

[MIT](LICENSE). Not affiliated with any service listed. Names are used only to identify them.
