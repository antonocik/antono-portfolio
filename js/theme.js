/* The theme has three states: auto (follow the system), light, dark. The choice is
   already on <html> before the first paint (the inline script in the head reads it),
   so nothing flashes. This file owns the switch and keeps every control in step. */
(function () {
  var root = document.documentElement;
  var KEY = 'theme';
  var ORDER = ['auto', 'light', 'dark'];
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var meta = document.querySelector('meta[name="theme-color"]');

  function choice() {
    try {
      var value = localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function resolved(state) {
    if (state !== 'auto') return state;
    return media && media.matches ? 'dark' : 'light';
  }

  function apply(state) {
    var mode = resolved(state);
    var next = ORDER[(ORDER.indexOf(state) + 1) % ORDER.length];
    root.dataset.themeChoice = state;
    root.dataset.theme = mode;
    var controls = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < controls.length; i += 1) {
      var button = controls[i];
      button.setAttribute('aria-pressed', String(mode === 'dark'));
      button.dataset.themeChoice = state;
      if (button.classList.contains('theme-toggle')) {
        button.textContent = 'Theme: ' + state;
      } else {
        button.setAttribute(
          'aria-label',
          'Theme: ' + state + (state === 'auto' ? ' (follows the system)' : '') + '. Switch to ' + next + '.',
        );
      }
    }
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#101214' : '#eff1ee');
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    var next = ORDER[(ORDER.indexOf(button.dataset.themeChoice || choice()) + 1) % ORDER.length];
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });

  if (media) {
    var follow = function () {
      if (choice() === 'auto') apply('auto');
    };
    if (media.addEventListener) media.addEventListener('change', follow);
    else if (media.addListener) media.addListener(follow);
  }

  apply(choice());
})();
