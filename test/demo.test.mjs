import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createDemo, NEW, OLD } from '../demo/server.mjs';

test('demo services change email the way their recipes say', async (t) => {
  const demo = createDemo();
  const port = await demo.listen(0);
  t.after(() => demo.server.close());
  const call = (sub, path, form) => new Promise((ok, no) => {
    const r = http.request({ host: '127.0.0.1', port, path, method: form ? 'POST' : 'GET', headers: { host: `${sub}.localhost:${port}`, 'content-type': 'application/x-www-form-urlencoded' } }, async (res) => {
      let b = ''; for await (const c of res) b += c; ok({ status: res.statusCode, body: b });
    });
    r.on('error', no); r.end(form ? new URLSearchParams(form).toString() : undefined);
  });
  const state = async () => JSON.parse((await call('x', '/state.json')).body);
  for (const s of ['forum', 'shop', 'news', 'bank', 'retro']) await call(s, '/settings', { email: NEW });
  assert.deepEqual(await state(), { forum: OLD, shop: OLD, news: NEW, bank: OLD, retro: OLD });
  assert.equal((await call('shop', '/confirm', { code: 'wrong' })).status, 400);
  const inbox = (await call('mail', '/')).body;
  assert.match(inbox, /URGENT/);
  for (const [, id] of inbox.matchAll(/\?id=(\d+)/g)) {
    const { body } = await call('mail', `/?id=${id}`);
    const link = /href="http:\/\/(forum|bank)\.[^/]+(\/confirm[^"]+)/.exec(body), code = /<b>(\d{6})<\/b>/.exec(body);
    if (link) await call(link[1], link[2]);
    if (code) await call('shop', '/confirm', { code: code[1] });
  }
  assert.deepEqual(await state(), { forum: NEW, shop: NEW, news: NEW, bank: NEW, retro: OLD });
});
