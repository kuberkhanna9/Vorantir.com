import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';

const MAX_BYTES = 24000;
const interests = { Platform: 'SaaS Platform', Service: 'Managed Service', PlatformService: 'Combined', Other: 'Specific Inquiry' };
const fail = (status, error, headers = {}) => Response.json({ ok: false, error }, {
  status, headers: { 'Cache-Control': 'no-store', ...headers },
});
class InputError extends Error {}
function text(value, label, maximum, required = true) {
  if (typeof value !== 'string' || value.trim().length > maximum || (required && !value.trim())) {
    throw new InputError(`Please check the ${label} field.`);
  }
  const cleaned = value.trim();
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(cleaned)) throw new InputError(`Please check the ${label} field.`);
  return cleaned;
}
export function validateInquiry(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new InputError('Please check the form and try again.');
  if (body.website !== undefined && body.website !== '') throw new InputError('Unable to submit this inquiry. Please email hello@vorantir.com.');
  const fullName = text(body.fullName, 'full name', 120);
  const email = text(body.email, 'email', 254);
  const organisation = text(body.organisation, 'organisation', 200);
  const suppliedDomain = text(body.domain, 'company domain', 300);
  const scope = text(body.scope ?? '', 'investigation scope', 5000, false);
  if (/[\r\n]/.test(fullName + email + organisation) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new InputError('Enter a valid name, organisation and email address.');
  }
  if (typeof body.interestArea !== 'string' || !Object.hasOwn(interests, body.interestArea)) throw new InputError('Please select an area of interest.');
  if (typeof body.submissionId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.submissionId)) {
    throw new InputError('Please refresh the page and try again.');
  }
  let domain;
  try {
    const url = new URL(/^https?:\/\//i.test(suppliedDomain) ? suppliedDomain : `https://${suppliedDomain}`);
    domain = url.hostname.toLowerCase();
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || domain.length > 253 ||
        !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain)) throw new Error();
  } catch { throw new InputError('Enter a valid company domain, such as company.com.'); }
  return { fullName, email, organisation, domain, interest: interests[body.interestArea], scope, submissionId: body.submissionId };
}

async function readBody(request) {
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return undefined;
  if (!request.body) throw new InputError('Please complete the inquiry form.');
  const reader = request.body.getReader();
  let size = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) { await reader.cancel(); return undefined; }
    chunks.push(value);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new InputError('Please check the form and try again.'); }
}

/** Only the server controls delivery; visitors cannot supply recipients or senders. */
export async function handleInquiry(request, env = process.env, fetchEmail = fetch) {
  if (request.method !== 'POST') return fail(405, 'Use the inquiry form to submit a request.', { Allow: 'POST' });
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return fail(415, 'Submit the inquiry using the website form.');
  }
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return fail(403, 'Please submit your inquiry from this website.');
  let inquiry;
  try {
    const body = await readBody(request);
    if (body === undefined) return fail(413, 'Your inquiry is too long. Please shorten the investigation scope.');
    inquiry = validateInquiry(body);
  } catch (error) {
    if (error instanceof InputError) return fail(400, error.message);
    return fail(400, 'We couldn’t read your inquiry. Please try again.');
  }
  const from = env.INQUIRY_FROM_EMAIL;
  if (!env.RESEND_API_KEY || !from) {
    return fail(503, 'Online inquiries are temporarily unavailable. Please email hello@vorantir.com; your details have been kept here.');
  }
  const message = [
    'New Vorantir Intelligence inquiry', '',
    `Name: ${inquiry.fullName}`, `Email: ${inquiry.email}`, `Organisation: ${inquiry.organisation}`,
    `Company domain: ${inquiry.domain}`, `Area of interest: ${inquiry.interest}`, '',
    'Investigation scope:', inquiry.scope || 'Not specified', '', `Submission reference: ${inquiry.submissionId}`,
  ].join('\n');
  const hash = createHash('sha256').update(JSON.stringify(inquiry)).digest('hex');
  try {
    const response = await fetchEmail('https://api.resend.com/emails', {
      method: 'POST', headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json',
        'Idempotency-Key': `inquiry/${inquiry.submissionId}/${hash}`,
      },
      body: JSON.stringify({ from, to: ['hello@vorantir.com'], reply_to: inquiry.email,
        subject: `Website inquiry — ${inquiry.organisation}`, text: message }),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || typeof result?.id !== 'string' || !result.id) {
      return fail(502, 'We couldn’t submit your inquiry. Please retry or email hello@vorantir.com.');
    }
    return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return fail(502, 'We couldn’t confirm your submission. Please retry or email hello@vorantir.com.');
  }
}

/** Local development exercises the same handler as the Vercel function. */
export function inquiryMiddleware(env) {
  return async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/inquiry') return next();
    try {
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
      }
      const request = new Request(`http://${req.headers.host}${req.url}`, {
        method: req.method, headers,
        ...(!['GET', 'HEAD'].includes(req.method) ? { body: Readable.toWeb(req), duplex: 'half' } : {}),
      });
      const response = await handleInquiry(request, env);
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch {
      res.writeHead(500, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ ok: false, error: 'Unable to submit your inquiry. Please try again.' }));
    }
  };
}
