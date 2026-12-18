import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../api/unlock.mjs';

const request = (method, body) => new Request('http://localhost/api/unlock', {
  method, ...(body === undefined ? {} : { body, headers: {'Content-Type':'application/json'} })
});

test('only POST is accepted', async () => {
  assert.equal((await app.fetch(request('GET'))).status, 405);
});
test('invalid and malformed codes never disclose letters', async () => {
  for (const body of ['{}', '{', '{"code":"wrong"}', '{"code":null}', '{"code":"AAAA-AAAA-AAAA-AAAA-AAAA"}']) {
    const res = await app.fetch(request('POST', body));
    assert.equal(res.status, 401);
    assert.equal(res.headers.get('Cache-Control'), 'no-store, max-age=0');
    assert.deepEqual(await res.json(), {error:'Incorrect code'});
  }
});
