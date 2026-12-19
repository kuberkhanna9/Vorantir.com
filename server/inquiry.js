import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';

const MAX_BYTES = 24000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

const interests = {
  Platform: 'SaaS Platform',
  Service: 'Managed Service',
  PlatformService: 'Combined',
  Other: 'Specific Inquiry',
};

const fail = (status, error, headers = {}) =>
  Response.json(
    { ok: false, error },
    {
      status,
      headers: { 'Cache-Control': 'no-store', ...headers },
    }
  );

class InputError extends Error {}

function text(value, label, maximum, required = true) {
  if (typeof value !== 'string' || value.trim().length > maximum || (required && !value.trim())) {
    throw new InputError(`Please check the ${label} field.`);
  }
  const cleaned = value.trim();
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(cleaned)) {
    throw new InputError(`Please check the ${label} field.`);
  }
  return cleaned;
}

function optionalAttr(value, max = 250) {
  if (typeof value !== 'string') return '';
  const cleaned = value.trim().replace(/[\r\n\u0000-\u001f\u007f]/g, '').slice(0, max);
  return cleaned;
}

function getClientIp(request) {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  const realIp = request.headers.get('x-real-ip');
  return realIp ? realIp.trim() : null;
}

function checkRateLimit(ip, now = Date.now()) {
  if (!ip) return { allowed: true };
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - timestamps[0])) / 1000));
    rateBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  if (rateBuckets.size > 1000) {
    for (const [key, list] of rateBuckets.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) rateBuckets.delete(key);
    }
  }
  return { allowed: true };
}

export function validateInquiry(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new InputError('Please check the form and try again.');
  }
  if (body.website !== undefined && body.website !== '') {
    throw new InputError('Unable to submit this inquiry. Please email hello@vorantir.com.');
  }
  const fullName = text(body.fullName, 'full name', 120);
  const email = text(body.email, 'email', 254);
  const organisation = text(body.organisation, 'organisation', 200);
  const suppliedDomain = text(body.domain, 'company domain', 300);
  const scope = text(body.scope ?? '', 'investigation scope', 5000, false);

  if (/[\r\n]/.test(fullName + email + organisation) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new InputError('Enter a valid name, organisation and email address.');
  }
  if (typeof body.interestArea !== 'string' || !Object.hasOwn(interests, body.interestArea)) {
    throw new InputError('Please select an area of interest.');
  }
  if (
    typeof body.submissionId !== 'string' ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.submissionId)
  ) {
    throw new InputError('Please refresh the page and try again.');
  }

  let domain;
  try {
    const url = new URL(/^https?:\/\//i.test(suppliedDomain) ? suppliedDomain : `https://${suppliedDomain}`);
    domain = url.hostname.toLowerCase();
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      url.username ||
      url.password ||
      domain.length > 253 ||
      !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain)
    ) {
      throw new Error();
    }
  } catch {
    throw new InputError('Enter a valid company domain, such as company.com.');
  }

  const rawAttr = body.attribution && typeof body.attribution === 'object' && !Array.isArray(body.attribution)
    ? body.attribution
    : {};
  const attribution = {
    utm_source: optionalAttr(rawAttr.utm_source, 120),
    utm_medium: optionalAttr(rawAttr.utm_medium, 120),
    utm_campaign: optionalAttr(rawAttr.utm_campaign, 160),
    utm_content: optionalAttr(rawAttr.utm_content, 160),
    utm_term: optionalAttr(rawAttr.utm_term, 160),
    landing_page: optionalAttr(rawAttr.landing_page, 300),
    referrer: optionalAttr(rawAttr.referrer, 300),
  };

  const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';

  return {
    fullName,
    email,
    organisation,
    domain,
    interest: interests[body.interestArea],
    scope,
    submissionId: body.submissionId,
    attribution,
    turnstileToken,
  };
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
    if (size > MAX_BYTES) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new InputError('Please check the form and try again.');
  }
}

async function verifyTurnstile(token, secret, ip, fetchImpl) {
  if (!secret) return true;
  if (!token) return false;
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip) form.set('remoteip', ip);
    const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json().catch(() => null);
    return Boolean(res.ok && data?.success === true);
  } catch {
    return false;
  }
}

async function persistToSupabase(inquiry, submittedAt, env, fetchImpl) {
  const url = env.SUPABASE_URL?.replace(/\/+$/, '');
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { configured: false, ok: true };

  const record = {
    submission_id: inquiry.submissionId,
    full_name: inquiry.fullName,
    email: inquiry.email,
    organisation: inquiry.organisation,
    domain: inquiry.domain,
    interest_area: inquiry.interest,
    scope: inquiry.scope || '',
    status: 'new',
    utm_source: inquiry.attribution.utm_source || null,
    utm_medium: inquiry.attribution.utm_medium || null,
    utm_campaign: inquiry.attribution.utm_campaign || null,
    utm_content: inquiry.attribution.utm_content || null,
    utm_term: inquiry.attribution.utm_term || null,
    landing_page: inquiry.attribution.landing_page || null,
    referrer: inquiry.attribution.referrer || null,
    created_at: submittedAt,
  };

  try {
    const res = await fetchImpl(`${url}/rest/v1/inquiries?on_conflict=submission_id`, {
      method: 'POST',
      headers: {
        apikey: key,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      const rawText = await res.text().catch(() => '');
      let errBody = null;
      try {
        errBody = rawText ? JSON.parse(rawText) : null;
      } catch {
        errBody = null;
      }
      console.error('Supabase inquiry insert failed:', {
        status: res.status,
        code: errBody?.code ?? null,
        message: errBody?.message ?? (rawText ? rawText.slice(0, 300) : null),
        details: errBody?.details ?? null,
        hint: errBody?.hint ?? null,
      });
    }
    return { configured: true, ok: res.ok };
  } catch (error) {
    console.error('Supabase inquiry insert threw exception:', {
      name: error instanceof Error ? error.name : 'UnknownError',
      message: error instanceof Error ? error.message : String(error),
    });
    return { configured: true, ok: false };
  }
}

/** Only the server controls delivery; visitors cannot supply recipients or senders. */
export async function handleInquiry(request, env = process.env, fetchImpl = fetch) {
  if (request.method !== 'POST') return fail(405, 'Use the inquiry form to submit a request.', { Allow: 'POST' });
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return fail(415, 'Submit the inquiry using the website form.');
  }
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return fail(403, 'Please submit your inquiry from this website.');
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return fail(429, 'Too many inquiry attempts. Please wait a few minutes or email hello@vorantir.com.', {
      'Retry-After': String(rate.retryAfterSec),
    });
  }

  let inquiry;
  try {
    const body = await readBody(request);
    if (body === undefined) return fail(413, 'Your inquiry is too long. Please shorten the investigation scope.');
    inquiry = validateInquiry(body);
  } catch (error) {
    if (error instanceof InputError) return fail(400, error.message);
    return fail(400, 'We couldn’t read your inquiry. Please try again.');
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const verified = await verifyTurnstile(inquiry.turnstileToken, env.TURNSTILE_SECRET_KEY, clientIp, fetchImpl);
    if (!verified) {
      return fail(400, 'Verification challenge failed. Please refresh and try again.');
    }
  }

  const from = env.INQUIRY_FROM_EMAIL;
  const toInbox = env.INQUIRY_TO_EMAIL || 'hello@vorantir.com';
  if (!env.RESEND_API_KEY || !from) {
    return fail(
      503,
      'Online inquiries are temporarily unavailable. Please email hello@vorantir.com; your details have been kept here.'
    );
  }

  const submittedAt = new Date().toISOString();

  // Persist to Supabase if configured before reporting success
  const dbResult = await persistToSupabase(inquiry, submittedAt, env, fetchImpl);
  if (!dbResult.ok) {
    return fail(502, 'We couldn’t record your inquiry. Please retry or email hello@vorantir.com.');
  }

  const attrLines = Object.entries(inquiry.attribution)
    .filter(([, val]) => Boolean(val))
    .map(([key, val]) => `${key}: ${val}`);

  const message = [
    'New Vorantir Intelligence inquiry',
    '',
    `Submitted (UTC): ${submittedAt}`,
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Organisation: ${inquiry.organisation}`,
    `Company domain: ${inquiry.domain}`,
    `Area of interest: ${inquiry.interest}`,
    '',
    'Investigation scope:',
    inquiry.scope || 'Not specified',
    '',
    ...(attrLines.length > 0 ? ['Attribution:', ...attrLines, ''] : []),
    `Submission reference: ${inquiry.submissionId}`,
  ].join('\n');

  const hash = createHash('sha256')
    .update(
      JSON.stringify({
        fullName: inquiry.fullName,
        email: inquiry.email,
        organisation: inquiry.organisation,
        domain: inquiry.domain,
        interest: inquiry.interest,
        scope: inquiry.scope,
        submissionId: inquiry.submissionId,
      })
    )
    .digest('hex');

  try {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `inquiry/${inquiry.submissionId}/${hash}`,
      },
      body: JSON.stringify({
        from,
        to: [toInbox],
        reply_to: inquiry.email,
        subject: `Website inquiry — ${inquiry.organisation}`,
        text: message,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || typeof result?.id !== 'string' || !result.id) {
      return fail(502, 'We couldn’t submit your inquiry. Please retry or email hello@vorantir.com.');
    }

    // Optional automated visitor acknowledgement (best-effort after primary delivery succeeds)
    if (env.INQUIRY_SEND_ACK === 'true') {
      const ackText = [
        `Hello ${inquiry.fullName},`,
        '',
        'Thank you for contacting Vorantir Intelligence.',
        'We have received your investigation inquiry and will review your details shortly.',
        '',
        `Organisation: ${inquiry.organisation}`,
        `Domain: ${inquiry.domain}`,
        `Area of interest: ${inquiry.interest}`,
        `Reference: ${inquiry.submissionId}`,
        '',
        'If you have additional context to share, simply reply to this email.',
        '',
        'Vorantir Intelligence',
        'https://vorantir.com',
      ].join('\n');

      await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `inquiry-ack/${inquiry.submissionId}/${hash}`,
        },
        body: JSON.stringify({
          from,
          to: [inquiry.email],
          reply_to: toInbox,
          subject: 'Vorantir Intelligence — Inquiry received',
          text: ackText,
        }),
        signal: AbortSignal.timeout(8000),
      }).catch(() => null);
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
        method: req.method,
        headers,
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
