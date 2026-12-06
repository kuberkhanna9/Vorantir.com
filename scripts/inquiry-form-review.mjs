import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const errors = [];
  const requests = [];
  page.on('pageerror', error => errors.push(error.message));
  let outcome = 'failure';
  let finish;
  await page.route('**/api/inquiry', async route => {
    requests.push(route.request().postDataJSON());
    if (outcome === 'pending') await new Promise(resolve => { finish = resolve; });
    if (outcome === 'network') return route.abort('failed');
    await route.fulfill({ status: outcome === 'failure' ? 502 : 200, contentType: 'application/json',
      body: JSON.stringify(outcome === 'failure'
        ? { ok: false, error: 'We couldn’t submit your inquiry. Please retry.' } : { ok: true }) });
  });
  await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
  const form = page.locator('#inquiryForm');
  const button = page.locator('#submitBtn');
  await button.click();
  assert.equal(requests.length, 0, 'Required fields prevent submission');
  await page.locator('#fullName').fill('Preview Tester');
  await page.locator('#email').fill('tester@example.com');
  await page.locator('#organisation').fill('<script>Test organisation</script>');
  await page.locator('#domain').fill('invalid');
  await button.click();
  assert.equal(requests.length, 0, 'Invalid domains prevent submission');
  await page.locator('#domain').fill('https://example.com');
  await page.locator('#scope').fill('A sample investigation for testing.');
  await button.click();
  await page.locator('#formStatus[data-state="error"]').waitFor();
  assert.equal(await page.locator('#email').inputValue(), 'tester@example.com', 'Failure preserves data');
  const failedId = requests[0].submissionId;
  assert.match(failedId, /^[0-9a-f-]{36}$/);
  outcome = 'pending';
  await button.click();
  await page.waitForFunction(() => document.querySelector('#submitBtn').disabled);
  assert.equal(await form.getAttribute('aria-busy'), 'true');
  await form.evaluate(element => element.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  await page.waitForTimeout(100);
  assert.equal(requests.length, 2, 'Pending submissions cannot duplicate');
  assert.equal(requests[1].submissionId, failedId, 'Retries use the same idempotency ID');
  outcome = 'success';
  finish();
  await page.locator('#formStatus[data-state="success"]').waitFor();
  assert.match(await page.locator('#formStatus').textContent(), /has been submitted/);
  assert.equal(await page.locator('#formStatus script').count(), 0);
  assert.equal(await page.locator('#email').inputValue(), '', 'Successful submission resets unchanged fields');
  assert.equal(await button.isEnabled(), true);
  assert.equal(await form.getAttribute('aria-busy'), null);
  assert.deepEqual(errors, []);
  console.log('Form browser checks passed: validation, pending state, failure recovery, safe retries, and confirmed success. All delivery was mocked.');
} finally {
  await browser.close();
}
