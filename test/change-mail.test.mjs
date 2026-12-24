import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile, spawnSync } from 'node:child_process';
import { promisify } from 'node:util';
import * as cm from '../skills/change-mail/scripts/change-mail.mjs';

const BIN = new URL('../skills/change-mail/scripts/change-mail.mjs', import.meta.url).pathname;
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'cm-'));
function cli(home) {
  const env = { ...process.env, CHANGE_MAIL_HOME: home };
  delete env.CHANGE_MAIL_SERVICES;
  return (...args) => { const r = spawnSync(process.execPath, [BIN, ...args], { env, encoding: 'utf8' }); return { ok: r.status === 0, out: r.stdout + r.stderr }; };
}
function started() {
  const home = tmp(), run = cli(home);
  assert.ok(run('init', '--old', 'sam@old.example', '--new', 'sam@new.example').ok);
  return { home, run };
}

test('mailboxKey treats aliases of one mailbox as equal', () => {
  assert.equal(cm.mailboxKey('S.am+shop@GoogleMail.com'), cm.mailboxKey('sam@gmail.com'));
  assert.notEqual(cm.mailboxKey('s.am@old.example'), cm.mailboxKey('sam@old.example'));
  assert.equal(cm.mailboxKey('sam'), null);
});

test('hosts', () => {
  assert.equal(cm.hostOf('android://abc==@com.spotify.music/'), 'spotify.com');
  assert.equal(cm.hostOf('https://accounts.google.com/x?y'), 'accounts.google.com');
  assert.equal(cm.hostOf('http://192.168.1.1/'), null);
  assert.equal(cm.siteDomain('login.shop.example.co.uk'), 'example.co.uk');
  assert.equal(cm.siteDomain('a.b.example.com'), 'example.com');
});

test('csv handles quotes, newlines and BOM', () => {
  assert.deepEqual(cm.parseCsv('\uFEFFa,b\r\n"x, ""y""","l1\nl2"\r\n'), [['a', 'b'], ['x, "y"', 'l1\nl2']]);
});

test('password export: right rows kept, passwords never reach output or disk', () => {
  const { home, run } = started();
  const csv = path.join(home, 'p.csv');
  fs.writeFileSync(csv, ['name,url,username,password,note',
    'GitHub,https://github.com/login,sam@old.example,hunter2-A,secretnote', 'Forum,https://forum.example.org,sammy,hunter2-B,',
    'Other,https://other.example.net,sam@new.example,hunter2-C,', 'Alias,https://alias.example.net,sam+x@old.example,hunter2-D,'].join('\n'));
  const r = run('import', csv);
  assert.match(r.out, /3 added/);
  assert.match(r.out, /1 left out: they sign in with a different/);
  const ledger = fs.readFileSync(path.join(home, 'ledger.json'), 'utf8');
  for (const s of [ledger, r.out, run('plan').out, run('report').out]) assert.doesNotMatch(s, /hunter2|secretnote/);
  assert.equal(fs.statSync(path.join(home, 'ledger.json')).mode & 0o777, 0o600);
});

test('bitwarden column names work', () => {
  const r = cm.accountsFromCsv('folder,type,name,notes,login_uri,login_username,login_password\n,login,X,,"https://a.example.com,https://b.example.com",sam@old.example,p', 'sam@old.example');
  assert.deepEqual(r.accounts, [{ host: 'a.example.com', name: 'X', login: 'old-address', source: 'passwords' }]);
});

test('mail archive: finds accounts, ignores spam, newsletters and people', async () => {
  const msg = (from, subject, extra = []) => ['From x', `From: ${from}`, `Subject: ${subject}`, ...extra, '', 'From: fake@body.example.com', 'Subject: welcome', ''];
  const r = await cm.accountsFromMbox([
    ...msg('A <hi@mail.acme.com>', 'Welcome to Acme'), ...msg('B <b@promo.com>', '50% off'), ...msg('C <c@phish.com>', 'Verify your account', ['X-Gmail-Labels: Spam']),
    ...msg('friend@gmail.com', 'your order'), ...msg('D <d@enc.com>', '=?utf-8?B?WW91ciByZWNlaXB0?='), ...msg('E <e@fold.com>', 'Please', ['  verify your address'])]);
  assert.deepEqual(r.accounts.map((a) => a.host), ['mail.acme.com', 'enc.com', 'fold.com']);
  assert.equal(r.mailOnly, 1);
});

test('names resolve through recipes, aliases and catalogue', () => {
  const { run } = started();
  const r = run('add', 'GitHub, twitter, ChatGPT, not-a-real-service');
  for (const id of ['github', 'x-twitter', 'openai']) assert.match(r.out, new RegExp(`^  ${id} `, 'm'));
  const shared = run('add', 'YouTube, Gmail, primevideo.com, Trello');
  assert.match(shared.out, /^3 added, 1 already known/, 'services that share a login become one entry');
  for (const id of ['google-account', 'amazon', 'atlassian']) assert.match(shared.out, new RegExp(`^  ${id} `, 'm'));
  assert.match(r.out, /ask the user for the website: not-a-real-service/);
});

test('approval gates', () => {
  const { home, run } = started();
  run('add', 'spotify,paypal');
  assert.match(run('next').out, /Nothing left to claim/);
  assert.equal(run('approve', '--risk', 'high').ok, false);
  run('approve', '--risk', 'low,medium');
  assert.match(run('next', '--count', '9').out, /=== spotify/);
  assert.match(run('next').out, /not approved yet/);
  assert.equal(run('mark', 'paypal', 'done', '--evidence', 'x').ok, false, 'unapproved cannot be done');
  run('approve', 'paypal');
  assert.match(run('next').out, /high-risk, with the user present/, 'high risk is never handed out in a normal batch');
  assert.match(run('next', '--high').out, /HIGH RISK/);
  assert.ok(run('check-sender', 'paypal', 'PayPal <service@mail.paypal.com>').ok);
  for (const a of ['PayPal <x@paypal-secure.com>', 'service@paypal.com <x@evil.io>', 'PayPal']) assert.equal(run('check-sender', 'paypal', a).ok, false, a);
  assert.equal(run('mark', 'spotify', 'done').ok, false, 'done needs evidence');
  assert.equal(run('mark', 'spotify', 'failed').ok, false, 'failed needs a note');
  assert.ok(run('mark', 'spotify', 'done', '--evidence', 'profile shows it').ok);
  assert.match(run('status').out, /1\/2 done/);
  const mbox = path.join(home, 'm.mbox');
  fs.writeFileSync(mbox, 'From x\nFrom: a@totally-unknown-sender.example\nSubject: verify your account\n\nhi\n');
  run('import', mbox);
  assert.match(run('approve', '--risk', 'low,medium').out, /^0 approved/, 'unknown mail senders are never approved in bulk');
});

test('check-link accepts only the service itself', () => {
  const bad = (u) => assert.ok(cm.checkLink(u, ['shop.com']), u);
  assert.equal(cm.checkLink('https://mail.shop.com/c?t=1', ['shop.com']), null);
  ['https://shop.com.evil.io/', 'https://evilshop.com/', 'http://shop.com/', 'https://shop.com@evil.io/', 'https://evil.io/?u=shop.com', 'https://sh\u043Ep.com/', 'javascript:alert(1)', 'nope'].forEach(bad);
});

test('low risk goes first, high risk is kept apart', () => {
  const mk = (id, risk) => ({ id, risk, approved: true, state: 'todo', recipe: null });
  assert.deepEqual(cm.pickNext({ items: [mk('h', 'high'), mk('m', 'medium'), mk('l', 'low')] }, new Map(), 9).map((i) => i.id), ['l', 'm']);
});

test('parallel agents never claim the same account', async () => {
  const { home, run } = started();
  run('add', Array.from({ length: 20 }, (_, i) => `site${i}-example.com`).join(','));
  run('approve', '--risk', 'medium');
  const env = { ...process.env, CHANGE_MAIL_HOME: home };
  const outs = await Promise.all(Array.from({ length: 10 }, () => promisify(execFile)(process.execPath, [BIN, 'next', '--count', '2', '--json'], { env })));
  const ids = outs.flatMap((o) => JSON.parse(o.stdout).map((i) => i.id));
  assert.equal(ids.length, 20);
  assert.equal(new Set(ids).size, 20);
});

test('init never destroys a ledger', () => {
  const { home, run } = started();
  assert.equal(run('init', '--old', 'a@b.co', '--new', 'c@d.co').ok, false);
  assert.ok(run('init', '--old', 'a@b.co', '--new', 'c@d.co', '--force').ok);
  assert.equal(fs.readdirSync(home).filter((f) => /^ledger\.\d+\.json$/.test(f)).length, 1);
});
