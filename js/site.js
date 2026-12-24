/* Shared by every page (the dashboard, the CV, the project pages): the analytics
   hook, the contact links, and the service worker. */
(() => {
  const D = window.PORTFOLIO || {};
  const SITE = D.site || {};
  const A = SITE.analytics || {};

  /* ---------- analytics ----------
     main.js, radar.js and assistant.js already call window.track(event, label,
     value, props). Nothing left the browser before this file existed. Now each
     call is forwarded to whichever provider data.js names, and dropped when
     none is configured, so the calls stay cheap either way. */
  const forward = (name, props) => {
    if (!A.code) return;
    if (A.provider === 'goatcounter' && window.goatcounter?.count) {
      window.goatcounter.count({ path: name, title: name, event: true });
    } else if (A.provider === 'plausible' && window.plausible) {
      window.plausible(name, { props });
    }
  };
  window.track = (event, label, value, props) => {
    forward([event, label].filter(Boolean).join(':'), { ...props, value });
  };

  if (A.code) {
    const s = document.createElement('script');
    s.async = true;
    if (A.provider === 'goatcounter') {
      s.src = `https://${A.code}.goatcounter.com/count.js`;
      s.dataset.goatcounter = `https://${A.code}.goatcounter.com/count`;
    } else if (A.provider === 'plausible') {
      s.src = 'https://plausible.io/js/script.js';
      s.dataset.domain = A.code;
    } else {
      s.src = '';
    }
    if (s.src) document.head.append(s);
  }

  /* ---------- contact ----------
     One address lives in data.js. With no address set, the same slot offers
     GitHub and LinkedIn rather than a mailto that goes nowhere. */
  const slot = document.querySelector('[data-contact]');
  if (slot) {
    const elsewhere = (D.links || []).filter((l) => /GitHub|LinkedIn/.test(l.label));
    const link = (l, cls = '') => `<a class="${cls}" href="${l.href}"${/^https?:/.test(l.href) ? ' target="_blank" rel="me noopener"' : ''}>${l.label}</a>`;
    if (SITE.email) {
      slot.innerHTML = `<a href="mailto:${SITE.email}">${SITE.email}</a><button type="button" class="copy-email" data-copy="${SITE.email}">Copy</button>`;
      slot.querySelector('[data-copy]').addEventListener('click', async (e) => {
        const b = e.currentTarget;
        try {
          await navigator.clipboard.writeText(b.dataset.copy);
          b.textContent = 'Copied';
          window.track?.('contact', 'copy email');
        } catch {
          b.textContent = 'Select it';
        }
        setTimeout(() => { b.textContent = 'Copy'; }, 1800);
      });
    } else {
      slot.innerHTML = elsewhere.map((l) => link(l)).join('');
    }
  }

  /* ---------- pointer effects ----------
     Decoration only: whoever turns it off keeps a plain cursor for good. */
  const fx = document.querySelector('[data-fx-toggle]');
  const applyFx = (on) => {
    document.documentElement.classList.toggle('no-fx', !on);
    if (fx) {
      fx.setAttribute('aria-pressed', String(on));
      fx.textContent = `Pointer effects: ${on ? 'on' : 'off'}`;
    }
    try { localStorage.setItem('fx', on ? 'on' : 'off'); } catch {}
  };
  let fxOn = true;
  try { fxOn = localStorage.getItem('fx') !== 'off'; } catch {}
  applyFx(fxOn);
  fx?.addEventListener('click', () => applyFx(document.documentElement.classList.contains('no-fx')));

  /* ---------- service worker ----------
     Offline for the shell (the dashboard, the CV, the fonts). Registered from
     js/ so it also works for pages served out of /projects/. */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const here = document.currentScript?.src;
    if (here) {
      addEventListener('load', () => {
        navigator.serviceWorker.register(new URL('../sw.js', here), { scope: new URL('../', here).pathname }).catch(() => {});
      });
    }
  }

  /* ---------- per-page metadata ----------
     The site is one HTML file with hash routes, so the head cannot be per page.
     This swaps the title and the description (and the social copy that mirrors
     them) when the route changes; the canonical stays the site root. */
  const meta = (sel) => document.querySelector(sel);
  window.setPageMeta = (title, description) => {
    if (title) document.title = title;
    const pairs = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', description],
    ];
    for (const [sel, text] of pairs) {
      const el = meta(sel);
      if (el && text) el.setAttribute('content', text);
    }
  };
})();
