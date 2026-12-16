(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hero entrance */
  const hero = $('.hero');
  if (hero) requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-in')));

  /* Header: transparent over the hero, solid after it */
  const head = $('.site-head');
  const callbar = $('[data-callbar]');
  const onScroll = () => {
    const y = scrollY;
    if (head && !head.classList.contains('is-plain')) head.classList.toggle('is-solid', y > 40);
    if (callbar) callbar.classList.toggle('is-on', !hero || y > hero.offsetHeight * 0.6);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menu panel */
  const menuBtn = $('.menu-btn');
  const menu = $('#menu');
  if (menuBtn && menu) {
    const setMenu = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      const lbl = menuBtn.querySelector('span:last-child'); if (lbl) lbl.textContent = open ? 'Close' : 'Menu';
      menu.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (head) head.classList.toggle('menu-open', open);
      if (open) setTimeout(() => $('a', menu)?.focus(), 200);
    };
    menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });
  }

  /* Scroll reveals */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }) : null;
  $$('.rv-up').forEach((el) => (io && !reduce ? io.observe(el) : el.classList.add('is-in')));

  /* Services explorer */
  const tabs = $$('.svc-tab');
  const frames = $$('[data-svc-photo]');
  const cap = $('[data-svc-cap]');
  if (tabs.length) {
    const imgs = frames.map((f) => tabs.map((t, i) => {
      const im = new Image();
      im.src = `images/work/${t.dataset.img}-sm.webp`;
      im.srcset = `images/work/${t.dataset.img}-sm.webp 800w, images/work/${t.dataset.img}.webp 1600w`;
      im.sizes = '(min-width: 1024px) 58vw, 100vw';
      im.alt = t.dataset.alt; im.className = `svc-img-${t.dataset.img}`; im.width = 800; im.height = 600; im.loading = 'lazy'; im.decoding = 'async';
      if (i === 0) im.classList.add('is-on');
      f.appendChild(im);
      return im;
    }));
    if (cap) cap.textContent = tabs[0].dataset.alt;
    const select = (i, focus) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-open', on);
      });
      imgs.forEach((set) => set.forEach((im, j) => {
        if (im.classList.contains('is-on') && j !== i) { im.classList.remove('is-on'); im.classList.add('was-on'); }
        else if (j !== i) im.classList.remove('was-on');
        if (j === i) { im.classList.remove('was-on'); im.classList.add('is-on'); }
      }));
      if (cap) cap.textContent = tabs[i].dataset.alt;
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.tabIndex = i === 0 ? 0 : -1;
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const k = e.key;
        if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); select((i + 1) % tabs.length, true); }
        if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
  }

  /* Herringbone reveal: the photo is uncovered block by block, like a floor being laid */
  const laid = $('[data-laid]');
  if (laid && !reduce && io) {
    const NS = 'http://www.w3.org/2000/svg';
    const W = 1600, H = 900, u = 46;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'blocks'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); svg.setAttribute('aria-hidden', 'true');
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('transform', `translate(${W / 2} ${H / 2}) rotate(45)`);
    const rects = [];
    const R = Math.ceil(Math.hypot(W, H) / u / 2) + 3;
    const add = (x, y, w, h) => {
      const cx = x + w / 2, cy = y + h / 2;
      const sx = (cx - cy) * Math.SQRT1_2, sy = (cx + cy) * Math.SQRT1_2;
      if (Math.abs(sx) > W / 2 + 2 * u || Math.abs(sy) > H / 2 + 2 * u) return;
      const r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', h);
      rects.push({ r, sx, sy }); g.appendChild(r);
    };
    for (let m = -R; m <= R; m++) {
      for (let n = -2 * R; n <= 2 * R; n++) {
        const ox = n * u + m * 2 * u, oy = n * u - m * 2 * u;
        add(ox, oy, 2 * u, u);
        add(ox, oy + u, u, 2 * u);
      }
    }
    svg.appendChild(g); laid.appendChild(svg);
    const lo = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      lo.disconnect();
      rects.forEach(({ r, sx, sy }) => {
        const d = ((sx + W / 2) / W) * 1100 + Math.abs(sy) / H * 220 + Math.random() * 120;
        r.style.transitionDelay = `${Math.max(0, d)}ms`;
        r.classList.add('off');
      });
      setTimeout(() => svg.remove(), 2300);
    }, { threshold: 0.35 });
    lo.observe(laid);
  }

  /* Work strip: arrows and drag */
  const strip = $('[data-strip]');
  if (strip) {
    const step = () => (strip.querySelector('figure')?.offsetWidth || 300) + 14;
    $('[data-strip-prev]')?.addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    $('[data-strip-next]')?.addEventListener('click', () => strip.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    let down = false, sx = 0, sl = 0, moved = 0;
    strip.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft; });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; moved = Math.abs(dx); if (moved > 4) strip.classList.add('is-drag'); strip.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => strip.classList.remove('is-drag'), 0); });
    strip.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    strip.addEventListener('dragstart', (e) => e.preventDefault());
  }

  /* Lightbox */
  const lb = $('[data-lbox]');
  const thumbs = $$('[data-lb]');
  if (lb && thumbs.length) {
    const img = $('[data-lb-img]', lb), capEl = $('[data-lb-cap]', lb), count = $('[data-lb-count]', lb);
    let idx = 0, last = null;
    const show = (i) => {
      idx = (i + thumbs.length) % thumbs.length;
      const t = thumbs[idx].querySelector('img');
      img.src = t.getAttribute('src').replace('-sm.webp', '.webp');
      img.alt = t.alt;
      capEl.textContent = thumbs[idx].parentElement.querySelector('figcaption')?.textContent || '';
      count.textContent = `${idx + 1} of ${thumbs.length}`;
    };
    const open = (i) => { last = document.activeElement; show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('[data-lb-close]', lb).focus(); };
    const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; last?.focus(); };
    thumbs.forEach((t, i) => t.addEventListener('click', () => open(i)));
    $('[data-lb-close]', lb).addEventListener('click', close);
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.matches('[data-lb-stage]')) close(); });
    addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'Tab') {
        const f = $$('button', lb); const first = f[0], lastB = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastB.focus(); }
        else if (!e.shiftKey && document.activeElement === lastB) { e.preventDefault(); first.focus(); }
      }
    });
    let tx = null;
    lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1)); tx = null; });
  }

  /* Steps: the zigzag draws as the section scrolls past */
  const draw = $('[data-draw] path');
  if (draw) {
    if (reduce) draw.style.strokeDashoffset = 0;
    else {
      const sec = draw.closest('section');
      let ticking = false;
      const upd = () => {
        ticking = false;
        const r = sec.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.55 + r.height * 0.4) - 0.25));
        draw.style.strokeDashoffset = String(1 - Math.min(1, p * 1.4));
      };
      addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
      upd();
    }
  }

  /* Form: inline validation and a sending state */
  const form = $('[data-form]');
  if (form) {
    const check = (el) => {
      const f = el.closest('.field'); if (!f) return true;
      const ok = el.checkValidity() && (el.type !== 'email' || !el.value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value));
      f.classList.toggle('has-err', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    $$('input:not([type=hidden]):not([name=_honey]), select, textarea', form).forEach((el) => {
      el.addEventListener('blur', () => { if (el.value) check(el); });
      el.addEventListener('input', () => { if (el.closest('.field')?.classList.contains('has-err')) check(el); });
    });
    form.addEventListener('submit', (e) => {
      const fields = $$('input:not([type=hidden]):not([name=_honey]), select, textarea', form);
      const bad = fields.filter((el) => !check(el));
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      const b = $('[data-submit]', form);
      b.disabled = true; b.textContent = 'Sending…'; b.style.opacity = '0.8';
    });
  }
})();
