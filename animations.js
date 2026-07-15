(function () {
  function initReveal() {
    const groups = document.querySelectorAll('[data-reveal-group]');
    groups.forEach((group) => {
      const stagger = parseInt(group.dataset.stagger, 10) || 100;
      const children = group.querySelectorAll('[data-reveal]');
      children.forEach((child, i) => {
        child.style.transitionDelay = (i * stagger) + 'ms';
      });
    });

    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    targets.forEach((el) => observer.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }

  window.initReveal = initReveal;
})();
