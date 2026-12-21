import test from 'node:test';
import assert from 'node:assert/strict';
import { handleInquiry } from '../server/inquiry.js';
import {
  buildCustomerAcknowledgementEmail,
  buildInternalInquiryEmail,
  escapeHtml,
} from '../server/email-templates.js';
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
  assert.equal(email.subject, 'New Intelligence Inquiry — <script>Example</script>');
  assert.match(email.text, /Company domain: www.example.com/);
  assert.match(email.text, /Area of interest: Managed Service/);
  assert.match(email.text, /Please inspect our citations/);
  assert.equal(typeof email.html, 'string');
  assert(!email.html.includes('<script>Example</script>'));
  assert(email.html.includes('&lt;script&gt;Example&lt;/script&gt;'));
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

test('persists inquiry to Supabase with UTM attribution and sends ack when enabled', async () => {
  const calls = [];
  const deliver = async (url, options) => {
    calls.push({ url, ...options });
    if (url.includes('/rest/v1/inquiries')) return new Response('', { status: 201 });
    return Response.json({ id: 'mock-message-id' });
  };
  const fullEnv = {
    ...env,
    SUPABASE_URL: 'https://example.supabase.co',
    SUPABASE_SERVICE_ROLE_KEY: 'service-role-key',
    INQUIRY_SEND_ACK: 'true',
  };
  const attributedPayload = {
    ...payload,
    attribution: { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'global_ai_search' },
  };
  const response = await handleInquiry(request(attributedPayload), fullEnv, deliver);
  assert.equal(response.status, 200);
  assert.equal(calls.length, 3);
  assert.equal(calls[0].url, 'https://example.supabase.co/rest/v1/inquiries?on_conflict=submission_id');
  const dbRecord = JSON.parse(calls[0].body);
  assert.equal(dbRecord.utm_source, 'google');
  assert.equal(dbRecord.utm_campaign, 'global_ai_search');
  assert.equal(dbRecord.status, 'new');
  const ackEmail = JSON.parse(calls[2].body);
  assert.deepEqual(ackEmail.to, [payload.email]);
});

test('Supabase failure aborts inquiry before email delivery', async () => {
  const deliver = async (url) => {
    if (url.includes('/rest/v1/inquiries')) return new Response('db error', { status: 500 });
    throw new Error('Should not send email if DB fails');
  };
  const fullEnv = {
    ...env,
    SUPABASE_URL: 'https://example.supabase.co',
    SUPABASE_SERVICE_ROLE_KEY: 'service-role-key',
  };
  const response = await handleInquiry(request(), fullEnv, deliver);
  assert.equal(response.status, 502);
});

test('rate limits repeated requests from the same IP address', async () => {
  const deliver = async () => Response.json({ id: 'mock' });
  for (let i = 0; i < 5; i++) {
    const res = await handleInquiry(request(payload, { 'x-forwarded-for': '203.0.113.42' }), env, deliver);
    assert.equal(res.status, 200);
  }
  const blocked = await handleInquiry(request(payload, { 'x-forwarded-for': '203.0.113.42' }), env, deliver);
  assert.equal(blocked.status, 429);
  assert(blocked.headers.get('Retry-After'));
});

test('escapeHtml escapes special HTML characters', () => {
  assert.equal(
    escapeHtml(`<script attr="x" single='y'>&</script>`),
    '&lt;script attr=&quot;x&quot; single=&#39;y&#39;&gt;&amp;&lt;/script&gt;'
  );
});

test('buildInternalInquiryEmail renders branded HTML and escapes user input', () => {
  const xssInquiry = {
    fullName: 'Alice <img src=x onerror=alert(1)>',
    email: 'alice@example.com',
    organisation: 'Acme & "Co"',
    domain: 'acme.com',
    interest: 'Combined',
    scope: 'Line 1\n<b>Bold</b>',
    submissionId: '12345678-1234-4123-8123-123456789abc',
    attribution: {
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'q4_launch<script>',
      landing_page: '/?utm_source=google',
    },
  };
  const { subject, html, text } = buildInternalInquiryEmail(xssInquiry, '2026-12-19T18:55:00.000Z');
  assert.equal(subject, 'New Intelligence Inquiry — Acme & "Co"');
  assert(html.includes('https://vorantir.com/images/logo.svg'));
  assert(html.includes('https://vorantir.com/images/logo.png'));
  assert(html.includes('NEW BUSINESS INQUIRY'));
  assert(html.includes('An organisation has requested an investigation.'));
  assert(html.includes('mailto:alice%40example.com'));
  assert(html.includes('Alice &lt;img src=x onerror=alert(1)&gt;'));
  assert(html.includes('Acme &amp; &quot;Co&quot;'));
  assert(html.includes('Line 1<br />&lt;b&gt;Bold&lt;/b&gt;'));
  assert(html.includes('q4_launch&lt;script&gt;'));
  assert(!html.includes('<img src=x'));
  assert(!html.includes('q4_launch<script>'));
  assert(text.includes('utm_source: google'));
});

test('buildCustomerAcknowledgementEmail renders branded HTML, escapes input, and omits internal attribution', () => {
  const inquiry = {
    fullName: 'Bob <script>alert(1)</script>',
    email: 'bob@example.com',
    organisation: 'Beta & Sons',
    domain: 'beta.example',
    interest: 'SaaS Platform',
    scope: 'Internal scope note',
    submissionId: '12345678-1234-4123-8123-123456789abc',
    attribution: {
      utm_source: 'meta_secret_campaign',
      utm_campaign: 'internal_retargeting',
    },
  };
  const { subject, html, text } = buildCustomerAcknowledgementEmail(inquiry);
  assert.equal(subject, 'Your Inquiry Has Been Received — Vorantir Intelligence');
  assert(html.includes('https://vorantir.com/images/logo.svg'));
  assert(html.includes('https://vorantir.com/images/logo.png'));
  assert(html.includes('The investigation begins with evidence.'));
  assert(html.includes('Every investigation begins with a question. Our team will review your submission and determine the appropriate next steps.'));
  assert(html.includes('https://vorantir.com'));
  assert(html.includes('Bob &lt;script&gt;alert(1)&lt;/script&gt;'));
  assert(html.includes('Beta &amp; Sons'));
  assert(!html.includes('<script>alert(1)</script>'));
  assert(!html.includes('meta_secret_campaign'));
  assert(!text.includes('meta_secret_campaign'));
  assert(text.includes('Every investigation begins with a question.'));
});

test('customer acknowledgement failure does not fail the inquiry submission', async () => {
  let emailCount = 0;
  const deliver = async () => {
    emailCount += 1;
    if (emailCount === 1) return Response.json({ id: 'internal-ok' });
    return Response.json({ message: 'ack failed' }, { status: 500 });
  };
  const response = await handleInquiry(request(), { ...env, INQUIRY_SEND_ACK: 'true' }, deliver);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(emailCount, 2);
});
