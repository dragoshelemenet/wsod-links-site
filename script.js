(() => {
  const WSOD_ORIGIN = 'https://wsod.cloud';
  const CATALOG_URL = 'https://wsod.cloud/visual-catalog.json';
  const VALID_LANGS = new Set(['en', 'ru', 'fr', 'ro']);
  const VALID_CATS = new Set(['video', 'foto', 'grafica', 'website', 'audio', 'meta-ads']);

  const RO_COUNTRIES = new Set(['RO', 'MD']);
  const RU_COUNTRIES = new Set(['RU', 'BY', 'KZ', 'UA', 'KG', 'UZ', 'TJ', 'TM', 'AM', 'AZ', 'GE']);
  const FR_COUNTRIES = new Set(['FR', 'BE', 'CH', 'LU', 'MC', 'SN', 'CI', 'CM', 'MA', 'TN', 'DZ', 'RE', 'GP', 'MQ']);

  const WA_MESSAGES = {
    en: "Hi! I'd like to discuss a project.",
    ru: 'Здравствуйте! Хочу обсудить проект.',
    fr: "Bonjour ! Je souhaite discuter d'un projet.",
    ro: 'Bună ziua, doresc să fac o comandă!',
  };

  let currentLang = 'en';
  let catalog = null;
  let activeItems = [];
  let renderedCount = 0;
  let activeRouteKey = null;
  let lightboxIndex = -1;
  let activeAudioEl = null;
  let activeAudioBtn = null;

  const homeView = document.getElementById('homeView');
  const explorerView = document.getElementById('explorerView');
  const explorerGrid = document.getElementById('explorerGrid');
  const explorerExtLink = document.getElementById('explorerExtLink');
  const explorerBackBtn = document.getElementById('explorerBackBtn');
  const explorerSentinel = document.getElementById('explorerSentinel');
  const brandsSection = document.getElementById('brandsSection');
  const brandsTrack = document.getElementById('brandsTrack');
  const lightbox = document.getElementById('lightbox');
  const lightboxStage = document.getElementById('lightboxStage');
  const lbExternal = document.getElementById('lbExternal');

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
    currentLang = VALID_LANGS.has(lang) ? lang : 'en';
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-wsod-route]').forEach((el) => {
      const route = el.getAttribute('data-wsod-route') || '';
      el.setAttribute('href', buildWsodUrl(currentLang, route));
    });

    if (activeRouteKey && explorerExtLink) {
      const route = VALID_CATS.has(activeRouteKey) ? `/${activeRouteKey}` : '';
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, route));
    }

    const waHref = `https://api.whatsapp.com/send?phone=40727205689&text=${encodeURIComponent(WA_MESSAGES[currentLang])}`;
    const dockWa = document.getElementById('dockWhatsapp');
    const fabWa = document.getElementById('fabWhatsapp');
    if (dockWa) dockWa.setAttribute('href', waHref);
    if (fabWa) fabWa.setAttribute('href', waHref);

    document.querySelectorAll('.flag-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (persistManual) {
      try {
        sessionStorage.setItem('wsod_online_lang', currentLang);
      } catch (_) {}
    }
  }

  async function detectCountryFromCloudflare() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    try {
      const res = await fetch('/cdn-cgi/trace', { cache: 'no-store', signal: controller.signal });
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
      const res = await fetch('https://api.country.is/', { cache: 'no-store', signal: controller.signal });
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
    applyLanguage(browserToLang(), false);

    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get('lang') || '').toLowerCase();
    if (VALID_LANGS.has(paramLang)) {
      applyLanguage(paramLang, false);
      return;
    }

    try {
      const saved = sessionStorage.getItem('wsod_online_lang');
      if (saved && VALID_LANGS.has(saved)) {
        applyLanguage(saved, false);
        return;
      }
    } catch (_) {}

    let country = await detectCountryFromCloudflare();
    if (!country) country = await detectCountryFromFallbackApi();
    const ipLang = countryToLang(country);
    if (ipLang) applyLanguage(ipLang, false);
  }

  // =========================
  // LIVE WSOD.CLOUD DATABASE CATALOG
  // =========================
  async function loadCatalog() {
    try {
      const res = await fetch(CATALOG_URL, { cache: 'default' });
      if (!res.ok) return;
      catalog = await res.json();
      populateFolderPeeks();
      populateBrandsStrip();
      syncFromHash();
    } catch (_) {}
  }

  function populateFolderPeeks() {
    if (!catalog || !catalog.previews) return;
    document.querySelectorAll('.folder-peek-deck[data-peek]').forEach((deck) => {
      const cat = deck.getAttribute('data-peek');
      let urls = (catalog.previews[cat] || []).slice(0, 3);
      if (urls.length === 1) {
        urls = [urls[0], urls[0], urls[0]];
      } else if (urls.length === 2) {
        urls = [urls[0], urls[1], urls[0]];
      }
      deck.innerHTML = '';
      urls.forEach((src, i) => {
        const card = document.createElement('div');
        card.className = `folder-peek-card folder-peek-card-${i + 1}`;
        const img = document.createElement('img');
        img.src = src;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        card.appendChild(img);
        deck.appendChild(card);
      });
    });
  }

  function populateBrandsStrip() {
    if (!catalog || !Array.isArray(catalog.brands) || !brandsTrack || !brandsSection) return;
    const withMedia = catalog.brands.filter((b) => b.logo);
    if (withMedia.length === 0) return;

    brandsTrack.innerHTML = '';
    const doubled = [...withMedia, ...withMedia];
    doubled.forEach((brand) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brand-orb';
      btn.setAttribute('aria-label', brand.slug || 'Brand');
      btn.addEventListener('click', () => {
        window.location.hash = `brand/${encodeURIComponent(brand.id)}`;
      });

      const img = document.createElement('img');
      img.src = brand.logo;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      btn.appendChild(img);
      brandsTrack.appendChild(btn);
    });

    brandsSection.hidden = false;
  }

  // =========================
  // ZERO-TEXT VISUAL EXPLORER
  // =========================
  function stopActiveAudio() {
    if (activeAudioEl) {
      activeAudioEl.pause();
      activeAudioEl = null;
    }
    if (activeAudioBtn) {
      activeAudioBtn.innerHTML = ICON_PLAY;
      activeAudioBtn = null;
    }
  }

  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="8,5 19,12 8,19"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  const ICON_SPARK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/></svg>';

  function openCategory(cat) {
    if (!catalog || !catalog.items) return;
    stopActiveAudio();
    activeRouteKey = cat;
    activeItems = catalog.items[cat] || [];
    renderedCount = 0;

    homeView.hidden = true;
    explorerView.hidden = false;
    explorerGrid.innerHTML = '';

    document.querySelectorAll('.exp-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-tab') === cat);
    });

    if (explorerExtLink) {
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, `/${cat}`));
    }

    appendNextBatch();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openBrand(brandId) {
    if (!catalog || !catalog.items) return;
    stopActiveAudio();
    activeRouteKey = 'brand';

    const all = [];
    const seen = new Set();
    Object.values(catalog.items).forEach((arr) => {
      arr.forEach((it) => {
        if (it.brandId === brandId && !seen.has(it.id)) {
          seen.add(it.id);
          all.push(it);
        }
      });
    });

    activeItems = all.length > 0 ? all : (catalog.items.foto || []).slice(0, 24);
    renderedCount = 0;

    homeView.hidden = true;
    explorerView.hidden = false;
    explorerGrid.innerHTML = '';

    document.querySelectorAll('.exp-tab').forEach((tab) => tab.classList.remove('is-active'));
    if (explorerExtLink) {
      explorerExtLink.setAttribute('href', buildWsodUrl(currentLang, ''));
    }

    appendNextBatch();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeExplorer() {
    stopActiveAudio();
    closeLightbox();
    activeRouteKey = null;
    explorerView.hidden = true;
    homeView.hidden = false;
  }

  function createMediaTile(item, index) {
    const tile = document.createElement('div');
    tile.className = 'media-tile';
    if (item.cat === 'website' || (item.fmt && item.fmt.includes('16x9'))) {
      tile.classList.add('is-landscape');
    } else if (item.cat === 'grafica' || item.cat === 'audio') {
      tile.classList.add('is-square');
    }

    const img = document.createElement('img');
    img.src = item.thumb || item.media;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    tile.appendChild(img);

    const isVideo = item.type === 'video' || (item.media && /\.(mp4|mov|webm)(\?|$)/i.test(item.media));
    const isAudio = item.cat === 'audio' || item.type === 'audio';

    if (isAudio) {
      const controls = document.createElement('div');
      controls.className = 'tile-audio-controls';

      let useMaster = Boolean(item.preview);
      const audio = new Audio(useMaster ? item.preview : item.media);
      audio.preload = 'none';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'audio-toggle-btn';
      playBtn.setAttribute('aria-label', 'Play audio');
      playBtn.innerHTML = ICON_PLAY;

      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeAudioEl && activeAudioEl !== audio) {
          stopActiveAudio();
        }
        if (audio.paused) {
          audio.play().catch(() => {});
          playBtn.innerHTML = ICON_PAUSE;
          activeAudioEl = audio;
          activeAudioBtn = playBtn;
        } else {
          audio.pause();
          playBtn.innerHTML = ICON_PLAY;
          activeAudioEl = null;
          activeAudioBtn = null;
        }
      });

      audio.addEventListener('ended', () => {
        playBtn.innerHTML = ICON_PLAY;
        if (activeAudioEl === audio) {
          activeAudioEl = null;
          activeAudioBtn = null;
        }
      });

      controls.appendChild(playBtn);

      if (item.preview && item.media && item.preview !== item.media) {
        const modeBtn = document.createElement('button');
        modeBtn.type = 'button';
        modeBtn.className = 'audio-mode-btn is-master';
        modeBtn.setAttribute('aria-label', 'Toggle Master / Raw');
        modeBtn.innerHTML = ICON_SPARK;
        modeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const wasPlaying = !audio.paused;
          const t = audio.currentTime || 0;
          useMaster = !useMaster;
          modeBtn.classList.toggle('is-master', useMaster);
          audio.src = useMaster ? item.preview : item.media;
          audio.currentTime = t;
          if (wasPlaying) audio.play().catch(() => {});
        });
        controls.appendChild(modeBtn);
      }

      tile.appendChild(controls);
    } else if (isVideo) {
      const badge = document.createElement('span');
      badge.className = 'tile-play-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = ICON_PLAY;
      tile.appendChild(badge);
    }

    if (!isAudio) {
      tile.addEventListener('click', () => openLightbox(index));
    }

    return tile;
  }

  function appendNextBatch() {
    if (renderedCount >= activeItems.length) return;
    const frag = document.createDocumentFragment();
    const end = Math.min(renderedCount + 24, activeItems.length);
    for (let i = renderedCount; i < end; i++) {
      frag.appendChild(createMediaTile(activeItems[i], i));
    }
    explorerGrid.appendChild(frag);
    renderedCount = end;
  }

  if (typeof IntersectionObserver !== 'undefined' && explorerSentinel) {
    const sentinelObs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !explorerView.hidden) {
        appendNextBatch();
      }
    }, { rootMargin: '400px' });
    sentinelObs.observe(explorerSentinel);
  }

  // =========================
  // FULLSCREEN LIGHTBOX
  // =========================
  function openLightbox(index) {
    if (index < 0 || index >= activeItems.length) return;
    lightboxIndex = index;
    const item = activeItems[index];

    lightboxStage.innerHTML = '';
    const isVideo = item.type === 'video' || (item.media && /\.(mp4|mov|webm)(\?|$)/i.test(item.media));

    if (isVideo && item.media) {
      const video = document.createElement('video');
      video.src = item.media;
      if (item.thumb) video.poster = item.thumb;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.loop = true;
      lightboxStage.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = item.media || item.thumb;
      img.alt = '';
      lightboxStage.appendChild(img);
    }

    if (lbExternal) {
      const route = item.cat ? `/${item.cat}` : '';
      lbExternal.setAttribute('href', buildWsodUrl(currentLang, route));
    }

    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    lightboxStage.innerHTML = '';
    lightbox.hidden = true;
    lightboxIndex = -1;
    document.body.classList.remove('no-scroll');
  }

  function stepLightbox(delta) {
    if (lightboxIndex < 0 || activeItems.length === 0) return;
    const next = (lightboxIndex + delta + activeItems.length) % activeItems.length;
    openLightbox(next);
  }

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext')?.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    } else if (!explorerView.hidden && e.key === 'Escape') {
      window.location.hash = '';
    }
  });

  // =========================
  // HASH ROUTING & FOLDER CLICKS
  // =========================
  function syncFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) {
      closeExplorer();
      return;
    }
    if (VALID_CATS.has(raw)) {
      openCategory(raw);
      return;
    }
    if (raw.startsWith('brand/')) {
      const id = decodeURIComponent(raw.slice(6));
      if (id) openBrand(id);
    }
  }

  window.addEventListener('hashchange', syncFromHash);

  document.querySelectorAll('.reference-folder-v2[data-category]').forEach((folder) => {
    const cat = folder.getAttribute('data-category');
    folder.addEventListener('click', (e) => {
      if (e.target.closest('.card-arrow')) return;
      window.location.hash = cat;
    });
    folder.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.location.hash = cat;
      }
    });
  });

  document.querySelectorAll('.exp-tab[data-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-tab');
      if (cat) window.location.hash = cat;
    });
  });

  explorerBackBtn?.addEventListener('click', () => {
    window.location.hash = '';
  });

  // Flag button manual switchers
  document.querySelectorAll('.flag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) applyLanguage(lang, true);
    });
  });

  // 3D Liquid Glass Logo Tilt & Elastic Wiggle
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

    let targetX = 0, targetY = 0, curX = 0, curY = 0, velX = 0, velY = 0, phase = 0, rafId = 0;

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
      const goalX = targetX * 0.85 + Math.sin(phase) * 0.16;
      const goalY = targetY * 0.85 + Math.cos(phase * 0.8) * 0.14;
      velX = (velX + (goalX - curX) * 0.055) * 0.86;
      velY = (velY + (goalY - curY) * 0.055) * 0.86;
      curX += velX;
      curY += velY;

      el.style.setProperty('--logo-rot-x', `${(-curY * 9).toFixed(2)}deg`);
      el.style.setProperty('--logo-rot-y', `${(curX * 11).toFixed(2)}deg`);
      el.style.setProperty('--logo-prism-x', `${(curX * 5.5).toFixed(2)}px`);
      el.style.setProperty('--logo-prism-y', `${(curY * 4.2).toFixed(2)}px`);
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else rafId = requestAnimationFrame(tick);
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
  loadCatalog();
})();
