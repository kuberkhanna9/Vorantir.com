import test from 'node:test';
import assert from 'node:assert/strict';
import { handleInquiry } from '../server/inquiry.js';
import endpoint from '../api/inquiry.js';

const env = { RESEND_API_KEY: 'test-placeholder-not-a-real-key', INQUIRY_FROM_EMAIL: 'Vorantir <hello@vorantir.com>' };
const payload = {
  fullName: 'Preview Tester', email: 'tester@example.com', organisation: 'Example organisation',
  domain: 'https://WWW.EXAMPLE.COM/about', interestArea: 'Service', scope: 'Please inspect our citations.',
  website: '', submissionId: '12345678-1234-4123-8123-123456789abc',
};
const request = (body = payload, headers = {}) => new Request('https://vorantir.com/api/inquiry', {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://vorantir.com', ...headers },
  body: JSON.stringify(body),
});
const unexpectedDelivery = () => { throw new Error('Delivery must not be attempted for this request.'); };

test('sends the approved fields to hello with a fixed sender and visitor Reply-To', async () => {
  const calls = [];
  const deliver = async (url, options) => {
    calls.push({ url, ...options });
    return Response.json({ id: 'mock-message-id' });
  };
  const body = { ...payload, organisation: '<script>Example</script>', to: 'attacker@example.com', from: 'attacker@example.com' };
  const response = await handleInquiry(request(body), env, deliver);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  const email = JSON.parse(calls[0].body);
  assert.deepEqual(email.to, ['hello@vorantir.com']);
  assert.equal(email.from, env.INQUIRY_FROM_EMAIL);
  assert.equal(email.reply_to, payload.email);
  assert.match(email.text, /Company domain: www.example.com/);
  assert.match(email.text, /Area of interest: Managed Service/);
  assert.match(email.text, /Please inspect our citations/);
  assert.equal(email.html, undefined);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
});

test('identical retries use the same provider idempotency key', async () => {
  const keys = [];
  const deliver = async (_url, options) => {
    keys.push(options.headers['Idempotency-Key']);
    return Response.json({ id: 'mock' });
  };
  await handleInquiry(request(), env, deliver);
  await handleInquiry(request(), env, deliver);
  assert.equal(keys[0], keys[1]);
  assert(keys[0].length <= 256);
});

test('missing configuration returns unavailable without pretending to send', async () => {
  const response = await handleInquiry(request(), {}, unexpectedDelivery);
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
});

test('malformed fields, honeypots, injection and invalid domains do not send', async () => {
  for (const changes of [
    { fullName: '   ' }, { email: 'invalid' }, { organisation: 'a'.repeat(201) },
    { domain: 'https://user:password@example.com' }, { domain: 'invalid' }, { domain: 'https://127.0.0.1' },
    { email: 'tester@example.com\r\nBcc:another@example.com' }, { interestArea: '__proto__' },
    { website: 'bot-content' }, { scope: 'x'.repeat(5001) }, { submissionId: 'invalid' },
  ]) {
    const response = await handleInquiry(request({ ...payload, ...changes }), env, unexpectedDelivery);
    assert.equal(response.status, 400, JSON.stringify(changes).slice(0, 150));
  }
  assert.equal((await handleInquiry(request(null), env, unexpectedDelivery)).status, 400);
});

test('method, content type, origin, invalid JSON and payload size are checked', async () => {
  const get = await endpoint.fetch(new Request('https://vorantir.com/api/inquiry'));
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('Allow'), 'POST');
  assert.equal((await handleInquiry(request(payload, { 'Content-Type': 'text/plain' }), env, unexpectedDelivery)).status, 415);
  assert.equal((await handleInquiry(request(payload, { Origin: 'https://other.example' }), env, unexpectedDelivery)).status, 403);
  const malformed = new Request('https://vorantir.com/api/inquiry', { method:'POST', headers:{'Content-Type':'application/json'},body:'{' });
  assert.equal((await handleInquiry(malformed, env, unexpectedDelivery)).status, 400);
  assert.equal((await handleInquiry(request({ ...payload, scope:'x'.repeat(25000) }), env, unexpectedDelivery)).status, 413);
});

test('provider rejection, malformed success and network failure never return success', async () => {
  for (const deliver of [
    async () => Response.json({ message:'provider secret details' }, { status:403 }),
    async () => Response.json({}),
    async () => { throw new Error('private network details'); },
  ]) {
    const response = await handleInquiry(request(), env, deliver);
    assert.equal(response.status, 502);
    const result = await response.text();
    assert(!result.includes('private') && !result.includes('secret'));
  }
});
