const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const ts = require('typescript');

function compile(file, context) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, { ...context, exports, module: { exports } });
  return exports;
}
function setup({ token = 'test-token', upstreamStatus = 200 } = {}) {
  const calls = [];
  const config = compile('src/lib/meta-config.ts', {});
  const { handleMetaEvents } = compile('src/lib/meta-capi.server.ts', {
    require: name => name === './meta-config' ? config : require(name),
    process: { env: { META_CAPI_ACCESS_TOKEN: token } },
    Request, Response, URL, TextEncoder, AbortSignal, crypto: crypto.webcrypto,
    console: { error() {} },
    fetch: async (url, options) => {
      calls.push({ url, headers: options.headers, body: JSON.parse(options.body) });
      return Response.json(upstreamStatus === 200
        ? { events_received: calls.at(-1).body.data.length }
        : { error: { code: 190, message: 'private upstream details' } }, { status: upstreamStatus });
    },
  });
  return { handleMetaEvents, calls };
}
function input() {
  return {
    events: [{ name: 'PageView', id: 'PageView.9d20c191-2651-4a16-8129-e46446a38839' }],
    pageUrl: 'https://www.psicopordentro.site/?email=must-not-forward@example.test',
    visitorId: '9d20c191-2651-4a16-8129-e46446a38839',
    fbp: 'fb.1.1792684800000.123456789',
    fbc: 'fb.1.1792684800000.RealClickIdFromTheBrowser',
  };
}
function request(body, origin = 'https://www.psicopordentro.site') {
  return new Request('https://www.psicopordentro.site/api/meta-events', {
    method: 'POST', headers: { origin, 'content-type': 'application/json', 'user-agent': 'QA Browser', 'x-forwarded-for': '203.0.113.10' },
    body: JSON.stringify(body),
  });
}

test('forwards one acknowledged event with unchanged matching IDs and hashed visitor identity', async () => {
  const { handleMetaEvents, calls } = setup();
  const body = input();
  const response = await handleMetaEvents(request(body));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, eventsReceived: 1 });
  const event = calls[0].body.data[0];
  assert.equal(event.event_id, body.events[0].id);
  assert.equal(event.event_source_url, 'https://www.psicopordentro.site/');
  assert.equal(event.user_data.fbp, body.fbp);
  assert.equal(event.user_data.fbc, body.fbc);
  assert.equal(event.user_data.client_ip_address, '203.0.113.10');
  assert.equal(event.user_data.client_user_agent, 'QA Browser');
  assert.equal(event.user_data.external_id[0], crypto.createHash('sha256').update(body.visitorId).digest('hex'));
  assert.equal(calls[0].headers.authorization, 'Bearer test-token');
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

test('rejects Purchase, InitiateCheckout and payment events from the browser', async () => {
  const { handleMetaEvents, calls } = setup();
  for (const name of ['Purchase', 'InitiateCheckout', 'AddPaymentInfo']) {
    const body = input(); body.events[0].name = name;
    assert.equal((await handleMetaEvents(request(body))).status, 400);
  }
  assert.equal(calls.length, 0);
});

test('rejects foreign origins, unknown personal fields and duplicate IDs without forwarding', async () => {
  const { handleMetaEvents, calls } = setup();
  assert.equal((await handleMetaEvents(request(input(), 'https://other.example'))).status, 403);
  assert.equal((await handleMetaEvents(request({ ...input(), cpf: 'not-accepted' }))).status, 400);
  const body = input(); body.events.push({ ...body.events[0] });
  assert.equal((await handleMetaEvents(request(body))).status, 400);
  assert.equal(calls.length, 0);
});

test('accepts only configured checkout IDs and never assigns a purchase value to a click', async () => {
  const { handleMetaEvents, calls } = setup();
  const body = input(); body.events[0] = { name: 'CheckoutClick', id: 'CheckoutClick.123456789', checkoutId: '9ccf98ec57105650' };
  assert.equal((await handleMetaEvents(request(body))).status, 200);
  assert.deepEqual(calls[0].body.data[0].custom_data, { checkout_id: '9ccf98ec57105650' });
  body.events[0].checkoutId = 'unknown';
  assert.equal((await handleMetaEvents(request(body))).status, 400);
});

test('does not invent click identifiers on direct visits', async () => {
  const { handleMetaEvents, calls } = setup();
  const body = input(); delete body.fbc;
  assert.equal((await handleMetaEvents(request(body))).status, 200);
  assert.equal('fbc' in calls[0].body.data[0].user_data, false);
});

test('missing configuration and upstream errors cannot masquerade as accepted events', async () => {
  const missing = setup({ token: '' });
  assert.equal((await missing.handleMetaEvents(request(input()))).status, 503);
  assert.equal(missing.calls.length, 0);
  const failed = setup({ upstreamStatus: 400 });
  const response = await failed.handleMetaEvents(request(input()));
  assert.equal(response.status, 502);
  assert.equal((await response.text()).includes('private upstream details'), false);
});

test('bounds request size and per-instance request rate', async () => {
  const { handleMetaEvents, calls } = setup();
  assert.equal((await handleMetaEvents(request({ text: 'x'.repeat(9000) }))).status, 413);
  for (let i = 0; i < 60; i++) assert.equal((await handleMetaEvents(request(input()))).status, 200);
  assert.equal((await handleMetaEvents(request(input()))).status, 429);
  assert.equal(calls.length, 60);
});
