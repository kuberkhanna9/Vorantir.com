import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { transformSync } from 'esbuild';

function createStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };
}

function createFakeDom() {
  const elementsById = new Map();
  const appendedScripts = [];

  function makeElement(tag, id = '') {
    const listeners = new Map();
    const classes = new Set();
    const el = {
      tagName: tag.toUpperCase(),
      id,
      checked: false,
      src: '',
      async: false,
      name: '',
      content: '',
      dataset: {},
      classList: {
        add: (...c) => c.forEach((x) => classes.add(x)),
        remove: (...c) => c.forEach((x) => classes.delete(x)),
        toggle: (c, force) => {
          if (force === undefined) classes.has(c) ? classes.delete(c) : classes.add(c);
          else if (force) classes.add(c);
          else classes.delete(c);
        },
        contains: (c) => classes.has(c),
      },
      addEventListener: (type, fn) => {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
      click: () => {
        for (const fn of listeners.get('click') || []) fn();
      },
      appendChild: (child) => {
        if (child.id) elementsById.set(child.id, child);
        if (child.tagName === 'SCRIPT') appendedScripts.push(child);
        return child;
      },
      set innerHTML(html) {
        // Register consent banner IDs when secondary page injects the banner
        if (html.includes('id="vorantirConsentBanner"')) {
          const banner = makeElement('aside', 'vorantirConsentBanner');
          banner.classList.add('hidden');
          elementsById.set('vorantirConsentBanner', banner);
          for (const subId of [
            'consentAcceptAll',
            'consentRejectAll',
            'consentSaveCustom',
            'consentCustomizeBtn',
            'consentDetailsPanel',
            'consentAnalytics',
            'consentMarketing',
          ]) {
            const sub = makeElement(subId.includes('Analytics') || subId.includes('Marketing') ? 'input' : 'button', subId);
            if (subId === 'consentDetailsPanel') sub.classList.add('hidden');
            elementsById.set(subId, sub);
          }
          this._firstChild = banner;
        }
      },
      get firstElementChild() {
        return this._firstChild || null;
      },
    };
    if (id) elementsById.set(id, el);
    return el;
  }

  const head = makeElement('head');
  const body = makeElement('body');
  const document = {
    head,
    body,
    referrer: 'https://www.google.com/',
    getElementById: (id) => elementsById.get(id) || null,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: (tag) => makeElement(tag),
  };

  return { document, elementsById, appendedScripts };
}

async function loadAnalyticsModule({ search = '', pathname = '/', referrer = 'https://www.google.com/', gtmId = 'GTM-TEST123' } = {}) {
  const source = await readFile(new URL('../src/analytics.ts', import.meta.url), 'utf8');
  const { code } = transformSync(source, {
    loader: 'ts',
    format: 'esm',
    define: {
      'import.meta.env': JSON.stringify({
        VITE_GTM_ID: gtmId,
        VITE_GA4_MEASUREMENT_ID: '',
        VITE_GOOGLE_ADS_ID: '',
        VITE_GOOGLE_ADS_CONVERSION_LABEL: '',
        VITE_META_PIXEL_ID: '',
        VITE_CLARITY_PROJECT_ID: '',
        VITE_GSC_VERIFICATION: '',
      }),
    },
  });

  const { document, elementsById, appendedScripts } = createFakeDom();
  document.referrer = referrer;

  const localStorage = createStorage();
  const sessionStorage = createStorage();
  const window = {
    location: { search, pathname },
    dataLayer: undefined,
  };

  globalThis.window = window;
  globalThis.document = document;
  globalThis.localStorage = localStorage;
  globalThis.sessionStorage = sessionStorage;

  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  const mod = await import(dataUrl);
  return { mod, window, document, localStorage, sessionStorage, elementsById, appendedScripts };
}

test('sets Consent Mode v2 defaults to denied before scripts load, uses native arguments, and does not emit update event on initial load', async () => {
  const { mod, window, appendedScripts } = await loadAnalyticsModule();
  mod.initAnalytics();

  assert.equal(appendedScripts.length, 0, 'GTM must not load before consent');
  assert.equal(window.dataLayer.length, 1, 'Only default consent entry should be pushed on initial load');

  const defaultEntry = window.dataLayer[0];
  assert.equal(Object.prototype.toString.call(defaultEntry), '[object Arguments]', 'gtag must push native Arguments object');
  assert.equal(defaultEntry[0], 'consent');
  assert.equal(defaultEntry[1], 'default');
  assert.deepEqual(defaultEntry[2], {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });
});

test('emits consent update with native arguments, emits vorantir_consent_update, and loads GTM only once', async () => {
  const { mod, window, elementsById, appendedScripts } = await loadAnalyticsModule();
  mod.initAnalytics();

  const acceptBtn = elementsById.get('consentAcceptAll');
  acceptBtn.click();

  const updateArgs = window.dataLayer.find(
    (item) => Object.prototype.toString.call(item) === '[object Arguments]' && item[0] === 'consent' && item[1] === 'update'
  );
  assert(updateArgs, 'Consent update arguments must be pushed');
  assert.equal(updateArgs[2].analytics_storage, 'granted');
  assert.equal(updateArgs[2].ad_storage, 'granted');

  const customEvent = window.dataLayer.find((item) => item && item.event === 'vorantir_consent_update');
  assert.deepEqual(customEvent, {
    event: 'vorantir_consent_update',
    consent_analytics: true,
    consent_marketing: true,
  });

  const gtmScripts = appendedScripts.filter((s) => s.src.includes('googletagmanager.com/gtm.js?id=GTM-TEST123'));
  assert.equal(gtmScripts.length, 1, 'GTM script must load once after consent');

  // Triggering preferences again must not duplicate GTM script or gtm.js start event
  elementsById.get('consentSaveCustom').click();
  assert.equal(appendedScripts.filter((s) => s.id === 'vorantir-gtm-script').length, 1);
  assert.equal(window.dataLayer.filter((item) => item && item.event === 'gtm.js').length, 1);
});

test('captureAttribution updates UTMs mid-session while preserving first-touch landing_page, referrer, and existing UTMs', async () => {
  const { mod, window, sessionStorage } = await loadAnalyticsModule({
    search: '?utm_source=linkedin&utm_campaign=initial',
    pathname: '/insights/',
    referrer: 'https://linkedin.com/',
  });

  const first = mod.captureAttribution();
  assert.equal(first.utm_source, 'linkedin');
  assert.equal(first.utm_campaign, 'initial');
  assert.equal(first.landing_page, '/insights/?utm_source=linkedin&utm_campaign=initial');
  assert.equal(first.referrer, 'https://linkedin.com/');

  // Mid-session arrival with new utm_source and utm_medium, but no utm_campaign
  window.location.search = '?utm_source=google&utm_medium=cpc';
  window.location.pathname = '/';
  const updated = mod.captureAttribution();

  assert.equal(updated.utm_source, 'google', 'New utm_source must update');
  assert.equal(updated.utm_medium, 'cpc', 'New utm_medium must update');
  assert.equal(updated.utm_campaign, 'initial', 'Existing utm_campaign must be preserved when absent in new URL');
  assert.equal(updated.landing_page, '/insights/?utm_source=linkedin&utm_campaign=initial', 'First-touch landing_page must be preserved');
  assert.equal(updated.referrer, 'https://linkedin.com/', 'First-touch referrer must be preserved');

  // Subsequent navigation with no UTMs must not erase valid attribution
  window.location.search = '';
  const persisted = mod.captureAttribution();
  assert.deepEqual(persisted, JSON.parse(sessionStorage.getItem('vorantir_attribution_v1')));
});

test('secondary pages load shared analytics module and render consent banner dynamically', async () => {
  const privacyHtml = await readFile(new URL('../privacy.html', import.meta.url), 'utf8');
  const insightsHtml = await readFile(new URL('../insights/index.html', import.meta.url), 'utf8');

  assert(privacyHtml.includes('/src/secondary-analytics.ts'));
  assert(privacyHtml.includes('id="cookiePrefsBtn"'));
  assert(insightsHtml.includes('/src/secondary-analytics.ts'));
  assert(insightsHtml.includes('id="cookiePrefsBtn"'));

  const { mod, elementsById } = await loadAnalyticsModule({ pathname: '/privacy.html' });
  mod.initAnalytics();
  const banner = elementsById.get('vorantirConsentBanner');
  assert(banner, 'Consent banner must be created dynamically on secondary pages');
  assert.equal(banner.classList.contains('hidden'), false, 'Banner must be visible when no consent is stored');
});
