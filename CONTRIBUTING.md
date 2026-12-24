# Contributing

Every recipe you add saves everyone after you the search. You need one account and five minutes. No code.

## Verify a recipe (most useful)

Most recipes were written from help pages and have never been run.

1. Pick one from [SERVICES.md](SERVICES.md) that says *Documented* and change your email with it.
2. It worked? In its file, set `status: verified` and add `verified_on: YYYY-MM-DD`.
3. It did not? Fix the steps, or [report it](https://github.com/sausin/change-mail/issues/new/choose).

## Add a recipe

1. Choose a service from [Recipes wanted](SERVICES.md#recipes-wanted), or any other.
2. Copy an existing file in [`skills/change-mail/services/`](skills/change-mail/services/) and follow the [format](docs/recipe-format.md). You can do it all in GitHub's web editor.
3. Open a pull request. CI checks the format; with Node you can run `npm run validate` yourself. `SERVICES.md` updates itself after the merge.

## Let your agent do it

After a run, ask: *"Use the contribute-recipe skill to share what you learned."* It shows you the diff before anything is public.

## Ground rules

- **Verified means you did it.** Do not mark recipes you have not completed on a real account.
- **No personal data**, in recipes, issues or screenshots.
- **Official sources only.** No blogs or "how to" sites.
- A pull request about a service tells the world you have an account there. Skip the ones you would rather not share.

## Changing the skill or CLI

Try your change against the fake services first: `npm run demo`. The CLI stays free of dependencies and network calls. Run `npm test`.
