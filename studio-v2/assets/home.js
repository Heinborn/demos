(() => {
  'use strict';

  const G = window.SamsonovGlass;
  if (!G) return;

  /* ============================================================
     1. 3D SHOWROOM (Pointer capture ONLY on confirmed horizontal swipe!)
     ============================================================ */
  const PROJECTS = G.PROJECTS;
  const srStage = document.getElementById('sr-stage');
  const srTitle = document.getElementById('sr-title');
  const srMeta = document.getElementById('sr-meta');
  const srDots = document.getElementById('sr-dots');
  const srDeviceSeg = document.getElementById('sr-device-seg');

  if (srStage && srTitle && srMeta && srDots && srDeviceSeg) {
    let activeSlide = 0;
    let activeDevice = window.innerWidth < 640 ? 'mobile' : 'desktop';

    const slideEls = [];
    let isPointerDown = false;
    let pointerCaptured = false;
    let startSwipeX = 0;
    let startSwipeY = 0;
    let lastDragDist = 0;
    let swipeLockedAxis = null;

    PROJECTS.forEach((proj, idx) => {
      const card = document.createElement('div');
      card.className = 'slide-card';
      card.setAttribute('tabindex', idx === 0 ? '0' : '-1');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${proj.title} · разобрать макет`);

      const img = document.createElement('img');
      img.src = activeDevice === 'mobile' ? proj.mobile : proj.desktop;
      img.width = activeDevice === 'mobile' ? 390 : 1280;
      img.height = activeDevice === 'mobile' ? 780 : 800;
      img.alt = `${proj.title} (${proj.city})`;
      img.loading = idx === 0 ? 'eager' : 'lazy';
      img.decoding = idx === 0 ? 'sync' : 'async';
      if (idx === 0) {
        img.setAttribute('fetchpriority', 'high');
      }

      const caption = document.createElement('div');
      caption.className = 'slide-caption-bar';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = proj.title;
      const moreSpan = document.createElement('span');
      moreSpan.textContent = 'Подробнее ↗';
      caption.appendChild(titleSpan);
      caption.appendChild(moreSpan);

      card.appendChild(img);
      card.appendChild(caption);

      card.addEventListener('click', () => {
        if (Math.abs(lastDragDist) > 10) return;
        if (idx === activeSlide) {
          G.openCaseModal(proj, activeDevice, card);
        } else {
          goToSlide(idx);
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          G.openCaseModal(proj, activeDevice, card);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToSlide(activeSlide - 1);
          slideEls[activeSlide].card.focus();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToSlide(activeSlide + 1);
          slideEls[activeSlide].card.focus();
        }
      });

      srStage.appendChild(card);
      slideEls.push({ card, img, proj });

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'showroom-dot';
      dot.setAttribute('aria-label', proj.title);
      dot.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goToSlide(idx));
      srDots.appendChild(dot);
    });

    function wrapOffset(idx, active, total) {
      let diff = idx - active;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      return diff;
    }

    function positionSlides(dragDeltaPx = 0) {
      const total = PROJECTS.length;
      const isMobile = activeDevice === 'mobile';
      const spacing = isMobile
        ? (window.innerWidth < 640 ? 216 : 275)
        : (window.innerWidth < 640 ? window.innerWidth * 0.88 : Math.min(510, window.innerWidth * 0.43));

      slideEls.forEach(({ card }, idx) => {
        const offset = wrapOffset(idx, activeSlide, total);
        const absOff = Math.abs(offset);
        const tx = offset * spacing + dragDeltaPx;
        const rotY = Math.max(-22, Math.min(22, offset * -14 - (dragDeltaPx / spacing) * 12));
        const scale = offset === 0 ? 1 : absOff === 1 ? 0.84 : 0.7;
        const tz = offset === 0 ? 0 : absOff === 1 ? -100 : -200;
        const opacity = offset === 0 ? 1 : absOff === 1 ? 0.46 : absOff === 2 ? 0.14 : 0;

        card.classList.toggle('is-active', offset === 0);
        card.setAttribute('tabindex', offset === 0 ? '0' : '-1');
        card.style.zIndex = String(10 - absOff);
        card.style.opacity = String(opacity);
        card.style.pointerEvents = absOff <= 1 ? 'auto' : 'none';
        card.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, 0, ${tz}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale})`;
      });

      const current = PROJECTS[activeSlide];
      srTitle.textContent = current.title;
      srMeta.textContent = `${current.typeLabel} · ${current.city} · ${current.price.replace(/ /g, '\u00A0')}`;

      srDots.querySelectorAll('.showroom-dot').forEach((d, i) => {
        d.setAttribute('aria-pressed', i === activeSlide ? 'true' : 'false');
      });
    }

    function goToSlide(nextIdx) {
      const total = PROJECTS.length;
      activeSlide = ((nextIdx % total) + total) % total;
      positionSlides(0);
    }

    function setShowroomDevice(device) {
      activeDevice = device;
      srStage.classList.toggle('is-mobile-view', device === 'mobile');
      srDeviceSeg.querySelectorAll('.seg-option').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.device === device ? 'true' : 'false');
      });
      slideEls.forEach(({ img, proj }) => {
        const nextSrc = device === 'mobile' ? proj.mobile : proj.desktop;
        if (img.getAttribute('src') !== nextSrc) img.src = nextSrc;
        img.width = device === 'mobile' ? 390 : 1280;
        img.height = device === 'mobile' ? 780 : 800;
      });
      G.syncSegmentedThumb(srDeviceSeg);
      positionSlides(0);
    }

    srDeviceSeg.querySelectorAll('.seg-option').forEach((btn) => {
      btn.addEventListener('click', () => setShowroomDevice(btn.dataset.device));
    });

    const srPrev = document.getElementById('sr-prev');
    const srNext = document.getElementById('sr-next');
    const srOpenModal = document.getElementById('sr-open-modal');
    if (srPrev) srPrev.addEventListener('click', () => goToSlide(activeSlide - 1));
    if (srNext) srNext.addEventListener('click', () => goToSlide(activeSlide + 1));
    if (srOpenModal) {
      srOpenModal.addEventListener('click', () => G.openCaseModal(PROJECTS[activeSlide], activeDevice, srOpenModal));
    }

    // CRITICAL P0 FIX: Do NOT capture pointer on pointerdown!
    // Only capture pointer in pointermove once horizontal swipe (> 6px) is confirmed,
    // so normal left-clicks reach .slide-card and open the case modal cleanly.
    srStage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isPointerDown = true;
      pointerCaptured = false;
      swipeLockedAxis = null;
      startSwipeX = e.clientX;
      startSwipeY = e.clientY;
      lastDragDist = 0;
    });

    srStage.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startSwipeX;
      const dy = e.clientY - startSwipeY;

      if (!swipeLockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        swipeLockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }

      if (swipeLockedAxis === 'x') {
        if (!pointerCaptured) {
          pointerCaptured = true;
          srStage.classList.add('is-dragging');
          try { srStage.setPointerCapture(e.pointerId); } catch (err) {}
        }
        lastDragDist = dx;
        positionSlides(dx * 0.9);
      }
    });

    function endSwipe(e) {
      if (!isPointerDown) return;
      isPointerDown = false;
      srStage.classList.remove('is-dragging');

      if (pointerCaptured && e && typeof e.pointerId === 'number') {
        try {
          if (srStage.hasPointerCapture(e.pointerId)) srStage.releasePointerCapture(e.pointerId);
        } catch (err) {}
      }
      pointerCaptured = false;

      if (swipeLockedAxis === 'x') {
        if (lastDragDist < -55) goToSlide(activeSlide + 1);
        else if (lastDragDist > 55) goToSlide(activeSlide - 1);
        else positionSlides(0);
        setTimeout(() => { lastDragDist = 0; }, 50);
      } else {
        lastDragDist = 0;
      }
      swipeLockedAxis = null;
    }

    srStage.addEventListener('pointerup', endSwipe);
    srStage.addEventListener('pointercancel', endSwipe);

    function initShowroomLayout() {
      setShowroomDevice(activeDevice);
    }

    window.addEventListener('resize', () => {
      G.syncSegmentedThumb(srDeviceSeg);
      positionSlides(0);
    }, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initShowroomLayout);
    }
    initShowroomLayout();
  }

  /* ============================================================
     2. BEFORE / AFTER CURTAIN
     ============================================================ */
  G.initBeforeAfter('ba-stage');

  /* ============================================================
     3. LIVE ADMIN SANDBOX (With #sb-live-status flash & 0 BYN bonus apply!)
     ============================================================ */
  const sbPrice = document.getElementById('sb-price');
  const sbPriceVal = document.getElementById('sb-price-val');
  const sbHideTg = document.getElementById('sb-hide-tg');
  const sbSundayOff = document.getElementById('sb-sunday-off');
  const sbPrevTg = document.getElementById('sb-prev-tg');
  const sbPrevPrice = document.getElementById('sb-prev-price');
  const sbPrevSunday = document.getElementById('sb-prev-sunday');
  const sbPrevSundayText = document.getElementById('sb-prev-sunday-text');
  const sbBackupStatus = document.getElementById('sb-backup-status');
  const sbUndo = document.getElementById('sb-undo');
  const sbLiveStatus = document.getElementById('sb-live-status');
  const sbApplyCalc = document.getElementById('sb-apply-calc') || document.getElementById('sb-want-admin');

  if (sbPrice && sbPriceVal && sbHideTg && sbSundayOff && sbPrevTg && sbPrevPrice && sbPrevSunday && sbPrevSundayText) {
    const sbHistory = [{ price: 260, hideTg: false, sundayOff: true }];
    let sbPulseTimer = 0;
    let sbLiveTimer = 0;

    function flashLiveStatus() {
      if (!sbLiveStatus) return;
      sbLiveStatus.textContent = 'Обновлено за 0,1 сек';
      sbLiveStatus.classList.add('is-flash');
      clearTimeout(sbLiveTimer);
      sbLiveTimer = setTimeout(() => sbLiveStatus.classList.remove('is-flash'), 280);
    }

    function applySandboxState(state, highlight = false) {
      const pct = ((state.price - Number(sbPrice.min)) / (Number(sbPrice.max) - Number(sbPrice.min))) * 100;
      sbPrice.value = String(state.price);
      sbPrice.style.setProperty('--pct', `${pct}%`);
      sbPriceVal.textContent = `${state.price} BYN`;
      sbPrevPrice.textContent = `от ${state.price} BYN`;

      if (highlight) {
        sbPrevPrice.classList.add('is-pulse');
        clearTimeout(sbPulseTimer);
        sbPulseTimer = setTimeout(() => sbPrevPrice.classList.remove('is-pulse'), 240);
        flashLiveStatus();
      }

      sbHideTg.checked = state.hideTg;
      sbPrevTg.classList.toggle('is-hidden', state.hideTg);

      sbSundayOff.checked = state.sundayOff;
      sbPrevSunday.classList.toggle('is-open', !state.sundayOff);
      sbPrevSundayText.textContent = state.sundayOff ? 'Вс: выходной' : 'Вс: 10:00–18:00';

      if (sbBackupStatus) {
        sbBackupStatus.textContent = sbHistory.length > 1
          ? `Автосохранение (версия #${sbHistory.length}) · возврат в 1 клик`
          : 'Автосохранение · возврат в 1 клик';
      }
      if (sbUndo) sbUndo.disabled = sbHistory.length <= 1;
    }

    function pushSandboxChange(pulsePrice = false) {
      const next = { price: Number(sbPrice.value), hideTg: sbHideTg.checked, sundayOff: sbSundayOff.checked };
      const last = sbHistory[sbHistory.length - 1];
      if (last.price === next.price && last.hideTg === next.hideTg && last.sundayOff === next.sundayOff) return;
      sbHistory.push(next);
      if (sbHistory.length > 10) sbHistory.shift();
      applySandboxState(next, pulsePrice);
      if (!pulsePrice) flashLiveStatus();
    }

    sbPrice.addEventListener('input', () => {
      const val = Number(sbPrice.value);
      const pct = ((val - Number(sbPrice.min)) / (Number(sbPrice.max) - Number(sbPrice.min))) * 100;
      sbPrice.style.setProperty('--pct', `${pct}%`);
      sbPriceVal.textContent = `${val} BYN`;
      sbPrevPrice.textContent = `от ${val} BYN`;
      sbPrevPrice.classList.add('is-pulse');
      clearTimeout(sbPulseTimer);
      sbPulseTimer = setTimeout(() => sbPrevPrice.classList.remove('is-pulse'), 240);
      flashLiveStatus();
    });

    sbPrice.addEventListener('change', () => pushSandboxChange(true));
    sbHideTg.addEventListener('change', () => pushSandboxChange(false));
    sbSundayOff.addEventListener('change', () => pushSandboxChange(false));

    if (sbUndo) {
      sbUndo.addEventListener('click', () => {
        if (sbHistory.length <= 1) return;
        sbHistory.pop();
        applySandboxState(sbHistory[sbHistory.length - 1], true);
      });
    }

    if (sbApplyCalc) {
      sbApplyCalc.addEventListener('click', (e) => {
        const calcSection = document.getElementById('calculator');
        G.selectCalculatorTier('landing', { checkAdmin: true });
        if (calcSection) {
          e.preventDefault();
          calcSection.scrollIntoView({ behavior: G.reducedMotion ? 'auto' : 'smooth' });
        }
      });
    }

    applySandboxState(sbHistory[0], false);
  }
})();
