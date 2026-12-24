#!/usr/bin/env node
// change-mail: the ledger and safety gates behind the change-mail skill.
// No dependencies, no network access. Everything stays in one local folder.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fs.realpathSync(fileURLToPath(import.meta.url)));
const servicesDir = () => path.resolve(process.env.CHANGE_MAIL_SERVICES || path.join(HERE, '..', 'services'));
const homeDir = () => path.resolve(process.env.CHANGE_MAIL_HOME || path.join(os.homedir(), '.change-mail'));
const ledgerFile = () => path.join(homeDir(), 'ledger.json');

export const RISKS = ['low', 'medium', 'high'];
export const STATES = {
  todo: 'not started',
  in_progress: 'claimed by an agent',
  waiting: 'submitted, confirmation still pending',
  done: 'new address seen on the account',
  needs_human: 'you have to do or decide something',
  unsupported: 'the service does not allow it',
  skipped: 'you chose to leave it',
  failed: 'tried, did not work',
};

class UserError extends Error {}
const fail = (msg) => { throw new UserError(msg); };

// ---------------------------------------------------------------- recipes

export function parseRecipe(text, slug) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!m) throw new Error(`${slug}: missing frontmatter`);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const i = line.indexOf(':');
    if (i < 1) throw new Error(`${slug}: bad frontmatter line "${line}"`);
    const key = line.slice(0, i).trim();
    if (key in meta) throw new Error(`${slug}: duplicate field "${key}"`);
    meta[key] = line.slice(i + 1).trim();
  }
  const list = (v) => (v || '').split(',').map((s) => s.trim()).filter(Boolean);
  return { ...meta, slug, domains: list(meta.domains).map((d) => d.toLowerCase()), sources: list(meta.sources), body: m[2].trim() };
}

export function loadRecipes(dir = servicesDir()) {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()
    .map((f) => parseRecipe(fs.readFileSync(path.join(dir, f), 'utf8'), f.slice(0, -3)));
}

export const hostMatches = (host, domain) => host === domain || host.endsWith(`.${domain}`);

/** Longest matching domain wins; if two recipes share it, the one that lists it first owns it. */
export function recipeForHost(host, recipes) {
  let best = null, score = 0;
  for (const r of recipes) r.domains.forEach((d, i) => {
    const s = hostMatches(host, d) ? d.length * 2 + (i === 0) : 0;
    if (s > score) { best = r; score = s; }
  });
  return best;
}

const squash = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}+]/gu, '');

/** Find by name: exact first, then the parts of names like "X (Twitter)", then the domain label. */
export function byName(name, entries) {
  const n = squash(name);
  if (!n) return null;
  return entries.find((e) => (e.slug && squash(e.slug) === n) || squash(e.name) === n)
    || entries.find((e) => e.name.split(/[(),/]/).some((p) => squash(p) === n))
    || entries.find((e) => squash((e.domains?.[0] || e.domain).split('.').at(-2) || '') === n) || null;
}

/** Well-known services. `account` names the recipe of the login they share, e.g. YouTube -> google-account. */
export function loadCatalog(file = path.join(servicesDir(), '..', 'catalog.csv')) {
  if (!fs.existsSync(file)) return [];
  return parseCsv(fs.readFileSync(file, 'utf8')).slice(1).map(([name, domain, category, risk, account]) => ({ name, domain, category, risk, account: account || null }));
}

// ---------------------------------------------------------------- domains and addresses

const SECOND_LEVEL = new Set(['co', 'com', 'net', 'org', 'gov', 'gob', 'gouv', 'edu', 'ac', 'or', 'ne', 'go', 'nic', 'gen', 'firm', 'ltd', 'plc', 'nhs']);

/** Site-level domain of a host. A heuristic, not the full Public Suffix List. */
export function siteDomain(host) {
  const p = host.toLowerCase().replace(/\.$/, '').split('.');
  if (p.length <= 2 || /^[\d.]+$/.test(host)) return p.join('.');
  const twoPart = p.at(-1).length === 2 && SECOND_LEVEL.has(p.at(-2));
  return p.slice(twoPart ? -3 : -2).join('.');
}

export function hostOf(value) {
  const v = (value || '').trim();
  const app = /^android(?:app)?:\/\/(?:[^@/]*@)?([\w.]+)/i.exec(v);
  if (app) return app[1].split('.').slice(0, 2).reverse().join('.');
  try {
    const h = new URL(/^[a-z][\w+.-]*:\/\//i.test(v) ? v : `https://${v}`).hostname;
    return h.includes('.') && !/^[\d.]+$/.test(h) ? h.toLowerCase() : null;
  } catch { return null; }
}

/** Same mailbox? Ignores case, +tags, and (for Gmail) dots. */
export function mailboxKey(addr) {
  const m = /^\s*([^@\s]+)@([^@\s]+\.[^@\s]+)\s*$/.exec(addr || '');
  if (!m) return null;
  let [local, domain] = [m[1].toLowerCase().split('+')[0], m[2].toLowerCase()];
  if (domain === 'googlemail.com') domain = 'gmail.com';
  if (domain === 'gmail.com') local = local.replaceAll('.', '');
  return `${local}@${domain}`;
}

const HIGH_HINT = /(bank|credit|insur|invest|broker|pension|mortgage|tax|crypto|wallet|health|medic|clinic|hospital|pharma)/;
export const guessRisk = (domain) =>
  HIGH_HINT.test(domain) || /(^|\.)(gov|gob|gouv|nhs|bank|mil)(\.|$)/.test(domain) ? 'high' : 'medium';

// ---------------------------------------------------------------- importers

export function parseCsv(text) {
  const rows = []; let row = [], cell = '', quoted = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (s[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some(Boolean));
}

/**
 * Password-manager export -> accounts. Only the site, title and login columns are
 * read; password, TOTP and note columns are never looked at, stored or printed.
 */
export function accountsFromCsv(text, oldAddr) {
  const [head, ...rows] = parseCsv(text);
  if (!head) return { accounts: [], otherAddress: 0, noSite: 0 };
  const h = head.map((c) => c.trim().toLowerCase());
  const cols = (...names) => names.map((n) => h.indexOf(n)).filter((i) => i >= 0);
  const urlCols = cols('url', 'urls', 'login_uri', 'website', 'web site', 'hostname', 'login_url');
  const loginCols = cols('username', 'login_username', 'login', 'email', 'user', 'login name', 'username2', 'username3');
  const nameCols = cols('name', 'title', 'account');
  if (!loginCols.length || !(urlCols.length || nameCols.length))
    fail('This CSV has no recognizable site and username columns. Is it a password-manager export?');
  const old = mailboxKey(oldAddr);
  const out = { accounts: [], otherAddress: 0, noSite: 0 };
  for (const r of rows) {
    const logins = [...new Set(loginCols.map((i) => (r[i] || '').trim()).filter(Boolean))];
    const mails = logins.filter(mailboxKey);
    const usesOld = mails.some((m) => mailboxKey(m) === old);
    if (mails.length && !usesOld) { out.otherAddress++; continue; }
    const host = urlCols.flatMap((i) => (r[i] || '').split(/,(?=\s*[a-z]+:)|\s+/i)).map(hostOf).find(Boolean);
    const name = nameCols.map((i) => (r[i] || '').trim()).find(Boolean);
    if (!host && !name) { out.noSite++; continue; }
    out.accounts.push({ host, name, login: usesOld ? 'old-address' : 'username', source: 'passwords' });
  }
  return out;
}

const FREEMAIL = new Set(['gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'live.com', 'msn.com', 'yahoo.com', 'ymail.com', 'aol.com', 'icloud.com', 'me.com', 'mac.com', 'proton.me', 'protonmail.com', 'fastmail.com', 'gmx.com', 'gmx.net', 'web.de', 'mail.com', 'zoho.com', 'hey.com', 'tuta.com']);
const ACCOUNT_SUBJECT = /\b(welcome|verify|verification|confirm|activate|password|passcode|sign[- ]?in|log[- ]?in|new device|security alert|your (account|order|receipt|invoice|subscription|booking|statement|membership|trip|payment)|receipt|invoice|order (#|no|confirm|shipped)|terms of (service|use)|privacy policy)\b/i;

function decodeHeader(s) {
  return s.replace(/=\?([\w-]+)\?([bq])\?([^?]*)\?=/gi, (all, cs, enc, data) => {
    try {
      const bytes = enc.toLowerCase() === 'b' ? Buffer.from(data, 'base64')
        : Buffer.from(data.replace(/_/g, ' ').replace(/=([\da-f]{2})/gi, (_, x) => String.fromCharCode(parseInt(x, 16))), 'latin1');
      return new TextDecoder(cs).decode(bytes);
    } catch { return all; }
  });
}

/** Mail archive -> senders that look like accounts. Reads From, Subject and label headers only. */
export async function accountsFromMbox(lines) {
  const seen = new Map();
  let inHead = false, prevBlank = true, head = [];
  const flush = () => {
    const lines = head;
    head = [];
    const get = (k) => decodeHeader(lines.find((l) => l.toLowerCase().startsWith(`${k}:`))?.slice(k.length + 1).trim() || '');
    const m = /@([\w.-]+\.\w+)>?\s*$/.exec(get('from'));
    if (!m || /\b(spam|trash)\b/i.test(get('x-gmail-labels'))) return;
    const host = m[1].toLowerCase();
    if (FREEMAIL.has(host)) return;
    const key = siteDomain(host);
    const e = seen.get(key) || { host, count: 0, account: false };
    e.count++; e.account ||= ACCOUNT_SUBJECT.test(get('subject'));
    seen.set(key, e);
  };
  for await (const raw of lines) {
    const line = raw.replace(/\r$/, '');
    if (!inHead) {
      if (prevBlank && line.startsWith('From ')) inHead = true;
    } else if (line === '') { flush(); inHead = false; }
    else if (/^[ \t]/.test(line) && head.length) head[head.length - 1] += ` ${line.trim()}`;
    else head.push(line);
    prevBlank = line === '';
  }
  if (inHead) flush();
  const all = [...seen.values()];
  return {
    accounts: all.filter((e) => e.account).map((e) => ({ host: e.host, login: 'unknown', source: 'mail' })),
    mailOnly: all.filter((e) => !e.account).length,
  };
}

// ---------------------------------------------------------------- ledger

const readLedger = () => fs.existsSync(ledgerFile()) ? JSON.parse(fs.readFileSync(ledgerFile(), 'utf8'))
  : fail('No ledger yet. Run: init --old <address> --new <address>');

function writeLedger(l) {
  fs.mkdirSync(homeDir(), { recursive: true, mode: 0o700 });
  const tmp = `${ledgerFile()}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(l, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, ledgerFile());
}

/** Several agents may work at once, so every change happens under a lock. */
async function withLedger(fn) {
  fs.mkdirSync(homeDir(), { recursive: true, mode: 0o700 });
  const lock = path.join(homeDir(), 'lock');
  for (let i = 0; ; i++) {
    try { fs.mkdirSync(lock); break; } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      if (i > 200) fail(`Ledger is locked. If no other change-mail command is running, delete ${lock}`);
      await new Promise((r) => setTimeout(r, 50));
    }
  }
  try { const l = readLedger(); const out = await fn(l); writeLedger(l); return out; }
  finally { fs.rmdirSync(lock); }
}

export function addAccounts(ledger, accounts, recipes, catalog = loadCatalog()) {
  const added = [];
  let merged = 0;
  for (const a of accounts) {
    const known = a.host ? catalog.find((c) => hostMatches(a.host, c.domain)) : byName(a.name || '', catalog);
    const recipe = (known?.account && recipes.find((r) => r.slug === known.account))
      || (a.host ? recipeForHost(a.host, recipes) : byName(a.name || '', recipes))
      || (known && recipeForHost(known.domain, recipes)) || null;
    const domain = recipe?.domains[0] || known?.domain || (a.host ? siteDomain(a.host) : null);
    const id = recipe?.slug || domain || squash(a.name || '');
    if (!id) continue;
    const have = ledger.items.find((i) => i.id === id);
    if (have) {
      merged++;
      if (!have.sources.includes(a.source)) have.sources.push(a.source);
      if (a.login === 'old-address') have.login = a.login;
      if (!have.domain && domain) have.domain = domain;
      continue;
    }
    const item = {
      id, name: recipe?.name || known?.name || a.name || domain, domain, recipe: recipe?.slug || null, known: !!(recipe || known),
      risk: recipe?.risk || known?.risk || guessRisk(domain || id), login: a.login || 'unknown', sources: [a.source],
      approved: false, state: 'todo', history: [],
    };
    if (recipe?.support === 'not-possible') Object.assign(item, { state: 'unsupported', note: 'The service does not let you change it. See the recipe.' });
    if (recipe?.support === 'contact-support') Object.assign(item, { state: 'needs_human', note: 'You have to ask the service\'s support team.' });
    ledger.items.push(item); added.push(item);
  }
  return { added, merged };
}

/** Unknown senders found only in mail may be spam or phishing: never bulk-approve those. */
export const needsLook = (i) => !i.known && i.sources.every((s) => s === 'mail');

const domainsOf = (i) => recipeMap().get(i.recipe)?.domains || (i.domain ? [i.domain] : []);
const recipeMap = () => new Map(loadRecipes().map((r) => [r.slug, r]));

export function pickNext(ledger, recipes, count, high = false) {
  const rank = (i) => RISKS.indexOf(i.risk) * 10 + (recipes.get(i.recipe)?.status === 'verified' ? 0 : i.recipe ? 1 : 2);
  return ledger.items.filter((i) => i.approved && i.state === 'todo' && (i.risk === 'high') === high).sort((a, b) => rank(a) - rank(b)).slice(0, count);
}

export function checkLink(url, domains) {
  let u;
  try { u = new URL(url); } catch { return 'it is not a valid URL'; }
  const local = u.hostname.endsWith('.localhost');
  if (u.protocol !== 'https:' && !(local && u.protocol === 'http:')) return `it uses ${u.protocol} instead of https:`;
  if (u.username || u.password) return 'it hides a login before the host name';
  if (!domains.some((d) => hostMatches(u.hostname, d))) return `it goes to ${u.hostname}, not to ${domains.join(' or ') || 'a known domain'}`;
  return null;
}

// ---------------------------------------------------------------- output

const find = (l, id) => l.items.find((i) => i.id === id) || l.items.find((i) => i.domain === id) || fail(`"${id}" is not in the ledger. Run: status --all`);
const setState = (i, state, extra = {}) => {
  i.history.push({ at: new Date().toISOString(), from: i.state, to: state, ...extra });
  i.state = state;
};
const line = (i) => `  ${i.id.padEnd(26)} ${i.name.slice(0, 28).padEnd(28)} ${i.risk.padEnd(7)} ${i.recipe ? 'recipe ' : 'generic'}  ${i.login === 'username' ? 'signs in with a username; check its contact email' : ''}${i.note ? `  ${i.note}` : ''}`.trimEnd();

function tally(items) {
  const t = {};
  for (const i of items) t[i.state] = (t[i.state] || 0) + 1;
  return t;
}

function brief(i, r, ledger) {
  const out = [`=== ${i.id} (${i.name}) | risk: ${i.risk} | new address: ${ledger.new}`];
  if (i.risk === 'high') out.push('HIGH RISK: the user makes the final click. Stop before submitting, whatever the steps below say.');
  if (!r) return [...out, `Start at: ${i.domain ? `https://${i.domain}` : 'ask the user for the site'}`, 'No recipe. Follow references/generic-playbook.md.'].join('\n');
  out.push(`${i.note ? `Note from before: ${i.note}\n` : ''}Start at: ${r.change_url || `https://${i.domain || r.domains[0]}`}`, `Confirmation: ${r.confirm} | recipe: ${r.status}${r.verified_on ? ` ${r.verified_on}` : ''}`, '', r.body);
  return out.join('\n');
}

const HELP = `change-mail: move your accounts to a new email address

  init --old <addr> --new <addr>     start a ledger in ~/.change-mail
  import <file...>                   add accounts from a password-manager CSV, a mail
                                     archive (.mbox) or a text file with one site per line
  add <site,site...>                 add accounts by name or domain, e.g. add "GitHub, Netflix, x.com"
  plan                               show what was found, grouped for approval
  approve --risk low[,medium]        approve a group
  approve <id...>                    approve single accounts (the only way for high risk)
  skip <id...>                       leave accounts as they are
  next [--count N]                   claim the next approved accounts and print how to do them
  next --high                        the same for high-risk accounts, which are never mixed in
  mark <id> <state> [--evidence ""] [--note ""]
                                     states: ${Object.keys(STATES).join(', ')}
  check-link <id> <url>              is this confirmation link on the service's own domain?
  check-sender <id> <address>        does this sender address belong to the service?
  status [--all] [--json]            progress
  report                             summary in Markdown
  services [query]                   list recipes
  show <service>                     print one recipe

Runs offline. Set CHANGE_MAIL_HOME or CHANGE_MAIL_SERVICES to use other folders.`;

export function parseArgs(argv) {
  const pos = [], opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { pos.push(a); continue; }
    const [k, v] = a.slice(2).split(/=(.*)/s);
    if (!['old', 'new', 'risk', 'count', 'evidence', 'note', 'all', 'json', 'force', 'high', 'help'].includes(k)) fail(`Unknown option --${k}`);
    if (['all', 'json', 'force', 'high', 'help'].includes(k)) opt[k] = true;
    else opt[k] = v ?? argv[++i] ?? fail(`--${k} needs a value`);
  }
  return { pos, opt };
}

// ---------------------------------------------------------------- commands

const commands = {
  async init(_, { old, new: next, force }) {
    if (!mailboxKey(old) || !mailboxKey(next)) fail('Usage: init --old you@old.com --new you@new.com');
    if (old.trim().toLowerCase() === next.trim().toLowerCase()) fail('The old and new address are the same.');
    if (fs.existsSync(ledgerFile()) && !force) fail(`A ledger already exists at ${ledgerFile()}. Continue with "status", or pass --force to start over (the current one is kept as a backup).`);
    if (fs.existsSync(ledgerFile())) fs.renameSync(ledgerFile(), path.join(homeDir(), `ledger.${Date.now()}.json`));
    writeLedger({ version: 1, old: old.trim(), new: next.trim(), created: new Date().toISOString(), items: [] });
    return `Ledger created: ${ledgerFile()}\n${old.trim()} -> ${next.trim()}\nNext: import a password-manager export or mail archive, or add sites by name.`;
  },

  async import(files) {
    if (!files.length) fail('Usage: import <file...>');
    const { old } = readLedger();
    const recipes = loadRecipes();
    const out = [];
    for (const f of files) {
      if (!fs.existsSync(f)) fail(`File not found: ${f}`);
      const ext = path.extname(f).toLowerCase();
      let res;
      if (ext === '.mbox') res = await accountsFromMbox(readline.createInterface({ input: fs.createReadStream(f, 'latin1'), crlfDelay: Infinity }));
      else if (ext === '.csv') res = accountsFromCsv(fs.readFileSync(f, 'utf8'), old);
      else if (ext === '.txt' || ext === '.md') res = { accounts: namesToAccounts(fs.readFileSync(f, 'utf8').split(/\r?\n/)) };
      else fail(`${path.basename(f)}: expected .csv, .mbox or .txt`);
      const { added, merged } = await withLedger((l) => addAccounts(l, res.accounts, recipes));
      out.push(`${path.basename(f)}: ${added.length} added, ${merged} already known`);
      if (res.otherAddress) out.push(`  ${res.otherAddress} left out: they sign in with a different email address`);
      if (res.noSite) out.push(`  ${res.noSite} left out: no site or title`);
      if (res.mailOnly) out.push(`  ${res.mailOnly} senders left out: no sign of an account, probably newsletters`);
      if (ext === '.csv') out.push('  This file holds your passwords in plain text. Delete it now and empty the trash. Nothing in it but site and login names was used.');
    }
    return out.join('\n');
  },

  async add(names) {
    if (!names.length) fail('Usage: add <site...>');
    const { added, merged } = await withLedger((l) => addAccounts(l, namesToAccounts(names.flatMap((n) => n.split(','))), loadRecipes()));
    const lost = added.filter((i) => !i.domain);
    return [`${added.length} added, ${merged} already known`, ...added.map(line),
      ...(lost.length ? [`Unknown names, ask the user for the website: ${lost.map((i) => i.name).join(', ')}`] : [])].join('\n');
  },

  async plan() {
    const l = readLedger();
    const open = l.items.filter((i) => i.state === 'todo');
    const groups = [
      ['LOW RISK - approve together: approve --risk low', open.filter((i) => i.risk === 'low' && !needsLook(i))],
      ['MEDIUM RISK - approve together: approve --risk medium', open.filter((i) => i.risk === 'medium' && !needsLook(i))],
      ['HIGH RISK - approve one by one, you make the final click', open.filter((i) => i.risk === 'high' && !needsLook(i))],
      ['UNKNOWN SENDERS - found only in mail, could be spam. Approve by id only if you know them', open.filter(needsLook)],
      ['YOU HAVE TO CONTACT SUPPORT', l.items.filter((i) => i.state === 'needs_human')],
      ['CANNOT BE CHANGED', l.items.filter((i) => i.state === 'unsupported')],
    ];
    return [`${l.old} -> ${l.new}`, `${l.items.length} accounts`, ...groups.filter(([, g]) => g.length)
      .flatMap(([t, g]) => ['', `${t} (${g.length})`, ...g.map((i) => line(i) + (i.approved ? '  [approved]' : ''))])].join('\n');
  },

  async approve(ids, { risk }) {
    if (!ids.length && !risk) fail('Usage: approve --risk low,medium   or   approve <id...>');
    const levels = (risk || '').split(',').map((s) => s.trim()).filter(Boolean);
    for (const r of levels) {
      if (!RISKS.includes(r)) fail(`Unknown risk "${r}"`);
      if (r === 'high') fail('High-risk accounts are approved one by one: approve <id>');
    }
    return withLedger((l) => {
      const picked = [...ids.map((id) => find(l, id)), ...l.items.filter((i) => levels.includes(i.risk) && !needsLook(i))]
        .filter((i) => i.state === 'todo');
      picked.forEach((i) => { i.approved = true; });
      return `${new Set(picked).size} approved`;
    });
  },

  async skip(ids) {
    if (!ids.length) fail('Usage: skip <id...>');
    return withLedger((l) => { ids.map((id) => find(l, id)).forEach((i) => setState(i, 'skipped')); return `${ids.length} skipped`; });
  },

  async next(_, { count = '1', json, high }) {
    const n = Number(count);
    if (!Number.isInteger(n) || n < 1) fail('--count must be a positive whole number');
    return withLedger((l) => {
      const recipes = recipeMap();
      const picked = pickNext(l, recipes, n, !!high);
      picked.forEach((i) => setState(i, 'in_progress'));
      if (json) return JSON.stringify(picked.map((i) => ({ ...i, history: undefined, recipe: recipes.get(i.recipe) || null })), null, 2);
      if (picked.length) return picked.map((i) => brief(i, recipes.get(i.recipe), l)).join('\n\n');
      const t = tally(l.items), waitingForOk = l.items.filter((i) => i.state === 'todo' && !i.approved).length;
      const highLeft = !high && l.items.filter((i) => i.state === 'todo' && i.approved && i.risk === 'high').length;
      return ['Nothing left to claim.', highLeft && `${highLeft} high-risk, with the user present: next --high`, waitingForOk && `${waitingForOk} not approved yet: plan`, t.in_progress && `${t.in_progress} still claimed: status`,
        t.waiting && `${t.waiting} waiting for a confirmation: status`, t.needs_human && `${t.needs_human} need the user: status`].filter(Boolean).join('\n');
    });
  },

  async mark([id, state], { evidence, note }) {
    if (!id || !(state in STATES)) fail(`Usage: mark <id> <state>\nStates: ${Object.keys(STATES).join(', ')}`);
    if (state === 'done' && !evidence?.trim()) fail('"done" needs --evidence: what did the account page show after a reload? If you did not look, the state is "waiting".');
    if (['failed', 'needs_human', 'unsupported'].includes(state) && !note?.trim()) fail(`"${state}" needs --note with the reason, so the user knows what to do.`);
    return withLedger((l) => {
      const i = find(l, id);
      if (state === 'done' && !i.approved) fail(`${i.id} was never approved by the user.`);
      setState(i, state, { ...(evidence && { evidence }), ...(note && { note }) });
      if (note) i.note = note; else delete i.note;
      if (evidence) i.evidence = evidence;
      const t = tally(l.items);
      return `${i.id}: ${state}  (${t.done || 0} of ${l.items.length} done)`;
    });
  },

  async 'check-link'([id, url]) {
    if (!id || !url) fail('Usage: check-link <id> <url>');
    const i = find(readLedger(), id);
    const domains = domainsOf(i);
    const problem = checkLink(url, domains);
    if (problem) fail(`DO NOT OPEN: ${problem}. Show the link to the user and let them decide.`);
    return `OK: ${new URL(url).hostname} belongs to ${i.name}`;
  },

  async 'check-sender'([id, from]) {
    if (!id || !from) fail('Usage: check-sender <id> <address>');
    const i = find(readLedger(), id);
    const domains = domainsOf(i);
    const host = /^[^@\s<>]+@([\w.-]+)$/.exec(/<([^<>]*)>\s*$/.exec(from)?.[1] || from.trim())?.[1].toLowerCase();
    if (!host || !domains.some((d) => hostMatches(host, d))) fail(`DO NOT USE: ${host || 'this sender'} is not ${domains.join(' or ') || 'a known domain'}. Show the message to the user and let them decide.`);
    return `OK: ${host} belongs to ${i.name}`;
  },

  async status(_, { all, json }) {
    const l = readLedger();
    if (json) return JSON.stringify(l, null, 2);
    const t = tally(l.items), done = t.done || 0, total = l.items.length;
    const width = 30, fill = total ? Math.round((done / total) * width) : 0;
    const show = all ? Object.keys(STATES) : ['needs_human', 'waiting', 'in_progress', 'failed'];
    return [`${l.old} -> ${l.new}`, `[${'#'.repeat(fill)}${'.'.repeat(width - fill)}] ${done}/${total} done`,
      ...Object.keys(STATES).filter((s) => t[s]).map((s) => `  ${String(t[s]).padStart(4)}  ${s.padEnd(12)} ${STATES[s]}`),
      ...show.filter((s) => t[s]).flatMap((s) => ['', s.toUpperCase(), ...l.items.filter((i) => i.state === s).map(line)])].join('\n');
  },

  async report() {
    const l = readLedger(), t = tally(l.items);
    const cell = (s) => String(s || '').replace(/[|\r\n]+/g, ' ');
    const section = (title, state, field) => {
      const items = l.items.filter((i) => i.state === state);
      return items.length ? [`\n## ${title} (${items.length})\n`, '| Account | Risk | Details |', '|---|---|---|', ...items.map((i) => `| ${cell(i.name)} | ${i.risk} | ${cell([i[field], field !== 'note' && i.note].filter(Boolean).join('. Note: '))} |`)] : [];
    };
    return [`# ${l.old} → ${l.new}\n`, `${t.done || 0} of ${l.items.length} accounts moved.`,
      ...section('You need to act', 'needs_human', 'note'), ...section('Waiting for confirmation', 'waiting', 'note'), ...section('Failed', 'failed', 'note'),
      ...section('Not started', 'todo', 'note'), ...section('In progress', 'in_progress', 'note'), ...section('Cannot be changed', 'unsupported', 'note'), ...section('Skipped', 'skipped', 'note'),
      ...section('Moved', 'done', 'evidence'),
      '\n## Keep the old mailbox\n', 'Keep it open and forwarding for at least a year. Anything that still arrives there is an account this list missed.'].join('\n');
  },

  async services([q]) {
    const hits = loadRecipes().filter((r) => !q || [r.slug, r.name, r.category, ...r.domains].join(' ').toLowerCase().includes(q.toLowerCase()));
    return [...hits.map((r) => `${r.slug.padEnd(22)} ${r.category.padEnd(14)} ${r.risk.padEnd(7)} ${r.support.padEnd(16)} ${r.status}`), `${hits.length} recipes`].join('\n');
  },

  async show([q]) {
    if (!q) fail('Usage: show <service>');
    const recipes = loadRecipes();
    const r = byName(q, recipes) || recipeForHost(hostOf(q) || '', recipes) || fail(`No recipe for "${q}". The generic playbook still works.`);
    return fs.readFileSync(path.join(servicesDir(), `${r.slug}.md`), 'utf8').trim();
  },
};

function namesToAccounts(names) {
  return names.map((s) => s.replace(/^[\s*-]+/, '').trim()).filter((s) => s && !s.startsWith('#'))
    .map((s) => ({ host: /\.\w{2,}/.test(s) && !/\s/.test(s) ? hostOf(s) : null, name: s, login: 'unknown', source: 'user' }));
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  try {
    const { pos: [cmd, ...pos], opt } = parseArgs(process.argv.slice(2));
    if (!cmd || cmd === 'help' || opt.help) console.log(HELP);
    else if (!Object.hasOwn(commands, cmd)) fail(`Unknown command "${cmd}". Run: help`);
    else console.log(await commands[cmd](pos, opt));
  } catch (e) {
    console.error(e instanceof UserError ? e.message : e.stack);
    process.exitCode = 1;
  }
}
