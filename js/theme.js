/* The theme. The attribute is already on <html> before the first paint (the
   inline script in the head decides it: a stored choice first, then the system's),
   so nothing flashes. This file owns the switch and keeps every control in step. */
(function () {
  var root = document.documentElement;
  var KEY = 'theme';
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var meta = document.querySelector('meta[name="theme-color"]');

  function stored() {
    try {
      var value = localStorage.getItem(KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function paint() {
    var dark = root.dataset.theme === 'dark';
    var controls = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < controls.length; i += 1) {
      var button = controls[i];
      button.setAttribute('aria-pressed', String(dark));
      if (button.classList.contains('theme-toggle')) {
        button.textContent = dark ? 'Theme: dark' : 'Theme: light';
      } else {
        button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      }
    }
    if (meta) meta.setAttribute('content', dark ? '#101214' : '#eff1ee');
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, root.dataset.theme); } catch (e) {}
    paint();
  });

  if (media) {
    var follow = function (event) {
      if (stored()) return;
      root.dataset.theme = event.matches ? 'dark' : 'light';
      paint();
    };
    if (media.addEventListener) media.addEventListener('change', follow);
    else if (media.addListener) media.addListener(follow);
  }

  paint();
})();
