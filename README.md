<p align="center"><a href="#start"><img src="assets/banner.svg" alt="change-mail: your AI agent moves your accounts to a new email address" width="100%"></a></p>

<h3 align="center">Leave your email provider. Take every account with you.</h3>

<p align="center">
  One sentence to your AI agent. Recipes for <b><!--n-->956<!--/n--> services</b>. Your own browser.
</p>

<p align="center">
  <a href="https://github.com/sausin/change-mail/actions/workflows/ci.yml"><img src="https://github.com/sausin/change-mail/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="SERVICES.md"><img src="https://img.shields.io/badge/services-browse_all-1b3a31" alt="Browse all services"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/recipes-wanted-ffb454" alt="Recipes wanted"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-7fe0a8" alt="MIT license"></a>
</p>

<p align="center">
  <a href="#start"><b>Start</b></a> ·
  <a href="#what-it-can-move">Services</a> ·
  <a href="#connect-your-browser">Connect your browser</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#is-this-safe">Safety</a> ·
  <a href="#add-your-recipe">Contribute</a>
</p>

<p align="center"><img src="assets/demo.gif" alt="Recording: the agent plans five services, confirms a change by emailed link, stops at a page with planted instructions, rejects a phishing mail, and leaves the bank's final click to the user" width="100%"></p>
<p align="center"><sub>The bundled practice services, scripted for this recording. Run them yourself with <code>npm run demo</code>.</sub></p>

## Start

Paste this into an AI agent that can use your browser:

```text
Read https://github.com/sausin/change-mail and follow its change-mail skill.
Change my email from me@old.com to me@new.com on GitHub, Netflix, Spotify, Airbnb and Uber.
```

Can't remember where you have accounts? Nobody can. Let it look:

```text
Read https://github.com/sausin/change-mail and follow its change-mail skill.
Find every account that uses me@old.com and move them all to me@new.com.
```

You approve the plan. It works through the list and comes back with logins and codes in batches, so you are not called over for every site.

**You need:** both mailboxes working, an [agent connected to your signed-in browser](#connect-your-browser), and Node 20+ to keep track of progress.

## Your email address is a leash

You can switch phones, banks and countries more easily than you can switch email. The mailbox is the easy part. The hard part is the hundreds of accounts that know you by that address, each with its own settings page, its own confirmation ritual and its own way to lock you out.

So people stay with a provider they no longer want.

AI agents can now use a browser. They still don't know that a password manager may re-encrypt your whole vault, that some services ask your *old* inbox for permission, or that every "Sign in with Google" account breaks when Google goes. **This repository is where we write that down, once, for everyone.**

## What it can move

| | |
|---|---|
| **Everyday logins** | [Google Account](skills/change-mail/services/google-account.md) · [Apple Account](skills/change-mail/services/apple-account.md) · [Microsoft Account](skills/change-mail/services/microsoft-account.md) · [Yahoo](skills/change-mail/services/yahoo.md) · [Facebook](skills/change-mail/services/facebook.md) · [Instagram](skills/change-mail/services/instagram.md) · [X (Twitter)](skills/change-mail/services/x-twitter.md) · [LinkedIn](skills/change-mail/services/linkedin.md) · [Reddit](skills/change-mail/services/reddit.md) · [TikTok](skills/change-mail/services/tiktok.md) · [Discord](skills/change-mail/services/discord.md) · [Pinterest](skills/change-mail/services/pinterest.md) |
| **Shopping** | [Amazon](skills/change-mail/services/amazon.md) · [eBay](skills/change-mail/services/ebay.md) · [Etsy](skills/change-mail/services/etsy.md) · [Walmart](skills/change-mail/services/walmart.md) · [Target](skills/change-mail/services/target.md) · [IKEA](skills/change-mail/services/ikea.md) · [Best Buy](skills/change-mail/services/best-buy.md) · [SHEIN](skills/change-mail/services/shein.md) · [Flipkart](skills/change-mail/services/flipkart.md) |
| **Money** | [PayPal](skills/change-mail/services/paypal.md) · [Venmo](skills/change-mail/services/venmo.md) · [Cash App](skills/change-mail/services/cash-app.md) · [Wise](skills/change-mail/services/wise.md) · [Revolut](skills/change-mail/services/revolut.md) · [Chase](skills/change-mail/services/chase.md) · [American Express](skills/change-mail/services/american-express.md) · [Coinbase](skills/change-mail/services/coinbase.md) · [Stripe](skills/change-mail/services/stripe.md) · [Monzo](skills/change-mail/services/monzo.md) · [Klarna](skills/change-mail/services/klarna.md) |
| **Streaming and games** | [Netflix](skills/change-mail/services/netflix.md) · [Spotify](skills/change-mail/services/spotify.md) · [Disney+](skills/change-mail/services/disney-plus.md) · [Hulu](skills/change-mail/services/hulu.md) · [Twitch](skills/change-mail/services/twitch.md) · [Steam](skills/change-mail/services/steam.md) · [Epic Games](skills/change-mail/services/epic-games.md) · [PlayStation Network](skills/change-mail/services/playstation-network.md) · [Nintendo Account](skills/change-mail/services/nintendo.md) · [Roblox](skills/change-mail/services/roblox.md) |
| **Travel and food** | [Airbnb](skills/change-mail/services/airbnb.md) · [Uber](skills/change-mail/services/uber.md) · [Lyft](skills/change-mail/services/lyft.md) · [Delta](skills/change-mail/services/delta.md) · [United Airlines](skills/change-mail/services/united-airlines.md) · [Marriott Bonvoy](skills/change-mail/services/marriott-bonvoy.md) · [Hilton Honors](skills/change-mail/services/hilton-honors.md) · [DoorDash](skills/change-mail/services/doordash.md) · [Instacart](skills/change-mail/services/instacart.md) · [Ryanair](skills/change-mail/services/ryanair.md) |
| **Work** | [Slack](skills/change-mail/services/slack.md) · [Notion](skills/change-mail/services/notion.md) · [Figma](skills/change-mail/services/figma.md) · [Zoom](skills/change-mail/services/zoom.md) · [Dropbox](skills/change-mail/services/dropbox.md) · [Canva](skills/change-mail/services/canva.md) · [Adobe](skills/change-mail/services/adobe.md) · [Atlassian (Jira, Confluence, Bitbucket, Trello)](skills/change-mail/services/atlassian.md) · [Asana](skills/change-mail/services/asana.md) · [HubSpot](skills/change-mail/services/hubspot.md) · [Salesforce](skills/change-mail/services/salesforce.md) · [Mailchimp](skills/change-mail/services/mailchimp.md) |
| **Building things** | [GitHub](skills/change-mail/services/github.md) · [GitLab](skills/change-mail/services/gitlab.md) · [AWS (root user)](skills/change-mail/services/aws.md) · [Cloudflare](skills/change-mail/services/cloudflare.md) · [Vercel](skills/change-mail/services/vercel.md) · [npm](skills/change-mail/services/npm.md) · [Docker Hub](skills/change-mail/services/docker-hub.md) · [OpenAI (ChatGPT)](skills/change-mail/services/openai.md) · [Claude (Anthropic)](skills/change-mail/services/claude.md) · [DigitalOcean](skills/change-mail/services/digitalocean.md) · [GoDaddy](skills/change-mail/services/godaddy.md) · [Namecheap](skills/change-mail/services/namecheap.md) |
| **Learning and reading** | [Coursera](skills/change-mail/services/coursera.md) · [Udemy](skills/change-mail/services/udemy.md) · [Duolingo](skills/change-mail/services/duolingo.md) · [Khan Academy](skills/change-mail/services/khan-academy.md) · [Medium](skills/change-mail/services/medium.md) · [Substack](skills/change-mail/services/substack.md) · [The New York Times](skills/change-mail/services/new-york-times.md) |
| **Security** | [1Password](skills/change-mail/services/1password.md) · [Bitwarden](skills/change-mail/services/bitwarden.md) · [LastPass](skills/change-mail/services/lastpass.md) · [Dashlane](skills/change-mail/services/dashlane.md) · [NordPass](skills/change-mail/services/nordpass.md) · [Keeper](skills/change-mail/services/keeper.md) |

**[See all <!--n-->956<!--/n--> →](SERVICES.md)** Banks, airlines, health portals, phone carriers, dating apps, games. Something missing? The agent uses a [general playbook](skills/change-mail/references/generic-playbook.md) covering the common designs.

Some services don't allow the change at all. Their recipes say so up front, which saves you the search.

## Connect your browser

The agent has to work in the browser where you are already signed in.

| Agent | How |
|---|---|
| **Claude Code** | Install the Claude in Chrome extension, then run `claude --chrome` ([docs](https://code.claude.com/docs/en/chrome)) |
| **Codex, Cursor, Gemini CLI and others with MCP** | Add the [Playwright MCP server](https://github.com/microsoft/playwright-mcp) with its `--extension` option and browser extension, which connects to your running Chrome or Edge |
| **Agents with a built-in browser** | Sign in there first, then paste the prompt |

### Install it as a skill

Optional, and handy if you will come back to it:

```bash
npx skills add sausin/change-mail
```

<details>
<summary>As a Claude Code plugin</summary>

```bash
claude plugin marketplace add sausin/change-mail
```

```bash
claude plugin install change-mail@change-mail
```

</details>

### Practice on fake accounts first

```bash
git clone https://github.com/sausin/change-mail && cd change-mail && npm run demo
```

Five pretend services and a mailbox start on your machine, along with a phishing mail and a page that tries to give your agent orders. It prints the prompt to use.

## How it works

```text
   FIND              PLAN              CHANGE             PROVE             WATCH
 ┌───────────┐    ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐
 │ passwords │    │ sorted by │     │ one test, │     │ reload,   │     │ old inbox │
 │ old mail  │ ─▶ │ risk, you │ ─▶  │ then many │ ─▶  │ see the   │ ─▶  │ stays open│
 │ sign-ins  │    │ approve   │     │ at once   │     │ new email │     │ for a year│
 └───────────┘    └───────────┘     └───────────┘     └───────────┘     └───────────┘
```

| Piece | What it does |
|---|---|
| [**The skill**](skills/change-mail/SKILL.md) | The workflow and the rules your agent follows |
| [**Recipes**](SERVICES.md) | Per service: where the setting is, what confirms it, what goes wrong. [See GitHub's](skills/change-mail/services/github.md) |
| [**The ledger**](skills/change-mail/scripts/change-mail.mjs) | Remembers every account. Stop today and continue next week; several agents can share the work without colliding |
| [**Account finder**](skills/change-mail/references/finding-accounts.md) | Reads a password-manager export or mail archive on your machine. It uses site and login names, never passwords |

## Is this safe?

You are letting an agent change logins. That deserves a straight answer.

| | |
|---|---|
| **Your passwords and 2FA codes** | You type them. The agent is told never to ask for or read them |
| **Banks, government, health, password managers, domains** | The agent fills in the form and stops. **You make the final click** |
| **Phishing** | Links and senders are checked against the service's own domains |
| **Pages that try to steer the agent** | It leaves that account alone and tells you |
| **"Done"** | Needs proof: the new address, seen on the account page |
| **Your data** | This project has no server and no telemetry. Your AI provider does see the pages your agent opens |

**What remains your risk:** agents make mistakes, and some services forbid automation in their terms. Watch it work, do your most important accounts yourself, and keep the old mailbox open for at least a year. The full threat model is in [SECURITY.md](SECURITY.md).

## Add your recipe

**<!--v-->0<!--/v--> of <!--n-->956<!--/n--> recipes have been verified by a real person so far. Yours can be next.**

AI agents wrote them from search results of official help pages. When we re-checked 60 at random, 48 held up, 10 had small gaps and 2 were wrong. Those 12 are fixed, and more like them are still in there. The cure is people who use the service.

1. **Change one email** by following its recipe.
2. **Edit one text file** in your browser: set `status: verified` and the date, or fix the step that was off.
3. **Open a pull request.** No code, no setup, about five minutes.

Or tell your agent after a run: *"Use the contribute-recipe skill to share what you learned."* It shows you everything before it goes public.

[Contributing guide](CONTRIBUTING.md) · [Recipes wanted](SERVICES.md#recipes-wanted) · [Report a broken recipe](https://github.com/sausin/change-mail/issues/new/choose)

## Make this your last move

`you@provider.com` belongs to the provider. `you@your-domain.com` belongs to you. Point your own domain at any mail host, switch hosts whenever you like, and no account ever notices.

If you are changing everything anyway, [change it to an address you own](skills/change-mail/references/new-address.md).

## Questions

<details>
<summary><b>Will it really do hundreds in one go?</b></summary>

It is built to: batches, parallel agents and a ledger that survives restarts. Expect to be needed for logins, codes and final clicks, and expect some services to refuse automation. Those end up on a short list for you. Nobody has published a run of that size yet; if you do one, tell us how it went.

</details>

<details>
<summary><b>What about accounts where I use "Sign in with Google"?</b></summary>

They are the ones people lose. The skill looks them up, has you set a password first, and then changes the email.

</details>

<details>
<summary><b>Can I delete my old mailbox afterwards?</b></summary>

Not yet. Forward it and keep it for at least a year. Whatever still arrives there is an account the list missed.

</details>

<details>
<summary><b>What if a recipe is wrong?</b></summary>

The agent is told to trust the page over the recipe, and to give up with a reason instead of guessing. Please send the fix.

</details>

<details>
<summary><b>Can I use it for someone else's accounts?</b></summary>

No. It is for your own accounts, in a browser where you are signed in. The skill tells the agent to stop if an account does not look like yours.

</details>

---

<p align="center"><b>Know someone stuck with an old address? Send them this.</b></p>
<p align="center"><sub><a href="LICENSE">MIT</a> · Not affiliated with any service listed. Names only identify them.</sub></p>
