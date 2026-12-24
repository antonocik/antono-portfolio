(() => {
  const drawer = document.getElementById('nav-drawer');
  const toggle = document.getElementById('nav-toggle');
  if (!drawer || !toggle) return;

  const inner = drawer.querySelector('.nav-drawer-inner');
  const closeBtn = drawer.querySelector('.nav-drawer-close');
  const links = [...drawer.querySelectorAll('.nav-drawer-links a')];
  const topbar = document.querySelector('.topbar');
  let lastFocus = null;

  const focusable = () => [...inner.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);

  const syncActive = () => {
    const route = document.body.dataset.route;
    links.forEach((a) => {
      const on = a.dataset.route === route;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  };

  const setOpen = (open) => {
    if (open === drawer.classList.contains('open')) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
    if (open) {
      lastFocus = document.activeElement;
      syncActive();
      requestAnimationFrame(() => links[0]?.focus());
    } else {
      (lastFocus || toggle).focus?.();
    }
  };

  toggle.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
  closeBtn?.addEventListener('click', () => setOpen(false));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
  drawer.addEventListener('click', (e) => { if (e.target === drawer) setOpen(false); });

  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
    if (e.key !== 'Tab') return;
    const items = focusable();
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  addEventListener('hashchange', () => { setOpen(false); syncActive(); });
  new MutationObserver(syncActive).observe(document.body, { attributes: true, attributeFilter: ['data-route'] });
  syncActive();

  const onScroll = () => topbar?.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const desktop = matchMedia('(min-width: 761px)');
  desktop.addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();
