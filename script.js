(() => {
  const WSOD_ORIGIN = 'https://wsod.cloud';
  const VALID_LANGS = new Set(['en', 'ru', 'fr', 'ro']);

  const RO_COUNTRIES = new Set(['RO', 'MD']);
  const RU_COUNTRIES = new Set(['RU', 'BY', 'KZ', 'UA', 'KG', 'UZ', 'TJ', 'TM', 'AM', 'AZ', 'GE']);
  const FR_COUNTRIES = new Set(['FR', 'BE', 'CH', 'LU', 'MC', 'SN', 'CI', 'CM', 'MA', 'TN', 'DZ', 'RE', 'GP', 'MQ']);

  const WA_MESSAGES = {
    en: "Hi! I'd like to discuss a project.",
    ru: 'Здравствуйте! Хочу обсудить проект.',
    fr: "Bonjour ! Je souhaite discuter d'un projet.",
    ro: 'Bună ziua, doresc să fac o comandă!',
  };

  function countryToLang(code) {
    const cc = String(code || '').trim().toUpperCase();
    if (!cc) return null;
    if (RO_COUNTRIES.has(cc)) return 'ro';
    if (RU_COUNTRIES.has(cc)) return 'ru';
    if (FR_COUNTRIES.has(cc)) return 'fr';
    return 'en';
  }

  function browserToLang() {
    const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (nav.startsWith('ro')) return 'ro';
    if (nav.startsWith('ru')) return 'ru';
    if (nav.startsWith('fr')) return 'fr';
    return 'en';
  }

  function buildWsodUrl(lang, route) {
    const cleanRoute = route && route !== '/' ? route : '';
    if (lang === 'ro') {
      return `${WSOD_ORIGIN}${cleanRoute || '/'}`;
    }
    return `${WSOD_ORIGIN}/${lang}${cleanRoute}`;
  }

  function applyLanguage(lang, persistManual = false) {
    const safeLang = VALID_LANGS.has(lang) ? lang : 'en';
    document.documentElement.lang = safeLang;

    document.querySelectorAll('[data-wsod-route]').forEach((el) => {
      const route = el.getAttribute('data-wsod-route') || '';
      el.setAttribute('href', buildWsodUrl(safeLang, route));
    });

    const waHref = `https://api.whatsapp.com/send?phone=40727205689&text=${encodeURIComponent(WA_MESSAGES[safeLang])}`;
    const dockWa = document.getElementById('dockWhatsapp');
    const fabWa = document.getElementById('fabWhatsapp');
    if (dockWa) dockWa.setAttribute('href', waHref);
    if (fabWa) fabWa.setAttribute('href', waHref);

    document.querySelectorAll('.flag-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === safeLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (persistManual) {
      try {
        sessionStorage.setItem('wsod_online_lang', safeLang);
      } catch (_) {}
    }
  }

  async function detectCountryFromCloudflare() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    try {
      const res = await fetch('/cdn-cgi/trace', {
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) return null;
      const text = await res.text();
      const match = text.match(/^loc=([A-Z]{2})$/m);
      return match ? match[1] : null;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function detectCountryFromFallbackApi() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2200);
    try {
      const res = await fetch('https://api.country.is/', {
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data && data.country ? String(data.country) : null;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function initLanguage() {
    // Immediate sensible default from browser before IP check resolves
    applyLanguage(browserToLang(), false);

    // 1. Explicit URL param override (?lang=en|ru|fr|ro)
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get('lang') || '').toLowerCase();
    if (VALID_LANGS.has(paramLang)) {
      applyLanguage(paramLang, false);
      return;
    }

    // 2. Manual flag selection in current session
    try {
      const saved = sessionStorage.getItem('wsod_online_lang');
      if (saved && VALID_LANGS.has(saved)) {
        applyLanguage(saved, false);
        return;
      }
    } catch (_) {}

    // 3. IP Geolocation via Cloudflare edge (/cdn-cgi/trace), then fallback API
    let country = await detectCountryFromCloudflare();
    if (!country) {
      country = await detectCountryFromFallbackApi();
    }
    const ipLang = countryToLang(country);
    if (ipLang) {
      applyLanguage(ipLang, false);
    }
  }

  // Flag button manual switchers
  document.querySelectorAll('.flag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) applyLanguage(lang, true);
    });
  });

  // 3D Liquid Glass Logo Tilt & Elastic Wiggle (matching wsod.cloud)
  function initLiquidLogo() {
    const el = document.getElementById('liquidLogo');
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const triggerWiggle = () => {
      el.classList.remove('is-wiggling');
      void el.offsetWidth;
      el.classList.add('is-wiggling');
    };

    el.addEventListener('mouseenter', triggerWiggle);
    el.addEventListener('touchstart', triggerWiggle, { passive: true });
    el.addEventListener('animationend', () => el.classList.remove('is-wiggling'));

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let velX = 0;
    let velY = 0;
    let phase = 0;
    let rafId = 0;

    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });

    let baseBeta = null;
    window.addEventListener('deviceorientation', (e) => {
      const gamma = e.gamma ?? 0;
      const beta = e.beta ?? 45;
      if (baseBeta === null) baseBeta = beta;
      targetX = Math.max(-1, Math.min(1, gamma / 35));
      targetY = Math.max(-1, Math.min(1, (beta - baseBeta) / 30));
    }, { passive: true });

    const tick = () => {
      phase += 0.018;
      const idleX = Math.sin(phase) * 0.16;
      const idleY = Math.cos(phase * 0.8) * 0.14;
      const goalX = targetX * 0.85 + idleX;
      const goalY = targetY * 0.85 + idleY;

      velX += (goalX - curX) * 0.055;
      velY += (goalY - curY) * 0.055;
      velX *= 0.86;
      velY *= 0.86;
      curX += velX;
      curY += velY;

      el.style.setProperty('--logo-rot-x', `${(-curY * 9).toFixed(2)}deg`);
      el.style.setProperty('--logo-rot-y', `${(curX * 11).toFixed(2)}deg`);
      el.style.setProperty('--logo-prism-x', `${(curX * 5.5).toFixed(2)}px`);
      el.style.setProperty('--logo-prism-y', `${(curY * 4.2).toFixed(2)}px`);

      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    });

    rafId = requestAnimationFrame(tick);
  }

  // Sticky Fast Contact FAB
  function initFastContactFab() {
    const fab = document.getElementById('fastContactFab');
    const trigger = document.getElementById('fabTrigger');
    const menu = document.getElementById('fabMenu');
    if (!fab || !trigger || !menu) return;

    const setOpen = (open) => {
      fab.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!fab.classList.contains('is-open'));
    });

    document.addEventListener('click', (e) => {
      if (fab.classList.contains('is-open') && !fab.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  initLanguage();
  initLiquidLogo();
  initFastContactFab();
})();
