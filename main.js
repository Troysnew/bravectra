(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const header = document.querySelector('.site-header');

  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  if (menu && nav) {
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Highlight the nav link for the section in view
  const links = [...document.querySelectorAll('.nav a[href^="#"]:not(.nav-cta)')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // Portfolio filters
  const chips = [...document.querySelectorAll('.chip[data-filter]')];
  const projects = [...document.querySelectorAll('#work .project[data-tags]')];
  const count = document.querySelector('#filter-count');
  const applyFilter = f => {
    let shown = 0;
    projects.forEach(p => {
      const on = f === 'all' || p.dataset.tags.split(' ').includes(f);
      p.hidden = !on; if (on) shown++;
    });
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
    if (count) count.textContent = `${shown} ${shown === 1 ? 'project' : 'projects'}`;
  };
  chips.forEach(c => c.addEventListener('click', () => {
    const run = () => applyFilter(c.dataset.filter);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(run); else run();
  }));
  if (chips.length) applyFilter('all');

  // Copy email
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = 'Copied';
      } catch (e) {
        btn.textContent = 'Selected';
        const r = document.createRange(); const el = btn.previousElementSibling;
        if (el) { r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
    });
  });

  // Contact form: sends through FormSubmit to hello@bravectra.com, falls back to email.
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.querySelector('#form-status');
  const button = form.querySelector('button[type="submit"]');
  const ENDPOINT = 'https://formsubmit.co/ajax/hello@bravectra.com';

  const say = (msg, kind) => { status.textContent = msg; status.className = 'form-status' + (kind ? ' ' + kind : ''); };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let firstBad = null;
    form.querySelectorAll('[required]').forEach(el => {
      const bad = !el.value.trim() || (el.type === 'email' && !el.checkValidity());
      el.setAttribute('aria-invalid', String(bad));
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) {
      say(firstBad.type === 'email' && firstBad.value ? 'Please enter a valid email address.' : 'Please fill in your name, email and a short message.', 'err');
      firstBad.focus();
      return;
    }
    if (form._honey && form._honey.value) return; // bot

    const data = Object.fromEntries(new FormData(form).entries());
    delete data._next;
    button.disabled = true;
    say('Sending…');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === 'false') throw new Error(json.message || 'Request failed');
      form.reset();
      say('Thank you. Your message is on its way, and we’ll be in touch soon.', 'ok');
    } catch (err) {
      say('We couldn’t send that just now. Please email hello@bravectra.com directly and we’ll pick it up from there.', 'err');
    } finally {
      button.disabled = false;
    }
  });

  form.querySelectorAll('[required]').forEach(el =>
    el.addEventListener('input', () => el.removeAttribute('aria-invalid'))
  );
})();
