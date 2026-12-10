(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COOKIE_KEY = 'samsonov_cookie_choice_v1';
  const VIBER_CHAT_URL = 'viber://chat?number=%2B375333472026';
  const TG_BASE_URL = 'https://t.me/Samsonov_web';

  /* ============================================================
     HONEST REDESIGN CONCEPTS DATA (Clear client language, WebP paths)
     ============================================================ */
  const PROJECTS = [
    {
      id: 'rudbonstroy',
      title: 'ООО «Рудбонстрой»',
      city: 'Молодечно',
      niche: 'Жалюзи и натяжные потолки',
      type: 'landing',
      typeLabel: 'Концепт одностраничника',
      hasBeforeAfter: false,
      price: 'Ориентир: ~750 руб.',
      priceShort: '~750 руб.',
      desktop: 'images/rudbonstroy-desktop.webp',
      mobile: 'images/rudbonstroy-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/rudbonstroy-molodechno/',
      problem: 'Старый сайт не открывался удобно с телефона, на странице не было понятной формы заявки, а часть контактов вела на неактуальные номера.',
      solution: 'Показали, как пересобрать сайт в быстрый одностраничник: добавили наглядный подбор светопропускания штор, понятные цены в рублях, запись на замер и обязательное согласие по 99-З.',
      result: 'Владелец бизнеса сразу видит, как клиент с телефона выбирает тип штор и отправляет заявку на замер в два нажатия.'
    },
    {
      id: 'mirpotolkov',
      title: 'Мир Потолков',
      city: 'Могилёв',
      niche: 'Натяжные потолки',
      type: 'landing',
      typeLabel: 'Концепт одностраничника',
      hasBeforeAfter: true,
      price: 'Ориентир: ~750 руб.',
      priceShort: '~750 руб.',
      desktop: 'images/mir-potolkov-desktop.webp',
      mobile: 'images/mir-potolkov-mobile.webp',
      before: 'images/mir-potolkov-before.webp',
      liveUrl: 'https://heinborn.github.io/demos/mirpotolkov-mogilev/',
      problem: 'Устаревшее оформление 2012 года, нерабочая кнопка обратного звонка в шапке, отсутствие согласия по 99-З и уведомления о cookie.',
      solution: 'Показали концепт современной витрины с наглядным переключением подсветки (тёплый и нейтральный свет, теневой профиль), реальными фото работ и понятной формой расчёта.',
      result: 'Посетитель с первого экрана понимает уровень монтажа и сразу рассчитывает ориентир сметы на телефоне.'
    },
    {
      id: 'sakura',
      title: 'Студия «Сакура-Плюс»',
      city: 'Брест',
      niche: 'Косметология и уход за кожей',
      type: 'landing',
      typeLabel: 'Концепт одностраничника',
      hasBeforeAfter: true,
      price: 'Ориентир: ~750 руб.',
      priceShort: '~750 руб.',
      desktop: 'images/sakura-desktop.webp',
      mobile: 'images/sakura-mobile.webp',
      before: 'images/sakura-before.webp',
      liveUrl: 'https://heinborn.github.io/demos/sakura-brest/',
      problem: 'Очень длинная таблица прайса, ни одной формы записи на сайте, сбитый текст в ценах и счётчик посещаемости без cookie-уведомления.',
      solution: 'Собрали спокойную витрину с подбором процедур по задаче кожи, аккуратным прайсом в рублях, удобной записью и документами по требованиям НЦЗПД.',
      result: 'Гость за 20 секунд находит подходящий уход и записывается со смартфона вместо долгой прокрутки длинной таблицы.'
    },
    {
      id: 'otkrytoe',
      title: 'Центр «Открытое пространство»',
      city: 'Молодечно',
      niche: 'Языковая школа и детские курсы',
      type: 'multi',
      typeLabel: 'Концепт многостраничника (69 стр.)',
      hasBeforeAfter: false,
      price: 'Ориентир: ~1 350 руб.',
      priceShort: '~1 350 руб.',
      desktop: 'images/otkrytoe-desktop.webp',
      mobile: 'images/otkrytoe-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/opencenter-molodechno/',
      problem: 'Браузер встречал родителей предупреждением об ошибке безопасности, дизайн устарел, а на сайте было 69 рабочих страниц, которые нельзя терять в поиске.',
      solution: 'Показали новый облик центра с удобным фильтром курсов по возрасту, открытым прайсом и планом бережного переноса всех 69 страниц на WordPress.',
      result: 'Готовая база для спокойного обновления без потери позиций в Google и Яндексе.'
    },
    {
      id: 'hutar',
      title: 'Агроусадьба «Старый Хутар»',
      city: 'аг. Бережное · Полесье',
      niche: 'Усадьба, баня и купель Фурако',
      type: 'multi',
      typeLabel: 'Концепт многостраничника (41 стр.)',
      hasBeforeAfter: true,
      price: 'Ориентир: ~1 300 руб.',
      priceShort: '~1 300 руб.',
      desktop: 'images/hutar-desktop.webp',
      mobile: 'images/hutar-mobile.webp',
      before: 'images/hutar-before.webp',
      liveUrl: 'https://heinborn.github.io/demos/staryhutar-polesie/',
      problem: 'Старый движок с разным графиком работы на разных страницах, неудобный просмотр на телефоне и отсутствие уведомления о cookie.',
      solution: 'Собрали атмосферный концепт с переключением дневного отдыха и вечерней бани с купелью Фурако, единым графиком и картой переноса всех 41 страницы.',
      result: 'Гости сразу видят вместимость домов и условия бронирования, а накопленные поисковые позиции сохраняются.'
    },
    {
      id: 'pfyf',
      title: 'Студия массажа PFYF',
      city: 'Брест',
      niche: 'Массаж и онлайн-запись',
      type: 'multi',
      typeLabel: 'Концепт многостраничника (34 стр.)',
      hasBeforeAfter: false,
      price: 'Ориентир: ~1 350 руб.',
      priceShort: '~1 350 руб.',
      desktop: 'images/pfyf-desktop.webp',
      mobile: 'images/pfyf-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/pfyf-brest/',
      problem: 'На сайт идёт платная реклама и подключена онлайн-запись, но на телефоне услуги и цены считывались тяжело и часть клиентов уходила до записи.',
      solution: 'Показали чистый каталог сеансов с сохранением привычного виджета онлайн-записи, всех 34 страниц и рекламных целей.',
      result: 'Посетитель из рекламы быстрее выбирает сеанс и сразу переходит в окно записи без потери аналитики.'
    }
  ];

  const BEFORE_AFTER = [
    {
      id: 'mirpotolkov',
      title: 'Мир Потолков',
      beforeImg: 'images/mir-potolkov-before.webp',
      afterImg: 'images/mir-potolkov-desktop.webp',
      beforeMobileImg: 'images/mir-potolkov-before-mobile.webp',
      afterMobileImg: 'images/mir-potolkov-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/mirpotolkov-mogilev/',
      bugs: [
        'Оформление 2012 года и слабая подача работ на мобильном экране',
        'Кнопка обратного звонка в шапке не открывала форму заявки',
        'Нет галочки согласия по 99-З и равнозначного cookie-баннера'
      ],
      wins: [
        'Наглядный подбор подсветки и видов потолков прямо на первом экране',
        'Реальные фотографии монтажей и понятный расчёт сметы в рублях',
        'Рабочие формы заявок и документы по законам Беларуси'
      ]
    },
    {
      id: 'sakura',
      title: 'Сакура-Плюс',
      beforeImg: 'images/sakura-before.webp',
      afterImg: 'images/sakura-desktop.webp',
      beforeMobileImg: 'images/sakura-before-mobile.webp',
      afterMobileImg: 'images/sakura-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/sakura-brest/',
      bugs: [
        'Бесконечная таблица услуг и сбитые строчки в прайсе',
        'Ни одной формы онлайн-записи на всём сайте',
        'Аналитика работала без уведомления о файлах cookie'
      ],
      wins: [
        'Подбор ухода по задаче кожи за пару нажатий',
        'Понятный прайс и быстрая запись с телефона',
        'Учёт посещаемости подключается строго после согласия гостя'
      ]
    },
    {
      id: 'hutar',
      title: 'Старый Хутар',
      beforeImg: 'images/hutar-before.webp',
      afterImg: 'images/hutar-desktop.webp',
      beforeMobileImg: 'images/hutar-before-mobile.webp',
      afterMobileImg: 'images/hutar-mobile.webp',
      liveUrl: 'https://heinborn.github.io/demos/staryhutar-polesie/',
      bugs: [
        'Устаревший сайт с разным графиком работы на разных страницах',
        'Неудобная навигация с телефона для гостей в дороге',
        'Отсутствовало уведомление о cookie и согласие на обработку данных'
      ],
      wins: [
        'Живая подача дневного отдыха и вечерней бани с купелью Фурако',
        'План бережного переноса всех 41 страницы без падения в поиске',
        'Единый график, вместимость срубов и быстрая заявка на бронь'
      ]
    }
  ];

  /* ============================================================
     1. SUBTLE DESKTOP-ONLY POINTER SHEEN (Skipped completely on touch!)
     ============================================================ */
  function initPointerSheen() {
    if (reducedMotion || !fineHover) return;
    let rafLight = 0;
    let lastX = 0;
    let lastY = 0;

    window.addEventListener('pointermove', (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafLight) {
        rafLight = requestAnimationFrame(() => {
          rafLight = 0;
          const glassSurfaces = document.querySelectorAll('.liquid-glass');
          for (let i = 0; i < glassSurfaces.length; i++) {
            const el = glassSurfaces[i];
            if (el.offsetParent === null) continue;
            const rect = el.getBoundingClientRect();
            const near =
              lastX > rect.left - 160 &&
              lastX < rect.right + 160 &&
              lastY > rect.top - 160 &&
              lastY < rect.bottom + 160;
            if (near) {
              el.style.setProperty('--mx', `${lastX - rect.left}px`);
              el.style.setProperty('--my', `${lastY - rect.top}px`);
              el.style.setProperty('--m-active', '1');
            } else {
              el.style.setProperty('--m-active', '0');
            }
          }
        });
      }
    }, { passive: true });
  }

  /* ============================================================
     2. FLOATING NAVBAR, ACTIVE PAGE HIGHLIGHT & MOBILE DRAWER
     ============================================================ */
  function initNavigation() {
    const navCapsule = document.getElementById('nav-capsule');
    const menuToggle = document.getElementById('nav-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');

    if (navCapsule) {
      const updateNavState = () => {
        navCapsule.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      window.addEventListener('scroll', updateNavState, { passive: true });
      updateNavState();
    }

    const normalizeSlug = (rawPath) => {
      const clean = (rawPath || '').split('#')[0].split('?')[0].replace(/\/+$/, '').toLowerCase();
      const segment = clean.substring(clean.lastIndexOf('/') + 1);
      const slug = segment.replace(/\.html$/i, '');
      return slug || 'index';
    };

    const path = window.location.pathname.toLowerCase();
    const inArticlesDir = path.includes('/articles/');
    const currentSlug = normalizeSlug(path);

    document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach((link) => {
      const targetSlug = normalizeSlug(link.getAttribute('href') || '');
      const isMatch = inArticlesDir ? targetSlug === 'articles' : targetSlug === currentSlug;
      if (isMatch) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileDrawer.hidden) {
          mobileDrawer.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ============================================================
     3. EQUAL-WEIGHT COOKIE DOCK (НЦЗПД РБ)
     ============================================================ */
  function initCookieDock() {
    const cookieDock = document.getElementById('cookie-dock');
    if (!cookieDock) return;

    const statusBadge = document.getElementById('cookie-current-choice');

    function updateChoiceLabel() {
      if (!statusBadge) return;
      let val = null;
      try { val = localStorage.getItem(COOKIE_KEY); } catch (e) {}
      if (val === 'all') {
        statusBadge.textContent = 'Текущий выбор: технические и аналитические cookie приняты.';
      } else if (val === 'essential') {
        statusBadge.textContent = 'Текущий выбор: разрешены только необходимые технические cookie.';
      } else {
        statusBadge.textContent = 'Текущий выбор: решение ещё не сохранено (работают только необходимые технические cookie).';
      }
    }

    try {
      if (localStorage.getItem(COOKIE_KEY)) {
        cookieDock.hidden = true;
      }
    } catch (e) {}
    updateChoiceLabel();

    const acceptBtn = document.getElementById('cookie-accept');
    const rejectBtn = document.getElementById('cookie-reject');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        try { localStorage.setItem(COOKIE_KEY, 'all'); } catch (e) {}
        cookieDock.hidden = true;
        updateChoiceLabel();
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener('click', () => {
        try { localStorage.setItem(COOKIE_KEY, 'essential'); } catch (e) {}
        cookieDock.hidden = true;
        updateChoiceLabel();
      });
    }

    document.querySelectorAll('#reopen-cookie, [data-open-cookie]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cookieDock.hidden = false;
      });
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
     6. REUSABLE BEFORE / AFTER CURTAIN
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
        baBeforeImg.src = useMobile ? item.beforeMobileImg : item.beforeImg;
        baBeforeImg.width = useMobile ? 390 : 1280;
        baBeforeImg.height = useMobile ? 780 : 800;
        baBeforeImg.alt = `${item.title}: старый сайт${useMobile ? ' с телефона' : ''}`;
      }
      if (baAfterImg) {
        baAfterImg.src = useMobile ? item.afterMobileImg : item.afterImg;
        baAfterImg.width = useMobile ? 390 : 1280;
        baAfterImg.height = useMobile ? 780 : 800;
        baAfterImg.alt = `${item.title}: концепт редизайна${useMobile ? ' с телефона' : ''}`;
      }
      if (baLiveLink) baLiveLink.href = item.liveUrl;
      if (baBugs) baBugs.innerHTML = item.bugs.map((b) => `<li>${b}</li>`).join('');
      if (baWins) baWins.innerHTML = item.wins.map((w) => `<li>${w}</li>`).join('');

      if (baSeg) {
        baSeg.querySelectorAll('.seg-option').forEach((btn) => {
          btn.setAttribute('aria-selected', Number(btn.dataset.baIndex) === idx ? 'true' : 'false');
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
    function updateBaFromClientX(clientX) {
      const rect = root.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setBaSplit(pct);
    }

    root.addEventListener('pointerdown', (e) => {
      baDragging = true;
      root.classList.add('is-dragging');
      root.setPointerCapture(e.pointerId);
      updateBaFromClientX(e.clientX);
    });

    root.addEventListener('pointermove', (e) => {
      if (!baDragging) return;
      updateBaFromClientX(e.clientX);
    });

    const stopBaDrag = () => {
      baDragging = false;
      root.classList.remove('is-dragging');
    };

    root.addEventListener('pointerup', stopBaDrag);
    root.addEventListener('pointercancel', stopBaDrag);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setBaSplit(baPercent - 4); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setBaSplit(baPercent + 4); }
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
     7. 4-PLAN BYN CALCULATOR (Home + Prices)
     ============================================================ */
  function formatByn(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function initCalculator() {
    const tierRadios = document.querySelectorAll('input[name="project_tier"]');
    const calcPriceDisplay = document.getElementById('calc-price-display');
    const calcTimelineDisplay = document.getElementById('calc-timeline-display');
    if (!tierRadios.length || !calcPriceDisplay) return;

    const TIERS = {
      compliance: {
        label: 'Документы 99-З и Указ № 60',
        min: 250,
        max: 500,
        time: '1-3 дня',
        adminIncluded: false
      },
      repair: {
        label: 'Точечный ремонт сайта',
        min: 350,
        max: 600,
        time: '2-4 дня',
        adminIncluded: false
      },
      landing: {
        label: 'Одностраничный сайт под ключ',
        min: 600,
        max: 900,
        time: '5-7 дней',
        adminIncluded: false
      },
      wordpress: {
        label: 'Многостраничник WordPress',
        min: 1200,
        max: 1600,
        time: '10-14 дней',
        adminIncluded: true
      }
    };

    const params = new URLSearchParams(window.location.search);
    const planParam = (params.get('plan') || '').toLowerCase();
    const mappedPlan = planParam === 'wp' ? 'wordpress' : planParam;
    if (mappedPlan) {
      const targetRadio = document.querySelector(`input[name="project_tier"][value="${mappedPlan}"]`);
      if (targetRadio) targetRadio.checked = true;
    }

    const optAdmin = document.getElementById('opt-admin');
    const optAdminRow = optAdmin ? optAdmin.closest('.ios-toggle-row') : null;
    const optCatalog = document.getElementById('opt-catalog');
    const optTg = document.getElementById('opt-tg');
    const optAdminHint = document.getElementById('opt-admin-hint');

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
        calcPriceDisplay.textContent = `${formatByn(shownMin)}-${formatByn(shownMax)} BYN`;
        return;
      }
      const startMin = shownMin;
      const startMax = shownMax;
      const startTime = performance.now();
      const duration = 220;

      function tick(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        shownMin = startMin + (targetMin - startMin) * eased;
        shownMax = startMax + (targetMax - startMax) * eased;
        calcPriceDisplay.textContent = `${formatByn(shownMin)}-${formatByn(shownMax)} BYN`;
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
      const selectedKey = checked.value;
      const tier = TIERS[selectedKey] || TIERS.landing;
      let min = tier.min;
      let max = tier.max;
      const extras = [];

      if (optAdmin && optAdmin.checked) {
        if (tier.adminIncluded) {
          extras.push('Панель управления WordPress (уже включена)');
        } else {
          extras.push('Простая админка');
          min += 150;
          max += 250;
        }
      }
      if (optCatalog && optCatalog.checked) {
        extras.push('Наполнение и перенос каталога / фото');
        min += 100;
        max += 200;
      }
      if (optTg && optTg.checked) {
        extras.push('Заявки в мессенджер и базовая SEO-настройка');
      }

      return { selectedKey, tier, min, max, extras };
    }

    function updateCalculator() {
      const checked = document.querySelector('input[name="project_tier"]:checked') || tierRadios[0];
      const preTier = TIERS[checked.value] || TIERS.landing;
      syncAdminLock(preTier.adminIncluded);

      const est = getCurrentEstimate();
      document.querySelectorAll('.tier-option').forEach((row) => {
        row.classList.toggle('is-selected', row.dataset.tier === est.selectedKey);
      });

      if (optAdminHint) {
        optAdminHint.textContent = est.tier.adminIncluded
          ? '0 BYN · уже включено (удобная панель WordPress)'
          : '+150-250 BYN · смена цен, графика и фото за 10 секунд с автосохранением';
      }

      animateEstimate(est.min, est.max);
      if (calcTimelineDisplay) {
        calcTimelineDisplay.textContent = `Срок: ${est.tier.time} · Оплата 50/50 по НПД`;
      }
    }

    tierRadios.forEach((r) => r.addEventListener('change', updateCalculator));
    if (optAdmin) {
      optAdmin.addEventListener('change', () => {
        if (!optAdmin.disabled) savedManualAdmin = optAdmin.checked;
        updateCalculator();
      });
    }
    if (optCatalog) optCatalog.addEventListener('change', updateCalculator);
    if (optTg) optTg.addEventListener('change', updateCalculator);

    const initial = getCurrentEstimate();
    shownMin = initial.min;
    shownMax = initial.max;
    updateCalculator();

    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
      bindLeadForm(leadForm, () => {
        const est = getCurrentEstimate();
        return {
          plan: est.tier.label,
          estimate: `${formatByn(est.min)}-${formatByn(est.max)} BYN`,
          extras: est.extras.join(', ') || 'базовый комплект'
        };
      });
    }
  }

  /* ============================================================
     8. REAL FORM SUBMISSION (send.php + 100% HONEST VIBER-FIRST FALLBACK)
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
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function bindLeadForm(formEl, contextBuilder) {
    if (!formEl || formEl.dataset.bound === 'true') return;
    formEl.dataset.bound = 'true';

    const feedback = formEl.querySelector('.form-feedback');
    const resultBox = formEl.querySelector('.form-result-box');
    const summaryEl = formEl.querySelector('[data-summary-text]');
    const copyBtn = formEl.querySelector('[data-copy-btn]');
    const viberLink = formEl.querySelector('[data-viber-link]');
    const tgLink = formEl.querySelector('[data-tg-link]');
    const submitBtn = formEl.querySelector('button[type="submit"]');

    let latestSummary = '';

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (!latestSummary) return;
        const ok = await copyTextSafe(latestSummary);
        copyBtn.textContent = ok ? 'Текст скопирован' : 'Выделите и скопируйте текст выше';
        setTimeout(() => { copyBtn.textContent = 'Скопировать текст'; }, 2400);
      });
    }

    if (viberLink) {
      viberLink.addEventListener('click', () => {
        if (latestSummary) copyTextSafe(latestSummary);
      });
    }

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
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

      if (!name || !contact) {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Укажите имя и удобный контакт для связи (Viber или Telegram).';
        }
        return;
      }
      if (!consent) {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Отметьте согласие на обработку персональных данных по Закону РБ № 99-З.';
        }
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
      if (site) lines.push(`Сайт или ниша: ${site}`);
      if (message) lines.push(`Задача: ${message}`);

      latestSummary = lines.join('\n');

      if (viberLink) viberLink.href = VIBER_CHAT_URL;
      if (tgLink) tgLink.href = `${TG_BASE_URL}?text=${encodeURIComponent(latestSummary)}`;

      const endpoint = formEl.getAttribute('action') || 'send.php';
      const origLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправляем...';
      }

      let delivered = false;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name,
            contact,
            site,
            plan: ctx.plan,
            estimate: ctx.estimate,
            message: message || ctx.extras,
            consent: true,
            website_hp: hp,
            page: window.location.pathname
          })
        });
        if (res.ok) {
          const json = await res.json().catch(() => null);
          if (json && json.ok === true) {
            delivered = true;
          }
        }
      } catch (err) {
        delivered = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
        }
      }

      if (resultBox) resultBox.hidden = false;

      if (delivered) {
        if (feedback) {
          feedback.className = 'form-feedback';
          feedback.textContent = 'Заявка пришла! Отвечу вам в Viber или Telegram в рабочее время (Пн-Сб 09:00-20:00).';
        }
        if (summaryEl) summaryEl.hidden = true;
        if (copyBtn) copyBtn.hidden = true;
        if (viberLink) viberLink.textContent = 'Написать сразу в Viber ↗';
        if (tgLink) tgLink.textContent = 'Написать в Telegram ↗';
      } else {
        if (feedback) {
          feedback.className = 'form-feedback';
          feedback.textContent = 'Открыта статическая версия без сервера отправки: скопируйте готовый текст ниже и отправьте его в Viber или Telegram.';
        }
        if (summaryEl) {
          summaryEl.hidden = false;
          summaryEl.textContent = latestSummary;
        }
        if (copyBtn) copyBtn.hidden = false;
        if (viberLink) viberLink.textContent = 'Отправить расчёт в Viber ↗';
        if (tgLink) tgLink.textContent = 'Отправить в Telegram ↗';
      }
    });
  }

  /* ============================================================
     9. REUSABLE MODALS (Case Viewer & Complete 99-Z Consent Modal)
     ============================================================ */
  function initModals() {
    const caseModal = document.getElementById('case-modal');
    const readerModal = document.getElementById('reader-modal');

    let modalCase = null;
    const cmTitle = document.getElementById('cm-title');
    const cmSub = document.getElementById('cm-sub');
    const cmFrame = document.getElementById('cm-frame');
    const cmImg = document.getElementById('cm-img');
    const cmProblem = document.getElementById('cm-problem');
    const cmSolution = document.getElementById('cm-solution');
    const cmResult = document.getElementById('cm-result');
    const cmLink = document.getElementById('cm-link');
    const cmDeviceSeg = document.getElementById('cm-device-seg');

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

    function openCaseModal(proj, initialDevice = 'desktop') {
      if (!caseModal || !proj) return;
      modalCase = proj;
      if (cmTitle) cmTitle.textContent = proj.title;
      if (cmSub) cmSub.textContent = `${proj.city} · ${proj.niche} · ${proj.price}`;
      if (cmProblem) cmProblem.textContent = proj.problem;
      if (cmSolution) cmSolution.textContent = proj.solution;
      if (cmResult) cmResult.textContent = proj.result;
      if (cmLink) cmLink.href = proj.liveUrl;
      caseModal.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => setModalDevice(initialDevice));
    }

    if (cmDeviceSeg) {
      cmDeviceSeg.querySelectorAll('.seg-option').forEach((b) => {
        b.addEventListener('click', () => setModalDevice(b.dataset.cmDevice));
      });
    }

    function openPolicyModal() {
      if (!readerModal) return;
      const inArticles = window.location.pathname.toLowerCase().includes('/articles/');
      const privacyHref = inArticles ? '../privacy.html' : 'privacy.html';
      const rmTitle = document.getElementById('rm-title');
      const rmSub = document.getElementById('rm-sub');
      const rmBody = document.getElementById('rm-body');
      if (rmTitle) rmTitle.textContent = 'Согласие на обработку персональных данных (ст. 5 Закона РБ № 99-З)';
      if (rmSub) rmSub.textContent = 'Оператор: Самсонов Сергей Сергеевич · Плательщик НПД РБ · УНП ВН0458511 · г. Барановичи';
      if (rmBody) {
        rmBody.innerHTML = `
          <p>Отмечая галочку в форме, вы добровольно даёте согласие оператору (Самсонов Сергей Сергеевич, плательщик НПД РБ, УНП ВН0458511, г. Барановичи, email heinborn@yandex.ru) на обработку указанных вами данных: имя, контакт (Viber, Telegram или email), адрес сайта и описание задачи.</p>
          <h4>Цель, срок и последствия отказа</h4>
          <ul>
            <li><strong>Цель обработки:</strong> расчёт ориентировочной стоимости, подготовка предварительного макета и обратная связь по вашему запросу.</li>
            <li><strong>Срок хранения:</strong> до завершения обсуждения либо отзыва согласия, но не более 1 года при отсутствии договора.</li>
            <li><strong>Отказ от согласия:</strong> при отказе форма не отправляется, но вы можете написать напрямую на heinborn@yandex.ru.</li>
          </ul>
          <h4>Ваши права по Закону № 99-З</h4>
          <p>Вы вправе запросить информацию об обработке данных (ответ в течение 5 рабочих дней по п. 2 ст. 11), потребовать изменения, удаления или отозвать согласие (до 15 календарных дней по ст. 10, 11, 13), а также обжаловать действия оператора в НЦЗПД (ст. 15). При обращении через Viber или Telegram возможна трансграничная передача данных (ст. 9).</p>
          <p><a href="${privacyHref}" target="_blank" rel="noopener noreferrer" class="inline-link-btn">Открыть полную Политику ПД и cookie в новой вкладке ↗</a></p>
        `;
      }
      readerModal.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeAllModals() {
      if (caseModal) caseModal.hidden = true;
      if (readerModal) readerModal.hidden = true;
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('[data-open-policy]').forEach((btn) => {
      btn.addEventListener('click', openPolicyModal);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    window.addEventListener('resize', () => {
      if (caseModal && !caseModal.hidden && cmDeviceSeg) {
        syncSegmentedThumb(cmDeviceSeg);
      }
    }, { passive: true });

    return { openCaseModal, openPolicyModal, closeAllModals };
  }

  /* ============================================================
     10. SAFE SCROLL REVEAL (Zero stuck-invisible sections!)
     ============================================================ */
  function initScrollReveal() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    if (!reveals.length) return;

    // Never hide sections if landing directly on an anchor hash
    if (window.location.hash) return;

    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      reveals.forEach((el) => {
        if (!el.classList.contains('is-pending')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05) {
          el.classList.remove('is-pending');
        }
      });
    };

    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > (window.innerHeight || 900) * 1.02) {
        el.classList.add('is-pending');
      }
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px' });

    reveals.forEach((el) => {
      if (el.classList.contains('is-pending')) io.observe(el);
    });

    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => {
      reveals.forEach((el) => el.classList.remove('is-pending'));
    });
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
     12. DESKTOP VIBER FALLBACK TOAST (Zero dead clicks on PC!)
     ============================================================ */
  function initViberDesktopToast() {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const VIBER_PHONE = '+375 33 347-20-26';
    let toastEl = null;
    let hideTimer = 0;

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
            Если Viber на компьютере не открылся: напишите с телефона на <strong class="nums">${VIBER_PHONE}</strong> или перейдите в Telegram.
          </p>
          <button type="button" class="viber-toast-close" data-close-viber-toast aria-label="Закрыть подсказку">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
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
          clearTimeout(hideTimer);
          hideTimer = setTimeout(() => {
            if (toastEl) toastEl.hidden = true;
          }, 8000);
          setTimeout(() => {
            if (copyBtn) copyBtn.textContent = 'Скопировать номер';
          }, 2400);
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
      el.hidden = false;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (el) el.hidden = true;
      }, 8000);
    });
  }

  /* ============================================================
     INIT RUNTIME
     ============================================================ */
  const modalApi = initModals();
  initPointerSheen();
  initNavigation();
  initCookieDock();
  initFaqAccordions();
  initCalculator();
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
    syncSegmentedThumb,
    initBeforeAfter,
    bindLeadForm,
    openCaseModal: modalApi.openCaseModal,
    openPolicyModal: modalApi.openPolicyModal,
    closeAllModals: modalApi.closeAllModals
  };
})();
