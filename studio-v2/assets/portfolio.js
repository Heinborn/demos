(() => {
  'use strict';

  const G = window.SamsonovGlass;
  if (!G) return;

  const byId = Object.fromEntries(G.PROJECTS.map((p) => [p.id, p]));
  const cards = Array.from(document.querySelectorAll('#portfolio-grid .case-card'));
  const filterSeg = document.getElementById('pf-filter-seg');
  const countLabel = document.getElementById('pf-count');
  const baApi = G.initBeforeAfter('ba-stage');

  const initialMobileViewport = window.innerWidth < 640;

  cards.forEach((card) => {
    const proj = byId[card.dataset.id];
    if (!proj) return;

    const previewBox = card.querySelector('.case-preview-box');
    const previewSource = previewBox ? previewBox.querySelector('picture source') : null;
    const previewImg = previewBox ? previewBox.querySelector('img') : null;
    const devSeg = card.querySelector('.segmented');
    let currentDevice = initialMobileViewport ? 'mobile' : 'desktop';

    function updateToggleUi(device) {
      if (previewBox) previewBox.classList.toggle('is-mobile', device === 'mobile');
      if (devSeg) {
        devSeg.querySelectorAll('.seg-option').forEach((b) => {
          b.setAttribute('aria-pressed', b.dataset.cardDevice === device ? 'true' : 'false');
        });
        G.syncSegmentedThumb(devSeg);
      }
    }

    function applyCardDevice(device, userTriggered = true) {
      currentDevice = device;
      updateToggleUi(device);

      if (!previewImg) return;

      if (userTriggered) {
        if (previewSource) {
          if (device === 'mobile') {
            previewSource.media = 'all';
            previewSource.srcset = proj.mobile;
          } else {
            previewSource.media = 'not all';
          }
        }
        const nextSrc = device === 'mobile' ? proj.mobile : proj.desktop;
        if (previewImg.getAttribute('src') !== nextSrc) {
          previewImg.src = nextSrc;
        }
      }

      previewImg.width = device === 'mobile' ? 390 : 1280;
      previewImg.height = device === 'mobile' ? 780 : 800;
      previewImg.alt = `${proj.title} (${device === 'mobile' ? 'мобильная версия' : 'версия для ПК'})`;
    }

    // Initial sync: <picture> already picked mobile WebP natively on <640px without double-downloading desktop!
    applyCardDevice(currentDevice, false);

    if (devSeg) {
      devSeg.querySelectorAll('.seg-option').forEach((btn) => {
        btn.addEventListener('click', () => applyCardDevice(btn.dataset.cardDevice, true));
      });
    }

    const detailBtn = card.querySelector('[data-open-detail]');
    if (detailBtn) {
      detailBtn.addEventListener('click', () => G.openCaseModal(proj, currentDevice, detailBtn));
    }

    const jumpBa = card.querySelector('[data-jump-ba]');
    if (jumpBa && baApi) {
      jumpBa.addEventListener('click', () => {
        baApi.renderBeforeAfter(Number(jumpBa.dataset.jumpBa));
        baApi.setBaSplit(50);
      });
    }
  });

  function applyFilter(filterKey) {
    let visibleCount = 0;
    cards.forEach((card) => {
      const match =
        filterKey === 'all' ||
        (filterKey === 'landing' && card.dataset.type === 'landing') ||
        (filterKey === 'multi' && card.dataset.type === 'multi') ||
        (filterKey === 'before-after' && card.dataset.ba === 'true');
      card.hidden = !match;
      if (match) {
        visibleCount += 1;
        const seg = card.querySelector('.segmented');
        requestAnimationFrame(() => G.syncSegmentedThumb(seg));
      }
    });
    if (countLabel) {
      countLabel.textContent = `Показано ${visibleCount} из ${cards.length} макетов`;
    }
    if (filterSeg) {
      filterSeg.querySelectorAll('.seg-option').forEach((b) => {
        const isCurrent = b.dataset.filter === filterKey;
        b.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        if (b.hasAttribute('aria-selected')) {
          b.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        }
      });
      G.syncSegmentedThumb(filterSeg);
    }
  }

  if (filterSeg) {
    filterSeg.querySelectorAll('.seg-option').forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });
  }

  function syncAllThumbs() {
    G.syncSegmentedThumb(filterSeg);
    cards.forEach((card) => {
      if (!card.hidden) G.syncSegmentedThumb(card.querySelector('.segmented'));
    });
  }

  window.addEventListener('resize', syncAllThumbs, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllThumbs);
  }
  syncAllThumbs();
})();
