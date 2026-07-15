(function () {
  const SPIRAL_SVG = `
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="29" fill="#0a0a0a" stroke="#ffffff" stroke-width="1"/>
      <path d="M30 30 m0 0
        a 2 2 0 1 1 4 0
        a 6 6 0 1 1 -12 0
        a 10 10 0 1 1 20 0
        a 14 14 0 1 1 -28 0
        a 18 18 0 1 1 36 0
        a 22 22 0 1 1 -44 0"
        fill="none" stroke="#ffffff" stroke-width="1.2"/>
    </svg>
  `;

  document.addEventListener('click', (e) => {
    const spiral = document.createElement('div');
    spiral.className = 'spiral-click';
    spiral.style.left = e.clientX + 'px';
    spiral.style.top = e.clientY + 'px';
    spiral.innerHTML = SPIRAL_SVG;
    spiral.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spiral);

    setTimeout(() => {
      spiral.remove();
    }, 650);
  });

  // ---------------- Cursor glow ----------------
  if (!window.matchMedia('(hover: none)').matches) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);

    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }
})();
