import { getAttribution, trackEvent } from './analytics';

export function initializeInquiryForm() {
  const form = document.querySelector<HTMLFormElement>('#inquiryForm')!;
  const status = document.querySelector<HTMLElement>('#formStatus')!;
  const button = document.querySelector<HTMLButtonElement>('#submitBtn')!;
  const buttonLabel = button.querySelector('span')!;
  const domain = form.elements.namedItem('domain') as HTMLInputElement;
  let pending = false;
  let submissionId = '';
  let previousPayload = '';
  let formStarted = false;

  const markFormStarted = () => {
    if (formStarted) return;
    formStarted = true;
    trackEvent('form_start', { form_id: 'inquiryForm' });
  };
  form.addEventListener('focusin', markFormStarted, { once: true });

  const showStatus = (message: string, failed = false) => {
    status.textContent = message;
    status.dataset.state = failed ? 'error' : 'success';
    status.classList.remove('hidden');
    status.setAttribute('tabindex', '-1');
    status.focus({ preventScroll: true });
  };
  domain.addEventListener('input', () => domain.setCustomValidity(''));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    const data = new FormData(form);
    const payload = Object.fromEntries(['fullName', 'email', 'organisation', 'domain', 'interestArea', 'scope', 'website']
      .map(key => [key, String(data.get(key) || '').trim()]));
    try {
      const url = new URL(/^https?:\/\//i.test(payload.domain) ? payload.domain : `https://${payload.domain}`);
      if (!url.hostname.includes('.') || url.username || url.password || !['http:', 'https:'].includes(url.protocol)) throw new Error();
    } catch {
      domain.setCustomValidity('Enter a company domain such as company.com or https://company.com.');
      domain.reportValidity();
      return;
    }
    const fingerprint = JSON.stringify(payload);
    if (fingerprint !== previousPayload) {
      previousPayload = fingerprint;
      submissionId = crypto.randomUUID();
    }
    trackEvent('form_submit', { form_id: 'inquiryForm', interest_area: payload.interestArea });
    pending = true;
    button.disabled = true;
    buttonLabel.textContent = 'SENDING YOUR INQUIRY…';
    form.setAttribute('aria-busy', 'true');
    status.classList.add('hidden');
    // Keep fields editable, but take a single immutable snapshot for this request.
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, submissionId, attribution: getAttribution() }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        const message = result?.error;
        throw new Error(typeof message === 'string' ? message : 'We couldn’t submit your inquiry. Please try again or email hello@vorantir.com.');
      }
      // Only fire confirmed lead conversion after backend confirms storage/delivery
      trackEvent('generate_lead', { form_id: 'inquiryForm', interest_area: payload.interestArea });
      showStatus('Your inquiry has been submitted. Thank you — our team will reply to the email address you provided.');
      // Do not erase anything the visitor changed while the request was in flight.
      const current = new FormData(form);
      if (Object.keys(payload).every(key => String(current.get(key) || '').trim() === payload[key])) form.reset();
      previousPayload = '';
      submissionId = '';
    } catch (error) {
      const message = error instanceof Error && error.name !== 'TimeoutError' && error.name !== 'TypeError'
        ? error.message
        : 'We couldn’t confirm your submission. Your details are still here; please retry or email hello@vorantir.com.';
      showStatus(message, true);
    } finally {
      pending = false;
      button.disabled = false;
      buttonLabel.textContent = 'REQUEST AN INVESTIGATION';
      form.removeAttribute('aria-busy');
    }
  });
}
