(function () {
  // ---------------- Beam Me Up button ----------------
  const beam = document.createElement('button');
  beam.className = 'beam-me-up';
  beam.type = 'button';
  beam.textContent = 'Beam Me Up';
  beam.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(beam);

  function updateBeamVisibility() {
    if (window.scrollY > 300) {
      beam.classList.add('is-visible');
    } else {
      beam.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', updateBeamVisibility, { passive: true });
  updateBeamVisibility();

  beam.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------------- Mobile hamburger nav ----------------
  const siteNav = document.querySelector('.site-nav');
  if (siteNav) {
    const navLinks = siteNav.querySelectorAll('.nav-link');

    const hamburger = document.createElement('button');
    hamburger.className = 'nav-hamburger';
    hamburger.type = 'button';
    hamburger.setAttribute('aria-label', 'Open navigation');
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    siteNav.appendChild(hamburger);

    const overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'mobile-nav-close';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close navigation');
    closeBtn.textContent = '×';
    overlay.appendChild(closeBtn);

    navLinks.forEach((link) => {
      const primary = link.querySelector('.label-primary');
      const dropdown = link.querySelector('.label-sub');
      if (!primary || !dropdown) return;

      const item = document.createElement('a');
      item.href = link.getAttribute('href');
      item.className = 'mobile-nav-item';
      item.innerHTML = `${primary.textContent}<span class="mobile-nav-descriptor">${dropdown.textContent}</span>`;

      item.addEventListener('click', (e) => {
        if (!item.classList.contains('is-revealed')) {
          e.preventDefault();
          e.stopPropagation();
          overlay.querySelectorAll('.mobile-nav-item').forEach((el) => el.classList.remove('is-revealed'));
          item.classList.add('is-revealed');
        }
      });

      overlay.appendChild(item);
    });

    document.body.appendChild(overlay);

    function openOverlay() {
      overlay.classList.add('is-open');
    }

    function closeOverlay() {
      overlay.classList.remove('is-open');
      overlay.querySelectorAll('.mobile-nav-item').forEach((el) => el.classList.remove('is-revealed'));
    }

    hamburger.addEventListener('click', openOverlay);
    closeBtn.addEventListener('click', closeOverlay);
  }
})();
