// Only optional features selected by this visitor may load on portfolio pages.
(() => {
  const cfg = window.WSOD_CONSENT || {};
  const key = 'wsodonline_cookie_consent_v3';
  const lifetime = 180 * 86400000;
  const legal = !document.querySelector('.wsod-legal-links');
  const translations = {
    // title, explanation, statistics, replay, decline, save, accept, policy
    en: ["Cookie settings", "With your consent, we use cookies to measure visits and record interactions.", "Usage statistics", "Session recordings", "Reject", "Save selection", "Accept", "Details", "Settings"],
    ro: ["Setări cookie-uri", "Cu acordul dvs., folosim cookie-uri pentru statistici și înregistrarea interacțiunilor.", "Statistici de utilizare", "Înregistrarea navigării", "Refuz", "Salvez selecția", "Accept", "Detalii", "Setări"],
    ru: ["Настройки cookie", "С вашего согласия мы используем cookie для статистики и записи действий на сайте.", "Статистика посещений", "Запись сеансов", "Отклонить", "Сохранить выбор", "Принять", "Подробнее", "Настройки"],
    fr: ["Paramètres des cookies", "Avec votre accord, nous utilisons des cookies pour les statistiques et l’enregistrement des sessions.", "Statistiques de fréquentation", "Enregistrement des sessions", "Refuser", "Enregistrer le choix", "Accepter", "Détails", "Réglages"],
    de: ["Cookie-Einstellungen", "Cookie-Einstellungen · Nutzungsstatistiken · Sitzungsaufzeichnungen.", "Nutzungsstatistiken", "Sitzungsaufzeichnungen", "Alle ablehnen", "Auswahl speichern", "Alle akzeptieren", "Cookie-Richtlinie", "Cookie-Einstellungen"],
    es: ["Configuración de cookies", "Configuración de cookies · Estadísticas de uso · Grabación de sesiones.", "Estadísticas de uso", "Grabación de sesiones", "Rechazar todo", "Guardar selección", "Aceptar todo", "Política de cookies", "Configuración de cookies"],
    it: ["Impostazioni dei cookie", "Impostazioni dei cookie · Statistiche di utilizzo · Registrazione delle sessioni.", "Statistiche di utilizzo", "Registrazione delle sessioni", "Rifiuta tutti", "Salva selezione", "Accetta tutti", "Informativa sui cookie", "Impostazioni dei cookie"],
    pt: ["Definições de cookies", "Definições de cookies · Estatísticas de utilização · Gravação de sessões.", "Estatísticas de utilização", "Gravação de sessões", "Rejeitar tudo", "Guardar seleção", "Aceitar tudo", "Política de cookies", "Definições de cookies"],
    nl: ["Cookie-instellingen", "Cookie-instellingen · Gebruiksstatistieken · Sessieopnamen.", "Gebruiksstatistieken", "Sessieopnamen", "Alles weigeren", "Keuze opslaan", "Alles accepteren", "Cookiebeleid", "Cookie-instellingen"],
    pl: ["Ustawienia plików cookie", "Ustawienia plików cookie · Statystyki korzystania · Nagrania sesji.", "Statystyki korzystania", "Nagrania sesji", "Odrzuć wszystkie", "Zapisz wybór", "Zaakceptuj wszystkie", "Polityka cookies", "Ustawienia plików cookie"],
    sv: ["Inställningar för kakor", "Inställningar för kakor · Användningsstatistik · Sessionsinspelningar.", "Användningsstatistik", "Sessionsinspelningar", "Avvisa alla", "Spara val", "Godkänn alla", "Cookiepolicy", "Inställningar för kakor"],
    no: ["Innstillinger for informasjonskapsler", "Innstillinger for informasjonskapsler · Bruksstatistikk · Øktopptak.", "Bruksstatistikk", "Øktopptak", "Avvis alle", "Lagre valg", "Godta alle", "Retningslinjer for informasjonskapsler", "Innstillinger for informasjonskapsler"],
    da: ["Cookieindstillinger", "Cookieindstillinger · Brugsstatistik · Sessionsoptagelser.", "Brugsstatistik", "Sessionsoptagelser", "Afvis alle", "Gem valg", "Acceptér alle", "Cookiepolitik", "Cookieindstillinger"],
    fi: ["Evästeasetukset", "Evästeasetukset · Käyttötilastot · Istuntojen tallennus.", "Käyttötilastot", "Istuntojen tallennus", "Hylkää kaikki", "Tallenna valinta", "Hyväksy kaikki", "Evästekäytäntö", "Evästeasetukset"],
    is: ["Vafrakökustillingar", "Vafrakökustillingar · Notkunartölfræði · Upptökur af lotum.", "Notkunartölfræði", "Upptökur af lotum", "Hafna öllu", "Vista val", "Samþykkja allt", "Vafrakökustefna", "Vafrakökustillingar"],
    et: ["Küpsiste seaded", "Küpsiste seaded · Kasutusstatistika · Seansside salvestamine.", "Kasutusstatistika", "Seansside salvestamine", "Keeldu kõigist", "Salvesta valik", "Nõustu kõigiga", "Küpsiste poliitika", "Küpsiste seaded"],
    lv: ["Sīkdatņu iestatījumi", "Sīkdatņu iestatījumi · Lietošanas statistika · Sesiju ieraksti.", "Lietošanas statistika", "Sesiju ieraksti", "Noraidīt visas", "Saglabāt izvēli", "Piekrist visām", "Sīkdatņu politika", "Sīkdatņu iestatījumi"],
    lt: ["Slapukų nustatymai", "Slapukų nustatymai · Naudojimo statistika · Seansų įrašai.", "Naudojimo statistika", "Seansų įrašai", "Atmesti visus", "Išsaugoti pasirinkimą", "Priimti visus", "Slapukų politika", "Slapukų nustatymai"],
    cs: ["Nastavení cookies", "Nastavení cookies · Statistiky používání · Záznamy relací.", "Statistiky používání", "Záznamy relací", "Odmítnout vše", "Uložit výběr", "Přijmout vše", "Zásady cookies", "Nastavení cookies"],
    sk: ["Nastavenia cookies", "Nastavenia cookies · Štatistiky používania · Záznamy relácií.", "Štatistiky používania", "Záznamy relácií", "Odmietnuť všetko", "Uložiť výber", "Prijať všetko", "Zásady cookies", "Nastavenia cookies"],
    hu: ["Sütibeállítások", "Sütibeállítások · Használati statisztikák · Munkamenetek rögzítése.", "Használati statisztikák", "Munkamenetek rögzítése", "Összes elutasítása", "Kiválasztás mentése", "Összes elfogadása", "Süti szabályzat", "Sütibeállítások"],
    sl: ["Nastavitve piškotkov", "Nastavitve piškotkov · Statistika uporabe · Snemanje sej.", "Statistika uporabe", "Snemanje sej", "Zavrni vse", "Shrani izbiro", "Sprejmi vse", "Politika piškotkov", "Nastavitve piškotkov"],
    hr: ["Postavke kolačića", "Postavke kolačića · Statistika korištenja · Snimanje sesija.", "Statistika korištenja", "Snimanje sesija", "Odbij sve", "Spremi odabir", "Prihvati sve", "Politika kolačića", "Postavke kolačića"],
    sr: ["Подешавања колачића", "Подешавања колачића · Статистика коришћења · Снимање сесија.", "Статистика коришћења", "Снимање сесија", "Одбиј све", "Сачувај избор", "Прихвати све", "Политика колачића", "Подешавања колачића"],
    bg: ["Настройки за бисквитки", "Настройки за бисквитки · Статистика за използването · Записи на сесиите.", "Статистика за използването", "Записи на сесиите", "Отказ на всички", "Запазване на избора", "Приемане на всички", "Политика за бисквитки", "Настройки за бисквитки"],
    el: ["Ρυθμίσεις cookie", "Ρυθμίσεις cookie · Στατιστικά χρήσης · Καταγραφή συνεδριών.", "Στατιστικά χρήσης", "Καταγραφή συνεδριών", "Απόρριψη όλων", "Αποθήκευση επιλογής", "Αποδοχή όλων", "Πολιτική cookies", "Ρυθμίσεις cookie"],
    tr: ["Çerez ayarları", "Çerez ayarları · Kullanım istatistikleri · Oturum kayıtları.", "Kullanım istatistikleri", "Oturum kayıtları", "Tümünü reddet", "Seçimi kaydet", "Tümünü kabul et", "Çerez Politikası", "Çerez ayarları"],
    uk: ["Налаштування cookie", "Налаштування cookie · Статистика використання · Запис сеансів.", "Статистика використання", "Запис сеансів", "Відхилити всі", "Зберегти вибір", "Прийняти всі", "Політика cookies", "Налаштування cookie"],
    he: ["הגדרות עוגיות", "הגדרות עוגיות · נתוני שימוש · הקלטת ביקורים.", "נתוני שימוש", "הקלטת ביקורים", "דחיית הכול", "שמירת הבחירה", "אישור הכול", "מדיניות עוגיות", "הגדרות עוגיות"],
    ar: ["إعدادات ملفات تعريف الارتباط", "إعدادات ملفات تعريف الارتباط · إحصاءات الاستخدام · تسجيل الجلسات.", "إحصاءات الاستخدام", "تسجيل الجلسات", "رفض الكل", "حفظ الاختيار", "قبول الكل", "سياسة ملفات تعريف الارتباط", "إعدادات ملفات تعريف الارتباط"],
    hi: ["कुकी सेटिंग", "कुकी सेटिंग · उपयोग के आँकड़े · सत्र की रिकॉर्डिंग.", "उपयोग के आँकड़े", "सत्र की रिकॉर्डिंग", "सभी अस्वीकार करें", "चयन सहेजें", "सभी स्वीकार करें", "कुकी नीति", "कुकी सेटिंग"],
    ja: ["Cookie の設定", "Cookie の設定 · 利用統計 · セッションの記録.", "利用統計", "セッションの記録", "すべて拒否", "選択を保存", "すべて許可", "Cookieポリシー", "Cookie の設定"],
    ko: ["쿠키 설정", "쿠키 설정 · 이용 통계 · 세션 기록.", "이용 통계", "세션 기록", "모두 거부", "선택 저장", "모두 허용", "쿠키 정책", "쿠키 설정"],
    zh: ["Cookie 设置", "Cookie 设置 · 使用统计 · 会话录制.", "使用统计", "会话录制", "全部拒绝", "保存选择", "全部接受", "Cookie 政策", "Cookie 设置"],
  };
  let pending, visit, expiry, launch, tag, panel, lang;
  const links = document.querySelectorAll('.wsod-legal-links a');
  function localize(value) {
    const code = String(value || document.documentElement.lang).toLowerCase().split('-')[0];
    const next = Object.hasOwn(translations, code) ? code : 'en';
    if (lang === next) return;
    lang = next;
    document.querySelectorAll('[data-privacy-settings]').forEach(button => button.textContent = translations[lang][0]);
    const pages = lang === 'ro'
      ? [[cfg.privacyUrlRo, 'Confidențialitate'],[cfg.cookiesUrlRo, translations.ro[7]],[cfg.termsUrlRo,'Termeni de utilizare']]
      : [[cfg.privacyUrl,'Privacy Policy'],[cfg.cookiesUrl,'Cookie Policy'],[cfg.termsUrl,'Terms of Use']];
    links.forEach((a,i) => {
      if (!pages[i]?.[0]) return;
      a.href = pages[i][0];
      a.textContent = pages[i][1];
      a.lang = lang === 'ro' ? 'ro' : 'en';
    });
    if (panel) render();
  }

  function read() {
    try {
      const item = pending || JSON.parse(localStorage.getItem(key));
      const now = Date.now();
      if (item && typeof item.stats === 'boolean' && typeof item.replay === 'boolean' &&
          Number.isFinite(item.until) && item.until > now && item.until <= now + lifetime) return item;
      if (item) localStorage.removeItem(key);
    } catch {}
    return null;
  }

  function update(stats, replay) {
    pending = { stats, replay, until:Date.now() + lifetime };
    try {
      localStorage.setItem(key,JSON.stringify(pending));
      pending = null;
    } catch {}
    close();
    sync();
  }

  function post(event, seconds = 0, label = '') {
    if (!visit || !read()?.stats) return;
    const data = {
      s:'wsodonline', e:event, p:location.pathname, d:seconds, lb:label,
      sc:event === 'leave' ? visit.scroll : 0, sid:visit.id,
      lg:navigator.language, vw:screen.width+'x'+screen.height
    };
    if (event === 'view') {
      if (document.referrer) {
        try { data.r = new URL(document.referrer).origin; } catch {}
      }
      const qs = new URLSearchParams(location.search);
      for (const [k,v] of [['us','source'],['um','medium'],['uc','campaign'],['un','content']]) {
        const part = qs.get('utm_'+v);
        if (part && /^[\w.-]{1,60}$/.test(part)) data[k] = part;
      }
      data.utm = [data.us,data.um,data.uc].filter(Boolean).join(' / ').slice(0,60);
    }
    fetch('https://wsod.cloud/api/public/pulse-hit', {
      method:'POST', body:JSON.stringify(data), keepalive:true, credentials:'omit', referrerPolicy:'origin'
    }).catch(() => {});
  }

  function startReplay() {
    if (tag || launch || !cfg.clarityId) return;
    launch = setTimeout(() => {
      launch = null;
      if (!read()?.replay || legal) return;
      document.querySelectorAll('form,input,textarea,select,[data-sensitive]').forEach(el => {
        el.setAttribute('data-clarity-mask','true');
      });
      window.clarity = window.clarity || function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
      window.clarity('consentv2', { ad_Storage:'denied', analytics_Storage:'granted' });
      tag = document.createElement('script');
      tag.async = true;
      tag.id = 'wsod-clarity-tag';
      tag.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(cfg.clarityId);
      document.head.appendChild(tag);
    }, 2400);
  }

  function stopReplay() {
    clearTimeout(launch);
    launch = null;
    if (tag) {
      try { window.clarity('consentv2', { ad_Storage:'denied', analytics_Storage:'denied' }); } catch {}
      tag.remove();
    }
    try {
      for (const name of ['_clck','_clsk']) {
        for (const domain of ['', '; Domain=' + location.hostname.replace(/^www\./,'')]) {
          document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax'+domain;
        }
      }
      sessionStorage.removeItem('_cltk');
    } catch {}
    // Denied ConsentV2 alone still allows cookieless replay. Unload the SDK.
    if (tag) location.reload();
  }
  function sync() {
    const choice = read();
    clearTimeout(expiry);
    if (choice) expiry = setTimeout(sync, Math.min(86400000,choice.until - Date.now() + 1));
    if (legal || !choice?.stats) visit = null;
    else if (!visit) {
      visit = { id:Math.random().toString(36).slice(2,12), start:Date.now(), scroll:0 };
      post('view');
    }
    if (!choice?.replay) stopReplay();
    else if (!legal) startReplay();
    return choice;
  }

  function close() {
    panel?.remove();
    panel = null;
  }

  function render() {
    const [title, text, stats, replay, reject, save, accept, policy, toggle] = translations[lang];
    const current = read();
    const checked = panel ? [...panel.querySelectorAll('input')].map(i => i.checked) :
      [Boolean(current?.stats),Boolean(current?.replay)];
    if (!panel) {
      panel = document.createElement('aside');
      panel.id = 'wsod-consent-banner';
      panel.setAttribute('role','dialog');
      panel.setAttribute('aria-label',title);
      panel.setAttribute('aria-describedby','privacy-description');
      panel.setAttribute('data-clarity-mask','true');
      panel.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.stopPropagation(); close(); }
      });
      panel.addEventListener('click', e => {
        e.stopPropagation();
        const button = e.target.closest('button');
        if (!button) return;
        if (button.hasAttribute('aria-expanded')) {
          expand(button.getAttribute('aria-expanded') !== 'true');
          return;
        }
        const action = button.dataset.consent;
        if (!action) return;
        const [stats,replay] = panel.querySelectorAll('input');
        if (action === 'selected') update(stats.checked,replay.checked);
        else update(action === 'accepted',action === 'accepted');
      });
      document.body.appendChild(panel);
    }
    const wasOpen = !!panel.querySelector('[aria-expanded="true"]');
    panel.setAttribute('aria-label',title);
    panel.lang = lang;
    panel.dir = ['ar','he'].includes(lang) ? 'rtl' : 'ltr';
    panel.innerHTML = `
      <p id="privacy-description">${text} <a target="_blank" rel="noopener" href="${lang === 'ro' ? '/ro/politica-de-cookies.html' : '/cookies.html'}">${policy}</a> <button type="button" aria-controls="wsod-options" aria-expanded="false">${toggle}</button></p>
      <div id="wsod-options" hidden>
      <label><input type="checkbox" name="stats"><span>${stats} (wsod.cloud)</span></label>
      <label><input type="checkbox" name="replay"><span>${replay} (Microsoft Clarity)</span></label>
      </div>
      <div class="actions">
        <button type="button" data-consent="rejected">${reject}</button>
        <button type="button" data-consent="selected">${save}</button>
        <button type="button" data-consent="accepted">${accept}</button>
      </div>`;
    panel.querySelectorAll('input').forEach((el,i) => el.checked = checked[i]);
    expand(wasOpen);
  }
  function expand(value) {
    panel.querySelector('[aria-expanded]').setAttribute('aria-expanded',String(value));
    panel.querySelector('#wsod-options').hidden = !value;
    panel.querySelector('[data-consent="selected"]').hidden = !value;
  }

  function leave() {
    if (!visit || visit.sent) return;
    visit.sent = true;
    const seconds = Math.round((Date.now() - visit.start)/1000);
    if (seconds >= 1) post('leave',seconds);
  }
  addEventListener('scroll', () => {
    if (!visit) return;
    const available = document.documentElement.scrollHeight - innerHeight;
    if (available > 0) visit.scroll = Math.max(visit.scroll,Math.min(100,Math.round(100 * scrollY/available)));
  }, {passive:true});
  addEventListener('pagehide',leave);
  addEventListener('pageshow', e => { if (e.persisted) sync(); });
  document.addEventListener('visibilitychange',() => document.hidden ? leave() : sync());
  document.addEventListener('click', e => {
    const el = e.target.closest?.('button,a');
    if (!el) return;
    if (el.hasAttribute('data-privacy-settings')) {
      e.preventDefault();
      render();
      expand(true);
      panel.querySelector('input').focus({preventScroll:true});
      return;
    }
    if (!visit || panel || el.closest('nav.wsod-legal-links')) return;
    const h = el.getAttribute('href') || '';
    if (h.startsWith('tel:')) post('call',0,'Telefon');
    else if (/wa\.me|whatsapp\.com/.test(h)) post('lead',0,'WhatsApp');
    else if (h.includes('t.me/')) post('lead',0,'Telegram');
    else if (h.includes('wsod.cloud')) post('click',0,'wsod.cloud');
    else if (el.tagName === 'BUTTON') post('click',0,'Buton');
  });
  addEventListener('storage', e => {
    if (e.key === key || e.key === null) {
      pending = null;
      close();
      sync();
    }
  });
  window.wsodUpdateConsentLang = localize;
  window.wsodOpenConsent = render;
  window.wsodResetConsent = () => update(false,false);
  document.addEventListener('wsod:langchange', e => localize(e.detail?.lang));
  localize();
  try {
    sessionStorage.removeItem('wsod_p_sid');
    const old = localStorage.getItem('wsodonline_cookie_consent_v2');
    if (old === 'rejected' && !read()) update(false,false);
    if (old) localStorage.removeItem('wsodonline_cookie_consent_v2');
  } catch {}
  if (!sync() && !legal) render();
})();
