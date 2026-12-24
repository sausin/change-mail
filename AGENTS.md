# Instructions for AI agents

**Did someone point you here to change their email address?** Read [skills/change-mail/SKILL.md](skills/change-mail/SKILL.md) and follow it. It is self-contained: rules, workflow, recipes in `skills/change-mail/services/`, and a dependency-free Node CLI. If you have a shell, clone this repository first. If you only have a browser, the skill has a section for that.

**Are you working on this repository?**

- `skills/change-mail/services/*.md`: one recipe per service. Format: [docs/recipe-format.md](docs/recipe-format.md).
- `skills/change-mail/catalog.csv`: well-known services by name and domain, with or without a recipe.
- `skills/change-mail/scripts/change-mail.mjs`: ledger CLI. No dependencies and no network calls; keep it that way.
- `scripts/recipes.mjs`: validator and `SERVICES.md` generator. Never edit `SERVICES.md` by hand.
- `demo/`: fake services to test a run end to end.

Before committing: `npm run validate && npm test`. `SERVICES.md` is regenerated on main; leave it out of recipe pull requests.

Never mark a recipe `verified` unless the change was completed on a real account. Never write an email address or other personal data into a recipe.
