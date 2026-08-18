const posterModal = document.getElementById('posterModal');
const posterOpeners = document.querySelectorAll('[data-open-poster]');
const posterCloser = document.querySelector('[data-close-poster]');

posterOpeners.forEach((button) => {
  button.addEventListener('click', () => {
    if (posterModal?.showModal) posterModal.showModal();
  });
});

posterCloser?.addEventListener('click', () => posterModal.close());
posterModal?.addEventListener('click', (event) => {
  const box = posterModal.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  if (outside) posterModal.close();
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 55}ms`);
  revealObserver.observe(element);
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const journalShowcase = document.querySelector('.journal-showcase');

if (journalShowcase && !prefersReducedMotion.matches && window.matchMedia('(pointer: fine)').matches) {
  journalShowcase.addEventListener('pointermove', (event) => {
    const rect = journalShowcase.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    journalShowcase.style.transform = `perspective(1200px) rotateX(${(-y * 1.3).toFixed(2)}deg) rotateY(${(x * 1.6).toFixed(2)}deg) translateY(-4px)`;
  });

  journalShowcase.addEventListener('pointerleave', () => {
    journalShowcase.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
}

const citationButtons = document.querySelectorAll('[data-copy-citation]');
const toast = document.querySelector('.toast');
const citation = 'Gong, Garros, and Stanko Dimitrov. 2026. Trade-Policy Exposure and Managerial Adjustment Margins: Regime-Dependent Evidence from Corporate Tax-Base Outcomes. Managerial and Decision Economics. https://doi.org/10.1002/mde.70150.';

citationButtons.forEach((citationButton) => {
  citationButton.addEventListener('click', async (event) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(citation);
      toast?.classList.add('show');
      window.setTimeout(() => toast?.classList.remove('show'), 1500);
    } catch {
      window.prompt('Copy citation:', citation);
    }
  });
});
