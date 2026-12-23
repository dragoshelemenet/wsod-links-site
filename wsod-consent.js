/* WSOD COMPLIANT COOKIE CONSENT (GDPR / Legea 133/2011 RM) + GOOGLE CONSENT MODE V2 + MICROSOFT CLARITY (STRICT OPT-IN)
 * Implicit (până la „Acceptă”): 0 cookies de statistică/marketing, ad_storage = denied.
 * Clarity se încarcă exclusiv după „Acceptă”, amânat (2.4s + requestIdleCallback) și cu formularele mascate. */
(function () {
  var CFG = window.WSOD_CONSENT || {};
  var KEY = CFG.key || 'wsod_cookie_consent_v2';
  var rawLang = (document.documentElement.getAttribute('lang') || 'ro').toLowerCase().slice(0, 2);
  var lang = (rawLang === 'ru' || rawLang === 'en' || rawLang === 'ro') ? rawLang : (CFG.fallbackLang || 'ro');
  if (CFG.preferEn) lang = rawLang === 'ro' ? 'ro' : 'en';

  var COPY = {
    ro: {
      title: 'COOKIES & CONFIDENȚIALITATE (Legea nr. 133/2011):',
      text: 'Folosim stocare tehnică strict necesară și, doar cu acordul tău explicit, statistici anonime și reluare anonimizată a navigării (Microsoft Clarity, Google Analytics).',
      accept: 'Acceptă',
      reject: 'Doar esențiale',
      policy: 'Politica de cookies'
    },
    ru: {
      title: 'COOKIES И КОНФИДЕНЦИАЛЬНОСТЬ (Закон № 133/2011):',
      text: 'Мы используем только технически необходимые файлы и, с вашего явного согласия, анонимную статистику и анонимизированную запись навигации (Microsoft Clarity, Google Analytics).',
      accept: 'Принять',
      reject: 'Только необходимые',
      policy: 'Политика cookies'
    },
    en: {
      title: 'COOKIES & PRIVACY (Law no. 133/2011):',
      text: 'We use strictly necessary technical storage and, only with your explicit consent, anonymous analytics and anonymised navigation replay (Microsoft Clarity, Google Analytics).',
      accept: 'Accept',
      reject: 'Essential only',
      policy: 'Cookie Policy'
    }
  }[lang];

  function safePath(raw, fallback) {
    var v = String(raw || '').trim();
    if (v.charAt(0) === '/' && v.charAt(1) !== '/' && v.indexOf('"') === -1 && v.indexOf('<') === -1) return v;
    return fallback;
  }

  function localizedUrl(kind, fallback) {
    var extra = lang === 'ro' && CFG[kind + 'UrlRo'] ? CFG[kind + 'UrlRo'] : CFG[kind + 'Url'];
    return safePath(extra, fallback);
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  var DOMAIN = location.hostname.replace(/^www\./, '');
  function clearOptionalCookies() {
    var names = ['_ga', '_gid', '_gat', '_gcl_au', '_gcl_aw', '_fbp', '_fbc', '_ttp', '_clck', '_clsk'];
    names.forEach(function (n) {
      document.cookie = n + '=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie = n + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + DOMAIN + '; SameSite=Lax';
    });
  }

  function loadGA() {
    var gid = CFG.ga4Id || CFG.googleAdsId || '';
    if (!gid || window.__wsodGaLoaded) return;
    window.__wsodGaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gid);
    document.head.appendChild(s);
    window.gtag('js', new Date());
    if (CFG.ga4Id) window.gtag('config', CFG.ga4Id, { anonymize_ip: true });
    if (CFG.googleAdsId) window.gtag('config', CFG.googleAdsId);
  }

  function loadMeta() {
    if (!CFG.metaPixelId || window.__wsodMetaLoaded) return;
    window.__wsodMetaLoaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; if (s && s.parentNode) s.parentNode.insertBefore(t, s); else b.head.appendChild(t);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('consent', 'grant');
    window.fbq('init', CFG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  // Zero-lag Microsoft Clarity loader: exclusiv după „Acceptă”, amânat, formulare mascate
  function loadClarity() {
    if (!CFG.clarityId || window.__wsodClarityLoaded) return;
    window.__wsodClarityLoaded = true;
    var launch = function () {
      try {
        document.querySelectorAll('form, input, textarea, select, [data-sensitive]').forEach(function (el) {
          el.setAttribute('data-clarity-mask', 'true');
        });
      } catch (e) {}
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.id = 'wsod-clarity-tag'; t.async = 1;
        t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(i);
        y = l.getElementsByTagName(r)[0];
        if (y && y.parentNode) y.parentNode.insertBefore(t, y); else l.head.appendChild(t);
      })(window, document, 'clarity', 'script', CFG.clarityId);
      try { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }); } catch (e) {}
    };
    setTimeout(function () {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(launch, { timeout: 2500 });
      } else {
        launch();
      }
    }, 2400);
  }

  function bootConsent() {
    window.gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
    loadGA();
    loadMeta();
    loadClarity();
  }

  function denyConsent() {
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied'
    });
    if (window.fbq) { try { window.fbq('consent', 'revoke'); } catch (e) {} }
    clearOptionalCookies();
  }

  function persist(choice) {
    try { localStorage.setItem(KEY, choice); } catch (e) {}
  }

  function showBanner() {
    var existing = document.getElementById('wsod-consent-banner');
    if (existing) existing.remove();
    var cookiesUrl = localizedUrl('cookies', lang === 'ru' ? '/ru/politika-cookie.html' : (lang === 'en' ? '/en/cookie-policy.html' : '/politica-de-cookies.html'));
    var bar = document.createElement('aside');
    bar.id = 'wsod-consent-banner';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-live', 'polite');
    bar.setAttribute('aria-label', COPY.title);
    bar.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);width:min(720px,calc(100vw - 24px));z-index:99999;padding:15px 18px;border-radius:18px;background:rgba(9,15,28,0.96);color:#f5f7ff;border:1px solid rgba(255,255,255,0.18);box-shadow:0 16px 40px rgba(0,0,0,0.42);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:12.8px;line-height:1.5;backdrop-filter:blur(12px)';
    bar.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">' +
      '<div style="flex:1 1 380px"><strong style="color:#7dd3fc">' + COPY.title + '</strong> ' + COPY.text +
      ' <a href="' + cookiesUrl + '" style="color:#7dd3fc;text-decoration:underline;font-weight:700">' + COPY.policy + '</a>.</div>' +
      '<div style="display:flex;gap:8px;align-items:center;margin-left:auto">' +
      '<button type="button" data-consent="rejected" style="padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.28);background:transparent;color:#fff;font-size:12px;font-weight:600;cursor:pointer">' + COPY.reject + '</button>' +
      '<button type="button" data-consent="accepted" style="padding:8px 18px;border-radius:999px;border:none;background:#38bdf8;color:#03121e;font-size:12px;font-weight:800;cursor:pointer">' + COPY.accept + '</button>' +
      '</div></div>';
    bar.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('button[data-consent]') : null;
      if (!btn) return;
      var choice = btn.getAttribute('data-consent');
      persist(choice);
      bar.remove();
      if (choice === 'accepted') bootConsent(); else denyConsent();
    });
    document.body.appendChild(bar);
  }

  function init() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'accepted') { bootConsent(); return; }
    if (saved === 'rejected') { return; }
    showBanner();
  }

  window.wsodOpenConsent = showBanner;
  window.wsodResetConsent = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    clearOptionalCookies();
    location.reload();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* WSOD Pulse v2 — cookieless anonymous traffic counter for WSOD Marketing Hub (0 cookies, 0 IP storage) */
(function () {
  if (typeof window === 'undefined' || window.__wsodPulseStarted) return;
  window.__wsodPulseStarted = true;
  var EP = 'https://wsod.cloud/api/public/pulse-hit';
  var SITE = 'wsodonline';
  var sid = '';
  try {
    sid = sessionStorage.getItem('wsod_p_sid') || '';
    if (!sid) {
      sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      sessionStorage.setItem('wsod_p_sid', sid);
    }
  } catch (e) { sid = 'anon'; }
  var path = location.pathname || '/';
  var lang = navigator.language || '';
  var t0 = Date.now();
  var maxScroll = 0;
  function measureScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0) {
      var p = Math.min(100, Math.round((window.scrollY / h) * 100));
      if (p > maxScroll) maxScroll = p;
    }
  }
  function send(ev, dur, label) {
    try {
      var extra = {};
      if (ev === 'view') {
        try {
          var qs = new URLSearchParams(location.search);
          var parts = [qs.get('utm_source'), qs.get('utm_medium'), qs.get('utm_campaign')].filter(Boolean);
          extra.utm = parts.join(' / ').slice(0, 60);
          extra.us = (qs.get('utm_source') || '').slice(0, 60);
          extra.um = (qs.get('utm_medium') || '').slice(0, 60);
          extra.uc = (qs.get('utm_campaign') || '').slice(0, 80);
          extra.ut = (qs.get('utm_term') || '').slice(0, 80);
          extra.un = (qs.get('utm_content') || '').slice(0, 80);
          extra.ci = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'yclid'].find(function (k) { return qs.get(k); }) || '';
        } catch (e) {}
      }
      var payload = Object.assign({
        s: SITE,
        e: ev,
        p: path,
        r: ev === 'view' ? (document.referrer || '') : '',
        d: dur || 0,
        sc: ev === 'leave' ? maxScroll : 0,
        lg: lang,
        vw: (screen.width || window.innerWidth) + 'x' + (screen.height || window.innerHeight),
        lb: label || '',
        sid: sid
      }, extra);
      var body = JSON.stringify(payload);
      if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([body], { type: 'text/plain' }))) return;
      fetch(EP, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  send('view', 0, '');
  window.addEventListener('scroll', measureScroll, { passive: true });
  var left = false;
  function onLeave() {
    if (left) return;
    left = true;
    measureScroll();
    var sec = Math.round((Date.now() - t0) / 1000);
    if (sec >= 1) send('leave', sec, '');
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') onLeave(); });
  window.addEventListener('pagehide', onLeave);
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a,button') : null;
    if (!el) return;
    var h = el.getAttribute('href') || '';
    var txt = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 36);
    if (h.indexOf('tel:') === 0) send('call', 0, 'Telefon');
    else if (h.indexOf('wa.me/') !== -1 || h.indexOf('whatsapp.com') !== -1) send('lead', 0, 'WhatsApp');
    else if (h.indexOf('t.me/') !== -1) send('lead', 0, 'Telegram');
    else if (h.indexOf('wsod.cloud') !== -1) send('click', 0, 'wsod.cloud · ' + (txt || h.slice(0, 24)));
    else if (txt && el.tagName === 'BUTTON') send('click', 0, txt);
  }, { passive: true });
})();
