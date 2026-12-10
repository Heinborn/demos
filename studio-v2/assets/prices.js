(() => {
  'use strict';

  const G = window.SamsonovGlass;
  if (!G) return;

  document.querySelectorAll('[data-pick-plan]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const plan = (link.dataset.pickPlan || '').trim().toLowerCase();
      if (!plan) return;
      const selected = G.selectCalculatorTier(plan);
      const calcSection = document.getElementById('calculator');
      if (selected && calcSection) {
        e.preventDefault();
        calcSection.scrollIntoView({ behavior: G.reducedMotion ? 'auto' : 'smooth' });
      }
    });
  });
})();
