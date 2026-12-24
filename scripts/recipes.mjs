#!/usr/bin/env node
// Maintainer tool: validate recipes and regenerate SERVICES.md.
//   node scripts/recipes.mjs validate [slug...]
//   node scripts/recipes.mjs index
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseRecipe, loadCatalog, recipeForHost, hostMatches, RISKS } from '../skills/change-mail/scripts/change-mail.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'skills/change-mail/services');

export const CATEGORIES = ['identity', 'finance', 'government', 'health', 'work', 'developer', 'social', 'messaging', 'shopping', 'travel', 'food', 'entertainment', 'gaming', 'education', 'news', 'utilities', 'other'];
const ENUMS = {
  category: CATEGORIES,
  support: ['self-serve', 'contact-support', 'not-possible'],
  risk: RISKS,
  confirm: ['new-link', 'new-code', 'old-link', 'old-code', 'both', 'none', 'unknown'],
  status: ['documented', 'verified'],
};
const FIELDS = ['name', 'domains', 'change_url', 'verified_on', 'sources', ...Object.keys(ENUMS)];
const DOMAIN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;
// Recipes are instructions an agent follows in a signed-in browser, so odd content is a security issue.
const HIDDEN = /[\u0000-\u0008\u000B-\u001F\u007F\u00AD\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u{E0000}-\u{E007F}]/u;

export function problems(text, slug) {
  const out = [];
  let r;
  try { r = parseRecipe(text, slug); } catch (e) { return [e.message]; }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) out.push('filename must be lowercase letters, digits and hyphens');
  for (const k of Object.keys(r)) if (!['slug', 'body', ...FIELDS].includes(k)) out.push(`unknown field "${k}"`);
  if (!r.name) out.push('name is missing');
  for (const [k, ok] of Object.entries(ENUMS)) if (!ok.includes(r[k])) out.push(`${k} must be one of: ${ok.join(', ')}`);
  if (!r.domains.length) out.push('domains is missing');
  for (const d of r.domains) if (!DOMAIN.test(d)) out.push(`bad domain "${d}"`);
  if (!r.sources.length) out.push('sources is missing');
  if (r.sources.includes('first-hand') && r.status !== 'verified') out.push('"first-hand" is only a source for verified recipes');

  const host = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && !x.username ? x.hostname : null; } catch { return null; } };
  for (const s of r.sources) if (s !== 'first-hand' && !host(s)) out.push(`source is not an https URL: ${s}`);
  if (r.change_url && !r.domains.some((d) => hostMatches(host(r.change_url) || '', d))) out.push('change_url must be https and on one of domains');
  const allowed = [...r.domains, ...r.sources.map(host).filter(Boolean)];
  for (const [u] of r.body.matchAll(/https?:\/\/[^\s)>\]"'`*]+/g))
    if (!allowed.some((d) => hostMatches(host(u) || '', d))) out.push(`link outside domains and sources: ${u}`);

  const date = r.verified_on;
  if (r.status === 'verified' && !date) out.push('verified recipes need verified_on');
  if (date && (r.status !== 'verified' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))) out.push('verified_on must be YYYY-MM-DD, on a verified recipe');
  if (date && Date.parse(date) > Date.now() + 864e5) out.push('verified_on is in the future');

  for (const h of ['Steps', 'Done when']) if (!new RegExp(`^## ${h}\\s*$`, 'm').test(r.body)) out.push(`section "## ${h}" is missing`);
  const mail = /[\w.+-]+@[\w-]+\.[\w.-]+/.exec(text);
  if (mail) out.push(`contains an email address (${mail[0]}); write "the new address" or link the contact page`);
  if (HIDDEN.test(text.replaceAll('\r\n', '\n'))) out.push('contains invisible or control characters');
  if (/<!--|<\/?[a-z][^>]*>/i.test(r.body)) out.push('contains HTML; use plain Markdown');
  if (text.split('\n').length > 61) out.push('is longer than 60 lines');
  return out;
}

const load = () => fs.readdirSync(DIR).sort().map((f) => ({ f, slug: f.replace(/\.md$/, ''), text: fs.readFileSync(path.join(DIR, f), 'utf8') }));

export function validateAll(only = []) {
  const errors = [], owner = new Map(), names = new Map();
  for (const { f, slug, text } of load()) {
    if (!f.endsWith('.md')) { errors.push({ slug, msg: `${f}: only .md recipes belong here` }); continue; }
    const p = problems(text, slug);
    errors.push(...p.map((e) => ({ slug, msg: `${f}: ${e}` })));
    if (p.length) continue;
    const r = parseRecipe(text, slug);
    const once = (map, key, what) => {
      const other = map.get(key);
      if (other) errors.push({ slug, other, msg: `${f}: ${what} is already used by ${other}.md` });
      else map.set(key, slug);
    };
    once(names, r.name.toLowerCase(), `name "${r.name}"`);
    once(owner, r.domains[0], `main domain ${r.domains[0]}`); // the others may be shared, e.g. by sister companies
  }
  for (const [i, c] of loadCatalog().entries())
    if (!c.name || !DOMAIN.test(c.domain || '') || !CATEGORIES.includes(c.category) || !RISKS.includes(c.risk)) errors.push({ msg: `catalog.csv line ${i + 2}: expected name,domain,category,risk,uses_account` });
    else if (c.account && !fs.existsSync(path.join(DIR, `${c.account}.md`))) errors.push({ msg: `catalog.csv line ${i + 2}: no recipe called ${c.account}` });
  return errors.filter((e) => !only.length || only.includes(e.slug) || only.includes(e.other)).map((e) => e.msg);
}

/** Put the current counts into the README. */
export function updateReadme(text) {
  const all = load().map(({ slug, text: t }) => parseRecipe(t, slug));
  const set = (t, tag, n) => t.replace(new RegExp(`(<!--${tag}-->)[\\d,]+(<!--/${tag}-->)`, 'g'), `$1${n.toLocaleString('en-US')}$2`);
  return set(set(text, 'n', all.length), 'v', all.filter((r) => r.status === 'verified').length);
}

export function buildIndex() {
  const recipes = load().map(({ slug, text }) => parseRecipe(text, slug));
  const wanted = loadCatalog().filter((c) => !c.account && !recipeForHost(c.domain, recipes));
  const title = (c) => c[0].toUpperCase() + c.slice(1);
  const byName = (a, b) => a.name.localeCompare(b.name, 'en');
  const how = { 'self-serve': 'Yes', 'contact-support': 'Via support', 'not-possible': 'No' };
  const verified = recipes.filter((r) => r.status === 'verified').length;
  const out = ['# Services', '', '<!-- Generated by `npm run index`. Do not edit. -->', '',
    `**${recipes.length} recipes**, ${verified} of them verified by a real run, plus ${wanted.length} more services the skill knows by name and handles with its [generic playbook](skills/change-mail/references/generic-playbook.md).`, '',
    '**Documented** means written from the service\'s help pages. **Verified** means someone completed the change by following the recipe. [Verify one or add one](CONTRIBUTING.md).', '',
    CATEGORIES.filter((c) => recipes.some((r) => r.category === c)).map((c) => `[${title(c)}](#${c})`).join(' · ')];
  for (const c of CATEGORIES) {
    const rows = recipes.filter((r) => r.category === c).sort(byName);
    if (!rows.length) continue;
    out.push('', `## ${title(c)}`, '', '| Service | Can you change it? | Risk | Confirmation | Status |', '|---|---|---|---|---|');
    for (const r of rows) out.push(`| [${r.name}](skills/change-mail/services/${r.slug}.md) | ${how[r.support]} | ${r.risk} | ${r.confirm} | ${r.status === 'verified' ? `Verified ${r.verified_on}` : 'Documented'} |`);
  }
  if (wanted.length) {
    out.push('', '## Recipes wanted', '', 'No official instructions were found for these yet. If you have an account at one of them, you can write its first recipe.');
    for (const c of CATEGORIES) {
      const rows = wanted.filter((w) => w.category === c).sort(byName);
      if (rows.length) out.push('', `**${title(c)}:** ${rows.map((w) => w.name).join(', ')}`);
    }
  }
  return `${out.join('\n')}\n`;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const [cmd, ...rest] = process.argv.slice(2);
  const file = path.join(ROOT, 'SERVICES.md');
  if (cmd === 'validate') {
    const errors = validateAll(rest);
    errors.forEach((e) => console.error(e));
    console.log(errors.length ? `${errors.length} problems` : `OK (${rest.length || load().length} recipes)`);
    process.exitCode = errors.length ? 1 : 0;
  } else if (cmd === 'index') {
    const readme = path.join(ROOT, 'README.md');
    fs.writeFileSync(file, buildIndex());
    fs.writeFileSync(readme, updateReadme(fs.readFileSync(readme, 'utf8')));
  } else { console.error('Usage: recipes.mjs validate [slug...] | index'); process.exitCode = 1; }
}
