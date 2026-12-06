import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './styles/main.css';
import './styles/experience.css';

gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);
ScrollTrigger.config({ ignoreMobileResize: true });
const header = document.querySelector<HTMLElement>('#mainHeader')!;
const menuButton = document.querySelector<HTMLButtonElement>('#mobileMenuBtn')!;
const menu = document.querySelector<HTMLElement>('#mobileMenu')!;
let lenis: Lenis | undefined;

function closeMenu(returnFocus = false) {
  menu.classList.add('hidden');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menu.classList.toggle('hidden', !open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(true); });
document.addEventListener('click', e => { if (!header.contains(e.target as Node)) closeMenu(); });
header.addEventListener('focusout', () => requestAnimationFrame(() => {
  if (!header.contains(document.activeElement)) closeMenu();
}));
window.matchMedia('(min-width: 1280px)').addEventListener('change', () => closeMenu());
header.classList.remove('opacity-0', '-translate-y-4');

// Breakpoint contexts revert transforms and release scroll handlers on resize.
// Reading content stays in document flow, including the evidence map.
const media = gsap.matchMedia();
media.add({ desktop: '(min-width: 1024px) and (min-height: 700px) and (pointer: fine)', reduced: '(prefers-reduced-motion: reduce)', all: 'all' }, context => {
  const { desktop, reduced } = context.conditions!;
  let tick: ((time: number) => void) | undefined;
  if (desktop && !reduced) {
    const smooth = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenis = smooth;
    smooth.on('scroll', ScrollTrigger.update);
    tick = time => smooth.raf(time * 1000);
    gsap.ticker.add(tick);
  }
  const heroLayers = gsap.utils.toArray<HTMLElement>('.hero-section > img');
  const heroText = gsap.utils.toArray<HTMLElement>('#heroTitle, #heroSupporting, #scrollIndicator');
  if (reduced) {
    gsap.set([...heroLayers, ...heroText], { opacity: 1, clearProps: 'transform' });
  } else {
    gsap.timeline({ defaults: { ease: 'power2.out' } })
      .fromTo(heroLayers, { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.05 }, 0)
      .fromTo(heroText, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.13 }, 0.25);
    if (desktop) heroLayers.forEach((layer, i) => gsap.to(layer, {
      y: i < 4 ? 55 : -20, ease: 'none', scrollTrigger: {
        trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true,
      },
    }));
    const selectors = ['.case-meta-header', '.case-headline', '.case-body', '.case-evidence-frame', '.case-closing-wrap', '.reality-header-block', '.reality-col-card', '.evidence-intro', '.surface-answer-card', '.evidence-node-plate', '.unanswered-overlay-stage', '#investigationBridge', '.section-spacious h2', '#platform .grid > div', '.loop-stage', '#service .grid > div', '#methodology .grid > div', '#uae-search .divide-y > div', '#inquiryForm', '#footerHeading', '#footerParagraph', '#footerNav'];
    gsap.utils.toArray<HTMLElement>(selectors.join(',')).forEach(element => gsap.from(element, {
      y: desktop ? 22 : 12, opacity: 0, duration: 0.65, ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 94%', once: true },
    }));
    if (desktop) gsap.to('.forensic-line', {
      strokeDashoffset: -42, repeat: -1, duration: 5, ease: 'none',
      scrollTrigger: { trigger: '#cinematicTakeover', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
    });
  }
  return () => { if (tick) gsap.ticker.remove(tick); lenis?.destroy(); lenis = undefined; };
});

document.querySelectorAll<HTMLElement>('.case-panel-stage').forEach((panel, index) => {
  panel.id = `case-${index + 1}`;
  const pill = document.querySelector<HTMLElement>(`#trackerPill${index + 1}`);
  if (pill) {
    const link = document.createElement('a');
    link.id = pill.id; link.className = pill.className; link.href = `#${panel.id}`;
    link.textContent = pill.textContent; link.setAttribute('aria-label', `Read case ${index + 1}`);
    pill.replaceWith(link);
  }
  ScrollTrigger.create({ trigger: panel, start: 'top 55%', end: 'bottom 55%', onToggle: self => {
    if (!self.isActive) return;
    document.querySelectorAll('.forensics-tracker-pill').forEach((item, i) => {
      item.classList.toggle('active', i === index);
      if (i === index) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
    });
  } });
});

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => anchor.addEventListener('click', event => {
  const target = document.getElementById(anchor.hash.slice(1));
  if (!target) return;
  event.preventDefault(); closeMenu();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offset = header.offsetHeight + 20;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  if (lenis) lenis.scrollTo(top, { duration: 0.9 });
  else window.scrollTo({ top, behavior: reduced ? 'instant' : 'smooth' });
  history.pushState(null, '', anchor.hash);
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}));

const form = document.querySelector<HTMLFormElement>('#inquiryForm')!;
const status = document.querySelector<HTMLElement>('#formStatus')!;
form.addEventListener('submit', event => {
  event.preventDefault(); if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = `Investigation request — ${data.get('organisation')}`;
  const body = ['fullName', 'email', 'organisation', 'domain', 'interestArea', 'scope'].map(key => `${key}: ${data.get(key) || 'Not specified'}`).join('\n');
  status.replaceChildren();
  const message = document.createElement('p');
  message.textContent = 'Your inquiry is ready. Send it through your email app to complete your request. Nothing has been submitted yet.';
  const send = document.createElement('a');
  send.href = `mailto:inquire@vorantir.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  send.className = 'editorial-text-link'; send.textContent = 'Open email draft ↗';
  status.append(message, send); status.classList.remove('hidden');
});
document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
// Lazy images have reserved aspect ratios; refreshing on every image load would
// interrupt a native smooth anchor scroll halfway through its journey.
