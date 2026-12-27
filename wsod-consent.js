/* WSOD COMPLIANT COOKIE CONSENT (GDPR / Legea 133/2011 RM) + GOOGLE CONSENT MODE V2 + MICROSOFT CLARITY (STRICT OPT-IN)
 * Implicit (până la „Acceptă”): 0 cookies de statistică/marketing, ad_storage = denied.
 * Clarity se încarcă exclusiv după „Acceptă”, amânat (2.4s + requestIdleCallback) și cu formularele mascate.
 * Suportă live toate cele 34 de limbi din wsod.online (detectare inițială + schimbare steag fără reload). */
(function () {
  var CFG = window.WSOD_CONSENT || {};
  var KEY = CFG.key || 'wsod_cookie_consent_v2';
  var RTL = { ar: true, he: true };
  var ALIASES = { iw: 'he', nb: 'no', nn: 'no', in: 'en' };

  var COPY_MAP = {
    en: {
      title: 'COOKIES & PRIVACY (Law no. 133/2011):',
      text: 'We use strictly necessary technical storage and, only with your explicit consent, anonymous analytics and anonymised navigation replay (Microsoft Clarity, Google Analytics).',
      accept: 'Accept',
      reject: 'Essential only',
      policy: 'Cookie Policy'
    },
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
    fr: {
      title: 'COOKIES & CONFIDENTIALITÉ (Loi n° 133/2011) :',
      text: 'Nous utilisons un stockage technique strictement nécessaire et, uniquement avec votre accord explicite, des statistiques anonymes et une relecture anonymisée de la navigation (Microsoft Clarity, Google Analytics).',
      accept: 'Accepter',
      reject: 'Essentiels uniquement',
      policy: 'Politique de cookies'
    },
    de: {
      title: 'COOKIES & DATENSCHUTZ (Gesetz Nr. 133/2011):',
      text: 'Wir verwenden technisch notwendigen Speicher und – nur mit Ihrer ausdrücklichen Einwilligung – anonyme Statistiken sowie anonymisierte Navigationswiedergabe (Microsoft Clarity, Google Analytics).',
      accept: 'Akzeptieren',
      reject: 'Nur notwendige',
      policy: 'Cookie-Richtlinie'
    },
    es: {
      title: 'COOKIES Y PRIVACIDAD (Ley n.º 133/2011):',
      text: 'Usamos almacenamiento técnico estrictamente necesario y, solo con tu consentimiento explícito, estadísticas anónimas y reproducción anonimizada de la navegación (Microsoft Clarity, Google Analytics).',
      accept: 'Aceptar',
      reject: 'Solo esenciales',
      policy: 'Política de cookies'
    },
    it: {
      title: 'COOKIE E PRIVACY (Legge n. 133/2011):',
      text: 'Utilizziamo solo archiviazione tecnica strettamente necessaria e, solo con il tuo consenso esplicito, statistiche anonime e replay anonimizzato della navigazione (Microsoft Clarity, Google Analytics).',
      accept: 'Accetta',
      reject: 'Solo essenziali',
      policy: 'Informativa sui cookie'
    },
    pt: {
      title: 'COOKIES E PRIVACIDADE (Lei n.º 133/2011):',
      text: 'Utilizamos armazenamento técnico estritamente necessário e, apenas com o seu consentimento explícito, estatísticas anónimas e repetição anonimizada da navegação (Microsoft Clarity, Google Analytics).',
      accept: 'Aceitar',
      reject: 'Apenas essenciais',
      policy: 'Política de cookies'
    },
    nl: {
      title: 'COOKIES & PRIVACY (Wet nr. 133/2011):',
      text: 'Wij gebruiken strikt noodzakelijke technische opslag en, alleen met uw uitdrukkelijke toestemming, anonieme statistieken en geanonimiseerde navigatie-replay (Microsoft Clarity, Google Analytics).',
      accept: 'Accepteren',
      reject: 'Alleen noodzakelijk',
      policy: 'Cookiebeleid'
    },
    pl: {
      title: 'COOKIES I PRYWATNOŚĆ (Ustawa nr 133/2011):',
      text: 'Używamy wyłącznie niezbędnej pamięci technicznej oraz – tylko za Twoją wyraźną zgodą – anonimowych statystyk i zanonimizowanego odtwarzania nawigacji (Microsoft Clarity, Google Analytics).',
      accept: 'Akceptuj',
      reject: 'Tylko niezbędne',
      policy: 'Polityka cookies'
    },
    sv: {
      title: 'COOKIES & INTEGRITET (Lag nr 133/2011):',
      text: 'Vi använder strikt nödvändig teknisk lagring och, endast med ditt uttryckliga samtycke, anonym statistik och anonymiserad uppspelning av navigering (Microsoft Clarity, Google Analytics).',
      accept: 'Acceptera',
      reject: 'Endast nödvändiga',
      policy: 'Cookiepolicy'
    },
    no: {
      title: 'INFORMASJONSKAPSLER & PERSONVERN (Lov nr. 133/2011):',
      text: 'Vi bruker strengt nødvendig teknisk lagring og, kun med ditt uttrykkelige samtykke, anonym statistikk og anonymisert navigasjonsavspilling (Microsoft Clarity, Google Analytics).',
      accept: 'Godta',
      reject: 'Kun nødvendige',
      policy: 'Retningslinjer for informasjonskapsler'
    },
    da: {
      title: 'COOKIES & PRIVATLIV (Lov nr. 133/2011):',
      text: 'Vi bruger strengt nødvendig teknisk lagring og, kun med dit udtrykkelige samtykke, anonym statistik og anonymiseret navigationsafspilning (Microsoft Clarity, Google Analytics).',
      accept: 'Accepter',
      reject: 'Kun nødvendige',
      policy: 'Cookiepolitik'
    },
    fi: {
      title: 'EVÄSTEET JA TIETOSUOJA (Laki nro 133/2011):',
      text: 'Käytämme vain välttämätöntä teknistä tallennusta ja – vain nimenomaisella suostumuksellasi – anonyymejä tilastoja sekä anonymisoitua navigoinnin toistoa (Microsoft Clarity, Google Analytics).',
      accept: 'Hyväksy',
      reject: 'Vain välttämättömät',
      policy: 'Evästekäytäntö'
    },
    is: {
      title: 'VAFRAKÖKUR OG PERSÓNUVERND (Lög nr. 133/2011):',
      text: 'Við notum nauðsynlega tæknilega geymslu og, aðeins með þínu skýra samþykki, nafnlausa tölfræði og nafnlausa endurspilun vafurs (Microsoft Clarity, Google Analytics).',
      accept: 'Samþykkja',
      reject: 'Aðeins nauðsynlegar',
      policy: 'Vafrakökustefna'
    },
    et: {
      title: 'KÜPSISED JA PRIVAATSUS (Seadus nr 133/2011):',
      text: 'Kasutame rangelt vajalikku tehnilist salvestust ning ainult teie selgesõnalisel nõusolekul anonüümset statistikat ja anonüümitud navigeerimise taasesitust (Microsoft Clarity, Google Analytics).',
      accept: 'Nõustu',
      reject: 'Ainult vajalikud',
      policy: 'Küpsiste poliitika'
    },
    lv: {
      title: 'SĪKDATNES UN PRIVĀTUMS (Likums Nr. 133/2011):',
      text: 'Mēs izmantojam tikai obligāti nepieciešamo tehnisko krātuvi un – tikai ar jūsu skaidru piekrišanu – anonīmu statistiku un anonimizētu navigācijas atskaņošanu (Microsoft Clarity, Google Analytics).',
      accept: 'Pieņemt',
      reject: 'Tikai nepieciešamās',
      policy: 'Sīkdatņu politika'
    },
    lt: {
      title: 'SLAPUKAI IR PRIVATUMAS (Įstatymas Nr. 133/2011):',
      text: 'Naudojame tik būtiną techninę saugyklą ir – tik su jūsų aiškiu sutikimu – anoniminę statistiką bei nuasmenintą naršymo peržiūrą (Microsoft Clarity, Google Analytics).',
      accept: 'Sutikti',
      reject: 'Tik būtinieji',
      policy: 'Slapukų politika'
    },
    cs: {
      title: 'COOKIES A SOUKROMÍ (Zákon č. 133/2011):',
      text: 'Používáme pouze nezbytné technické úložiště a – jen s vaším výslovným souhlasem – anonymní statistiky a anonymizované přehrávání navigace (Microsoft Clarity, Google Analytics).',
      accept: 'Přijmout',
      reject: 'Pouze nezbytné',
      policy: 'Zásady cookies'
    },
    sk: {
      title: 'COOKIES A SÚKROMIE (Zákon č. 133/2011):',
      text: 'Používame iba nevyhnutné technické úložisko a – len s vaším výslovným súhlasom – anonymné štatistiky a anonymizované prehrávanie navigácie (Microsoft Clarity, Google Analytics).',
      accept: 'Prijať',
      reject: 'Iba nevyhnutné',
      policy: 'Zásady cookies'
    },
    hu: {
      title: 'SÜTIK ÉS ADATVÉDELEM (133/2011. sz. törvény):',
      text: 'Csak feltétlenül szükséges technikai tárolást használunk, és – kizárólag az Ön kifejezett hozzájárulásával – névtelen statisztikákat és anonimizált navigációs visszajátszást (Microsoft Clarity, Google Analytics).',
      accept: 'Elfogadom',
      reject: 'Csak szükségesek',
      policy: 'Süti szabályzat'
    },
    sl: {
      title: 'PIŠKOTKI IN ZASEBNOST (Zakon št. 133/2011):',
      text: 'Uporabljamo le nujno tehnično shrambo ter – samo z vašim izrecnim soglasjem – anonimno statistiko in anonimiziran posnetek brskanja (Microsoft Clarity, Google Analytics).',
      accept: 'Sprejmi',
      reject: 'Samo nujni',
      policy: 'Politika piškotkov'
    },
    hr: {
      title: 'KOLAČIĆI I PRIVATNOST (Zakon br. 133/2011):',
      text: 'Koristimo samo nužnu tehničku pohranu i – isključivo uz vaš izričit pristanak – anonimnu statistiku i anonimiziranu snimku navigacije (Microsoft Clarity, Google Analytics).',
      accept: 'Prihvati',
      reject: 'Samo nužni',
      policy: 'Politika kolačića'
    },
    sr: {
      title: 'КОЛАЧИЋИ И ПРИВАТНОСТ (Закон бр. 133/2011):',
      text: 'Користимо само неопходно техничко складиште и – искључиво уз ваш изричит пристанак – анонимну статистику и анонимизовани снимак навигације (Microsoft Clarity, Google Analytics).',
      accept: 'Прихвати',
      reject: 'Само неопходни',
      policy: 'Политика колачића'
    },
    bg: {
      title: 'БИСКВИТКИ И ПОВЕРИТЕЛНОСТ (Закон № 133/2011):',
      text: 'Използваме само строго необходимо техническо съхранение и – само с ваше изрично съгласие – анонимна статистика и анонимизирано възпроизвеждане на навигацията (Microsoft Clarity, Google Analytics).',
      accept: 'Приемам',
      reject: 'Само необходимите',
      policy: 'Политика за бисквитки'
    },
    el: {
      title: 'COOKIES & ΑΠΟΡΡΗΤΟ (Ν. 133/2011):',
      text: 'Χρησιμοποιούμε αυστηρά απαραίτητη τεχνική αποθήκευση και – μόνο με τη ρητή συγκατάθεσή σας – ανώνυμα στατιστικά και ανωνυμοποιημένη αναπαραγωγή πλοήγησης (Microsoft Clarity, Google Analytics).',
      accept: 'Αποδοχή',
      reject: 'Μόνο απαραίτητα',
      policy: 'Πολιτική cookies'
    },
    tr: {
      title: 'ÇEREZLER VE GİZLİLİK (133/2011 sayılı Kanun):',
      text: 'Yalnızca kesinlikle gerekli teknik depolamayı ve – sadece açık onayınızla – anonim istatistikleri ile anonimleştirilmiş gezinme tekrarını (Microsoft Clarity, Google Analytics) kullanıyoruz.',
      accept: 'Kabul et',
      reject: 'Yalnızca gerekli',
      policy: 'Çerez Politikası'
    },
    uk: {
      title: 'COOKIES І КОНФІДЕНЦІЙНІСТЬ (Закон № 133/2011):',
      text: 'Ми використовуємо лише технічно необхідні файли та – лише за вашою явною згодою – анонімну статистику й анонімізований запис навігації (Microsoft Clarity, Google Analytics).',
      accept: 'Прийняти',
      reject: 'Лише необхідні',
      policy: 'Політика cookies'
    },
    he: {
      title: 'עוגיות ופרטיות (חוק מס׳ 133/2011):',
      text: 'אנו משתמשים באחסון טכני הכרחי בלבד ורק בהסכמתכם המפורשת בסטטיסטיקה אנונימית ושחזור גלישה אנונימי (Microsoft Clarity, Google Analytics).',
      accept: 'אישור',
      reject: 'חיוניים בלבד',
      policy: 'מדיניות עוגיות'
    },
    ar: {
      title: 'ملفات تعريف الارتباط والخصوصية (القانون رقم 133/2011):',
      text: 'نستخدم تخزيناً تقنياً ضرورياً فقط، وبموافقتك الصريحة وحدها نستخدم إحصاءات مجهولة وإعادة تشغيل مجهولة للتصفح (Microsoft Clarity وGoogle Analytics).',
      accept: 'قبول',
      reject: 'الضرورية فقط',
      policy: 'سياسة ملفات تعريف الارتباط'
    },
    hi: {
      title: 'कुकीज़ और गोपनीयता (कानून सं. 133/2011):',
      text: 'हम केवल आवश्यक तकनीकी स्टोरेज का उपयोग करते हैं और – केवल आपकी स्पष्ट सहमति से – अनाम आंकड़ों और अनाम नेविगेशन रीप्ले (Microsoft Clarity, Google Analytics) का उपयोग करते हैं।',
      accept: 'स्वीकार करें',
      reject: 'केवल आवश्यक',
      policy: 'कुकी नीति'
    },
    ja: {
      title: 'Cookieとプライバシー（法律第133/2011号）:',
      text: '当サイトでは技術的に必須なストレージのみを使用し、お客様の明示的な同意がある場合に限り、匿名統計および匿名化された操作リプレイ（Microsoft Clarity、Google Analytics）を使用します。',
      accept: '同意する',
      reject: '必須のみ',
      policy: 'Cookieポリシー'
    },
    ko: {
      title: '쿠키 및 개인정보 보호(법률 제133/2011호):',
      text: '당사는 필수적인 기술 저장소만 사용하며, 귀하의 명시적 동의가 있는 경우에만 익명 통계 및 익명화된 탐색 재생(Microsoft Clarity, Google Analytics)을 사용합니다.',
      accept: '동의',
      reject: '필수 항목만',
      policy: '쿠키 정책'
    },
    zh: {
      title: 'Cookie 与隐私（第133/2011号法律）：',
      text: '我们仅使用严格必要的技术存储；仅在您明确同意后，才会启用匿名统计和匿名化浏览回放（Microsoft Clarity、Google Analytics）。',
      accept: '接受',
      reject: '仅必要',
      policy: 'Cookie 政策'
    }
  };

  function resolveLang(explicitLang) {
    var fallback = CFG.fallbackLang || (CFG.preferEn ? 'en' : 'ro');
    if (!COPY_MAP[fallback]) fallback = 'en';
    var raw = String(explicitLang || document.documentElement.getAttribute('lang') || '').trim().toLowerCase();
    var base = raw.split('-')[0];
    var code = ALIASES[base] || base;
    if (COPY_MAP[code]) return code;
    return fallback;
  }

  var lang = resolveLang();

  function safePath(raw, fallback) {
    var v = String(raw || '').trim();
    if (v.charAt(0) === '/' && v.charAt(1) !== '/' && v.indexOf('"') === -1 && v.indexOf('<') === -1) return v;
    return fallback;
  }

  function localizedUrl(kind, fallback, activeLang) {
    var useLang = activeLang || lang;
    var extra = useLang === 'ro' && CFG[kind + 'UrlRo'] ? CFG[kind + 'UrlRo'] : CFG[kind + 'Url'];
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

  function showBanner(explicitLang) {
    lang = resolveLang(explicitLang);
    var copy = COPY_MAP[lang] || COPY_MAP.en;
    var existing = document.getElementById('wsod-consent-banner');
    if (existing) existing.remove();

    var cookiesUrl = localizedUrl('cookies', lang === 'ro' ? '/ro/politica-de-cookies.html' : '/cookies.html', lang);
    var isRtl = Boolean(RTL[lang]);

    var bar = document.createElement('aside');
    bar.id = 'wsod-consent-banner';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-live', 'polite');
    bar.setAttribute('aria-label', copy.title);
    bar.setAttribute('lang', lang);
    bar.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    bar.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);width:min(720px,calc(100vw - 24px));z-index:99999;padding:15px 18px;border-radius:18px;background:rgba(9,15,28,0.96);color:#f5f7ff;border:1px solid rgba(255,255,255,0.18);box-shadow:0 16px 40px rgba(0,0,0,0.42);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:12.8px;line-height:1.5;backdrop-filter:blur(12px)';

    var row = document.createElement('div');
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between';

    var textWrap = document.createElement('div');
    textWrap.style.cssText = 'flex:1 1 380px';

    var strong = document.createElement('strong');
    strong.style.cssText = 'color:#7dd3fc';
    strong.textContent = copy.title;
    textWrap.appendChild(strong);
    textWrap.appendChild(document.createTextNode(' ' + copy.text + ' '));

    var link = document.createElement('a');
    link.href = cookiesUrl;
    link.style.cssText = 'color:#7dd3fc;text-decoration:underline;font-weight:700';
    link.textContent = copy.policy;
    textWrap.appendChild(link);
    textWrap.appendChild(document.createTextNode('.'));

    var btnWrap = document.createElement('div');
    btnWrap.style.cssText = 'display:flex;gap:8px;align-items:center;margin-inline-start:auto';

    var rejectBtn = document.createElement('button');
    rejectBtn.type = 'button';
    rejectBtn.setAttribute('data-consent', 'rejected');
    rejectBtn.style.cssText = 'padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.28);background:transparent;color:#fff;font-size:12px;font-weight:600;cursor:pointer';
    rejectBtn.textContent = copy.reject;

    var acceptBtn = document.createElement('button');
    acceptBtn.type = 'button';
    acceptBtn.setAttribute('data-consent', 'accepted');
    acceptBtn.style.cssText = 'padding:8px 18px;border-radius:999px;border:none;background:#38bdf8;color:#03121e;font-size:12px;font-weight:800;cursor:pointer';
    acceptBtn.textContent = copy.accept;

    btnWrap.appendChild(rejectBtn);
    btnWrap.appendChild(acceptBtn);
    row.appendChild(textWrap);
    row.appendChild(btnWrap);
    bar.appendChild(row);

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

  function updateLang(newLang) {
    var nextLang = resolveLang(newLang);
    var changed = nextLang !== lang;
    lang = nextLang;
    if (!changed) return;
    if (document.getElementById('wsod-consent-banner')) {
      showBanner(lang);
    }
  }

  function observeHtmlLang() {
    if (typeof MutationObserver === 'undefined') return;
    var obs = new MutationObserver(function () {
      updateLang(document.documentElement.getAttribute('lang'));
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function init() {
    lang = resolveLang();
    observeHtmlLang();
    document.addEventListener('wsod:langchange', function (ev) {
      updateLang(ev && ev.detail && ev.detail.lang);
    });
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'accepted') { bootConsent(); return; }
    if (saved === 'rejected') { return; }
    showBanner(lang);
  }

  window.wsodOpenConsent = showBanner;
  window.wsodUpdateConsentLang = updateLang;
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
