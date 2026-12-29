// Only optional features selected by this visitor may load on portfolio pages.
(() => {
  const cfg = window.WSOD_CONSENT || {};
  const key = 'wsodonline_cookie_consent_v3';
  const lifetime = 180 * 86400000;
  const legal = !document.querySelector('.wsod-legal-links');
  const translations = {
    // title, explanation, statistics, replay, decline, save, accept, policy
    en: ["Cookie settings", "We use necessary cookies for security. Choose optional features below. You can change your choice at any time.", "Usage statistics", "Session recordings", "Reject all", "Save selection", "Accept all", "Cookie Policy"],
    ro: ["Setări cookie-uri", "Folosim cookie-uri necesare pentru securitatea site-ului. Puteți alege separat serviciile opționale de mai jos și vă puteți modifica oricând opțiunile.", "Statistici de utilizare", "Înregistrarea navigării", "Refuz toate opțiunile", "Salvez selecția", "Accept toate opțiunile", "Politica privind cookie-urile"],
    ru: ["Настройки cookie", "Необходимые файлы cookie обеспечивают безопасность сайта. Выберите дополнительные функции. Вы можете изменить выбор в любое время.", "Статистика посещений", "Запись сеансов", "Отклонить все", "Сохранить выбор", "Принять все", "Политика cookies"],
    fr: ["Paramètres des cookies", "Les cookies nécessaires assurent la sécurité du site. Vous pouvez choisir les services facultatifs et modifier votre choix à tout moment.", "Statistiques de fréquentation", "Enregistrement des sessions", "Tout refuser", "Enregistrer le choix", "Tout accepter", "Politique de cookies"],
    de: ["Cookie-Einstellungen", "Notwendige Cookies schützen die Website. Wählen Sie die optionalen Dienste aus. Sie können Ihre Auswahl jederzeit ändern.", "Nutzungsstatistiken", "Sitzungsaufzeichnungen", "Alle ablehnen", "Auswahl speichern", "Alle akzeptieren", "Cookie-Richtlinie"],
    es: ["Configuración de cookies", "Usamos cookies necesarias para la seguridad del sitio. Puede elegir los servicios opcionales y modificar su elección en cualquier momento.", "Estadísticas de uso", "Grabación de sesiones", "Rechazar todo", "Guardar selección", "Aceptar todo", "Política de cookies"],
    it: ["Impostazioni dei cookie", "I cookie necessari proteggono il sito. È possibile scegliere i servizi facoltativi e modificare le preferenze in qualsiasi momento.", "Statistiche di utilizzo", "Registrazione delle sessioni", "Rifiuta tutti", "Salva selezione", "Accetta tutti", "Informativa sui cookie"],
    pt: ["Definições de cookies", "Usamos cookies necessários para a segurança do site. Pode escolher os serviços opcionais e alterar a sua escolha a qualquer momento.", "Estatísticas de utilização", "Gravação de sessões", "Rejeitar tudo", "Guardar seleção", "Aceitar tudo", "Política de cookies"],
    nl: ["Cookie-instellingen", "Noodzakelijke cookies beveiligen de website. U kunt optionele diensten kiezen en uw keuze op elk moment wijzigen.", "Gebruiksstatistieken", "Sessieopnamen", "Alles weigeren", "Keuze opslaan", "Alles accepteren", "Cookiebeleid"],
    pl: ["Ustawienia plików cookie", "Niezbędne pliki cookie zapewniają bezpieczeństwo strony. Można wybrać opcjonalne usługi i zmienić wybór w dowolnym momencie.", "Statystyki korzystania", "Nagrania sesji", "Odrzuć wszystkie", "Zapisz wybór", "Zaakceptuj wszystkie", "Polityka cookies"],
    sv: ["Inställningar för kakor", "Nödvändiga kakor skyddar webbplatsen. Välj valfria tjänster nedan. Du kan ändra ditt val när som helst.", "Användningsstatistik", "Sessionsinspelningar", "Avvisa alla", "Spara val", "Godkänn alla", "Cookiepolicy"],
    no: ["Innstillinger for informasjonskapsler", "Nødvendige informasjonskapsler beskytter nettstedet. Velg valgfrie tjenester nedenfor. Valget kan endres når som helst.", "Bruksstatistikk", "Øktopptak", "Avvis alle", "Lagre valg", "Godta alle", "Retningslinjer for informasjonskapsler"],
    da: ["Cookieindstillinger", "Nødvendige cookies beskytter webstedet. Vælg valgfrie tjenester nedenfor. Du kan altid ændre dit valg.", "Brugsstatistik", "Sessionsoptagelser", "Afvis alle", "Gem valg", "Acceptér alle", "Cookiepolitik"],
    fi: ["Evästeasetukset", "Välttämättömät evästeet suojaavat sivustoa. Voit valita lisäpalvelut alta ja muuttaa valintaasi milloin tahansa.", "Käyttötilastot", "Istuntojen tallennus", "Hylkää kaikki", "Tallenna valinta", "Hyväksy kaikki", "Evästekäytäntö"],
    is: ["Vafrakökustillingar", "Nauðsynlegar vafrakökur vernda vefsvæðið. Veldu valfrjálsa þjónustu hér að neðan. Þú getur breytt valinu hvenær sem er.", "Notkunartölfræði", "Upptökur af lotum", "Hafna öllu", "Vista val", "Samþykkja allt", "Vafrakökustefna"],
    et: ["Küpsiste seaded", "Vajalikud küpsised kaitsevad veebisaiti. Lisateenused saate valida allpool ja valikut igal ajal muuta.", "Kasutusstatistika", "Seansside salvestamine", "Keeldu kõigist", "Salvesta valik", "Nõustu kõigiga", "Küpsiste poliitika"],
    lv: ["Sīkdatņu iestatījumi", "Nepieciešamās sīkdatnes aizsargā vietni. Varat izvēlēties papildu pakalpojumus un jebkurā brīdī mainīt izvēli.", "Lietošanas statistika", "Sesiju ieraksti", "Noraidīt visas", "Saglabāt izvēli", "Piekrist visām", "Sīkdatņu politika"],
    lt: ["Slapukų nustatymai", "Būtinieji slapukai užtikrina svetainės saugumą. Galite pasirinkti papildomas paslaugas ir bet kada pakeisti pasirinkimą.", "Naudojimo statistika", "Seansų įrašai", "Atmesti visus", "Išsaugoti pasirinkimą", "Priimti visus", "Slapukų politika"],
    cs: ["Nastavení cookies", "Nezbytné cookies chrání web. Volitelné služby si můžete vybrat níže a svou volbu kdykoli změnit.", "Statistiky používání", "Záznamy relací", "Odmítnout vše", "Uložit výběr", "Přijmout vše", "Zásady cookies"],
    sk: ["Nastavenia cookies", "Nevyhnutné cookies chránia web. Voliteľné služby si môžete vybrať nižšie a svoj výber kedykoľvek zmeniť.", "Štatistiky používania", "Záznamy relácií", "Odmietnuť všetko", "Uložiť výber", "Prijať všetko", "Zásady cookies"],
    hu: ["Sütibeállítások", "A szükséges sütik a webhely biztonságát szolgálják. Az opcionális szolgáltatásokat alább választhatja ki, és választását bármikor módosíthatja.", "Használati statisztikák", "Munkamenetek rögzítése", "Összes elutasítása", "Kiválasztás mentése", "Összes elfogadása", "Süti szabályzat"],
    sl: ["Nastavitve piškotkov", "Nujni piškotki varujejo spletno mesto. Izberite dodatne storitve spodaj. Izbiro lahko kadar koli spremenite.", "Statistika uporabe", "Snemanje sej", "Zavrni vse", "Shrani izbiro", "Sprejmi vse", "Politika piškotkov"],
    hr: ["Postavke kolačića", "Nužni kolačići štite web-mjesto. Odaberite dodatne usluge u nastavku. Odabir možete promijeniti u bilo kojem trenutku.", "Statistika korištenja", "Snimanje sesija", "Odbij sve", "Spremi odabir", "Prihvati sve", "Politika kolačića"],
    sr: ["Подешавања колачића", "Неопходни колачићи штите сајт. Изаберите додатне услуге у наставку. Избор можете променити у сваком тренутку.", "Статистика коришћења", "Снимање сесија", "Одбиј све", "Сачувај избор", "Прихвати све", "Политика колачића"],
    bg: ["Настройки за бисквитки", "Необходимите бисквитки защитават сайта. Изберете допълнителните услуги по-долу. Можете да промените избора си по всяко време.", "Статистика за използването", "Записи на сесиите", "Отказ на всички", "Запазване на избора", "Приемане на всички", "Политика за бисквитки"],
    el: ["Ρυθμίσεις cookie", "Τα απαραίτητα cookie προστατεύουν τον ιστότοπο. Επιλέξτε τις προαιρετικές υπηρεσίες. Μπορείτε να αλλάξετε την επιλογή σας οποτεδήποτε.", "Στατιστικά χρήσης", "Καταγραφή συνεδριών", "Απόρριψη όλων", "Αποθήκευση επιλογής", "Αποδοχή όλων", "Πολιτική cookies"],
    tr: ["Çerez ayarları", "Zorunlu çerezler site güvenliğini sağlar. İsteğe bağlı hizmetleri aşağıdan seçebilir ve seçiminizi istediğiniz zaman değiştirebilirsiniz.", "Kullanım istatistikleri", "Oturum kayıtları", "Tümünü reddet", "Seçimi kaydet", "Tümünü kabul et", "Çerez Politikası"],
    uk: ["Налаштування cookie", "Необхідні файли cookie захищають сайт. Виберіть додаткові послуги нижче. Ви можете змінити свій вибір будь-коли.", "Статистика використання", "Запис сеансів", "Відхилити всі", "Зберегти вибір", "Прийняти всі", "Політика cookies"],
    he: ["הגדרות עוגיות", "עוגיות הכרחיות משמשות לאבטחת האתר. ניתן לבחור שירותים נוספים ולשנות את הבחירה בכל עת.", "נתוני שימוש", "הקלטת ביקורים", "דחיית הכול", "שמירת הבחירה", "אישור הכול", "מדיניות עוגיות"],
    ar: ["إعدادات ملفات تعريف الارتباط", "نستخدم ملفات ضرورية لأمان الموقع. يمكنكم اختيار الخدمات الاختيارية أدناه وتغيير اختياراتكم في أي وقت.", "إحصاءات الاستخدام", "تسجيل الجلسات", "رفض الكل", "حفظ الاختيار", "قبول الكل", "سياسة ملفات تعريف الارتباط"],
    hi: ["कुकी सेटिंग", "वेबसाइट की सुरक्षा के लिए ज़रूरी कुकी इस्तेमाल होती हैं। नीचे वैकल्पिक सेवाएँ चुनें। आप अपना चयन कभी भी बदल सकते हैं।", "उपयोग के आँकड़े", "सत्र की रिकॉर्डिंग", "सभी अस्वीकार करें", "चयन सहेजें", "सभी स्वीकार करें", "कुकी नीति"],
    ja: ["Cookie の設定", "サイトの安全性を確保するために必要な Cookie を使用します。任意のサービスは以下から選択でき、いつでも変更できます。", "利用統計", "セッションの記録", "すべて拒否", "選択を保存", "すべて許可", "Cookieポリシー"],
    ko: ["쿠키 설정", "사이트 보안을 위해 필수 쿠키를 사용합니다. 아래에서 선택 서비스를 고르고 언제든지 선택을 변경할 수 있습니다.", "이용 통계", "세션 기록", "모두 거부", "선택 저장", "모두 허용", "쿠키 정책"],
    zh: ["Cookie 设置", "我们使用必要的 Cookie 来保护网站安全。您可以选择以下可选服务，并随时更改选择。", "使用统计", "会话录制", "全部拒绝", "保存选择", "全部接受", "Cookie 政策"],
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
    const [title, text, stats, replay, reject, save, accept, policy] = translations[lang];
    const current = read();
    const checked = panel ? [...panel.querySelectorAll('input')].map(i => i.checked) :
      [Boolean(current?.stats),Boolean(current?.replay)];
    if (!panel) {
      panel = document.createElement('aside');
      panel.id = 'wsod-consent-banner';
      panel.setAttribute('role','dialog');
      panel.setAttribute('aria-labelledby','privacy-heading');
      panel.setAttribute('aria-describedby','privacy-description');
      panel.setAttribute('data-clarity-mask','true');
      panel.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.stopPropagation(); close(); }
      });
      panel.addEventListener('click', e => {
        e.stopPropagation();
        const button = e.target.closest('button');
        if (!button) return;
        const action = button.dataset.consent;
        const [stats,replay] = panel.querySelectorAll('input');
        if (action === 'selected') update(stats.checked,replay.checked);
        else update(action === 'accepted',action === 'accepted');
      });
      document.body.appendChild(panel);
    }
    panel.lang = lang;
    panel.dir = ['ar','he'].includes(lang) ? 'rtl' : 'ltr';
    panel.innerHTML = `
      <h2 id="privacy-heading">${title}</h2>
      <p id="privacy-description">${text} <a target="_blank" rel="noopener" href="${lang === 'ro' ? '/ro/politica-de-cookies.html' : '/cookies.html'}">${policy}</a></p>
      <label><input type="checkbox" name="stats"><span>${stats} (wsod.cloud)</span></label>
      <label><input type="checkbox" name="replay"><span>${replay} (Microsoft Clarity)</span></label>
      <div class="actions">
        <button type="button" data-consent="rejected">${reject}</button>
        <button type="button" data-consent="selected">${save}</button>
        <button type="button" data-consent="accepted">${accept}</button>
      </div>`;
    panel.querySelectorAll('input').forEach((el,i) => el.checked = checked[i]);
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
