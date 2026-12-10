(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COOKIE_KEY = 'samsonov_cookie_choice_v1';
  const COOKIE_TTL_MS = 365 * 24 * 60 * 60 * 1000;
  const POLICY_VERSION = '2026-12-09';
  const VIBER_CHAT_URL = 'viber://chat?number=%2B375333472026';
  const TG_BASE_URL = 'https://t.me/Samsonov_web';
  const EMAIL_ADDR = 'hello@samsonov-web.by';
  const FOCUSABLE_SEL = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ');

  /* ============================================================
     ANONYMIZED WORKING MOCKUPS DATA (1st person, 0 legal entity names)
     ============================================================ */
  const PROJECTS = [
    {
      id: 'curtains',
      title: 'Салон штор и потолков',
      city: 'Молодечно',
      niche: 'Жалюзи, рулонные шторы и потолки',
      type: 'landing',
      typeLabel: 'Рабочий макет (1–5 стр.)',
      hasBeforeAfter: false,
      price: '~750–850 BYN · 4–7 дней · 50/50',
      priceShort: '750–850 BYN',
      desktop: 'images/rudbonstroy-desktop.webp',
      mobile: 'images/rudbonstroy-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/rudbonstroy-molodechno/',
      problem: 'Типовая ситуация для локального бизнеса: прежняя версия сайта неудобно читалась со смартфона, а путь до записи на замер требовал лишних переходов по страницам.',
      solution: 'Собрал рабочий макет одностраничника на 1–5 экранов: добавил наглядный подбор светопропускания штор, понятные цены в BYN, запись на замер в два нажатия и блок согласия по Закону № 99-З.',
      result: 'При запуске клиент сразу со смартфона выбирает тип штор, видит порядок цен в рублях и отправляет заявку на замер в Viber или через форму.'
    },
    {
      id: 'ceilings',
      title: 'Студия натяжных потолков',
      city: 'Могилёв',
      niche: 'Натяжные потолки и подсветка',
      type: 'landing',
      typeLabel: 'Рабочий макет (1–5 стр.)',
      hasBeforeAfter: true,
      price: '~750–850 BYN · 4–7 дней · 50/50',
      priceShort: '750–850 BYN',
      desktop: 'images/mir-potolkov-desktop.webp',
      mobile: 'images/mir-potolkov-mobile.webp',
      before: 'images/mir-potolkov-before.webp',
      liveUrl: 'https://heinborn.github.io/demos/mirpotolkov-mogilev/',
      problem: 'Устаревшее оформление середины 2010-х слабо передавало уровень монтажа на экране телефона, а расчёт стоимости и форма заявки были спрятаны.',
      solution: 'Показал, как обновить подачу: сделал интерактивное переключение подсветки (тёплый и нейтральный свет, теневой профиль), реальную галерею монтажей, расчёт сметы в BYN, согласие по 99-З и равнозначный cookie-баннер.',
      result: 'Посетитель с первого экрана оценивает качество работ, сам переключает варианты света и за минуту получает ориентир бюджета с телефона.'
    },
    {
      id: 'cosmetology',
      title: 'Студия косметологии',
      city: 'Брест',
      niche: 'Косметология и уход за кожей',
      type: 'landing',
      typeLabel: 'Рабочий макет (1–5 стр.)',
      hasBeforeAfter: true,
      price: '~750–850 BYN · 4–7 дней · 50/50',
      priceShort: '750–850 BYN',
      desktop: 'images/sakura-desktop.webp',
      mobile: 'images/sakura-mobile.webp',
      before: 'images/sakura-before.webp',
      liveUrl: 'https://heinborn.github.io/demos/sakura-brest/',
      problem: 'Длинная таблица услуг на одном полотне усложняла выбор процедуры со смартфона, а быстрой формы записи на странице не было.',
      solution: 'Собрал понятную структуру с подбором ухода по задаче кожи, аккуратным прайсом в BYN, быстрой записью с телефона, политикой по Закону № 99-З и равнозначным выбором cookie.',
      result: 'Гость быстро находит нужную процедуру без долгой прокрутки длинной таблицы и сразу записывается на удобное время со смартфона.'
    },
    {
      id: 'school',
      title: 'Языковая школа и курсы',
      city: 'Молодечно',
      niche: 'Языковая школа и детские курсы',
      type: 'multi',
      typeLabel: 'Макет многостраничника (69 стр.)',
      hasBeforeAfter: false,
      price: '~1 350–1 500 BYN · 1,5–2 нед. · 30/40/30',
      priceShort: '1 350–1 500 BYN',
      desktop: 'images/otkrytoe-desktop.webp',
      mobile: 'images/otkrytoe-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/opencenter-molodechno/',
      problem: 'У школы накоплено 69 проиндексированных страниц в поиске — просто заменить их одностраничником нельзя, чтобы не потерять переходы родителей из Google и Яндекса.',
      solution: 'Сделал новый облик главной с фильтром программ по возрасту, открытым прайсом в BYN и планом бережного переноса всех 69 страниц на чистый WordPress с сохранением прежних адресов.',
      result: 'Готовая основа для обновления сайта по схеме 30/40/30: родители удобно выбирают группу с телефона, а поисковые позиции сохраняются.'
    },
    {
      id: 'manor',
      title: 'Агроусадьба на Полесье',
      city: 'Полесье',
      niche: 'Усадьба, баня и купель Фурако',
      type: 'multi',
      typeLabel: 'Макет многостраничника (41 стр.)',
      hasBeforeAfter: true,
      price: '~1 300–1 500 BYN · 1,5–2 нед. · 30/40/30',
      priceShort: '1 300–1 500 BYN',
      desktop: 'images/hutar-desktop.webp',
      mobile: 'images/hutar-mobile.webp',
      before: 'images/hutar-before.webp',
      liveUrl: 'https://heinborn.github.io/demos/staryhutar-polesie/',
      problem: 'Старая многостраничная структура тяжело читалась с мобильного в дороге, при этом 41 страница уже приводила гостей из поиска.',
      solution: 'Собрал рабочий макет с переключением дневного отдыха и вечерней бани с купелью Фурако, единым графиком, понятной вместимостью домов, картой переноса 41 страницы и комплаенсом 99-З.',
      result: 'Гости со смартфона сразу видят условия аренды и бронируют отдых в два нажатия, а накопленные позиции в Google и Яндексе сохраняются.'
    },
    {
      id: 'massage',
      title: 'Студия массажа',
      city: 'Брест',
      niche: 'Массаж и онлайн-запись',
      type: 'multi',
      typeLabel: 'Макет многостраничника (34 стр.)',
      hasBeforeAfter: false,
      price: '~1 350–1 500 BYN · 1,5–2 нед. · 30/40/30',
      priceShort: '1 350–1 500 BYN',
      desktop: 'images/pfyf-desktop.webp',
      mobile: 'images/pfyf-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/pfyf-brest/',
      problem: 'На сайт уже идёт рекламный трафик и подключён виджет онлайн-записи, но на смартфоне каталог сеансов и цены считывались с усилием.',
      solution: 'Показал чистый мобильный каталог сеансов с сохранением привычного виджета онлайн-записи, всех 34 страниц, счётчиков и рекламных целей.',
      result: 'Посетитель с телефона быстрее выбирает подходящий сеанс и сразу переходит в окно записи без потери рекламной статистики.'
    }
  ];

  const BEFORE_AFTER = [
    {
      id: 'ceilings',
      title: 'Потолки · Могилёв',
      beforeImg: 'images/mir-potolkov-before.webp',
      afterImg: 'images/mir-potolkov-desktop.webp',
      beforeMobileImg: 'images/mir-potolkov-before-mobile.webp',
      afterMobileImg: 'images/mir-potolkov-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/mirpotolkov-mogilev/',
      bugs: [
        'Устаревший интерфейс середины 2010-х и мелкая подача работ на экране телефона',
        'Заявка на замер и расчёт стоимости спрятаны глубже первого экрана',
        'Нет встроенного согласия по 99-З и равнозначного выбора cookie'
      ],
      wins: [
        'Сделал наглядное переключение подсветки и типов потолков на первом экране',
        'Показал реальные фото монтажей и понятный расчёт сметы в BYN',
        'Добавил рабочие формы заявки, согласие 99-З и баннер по требованиям НЦЗПД'
      ]
    },
    {
      id: 'cosmetology',
      title: 'Косметология · Брест',
      beforeImg: 'images/sakura-before.webp',
      afterImg: 'images/sakura-desktop.webp',
      beforeMobileImg: 'images/sakura-before-mobile.webp',
      afterMobileImg: 'images/sakura-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/sakura-brest/',
      bugs: [
        'Длинная сплошная таблица процедур, которую тяжело листать на смартфоне',
        'Отсутствовал быстрый переход к онлайн-записи прямо со страницы',
        'Не был оформлен равнозначный выбор cookie для аналитики'
      ],
      wins: [
        'Собрал подбор ухода по задаче кожи за пару нажатий',
        'Оформил аккуратный прайс в BYN и быструю запись с телефона',
        'Подготовил формы с галочкой 99-З и запуск аналитики строго после согласия'
      ]
    },
    {
      id: 'manor',
      title: 'Усадьба · Полесье',
      beforeImg: 'images/hutar-before.webp',
      afterImg: 'images/hutar-desktop.webp',
      beforeMobileImg: 'images/hutar-before-mobile.webp',
      afterMobileImg: 'images/hutar-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/staryhutar-polesie/',
      bugs: [
        'Устаревшая вёрстка с разрозненным графиком и сложной навигацией с телефона',
        'Крупная структура на 41 страницу требовала бережного сохранения адресов',
        'Не хватало единого блока бронирования, политики ПД и настроек cookie'
      ],
      wins: [
        'Показал дневной отдых и вечернюю баню с купелью Фурако в одном экране',
        'Составил карту переноса всех 41 страницы без падения в Google и Яндексе',
        'Вынес единый график, вместимость домов, быструю бронь и документы по 99-З'
      ]
    }
  ];

  /* ============================================================
     SHARED BODY SCROLL LOCK (Safe across modals + mobile drawer)
     ============================================================ */
  function syncBodyScrollLock() {
    const drawer = document.getElementById('mobile-drawer');
    const drawerOpen = Boolean(drawer && !drawer.hidden);
    const anyModalOpen = Array.from(document.querySelectorAll('.glass-modal')).some((m) => !m.hidden);
    document.body.style.overflow = (drawerOpen || anyModalOpen) ? 'hidden' : '';
  }

  function getFocusable(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll(FOCUSABLE_SEL)).filter((el) => {
      if (el.hidden || el.closest('[hidden]')) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 || rect.height > 0;
    });
  }

  /* ============================================================
     1. ZERO-THRASH DESKTOP POINTER SHEEN (Active card delegation only!)
     ============================================================ */
  function initPointerSheen() {
    if (reducedMotion || !fineHover) return;
    let rafId = 0;
    let activeGlass = null;
    let pendingTarget = null;
    let lastX = 0;
    let lastY = 0;

    function clearActive() {
      if (activeGlass) {
        activeGlass.style.setProperty('--m-active', '0');
        activeGlass = null;
      }
    }

    document.addEventListener('pointermove', (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      pendingTarget = e.target && e.target.closest ? e.target.closest('.liquid-glass') : null;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (activeGlass && activeGlass !== pendingTarget) {
            activeGlass.style.setProperty('--m-active', '0');
          }
          activeGlass = pendingTarget;
          if (activeGlass) {
            const rect = activeGlass.getBoundingClientRect();
            activeGlass.style.setProperty('--mx', `${(lastX - rect.left).toFixed(1)}px`);
            activeGlass.style.setProperty('--my', `${(lastY - rect.top).toFixed(1)}px`);
            activeGlass.style.setProperty('--m-active', '1');
          }
        });
      }
    }, { passive: true });

    document.addEventListener('pointerleave', clearActive, { passive: true });
    window.addEventListener('blur', clearActive, { passive: true });
  }

  /* ============================================================
     2. FLOATING NAVBAR, ACTIVE PAGE HIGHLIGHT & MOBILE DRAWER + SCRIM
     ============================================================ */
  function initNavigation() {
    const navCapsule = document.getElementById('nav-capsule');
    const menuToggle = document.getElementById('nav-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerScrim = document.getElementById('mobile-drawer-scrim');

    if (navCapsule) {
      const updateNavState = () => {
        navCapsule.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      window.addEventListener('scroll', updateNavState, { passive: true });
      updateNavState();
    }

    const normalizeSlug = (rawPath) => {
      const clean = (rawPath || '').split('#')[0].split('?')[0].replace(/\/+$/, '').toLowerCase();
      if (!clean || clean === '/' || clean === '/demos/studio-v2' || clean === '/demos/studio-v2/') return 'index';
      const segment = clean.substring(clean.lastIndexOf('/') + 1);
      const slug = segment.replace(/\.html$/i, '');
      return slug || 'index';
    };

    const path = window.location.pathname.toLowerCase();
    const inArticlesDir = path.includes('/articles/');
    const currentSlug = normalizeSlug(path);

    if (currentSlug !== '404') {
      document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach((link) => {
        const targetSlug = normalizeSlug(link.getAttribute('href') || '');
        const isMatch = inArticlesDir ? targetSlug === 'articles' : targetSlug === currentSlug;
        if (isMatch) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'page');
        }
      });
    }

    if (menuToggle && mobileDrawer) {
      function setDrawerOpen(open, restoreFocus = false) {
        mobileDrawer.hidden = !open;
        if (drawerScrim) drawerScrim.hidden = !open;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        syncBodyScrollLock();

        if (open) {
          requestAnimationFrame(() => {
            const firstLink = mobileDrawer.querySelector('a');
            if (firstLink) firstLink.focus();
          });
        } else if (restoreFocus) {
          menuToggle.focus();
        }
      }

      menuToggle.addEventListener('click', () => {
        setDrawerOpen(mobileDrawer.hidden, false);
      });

      if (drawerScrim) {
        drawerScrim.addEventListener('click', () => setDrawerOpen(false, true));
      }

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false, false));
      });

      window.addEventListener('keydown', (e) => {
        if (mobileDrawer.hidden) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          setDrawerOpen(false, true);
          return;
        }
        if (e.key === 'Tab') {
          const items = [menuToggle, ...getFocusable(mobileDrawer)];
          if (!items.length) return;
          const first = items[0];
          const last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      window.addEventListener('resize', () => {
        if (!mobileDrawer.hidden && window.innerWidth > 900) {
          setDrawerOpen(false, false);
        }
      }, { passive: true });
    }
  }

  /* ============================================================
     3. EQUAL-WEIGHT COOKIE DOCK (НЦЗПД РБ: 3 BUTTONS + 12M TTL + MODAL)
     ============================================================ */
  function readCookieConsent() {
    try {
      const raw = localStorage.getItem(COOKIE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        (parsed.choice === 'all' || parsed.choice === 'essential') &&
        typeof parsed.exp === 'number' &&
        Date.now() < parsed.exp
      ) {
        return {
          choice: parsed.choice,
          analytics: Boolean(parsed.analytics),
          exp: parsed.exp,
          v: typeof parsed.v === 'string' ? parsed.v : POLICY_VERSION
        };
      }
    } catch (e) {}
    return null;
  }

  function initCookieDock(modalApi) {
    const cookieDock = document.getElementById('cookie-dock');
    const settingsModal = document.getElementById('cookie-settings-modal');
    const analyticsCheckbox = document.getElementById('cookie-cat-analytics');
    const statusEls = [
      document.getElementById('privacy-cookie-status'),
      document.getElementById('cookie-current-choice')
    ].filter(Boolean);

    function updateChoiceLabels(consent) {
      const text = consent
        ? (consent.analytics
            ? 'Текущий выбор: технические и аналитические cookie приняты (срок хранения — 12 месяцев).'
            : 'Текущий выбор: разрешены только необходимые технические cookie (аналитика отключена).')
        : 'Текущий выбор: решение ещё не сохранено (работают только необходимые технические cookie).';
      statusEls.forEach((el) => { el.textContent = text; });
      if (analyticsCheckbox) {
        analyticsCheckbox.checked = Boolean(consent && consent.analytics);
      }
    }

    function saveConsent(choice, analytics) {
      const detail = {
        choice: choice === 'all' ? 'all' : 'essential',
        analytics: Boolean(analytics),
        exp: Date.now() + COOKIE_TTL_MS,
        v: POLICY_VERSION
      };
      try {
        localStorage.setItem(COOKIE_KEY, JSON.stringify(detail));
      } catch (e) {}
      if (cookieDock) cookieDock.hidden = true;
      if (settingsModal && modalApi) modalApi.closeModal(settingsModal, true);
      updateChoiceLabels(detail);
      window.dispatchEvent(new CustomEvent('samsonov:cookie-consent', { detail }));
    }

    const existing = readCookieConsent();
    if (cookieDock) {
      cookieDock.hidden = Boolean(existing);
    }
    updateChoiceLabels(existing);

    const acceptBtn = document.getElementById('cookie-accept');
    const rejectBtn = document.getElementById('cookie-reject');
    const configureBtn = document.getElementById('cookie-configure');
    const saveSettingsBtn = document.getElementById('cookie-save-settings');
    const modalAcceptBtn = document.getElementById('cookie-modal-accept');
    const modalRejectBtn = document.getElementById('cookie-modal-reject');

    if (acceptBtn) acceptBtn.addEventListener('click', () => saveConsent('all', true));
    if (rejectBtn) rejectBtn.addEventListener('click', () => saveConsent('essential', false));

    function openCookieSettings(triggerEl) {
      const current = readCookieConsent();
      if (analyticsCheckbox) {
        analyticsCheckbox.checked = Boolean(current && current.analytics);
      }
      if (settingsModal && modalApi) {
        modalApi.openModal(settingsModal, triggerEl);
      } else if (cookieDock) {
        cookieDock.hidden = false;
      }
    }

    if (configureBtn) {
      configureBtn.addEventListener('click', () => openCookieSettings(configureBtn));
    }
    if (saveSettingsBtn) {
      saveSettingsBtn.addEventListener('click', () => {
        const allowAnalytics = Boolean(analyticsCheckbox && analyticsCheckbox.checked);
        saveConsent(allowAnalytics ? 'all' : 'essential', allowAnalytics);
      });
    }
    if (modalAcceptBtn) modalAcceptBtn.addEventListener('click', () => saveConsent('all', true));
    if (modalRejectBtn) modalRejectBtn.addEventListener('click', () => saveConsent('essential', false));

    document.querySelectorAll('#reopen-cookie, [data-open-cookie]').forEach((btn) => {
      btn.addEventListener('click', () => openCookieSettings(btn));
    });
  }

  /* ============================================================
     4. SEGMENTED THUMB HELPER
     ============================================================ */
  function syncSegmentedThumb(container) {
    if (!container) return;
    const thumb = container.querySelector('.segmented-thumb');
    const active = container.querySelector('[aria-pressed="true"], [aria-selected="true"]');
    if (!thumb || !active || active.offsetWidth === 0) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  }

  /* ============================================================
     5. REUSABLE FAQ ACCORDION
     ============================================================ */
  function initFaqAccordions() {
    document.querySelectorAll('[data-faq]').forEach((list) => {
      const triggers = list.querySelectorAll('.faq-trigger');
      triggers.forEach((btn) => {
        btn.addEventListener('click', () => {
          const isOpen = btn.getAttribute('aria-expanded') === 'true';
          const panelId = btn.getAttribute('aria-controls');
          const panel = panelId ? document.getElementById(panelId) : null;

          triggers.forEach((other) => {
            if (other !== btn) {
              other.setAttribute('aria-expanded', 'false');
              const otherPanel = document.getElementById(other.getAttribute('aria-controls') || '');
              if (otherPanel) otherPanel.hidden = true;
            }
          });

          btn.setAttribute('aria-expanded', String(!isOpen));
          if (panel) panel.hidden = isOpen;
        });
      });
    });
  }

  /* ============================================================
     6. REUSABLE BEFORE / AFTER CURTAIN (Safe Touch Scroll + Keyboard!)
     ============================================================ */
  function initBeforeAfter(rootId) {
    const root = rootId ? document.getElementById(rootId) : document.getElementById('ba-stage');
    if (!root) return null;

    const baBeforeImg = document.getElementById('ba-before-img');
    const baAfterImg = document.getElementById('ba-after-img');
    const baBugs = document.getElementById('ba-bugs');
    const baWins = document.getElementById('ba-wins');
    const baLiveLink = document.getElementById('ba-live-link');
    const baSeg = document.getElementById('ba-project-seg');
    let baPercent = 50;
    let currentBaIndex = 0;
    let lastBaMobile = window.innerWidth < 640;

    function setBaSplit(pct) {
      if (!Number.isFinite(pct)) return;
      baPercent = Math.max(6, Math.min(94, pct));
      root.style.setProperty('--split', `${baPercent.toFixed(2)}%`);
      root.setAttribute('aria-valuenow', String(Math.round(baPercent)));
    }

    function renderBeforeAfter(idx) {
      currentBaIndex = idx;
      const item = BEFORE_AFTER[idx] || BEFORE_AFTER[0];
      const useMobile = window.innerWidth < 640 && item.beforeMobileImg && item.afterMobileImg;
      lastBaMobile = useMobile;
      root.classList.toggle('is-mobile-stage', Boolean(useMobile));

      if (baBeforeImg) {
        const beforeSrc = useMobile ? item.beforeMobileImg : item.beforeImg;
        if (baBeforeImg.getAttribute('src') !== beforeSrc) baBeforeImg.src = beforeSrc;
        baBeforeImg.width = useMobile ? 390 : 1280;
        baBeforeImg.height = useMobile ? 780 : 800;
        baBeforeImg.alt = `${item.title}: прежний сайт${useMobile ? ' с телефона' : ''}`;
      }
      if (baAfterImg) {
        const afterSrc = useMobile ? item.afterMobileImg : item.afterImg;
        if (baAfterImg.getAttribute('src') !== afterSrc) baAfterImg.src = afterSrc;
        baAfterImg.width = useMobile ? 390 : 1280;
        baAfterImg.height = useMobile ? 780 : 800;
        baAfterImg.alt = `${item.title}: рабочий макет${useMobile ? ' с телефона' : ''}`;
      }
      if (baLiveLink) baLiveLink.href = item.liveUrl;
      if (baBugs) {
        baBugs.textContent = '';
        item.bugs.forEach((b) => {
          const li = document.createElement('li');
          li.textContent = b;
          baBugs.appendChild(li);
        });
      }
      if (baWins) {
        baWins.textContent = '';
        item.wins.forEach((w) => {
          const li = document.createElement('li');
          li.textContent = w;
          baWins.appendChild(li);
        });
      }

      if (baSeg) {
        baSeg.querySelectorAll('.seg-option').forEach((btn) => {
          const isCurrent = Number(btn.dataset.baIndex) === idx;
          btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
          if (btn.hasAttribute('aria-selected')) {
            btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
          }
        });
        syncSegmentedThumb(baSeg);
      }
    }

    if (baSeg) {
      baSeg.querySelectorAll('.seg-option').forEach((btn) => {
        btn.addEventListener('click', () => renderBeforeAfter(Number(btn.dataset.baIndex)));
      });
    }

    let baDragging = false;
    let touchPending = false;
    let startX = 0;
    let startY = 0;

    function updateBaFromClientX(clientX) {
      const rect = root.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setBaSplit(pct);
    }

    function capturePointerSafe(pointerId) {
      try { root.setPointerCapture(pointerId); } catch (e) {}
    }

    root.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      startX = e.clientX;
      startY = e.clientY;

      if (e.pointerType === 'touch') {
        const rect = root.getBoundingClientRect();
        const handleX = rect.left + (rect.width * baPercent) / 100;
        const nearHandle = rect.width > 0 && Math.abs(e.clientX - handleX) <= 32;
        if (nearHandle) {
          baDragging = true;
          touchPending = false;
          root.classList.add('is-dragging');
          capturePointerSafe(e.pointerId);
          updateBaFromClientX(e.clientX);
        } else {
          // Wait for pointermove axis lock so vertical scrolling never snaps the curtain!
          touchPending = true;
          baDragging = false;
        }
        return;
      }

      baDragging = true;
      touchPending = false;
      root.classList.add('is-dragging');
      capturePointerSafe(e.pointerId);
      updateBaFromClientX(e.clientX);
    });

    root.addEventListener('pointermove', (e) => {
      if (touchPending && !baDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          if (Math.abs(dx) > Math.abs(dy)) {
            baDragging = true;
            touchPending = false;
            root.classList.add('is-dragging');
            capturePointerSafe(e.pointerId);
            updateBaFromClientX(e.clientX);
          } else {
            touchPending = false;
          }
        }
        return;
      }
      if (!baDragging) return;
      updateBaFromClientX(e.clientX);
    });

    const stopBaDrag = (e) => {
      baDragging = false;
      touchPending = false;
      root.classList.remove('is-dragging');
      if (e && typeof e.pointerId === 'number') {
        try {
          if (root.hasPointerCapture(e.pointerId)) root.releasePointerCapture(e.pointerId);
        } catch (err) {}
      }
    };

    root.addEventListener('pointerup', stopBaDrag);
    root.addEventListener('pointercancel', stopBaDrag);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setBaSplit(baPercent - 4); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setBaSplit(baPercent + 4); }
      else if (e.key === 'PageDown') { e.preventDefault(); setBaSplit(baPercent - 10); }
      else if (e.key === 'PageUp') { e.preventDefault(); setBaSplit(baPercent + 10); }
      else if (e.key === 'Home') { e.preventDefault(); setBaSplit(6); }
      else if (e.key === 'End') { e.preventDefault(); setBaSplit(94); }
    });

    renderBeforeAfter(0);
    setBaSplit(50);

    window.addEventListener('resize', () => {
      syncSegmentedThumb(baSeg);
      const nowMobile = window.innerWidth < 640;
      if (nowMobile !== lastBaMobile) {
        renderBeforeAfter(currentBaIndex);
      }
    }, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncSegmentedThumb(baSeg));
    }

    return { renderBeforeAfter, setBaSplit };
  }

  /* ============================================================
     7. 3-TIER BYN CALCULATOR (09.12.2026 Model: 30/40/30 + Bonus Admin 0 BYN)
     ============================================================ */
  function formatByn(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  const TIERS = {
    repair: {
      label: 'Точечный ремонт и 99-З',
      min: 300,
      max: 600,
      days: '1–2 дня',
      payment: 'Оплата 50/50 по НПД',
      cta: 'Получить расчёт ремонта',
      adminBonus: false,
      adminIncluded: false
    },
    landing: {
      label: 'Одностраничник HTML + PHP (1–5 стр.)',
      min: 600,
      max: 900,
      days: '4–7 дней',
      payment: 'Оплата 50/50 по НПД',
      cta: 'Получить бесплатный макет',
      adminBonus: true,
      adminIncluded: false
    },
    wordpress: {
      label: 'Многостраничник WordPress (6+ стр.)',
      min: 1200,
      max: 1600,
      days: '1,5–2 недели',
      payment: 'Оплата 30/40/30 по НПД',
      cta: 'Получить бесплатный макет',
      adminBonus: false,
      adminIncluded: true
    }
  };

  const PLAN_ALIASES = {
    compliance: 'repair',
    wp: 'wordpress'
  };

  let calculatorApi = null;

  function initCalculator() {
    const tierRadios = document.querySelectorAll('input[name="project_tier"]');
    const calcPriceDisplay = document.getElementById('calc-price-display');
    const calcTimelineDisplay = document.getElementById('calc-timeline-display');
    if (!tierRadios.length || !calcPriceDisplay) return null;

    // Safe allowlist lookup for ?plan= (zero CSS selector injection!)
    const params = new URLSearchParams(window.location.search);
    const rawPlan = (params.get('plan') || '').trim().toLowerCase();
    const mappedPlan = PLAN_ALIASES[rawPlan] || rawPlan;
    if (Object.prototype.hasOwnProperty.call(TIERS, mappedPlan)) {
      const targetRadio = Array.from(tierRadios).find((r) => r.value === mappedPlan);
      if (targetRadio) targetRadio.checked = true;
    }

    const optAdmin = document.querySelector('[data-addon="admin"]') || document.getElementById('opt-admin');
    const optAdminRow = optAdmin ? optAdmin.closest('.ios-toggle-row') : null;
    const optContent =
      document.querySelector('[data-addon="content"]') ||
      document.getElementById('opt-content') ||
      document.getElementById('opt-catalog');
    const optAdminHint = document.getElementById('opt-admin-hint');
    const leadForm = document.getElementById('lead-form');
    const calcSubmitBtn =
      document.getElementById('calc-submit-btn') ||
      (leadForm ? leadForm.querySelector('[data-submit-btn], button[type="submit"]') : null);

    let shownMin = 600;
    let shownMax = 900;
    let priceAnimFrame = 0;
    let savedManualAdmin = Boolean(optAdmin && optAdmin.checked);
    let wasAdminIncluded = false;

    function syncAdminLock(adminIncluded) {
      if (!optAdmin) return;
      if (adminIncluded) {
        if (!wasAdminIncluded) {
          savedManualAdmin = optAdmin.checked;
        }
        optAdmin.checked = true;
        optAdmin.disabled = true;
        if (optAdminRow) optAdminRow.classList.add('is-locked');
      } else {
        if (wasAdminIncluded) {
          optAdmin.checked = savedManualAdmin;
        }
        optAdmin.disabled = false;
        if (optAdminRow) optAdminRow.classList.remove('is-locked');
      }
      wasAdminIncluded = adminIncluded;
    }

    function animateEstimate(targetMin, targetMax) {
      cancelAnimationFrame(priceAnimFrame);
      if (reducedMotion) {
        shownMin = targetMin;
        shownMax = targetMax;
        calcPriceDisplay.textContent = `${formatByn(shownMin)}–${formatByn(shownMax)} BYN`;
        return;
      }
      const startMin = shownMin;
      const startMax = shownMax;
      const startTime = performance.now();
      const duration = 200;

      function tick(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        shownMin = startMin + (targetMin - startMin) * eased;
        shownMax = startMax + (targetMax - startMax) * eased;
        calcPriceDisplay.textContent = `${formatByn(shownMin)}–${formatByn(shownMax)} BYN`;
        if (p < 1) {
          priceAnimFrame = requestAnimationFrame(tick);
        } else {
          shownMin = targetMin;
          shownMax = targetMax;
        }
      }
      priceAnimFrame = requestAnimationFrame(tick);
    }

    function getCurrentEstimate() {
      const checked = document.querySelector('input[name="project_tier"]:checked') || tierRadios[0];
      const selectedKey = Object.prototype.hasOwnProperty.call(TIERS, checked.value) ? checked.value : 'landing';
      const tier = TIERS[selectedKey];
      let min = tier.min;
      let max = tier.max;
      const extras = [];

      if (optAdmin && optAdmin.checked) {
        if (tier.adminIncluded) {
          extras.push('Панель управления WordPress (0 BYN, включена)');
        } else if (tier.adminBonus) {
          extras.push('Простая админка: 0 BYN (в подарок)');
        } else {
          extras.push('Простая админка: 0 BYN (опция/бонус)');
        }
      }
      if (optContent && optContent.checked) {
        extras.push('Наполнение и перенос каталога / фото (+100–200 BYN)');
        min += 100;
        max += 200;
      }

      return { selectedKey, tier, min, max, extras };
    }

    function updateCalculator() {
      const checked = document.querySelector('input[name="project_tier"]:checked') || tierRadios[0];
      const preKey = Object.prototype.hasOwnProperty.call(TIERS, checked.value) ? checked.value : 'landing';
      const preTier = TIERS[preKey];
      syncAdminLock(preTier.adminIncluded);

      const est = getCurrentEstimate();
      document.querySelectorAll('.tier-option').forEach((row) => {
        row.classList.toggle('is-selected', row.dataset.tier === est.selectedKey);
      });

      if (optAdminHint) {
        if (est.tier.adminIncluded) {
          optAdminHint.textContent = '0 BYN · уже включено (полноценная панель WordPress)';
        } else if (est.tier.adminBonus) {
          optAdminHint.textContent = '0 BYN (в подарок) · смена цен, графика и фото за 10 секунд';
        } else {
          optAdminHint.textContent = '0 BYN · подключаю бонусом при заказе одностраничника';
        }
      }

      animateEstimate(est.min, est.max);
      if (calcTimelineDisplay) {
        calcTimelineDisplay.textContent = `Срок: ${est.tier.days} · ${est.tier.payment}`;
      }
      if (calcSubmitBtn) {
        calcSubmitBtn.dataset.baseLabel = est.tier.cta;
        if (!calcSubmitBtn.disabled) {
          calcSubmitBtn.textContent = est.tier.cta;
        }
      }
    }

    function selectTier(planKey, opts = {}) {
      const normalized = PLAN_ALIASES[planKey] || planKey;
      if (!Object.prototype.hasOwnProperty.call(TIERS, normalized)) return false;
      const radio = Array.from(tierRadios).find((r) => r.value === normalized);
      if (!radio) return false;
      radio.checked = true;
      if (opts.checkAdmin && optAdmin && !optAdmin.disabled) {
        optAdmin.checked = true;
        savedManualAdmin = true;
      }
      updateCalculator();
      return true;
    }

    tierRadios.forEach((r) => r.addEventListener('change', updateCalculator));
    if (optAdmin) {
      optAdmin.addEventListener('change', () => {
        if (!optAdmin.disabled) savedManualAdmin = optAdmin.checked;
        updateCalculator();
      });
    }
    if (optContent) optContent.addEventListener('change', updateCalculator);

    const initial = getCurrentEstimate();
    shownMin = initial.min;
    shownMax = initial.max;
    updateCalculator();

    if (leadForm) {
      bindLeadForm(leadForm, () => {
        const est = getCurrentEstimate();
        return {
          plan: est.tier.label,
          estimate: `${formatByn(est.min)}-${formatByn(est.max)} BYN`,
          extras: est.extras.join(', ') || 'базовый комплект'
        };
      }, updateCalculator);
    }

    return { selectTier, updateCalculator, getCurrentEstimate };
  }

  /* ============================================================
     8. REAL FORM SUBMISSION (Hardened send.php + Honest Viber Fallback)
     ============================================================ */
  async function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {}
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      ta.style.fontSize = '16px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function bindLeadForm(formEl, contextBuilder, onAfterReset) {
    if (!formEl || formEl.dataset.bound === 'true') return;
    formEl.dataset.bound = 'true';

    const feedback = formEl.querySelector('.form-feedback');
    const resultBox = formEl.querySelector('.form-result-box');
    const summaryEl = formEl.querySelector('[data-summary-text]');
    const copyBtn = formEl.querySelector('[data-copy-btn]');
    const viberLink = formEl.querySelector('[data-viber-link]');
    const tgLink = formEl.querySelector('[data-tg-link]');
    const submitBtn = formEl.querySelector('[data-submit-btn], button[type="submit"]');

    const defaultViberFallbackLabel = viberLink ? viberLink.textContent : 'Отправить заявку в Viber ↗';
    const defaultTgFallbackLabel = tgLink ? tgLink.textContent : 'Отправить в Telegram ↗';

    let latestSummary = '';
    let isSubmitting = false;
    let copyResetTimer = 0;

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (!latestSummary) return;
        const ok = await copyTextSafe(latestSummary);
        copyBtn.textContent = ok ? 'Текст скопирован' : 'Выделите и скопируйте текст выше';
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyBtn.textContent = 'Скопировать текст';
        }, 2400);
      });
    }

    if (viberLink) {
      viberLink.addEventListener('click', () => {
        if (latestSummary) copyTextSafe(latestSummary);
      });
    }

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const nameInput = formEl.querySelector('[data-field="name"]');
      const contactInput = formEl.querySelector('[data-field="contact"]');
      const siteInput = formEl.querySelector('[data-field="site"]');
      const messageInput = formEl.querySelector('[data-field="message"]');
      const consentInput = formEl.querySelector('[data-field="consent"]');
      const hpInput = formEl.querySelector('[data-field="hp"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const contact = contactInput ? contactInput.value.trim() : '';
      const site = siteInput ? siteInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      const consent = consentInput ? consentInput.checked : false;
      const hp = hpInput ? hpInput.value.trim() : '';

      if (name.length < 2 || contact.length < 5) {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Укажите имя (от 2 символов) и удобный контакт в Viber, Telegram или email.';
        }
        if (name.length < 2 && nameInput) nameInput.focus();
        else if (contactInput) contactInput.focus();
        return;
      }
      if (!consent) {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Отметьте согласие на обработку персональных данных по Закону РБ № 99-З.';
        }
        if (consentInput) consentInput.focus();
        return;
      }

      const ctx = typeof contextBuilder === 'function' ? contextBuilder() : {
        plan: 'Обсуждение задачи',
        estimate: '',
        extras: ''
      };

      const lines = ['Здравствуйте, Сергей!'];
      if (ctx.plan) lines.push(`Формат: ${ctx.plan}${ctx.estimate ? ' (' + ctx.estimate + ')' : ''}`);
      if (ctx.extras) lines.push(`Опции: ${ctx.extras}`);
      lines.push(`Имя: ${name}`);
      lines.push(`Контакт: ${contact}`);
      if (site) lines.push(`Сайт или сфера: ${site}`);
      if (message) lines.push(`Задача: ${message}`);

      latestSummary = lines.join('\n');

      if (viberLink) viberLink.href = VIBER_CHAT_URL;
      if (tgLink) tgLink.href = `${TG_BASE_URL}?text=${encodeURIComponent(latestSummary)}`;

      const endpoint = formEl.getAttribute('action') || '/send.php';
      const origLabel = submitBtn ? (submitBtn.dataset.baseLabel || submitBtn.textContent) : '';

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправляем...';
      }

      const combinedMessage = message && ctx.extras ? `${message}\nОпции: ${ctx.extras}` : (message || ctx.extras);
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : 0;

      let outcome = 'network';
      let serverError = '';

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Requested-With': 'fetch'
          },
          body: JSON.stringify({
            name,
            contact,
            site,
            plan: ctx.plan,
            estimate: ctx.estimate,
            message: combinedMessage,
            consent: true,
            website_hp: hp,
            page: window.location.pathname
          }),
          signal: controller ? controller.signal : undefined
        });
        const json = await res.json().catch(() => null);

        if (res.ok && json && json.ok === true) {
          outcome = 'delivered';
        } else if (json && typeof json.error === 'string' && json.error.trim() !== '') {
          outcome = res.status === 422 ? 'validation' : 'server';
          serverError = json.error.trim();
        } else {
          outcome = 'network';
        }
      } catch (err) {
        outcome = 'network';
      } finally {
        clearTimeout(timeoutId);
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.baseLabel || origLabel;
        }
      }

      if (outcome === 'delivered') {
        formEl.reset();
        if (typeof onAfterReset === 'function') onAfterReset();
        if (resultBox) resultBox.hidden = false;
        if (feedback) {
          feedback.className = 'form-feedback';
          feedback.textContent = 'Заявка пришла! Отвечу вам текстом в Viber или Telegram в рабочее время (Пн–Сб 09:00–20:00).';
        }
        if (summaryEl) summaryEl.hidden = true;
        if (copyBtn) copyBtn.hidden = true;
        if (viberLink) viberLink.textContent = 'Написать сразу в Viber ↗';
        if (tgLink) tgLink.textContent = 'Написать в Telegram ↗';
      } else if (outcome === 'validation') {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = serverError;
        }
      } else {
        if (resultBox) resultBox.hidden = false;
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = serverError || 'Форма сейчас не смогла отправить сообщение автоматически — я уже собрал готовый текст заявки ниже. Скопируйте его и отправьте в Viber или Telegram.';
        }
        if (summaryEl) {
          summaryEl.hidden = false;
          summaryEl.textContent = latestSummary;
        }
        if (copyBtn) copyBtn.hidden = false;
        if (viberLink) viberLink.textContent = defaultViberFallbackLabel;
        if (tgLink) tgLink.textContent = defaultTgFallbackLabel;
      }
    });
  }

  /* ============================================================
     9. ACCESSIBLE MODALS WITH FOCUS-TRAP & FOCUS RESTORE
     ============================================================ */
  function initModals() {
    const caseModal = document.getElementById('case-modal');
    const readerModal = document.getElementById('reader-modal');

    let activeModal = null;
    let lastTrigger = null;

    let modalCase = null;
    const cmTitle = document.getElementById('cm-title');
    const cmSub = document.getElementById('cm-sub');
    const cmFrame = document.getElementById('cm-frame');
    const cmImg = document.getElementById('cm-img');
    const cmProblem = document.getElementById('cm-problem');
    const cmSolution = document.getElementById('cm-solution');
    const cmResult = document.getElementById('cm-result');
    const cmLiveLink = document.getElementById('cm-live') || document.getElementById('cm-link');
    const cmOrderBtn = document.getElementById('cm-order');
    const cmDeviceSeg = document.getElementById('cm-device-seg');

    function openModal(modalEl, triggerEl) {
      if (!modalEl) return;
      if (activeModal && activeModal !== modalEl) {
        activeModal.hidden = true;
      }
      lastTrigger = triggerEl || document.activeElement;
      activeModal = modalEl;
      modalEl.hidden = false;
      syncBodyScrollLock();

      requestAnimationFrame(() => {
        const focusables = getFocusable(modalEl);
        if (focusables.length) {
          focusables[0].focus();
        } else {
          const dialog = modalEl.querySelector('.modal-dialog');
          if (dialog) {
            dialog.setAttribute('tabindex', '-1');
            dialog.focus();
          }
        }
      });
    }

    function closeModal(modalEl, restoreFocus = true) {
      const target = modalEl || activeModal;
      if (!target) return;
      target.hidden = true;
      if (activeModal === target) activeModal = null;
      syncBodyScrollLock();
      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function' && document.contains(lastTrigger)) {
        lastTrigger.focus();
      }
      if (!activeModal) lastTrigger = null;
    }

    function closeAllModals(restoreFocus = true) {
      document.querySelectorAll('.glass-modal').forEach((m) => { m.hidden = true; });
      const prevTrigger = lastTrigger;
      activeModal = null;
      lastTrigger = null;
      syncBodyScrollLock();
      if (restoreFocus && prevTrigger && typeof prevTrigger.focus === 'function' && document.contains(prevTrigger)) {
        prevTrigger.focus();
      }
    }

    function setModalDevice(device) {
      if (!modalCase || !cmFrame || !cmImg) return;
      cmFrame.classList.toggle('is-mobile', device === 'mobile');
      cmImg.src = device === 'mobile' ? modalCase.mobile : modalCase.desktop;
      cmImg.width = device === 'mobile' ? 390 : 1280;
      cmImg.height = device === 'mobile' ? 780 : 800;
      cmImg.alt = `${modalCase.title} (${device === 'mobile' ? 'мобильная версия' : 'версия для ПК'})`;
      if (cmDeviceSeg) {
        cmDeviceSeg.querySelectorAll('.seg-option').forEach((b) => {
          b.setAttribute('aria-pressed', b.dataset.cmDevice === device ? 'true' : 'false');
        });
        syncSegmentedThumb(cmDeviceSeg);
      }
    }

    function openCaseModal(proj, initialDevice = 'desktop', triggerEl = null) {
      if (!caseModal || !proj) return;
      modalCase = proj;
      if (cmTitle) cmTitle.textContent = proj.title;
      if (cmSub) cmSub.textContent = `${proj.city} · ${proj.niche} · ${proj.price}`;
      if (cmProblem) cmProblem.textContent = proj.problem;
      if (cmSolution) cmSolution.textContent = proj.solution;
      if (cmResult) cmResult.textContent = proj.result;
      if (cmLiveLink) cmLiveLink.href = proj.liveUrl;

      if (cmOrderBtn) {
        const targetPlan = proj.type === 'multi' ? 'wordpress' : 'landing';
        const calcSection = document.getElementById('calculator');
        cmOrderBtn.dataset.orderPlan = targetPlan;
        cmOrderBtn.href = calcSection ? '#calculator' : `/prices.html?plan=${targetPlan}#calculator`;
      }

      openModal(caseModal, triggerEl);
      requestAnimationFrame(() => setModalDevice(initialDevice));
    }

    if (cmOrderBtn) {
      cmOrderBtn.addEventListener('click', (e) => {
        const calcSection = document.getElementById('calculator');
        const targetPlan = cmOrderBtn.dataset.orderPlan || 'landing';
        if (calcSection) {
          e.preventDefault();
          closeAllModals(false);
          if (calculatorApi) calculatorApi.selectTier(targetPlan);
          calcSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      });
    }

    if (cmDeviceSeg) {
      cmDeviceSeg.querySelectorAll('.seg-option').forEach((b) => {
        b.addEventListener('click', () => setModalDevice(b.dataset.cmDevice));
      });
    }

    function openPolicyModal(triggerEl = null) {
      if (!readerModal) return;
      const rmTitle = document.getElementById('rm-title');
      const rmSub = document.getElementById('rm-sub');
      const rmBody = document.getElementById('rm-body');
      if (rmTitle) rmTitle.textContent = 'Согласие на обработку персональных данных (ст. 5 Закона РБ № 99-З)';
      if (rmSub) rmSub.textContent = `Оператор: Самсонов Сергей Сергеевич · Плательщик НПД РБ · УНП ВН0458511 · г. Барановичи · ${EMAIL_ADDR}`;
      if (rmBody) {
        rmBody.innerHTML = `
          <p>Отмечая галочку в форме, вы добровольно даёте согласие оператору (Самсонов Сергей Сергеевич, плательщик НПД РБ, УНП ВН0458511, г. Барановичи, <a href="mailto:${EMAIL_ADDR}" class="inline-link-btn">${EMAIL_ADDR}</a>) на обработку указанных вами данных: имя, контакт (Viber, Telegram или email), адрес сайта и описание задачи.</p>
          <p class="reader-heading">Цель, действия, способы и уполномоченное лицо (п. 5 ст. 5 Закона № 99-З)</p>
          <ul>
            <li><strong>Цель обработки:</strong> расчёт ориентировочной стоимости, подготовка предварительного рабочего макета и обратная связь по вашему запросу.</li>
            <li><strong>Перечень действий и способы:</strong> сбор, систематизация, хранение, использование, удаление данных — с использованием средств автоматизации и без них.</li>
            <li><strong>Уполномоченное лицо:</strong> белорусский хостинг-провайдер ООО «Надёжные программы» (hoster.by, Республика Беларусь), обеспечивающий размещение сайта и почты в рамках Указа № 60.</li>
            <li><strong>Срок хранения:</strong> до достижения цели либо отзыва согласия, но не более 1 года при отсутствии договора.</li>
            <li><strong>Последствия дачи и отказа от согласия:</strong> при даче согласия я обработаю вашу заявку, подготовлю расчёт или макет и свяжусь с вами; при отказе форма не отправляется, но вы можете свободно просматривать сайт или написать напрямую на ${EMAIL_ADDR}.</li>
          </ul>
          <p class="reader-heading">Ваши права по Закону № 99-З</p>
          <p>Вы вправе запросить информацию об обработке данных (ответ в течение <strong>5 рабочих дней</strong> по п. 2 ст. 11), потребовать изменения, удаления или отозвать согласие (<strong>до 15 календарных дней</strong> по ст. 10, 11, 13), получить сведения о передаче третьим лицам (ст. 12), а также обжаловать действия оператора в НЦЗПД (ст. 15). При обращении через Viber или Telegram возможна трансграничная передача данных (ст. 9).</p>
          <p><a href="/demos/studio-v2/privacy.html" target="_blank" rel="noopener noreferrer" class="inline-link-btn">Открыть полную Политику ПД и cookie в новой вкладке ↗</a></p>
        `;
      }
      openModal(readerModal, triggerEl);
    }

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const parentModal = el.closest('.glass-modal');
        closeModal(parentModal, true);
      });
    });

    document.querySelectorAll('[data-open-policy]').forEach((btn) => {
      btn.addEventListener('click', () => openPolicyModal(btn));
    });

    window.addEventListener('keydown', (e) => {
      if (!activeModal) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal(activeModal, true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable(activeModal);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (caseModal && !caseModal.hidden && cmDeviceSeg) {
        syncSegmentedThumb(cmDeviceSeg);
      }
    }, { passive: true });

    return { openModal, closeModal, openCaseModal, openPolicyModal, closeAllModals };
  }

  /* ============================================================
     10. SAFE SCROLL REVEAL (Auto-detaches scroll listener once complete!)
     ============================================================ */
  function initScrollReveal() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    if (!reveals.length) return;
    if (window.location.hash) return;

    const pending = new Set();

    function cleanup() {
      window.removeEventListener('scroll', revealVisible);
      io.disconnect();
    }

    function markShown(el) {
      if (!pending.has(el)) return;
      el.classList.remove('is-pending');
      pending.delete(el);
      io.unobserve(el);
      if (pending.size === 0) cleanup();
    }

    function revealVisible() {
      const vh = window.innerHeight || 900;
      pending.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05) markShown(el);
      });
    }

    const vhInit = window.innerHeight || 900;
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top > vhInit * 1.02) {
        el.classList.add('is-pending');
        pending.add(el);
      }
    });

    if (pending.size === 0) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) markShown(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px' });

    pending.forEach((el) => io.observe(el));

    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => {
      Array.from(pending).forEach((el) => markShown(el));
    }, { once: true });
  }

  /* ============================================================
     11. EDITORIAL TOC ACTIVE HIGHLIGHT (Articles & Privacy)
     ============================================================ */
  function initEditorialToc() {
    const tocLinks = Array.from(document.querySelectorAll('.editorial-toc a[href^="#"]'));
    if (!tocLinks.length) return;

    const pairs = tocLinks
      .map((link) => {
        const id = (link.getAttribute('href') || '').slice(1);
        const target = id ? document.getElementById(id) : null;
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (!pairs.length) return;

    let rafToc = 0;

    function setActive(activeLink) {
      pairs.forEach(({ link }) => {
        link.classList.toggle('is-active', link === activeLink);
      });
    }

    function updateTocOnScroll() {
      rafToc = 0;
      const threshold = 132;
      let current = pairs[0];
      for (let i = 0; i < pairs.length; i++) {
        const top = pairs[i].target.getBoundingClientRect().top;
        if (top <= threshold) {
          current = pairs[i];
        } else {
          break;
        }
      }
      if (current) setActive(current.link);
    }

    window.addEventListener('scroll', () => {
      if (!rafToc) rafToc = requestAnimationFrame(updateTocOnScroll);
    }, { passive: true });

    pairs.forEach(({ link }) => {
      link.addEventListener('click', () => setActive(link));
    });

    updateTocOnScroll();
  }

  /* ============================================================
     12. DESKTOP VIBER FALLBACK TOAST (Pause on hover/focus, safe timers)
     ============================================================ */
  function initViberDesktopToast() {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const VIBER_PHONE = '+375 33 347-20-26';
    let toastEl = null;
    let hideTimer = 0;
    let copyResetTimer = 0;
    let paused = false;

    function scheduleHide(delayMs = 8000) {
      clearTimeout(hideTimer);
      if (paused) return;
      hideTimer = setTimeout(() => {
        if (toastEl) toastEl.hidden = true;
      }, delayMs);
    }

    function ensureToast() {
      if (toastEl) return toastEl;
      toastEl = document.createElement('aside');
      toastEl.className = 'viber-toast';
      toastEl.id = 'viber-desktop-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.hidden = true;
      toastEl.innerHTML = `
        <div class="viber-toast-head">
          <p class="viber-toast-text">
            Если Viber на компьютере не открылся: напишите с телефона на <strong class="tnum">${VIBER_PHONE}</strong> или перейдите в Telegram.
          </p>
          <button type="button" class="viber-toast-close" data-close-viber-toast aria-label="Закрыть подсказку">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="viber-toast-actions">
          <button type="button" class="viber-toast-btn" data-copy-viber-num>Скопировать номер</button>
          <a href="${TG_BASE_URL}" target="_blank" rel="noopener noreferrer" class="viber-toast-btn is-tg">Telegram @Samsonov_web ↗</a>
        </div>
      `;
      document.body.appendChild(toastEl);

      const closeBtn = toastEl.querySelector('[data-close-viber-toast]');
      const copyBtn = toastEl.querySelector('[data-copy-viber-num]');

      toastEl.addEventListener('mouseenter', () => {
        paused = true;
        clearTimeout(hideTimer);
      });
      toastEl.addEventListener('mouseleave', () => {
        paused = false;
        if (toastEl && !toastEl.hidden) scheduleHide(4000);
      });
      toastEl.addEventListener('focusin', () => {
        paused = true;
        clearTimeout(hideTimer);
      });
      toastEl.addEventListener('focusout', (e) => {
        if (!toastEl.contains(e.relatedTarget)) {
          paused = false;
          if (toastEl && !toastEl.hidden) scheduleHide(4000);
        }
      });

      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          clearTimeout(hideTimer);
          toastEl.hidden = true;
        });
      }

      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          const ok = await copyTextSafe(VIBER_PHONE);
          copyBtn.textContent = ok ? 'Номер скопирован' : VIBER_PHONE;
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(() => {
            if (copyBtn) copyBtn.textContent = 'Скопировать номер';
          }, 2400);
          scheduleHide(8000);
        });
      }

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && toastEl && !toastEl.hidden) {
          clearTimeout(hideTimer);
          toastEl.hidden = true;
        }
      });

      return toastEl;
    }

    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a[href^="viber://"]') : null;
      if (!link) return;
      const el = ensureToast();
      paused = false;
      el.hidden = false;
      scheduleHide(8000);
    });
  }

  /* ============================================================
     INIT RUNTIME
     ============================================================ */
  const modalApi = initModals();
  initPointerSheen();
  initNavigation();
  initCookieDock(modalApi);
  initFaqAccordions();
  calculatorApi = initCalculator();
  initScrollReveal();
  initEditorialToc();
  initViberDesktopToast();

  document.querySelectorAll('form[data-lead-form]').forEach((form) => {
    bindLeadForm(form);
  });

  window.SamsonovGlass = {
    reducedMotion,
    PROJECTS,
    BEFORE_AFTER,
    TIERS,
    syncSegmentedThumb,
    initBeforeAfter,
    bindLeadForm,
    selectCalculatorTier: (planKey, opts) => (calculatorApi ? calculatorApi.selectTier(planKey, opts) : false),
    openModal: modalApi.openModal,
    closeModal: modalApi.closeModal,
    openCaseModal: modalApi.openCaseModal,
    openPolicyModal: modalApi.openPolicyModal,
    closeAllModals: modalApi.closeAllModals
  };
})();
