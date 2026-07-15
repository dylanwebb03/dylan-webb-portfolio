(function () {
  const FLICKER_DURATION = 400;
  const FLASH_DURATION = 20;
  const FADE_IN_DURATION = 300;

  const flash = document.createElement('div');
  flash.className = 'transition-flash';
  document.body.appendChild(flash);

  document.body.classList.add('page-enter');
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.classList.remove('page-enter');
      document.body.style.opacity = '';
    }, FADE_IN_DURATION);
  });

  function isInternalLink(link) {
    if (!link) return false;
    if (link.target === '_blank') return false;
    if (link.hasAttribute('download')) return false;
    if (link.dataset.noTransition !== undefined) return false;
    const url = new URL(link.href, window.location.href);
    return url.origin === window.location.origin && url.href.match(/\.html(\?.*)?(#.*)?$/);
  }

  // ---------------- Cinematic portal door transition ----------------
  // Phase 1 (0-400ms):    page content fades to pure black
  // Phase 2 (400-600ms):  door fades in from the void, faint glow, holds
  // Phase 3 (600-1200ms): door swings open, viewport pushes forward (scale),
  //                       particles scatter outward
  // Phase 4 (1200-1400ms): brief held beat on the open door over black, then
  //                        hand off — the case study page fades on normally
  //                        (same fade-in every page uses) over the black void.

  let portalInFlight = false;

  function spawnParticles(count) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.6 - 0.3);
      const distance = 60 + Math.random() * 80;
      const px = Math.cos(angle) * distance;
      const py = Math.sin(angle) * distance;

      const particle = document.createElement('div');
      particle.className = 'portal-particle';
      particle.style.left = cx + 'px';
      particle.style.top = cy + 'px';
      particle.style.setProperty('--px', px + 'px');
      particle.style.setProperty('--py', py + 'px');
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 550);
    }
  }

  function runPortalExit(destination) {
    if (portalInFlight) return;
    portalInFlight = true;

    // Phase 1: fade everything to black (0 - 400ms)
    const fade = document.createElement('div');
    fade.className = 'portal-fade';
    document.body.appendChild(fade);
    requestAnimationFrame(() => fade.classList.add('is-active'));

    setTimeout(() => {
      // Phase 2: door fades in from the void, glows, holds (400 - 600ms)
      const stage = document.createElement('div');
      stage.className = 'portal-stage';
      const door = document.createElement('div');
      door.className = 'portal-door';
      stage.appendChild(door);
      document.body.appendChild(stage);
      requestAnimationFrame(() => door.classList.add('is-visible'));

      setTimeout(() => {
        // Phase 3: door opens, camera pushes forward, particles (600 - 1200ms)
        door.classList.add('is-open');
        document.body.classList.add('portal-scaling');
        spawnParticles(7);

        setTimeout(() => {
          // Phase 4: hold the open door over black a beat, then hand off.
          // The new page fades on by itself once it loads.
          window.location.href = destination;
        }, 800);
      }, 200);
    }, 400);
  }

  // ---------------- Standard channel-change transition ----------------

  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const link = e.target.closest('a[href]');
    if (!link || !isInternalLink(link)) return;

    e.preventDefault();
    const destination = link.href;

    if (link.closest('.project-card')) {
      runPortalExit(destination);
      return;
    }

    document.body.classList.add('page-exit');

    setTimeout(() => {
      flash.style.transition = 'none';
      flash.style.opacity = '0.1';
      setTimeout(() => {
        flash.style.opacity = '0';
        window.location.href = destination;
      }, FLASH_DURATION);
    }, FLICKER_DURATION);
  });
})();
