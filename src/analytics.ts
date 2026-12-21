export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  landing_page?: string;
  referrer?: string;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: (...args: unknown[]) => void };
    _fbq?: unknown;
    clarity?: (...args: unknown[]) => void;
  }
}

const CONSENT_KEY = 'vorantir_consent_v1';
const ATTRIBUTION_KEY = 'vorantir_attribution_v1';

const ENV = {
  gtmId: (import.meta.env.VITE_GTM_ID || '').trim(),
  ga4Id: (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim(),
  adsId: (import.meta.env.VITE_GOOGLE_ADS_ID || '').trim(),
  adsLabel: (import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL || '').trim(),
  metaPixelId: (import.meta.env.VITE_META_PIXEL_ID || '').trim(),
  clarityId: (import.meta.env.VITE_CLARITY_PROJECT_ID || '').trim(),
  gscVerification: (import.meta.env.VITE_GSC_VERIFICATION || '').trim(),
};

let gtmLoaded = false;
let gtagLoaded = false;
let metaLoaded = false;
let clarityLoaded = false;
let pageViewSent = false;

export function captureAttribution(): AttributionData {
  try {
    const existingRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: AttributionData = existingRaw ? (JSON.parse(existingRaw) as AttributionData) : {};
    const params = new URLSearchParams(window.location.search);
    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

    const merged: AttributionData = {
      landing_page: existing.landing_page || window.location.pathname + window.location.search,
      ...(existing.referrer || document.referrer ? { referrer: existing.referrer || document.referrer } : {}),
    };

    let changed = !existingRaw;
    for (const key of utmKeys) {
      const incoming = params.get(key)?.trim();
      const value = incoming || existing[key];
      if (value) {
        merged[key] = value;
      }
      if (incoming && incoming !== existing[key]) {
        changed = true;
      }
    }

    if (changed) {
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return {};
  }
}

export function getAttribution(): AttributionData {
  return captureAttribution();
}

function getStoredConsent(): ConsentPreferences | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.analytics === 'boolean' && typeof parsed.marketing === 'boolean') {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function saveConsent(prefs: ConsentPreferences) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // Push native Arguments object as required by Google Consent Mode v2 / GTM
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
  }
}

function applyGoogleConsent(prefs: ConsentPreferences, isDefault = false) {
  ensureDataLayer();
  const payload = {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: prefs.marketing ? 'granted' : 'denied',
    ad_personalization: prefs.marketing ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  };
  window.gtag?.('consent', isDefault ? 'default' : 'update', payload);
  if (!isDefault) {
    window.dataLayer.push({
      event: 'vorantir_consent_update',
      consent_analytics: prefs.analytics,
      consent_marketing: prefs.marketing,
    });
  }
}

function loadScriptOnce(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function activateTrackingTags(prefs: ConsentPreferences) {
  // 1. Primary path: Google Tag Manager handles GA4, Ads, Meta & Clarity centrally (prevents duplicates)
  if (ENV.gtmId) {
    if (!gtmLoaded && (prefs.analytics || prefs.marketing)) {
      gtmLoaded = true;
      ensureDataLayer();
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      loadScriptOnce('vorantir-gtm-script', `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(ENV.gtmId)}`);
    }
    return;
  }

  // 2. Direct fallback path when GTM is not configured
  const primaryGtagId = (prefs.analytics && ENV.ga4Id) || (prefs.marketing && ENV.adsId);
  if (primaryGtagId && !gtagLoaded) {
    gtagLoaded = true;
    ensureDataLayer();
    window.gtag?.('js', new Date());
    if (prefs.analytics && ENV.ga4Id) {
      window.gtag?.('config', ENV.ga4Id, { send_page_view: false });
    }
    if (prefs.marketing && ENV.adsId) {
      window.gtag?.('config', ENV.adsId);
    }
    loadScriptOnce('vorantir-gtag-script', `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`);
  }

  if (prefs.marketing && ENV.metaPixelId && !metaLoaded) {
    metaLoaded = true;
    if (!window.fbq) {
      const n: NonNullable<Window['fbq']> = function (...args: unknown[]) {
        if (n.callMethod) {
          n.callMethod(...args);
        } else {
          n.queue?.push(args);
        }
      };
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      window.fbq = n;
      window._fbq = n;
    }
    loadScriptOnce('vorantir-meta-pixel', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ENV.metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (prefs.analytics && ENV.clarityId && !clarityLoaded) {
    clarityLoaded = true;
    if (!window.clarity) {
      window.clarity = function (...args: unknown[]) {
        ((window.clarity as unknown as { q?: unknown[] }).q = (window.clarity as unknown as { q?: unknown[] }).q || []).push(args);
      };
    }
    loadScriptOnce('vorantir-clarity-script', `https://www.clarity.ms/tag/${encodeURIComponent(ENV.clarityId)}`);
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  const consent = getStoredConsent();
  if (!consent || (!consent.analytics && !consent.marketing)) return;

  ensureDataLayer();
  const attribution = getAttribution();
  const enriched = { ...params, ...attribution };

  // Push to GTM / dataLayer
  window.dataLayer.push({ event: eventName, ...enriched });

  // Direct GA4 / Ads / Meta events only when GTM is NOT active
  if (!ENV.gtmId) {
    if (consent.analytics && ENV.ga4Id) {
      window.gtag?.('event', eventName, enriched);
    }
    if (eventName === 'generate_lead' && consent.marketing) {
      if (ENV.adsId && ENV.adsLabel) {
        window.gtag?.('event', 'conversion', {
          send_to: `${ENV.adsId}/${ENV.adsLabel}`,
        });
      }
      if (ENV.metaPixelId && window.fbq) {
        window.fbq('track', 'Lead', {
          content_category: String(params.interest_area || 'Inquiry'),
        });
      }
    }
  }
}

function ensureConsentBannerElement(): HTMLElement | null {
  const existing = document.getElementById('vorantirConsentBanner');
  if (existing) return existing;
  if (!document.body) return null;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = `<aside id="vorantirConsentBanner" role="dialog" aria-label="Privacy and cookie preferences" aria-live="polite"
    class="hidden fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-[460px] z-[120] bg-[#FAF9F6] border border-[#D8D3C8] rounded-xl shadow-2xl p-5 text-left">
    <div class="flex flex-col gap-3">
      <div class="flex items-center justify-between gap-4">
        <span class="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E814D]">Privacy &amp; Telemetry</span>
      </div>
      <p class="font-sans text-[13px] leading-[1.55] text-[#4A4A4A]">
        Vorantir Intelligence uses essential storage for inquiry security and, with your consent, analytics and advertising attribution cookies.
        <a href="/privacy.html" class="underline text-[#121212] hover:text-black">Privacy Policy</a>.
      </p>
      <div id="consentDetailsPanel" class="hidden pt-2 border-t border-[#E8E5DF] flex flex-col gap-2.5 text-[12px] font-sans text-[#121212]">
        <label class="flex items-center justify-between gap-3">
          <span>Essential Security &amp; Forms <span class="text-[#737373]">(Always active)</span></span>
          <input type="checkbox" checked disabled class="accent-[#121212]" />
        </label>
        <label class="flex items-center justify-between gap-3 cursor-pointer">
          <span>Analytics &amp; Performance (GA4, Clarity)</span>
          <input type="checkbox" id="consentAnalytics" class="accent-[#121212]" />
        </label>
        <label class="flex items-center justify-between gap-3 cursor-pointer">
          <span>Advertising Attribution (Google Ads, Meta)</span>
          <input type="checkbox" id="consentMarketing" class="accent-[#121212]" />
        </label>
        <button type="button" id="consentSaveCustom"
          class="mt-1 w-full py-2 px-3 bg-[#121212] text-white rounded-lg text-[12px] font-medium hover:bg-black transition-colors cursor-pointer">
          Save Preferences
        </button>
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button type="button" id="consentAcceptAll"
          class="flex-1 py-2 px-3 bg-[#121212] text-white rounded-lg font-sans text-[12px] font-medium hover:bg-black transition-colors cursor-pointer">
          Accept All
        </button>
        <button type="button" id="consentRejectAll"
          class="flex-1 py-2 px-3 bg-white border border-[#D8D3C8] text-[#121212] rounded-lg font-sans text-[12px] font-medium hover:bg-[#F3F1EC] transition-colors cursor-pointer">
          Necessary Only
        </button>
        <button type="button" id="consentCustomizeBtn"
          class="py-2 px-3 bg-transparent text-[#555555] hover:text-[#121212] font-sans text-[12px] underline cursor-pointer">
          Customize
        </button>
      </div>
    </div>
  </aside>`;
  const banner = wrapper.firstElementChild as HTMLElement | null;
  if (banner) document.body.appendChild(banner);
  return banner;
}

function renderConsentUI(onSave: (prefs: ConsentPreferences) => void) {
  const banner = ensureConsentBannerElement();
  const prefsToggle = document.getElementById('cookiePrefsBtn');
  if (!banner) return;

  const acceptAllBtn = document.getElementById('consentAcceptAll');
  const rejectNonEssentialBtn = document.getElementById('consentRejectAll');
  const saveCustomBtn = document.getElementById('consentSaveCustom');
  const toggleDetailsBtn = document.getElementById('consentCustomizeBtn');
  const detailsPanel = document.getElementById('consentDetailsPanel');
  const analyticsCheckbox = document.getElementById('consentAnalytics') as HTMLInputElement | null;
  const marketingCheckbox = document.getElementById('consentMarketing') as HTMLInputElement | null;

  const openBanner = (showDetails = false) => {
    const current = getStoredConsent();
    if (analyticsCheckbox) analyticsCheckbox.checked = current ? current.analytics : true;
    if (marketingCheckbox) marketingCheckbox.checked = current ? current.marketing : true;
    if (detailsPanel) detailsPanel.classList.toggle('hidden', !showDetails);
    banner.classList.remove('hidden');
  };

  const closeBanner = () => {
    banner.classList.add('hidden');
  };

  acceptAllBtn?.addEventListener('click', () => {
    const prefs: ConsentPreferences = { necessary: true, analytics: true, marketing: true, updatedAt: new Date().toISOString() };
    onSave(prefs);
    closeBanner();
  });

  rejectNonEssentialBtn?.addEventListener('click', () => {
    const prefs: ConsentPreferences = { necessary: true, analytics: false, marketing: false, updatedAt: new Date().toISOString() };
    onSave(prefs);
    closeBanner();
  });

  toggleDetailsBtn?.addEventListener('click', () => {
    detailsPanel?.classList.toggle('hidden');
  });

  saveCustomBtn?.addEventListener('click', () => {
    const prefs: ConsentPreferences = {
      necessary: true,
      analytics: Boolean(analyticsCheckbox?.checked),
      marketing: Boolean(marketingCheckbox?.checked),
      updatedAt: new Date().toISOString(),
    };
    onSave(prefs);
    closeBanner();
  });

  prefsToggle?.addEventListener('click', () => {
    openBanner(true);
  });

  if (!getStoredConsent()) {
    openBanner(false);
  }
}

export function initAnalytics() {
  captureAttribution();

  // Inject Google Search Console verification tag if configured via VITE_GSC_VERIFICATION
  if (ENV.gscVerification && !document.querySelector('meta[name="google-site-verification"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-site-verification';
    meta.content = ENV.gscVerification;
    document.head.appendChild(meta);
  }

  // Initialize Google Consent Mode v2 defaults before any tag fires
  const stored = getStoredConsent();
  const initial: ConsentPreferences = stored || {
    necessary: true,
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
  };
  applyGoogleConsent(initial, true);

  if (stored && (stored.analytics || stored.marketing)) {
    activateTrackingTags(stored);
    if (!pageViewSent) {
      pageViewSent = true;
      trackEvent('page_view', { page_path: window.location.pathname });
    }
  }

  renderConsentUI((newPrefs) => {
    saveConsent(newPrefs);
    applyGoogleConsent(newPrefs, false);
    activateTrackingTags(newPrefs);
    if ((newPrefs.analytics || newPrefs.marketing) && !pageViewSent) {
      pageViewSent = true;
      trackEvent('page_view', { page_path: window.location.pathname });
    }
  });

  // Wire CTA click tracking cleanly
  document.querySelectorAll<HTMLElement>('[data-track-cta]').forEach((el) => {
    el.addEventListener('click', () => {
      trackEvent('cta_click', {
        cta_label: el.dataset.trackCta || el.textContent?.trim() || 'cta',
        cta_location: el.dataset.trackLocation || 'page',
      });
    });
  });
}
