/* =========================================================
   yarrowtech — interactions
   GSAP + ScrollTrigger (loaded from CDN). Every feature degrades
   gracefully if GSAP is unavailable or reduced motion is preferred.
   ========================================================= */
(function () {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  if (gsap && ST) gsap.registerPlugin(ST);
  const animate = !!gsap && !reduceMotion;
  const PAGE_DELAY = 0.75; // wait for the CSS page-enter wipe

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Theme toggle ---------- */
  function initTheme() {
    const btns = $$('[data-theme-toggle]');
    const sync = () => {
      const dark = root.classList.contains('dark');
      btns.forEach((b) => {
        b.setAttribute('aria-pressed', String(dark));
        b.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      });
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', dark ? '#0A0A0A' : '#FAF8F5');
    };
    btns.forEach((btn) => btn.addEventListener('click', () => {
      root.classList.add('theme-anim');
      root.classList.toggle('dark');
      try { localStorage.setItem('yt-theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch (e) { /* storage blocked */ }
      sync();
      window.setTimeout(() => root.classList.remove('theme-anim'), 550);
    }));
    sync();
  }

  /* ---------- Header: hide on scroll, progress bar ---------- */
  function initHeader() {
    const header = $('[data-header]');
    const progress = $('.scroll-progress');
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
        const menuOpen = document.body.classList.contains('menu-open');
        if (!menuOpen) header.classList.toggle('is-hidden', y > lastY && y > 320);
      }
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      }
      lastY = y;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    if (header) header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
    update();
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const btn = $('[data-menu-toggle]');
    const menu = $('#mobile-menu');
    if (!btn || !menu) return;
    const items = $$('[data-menu-item]', menu);
    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('menu-open', open);
      if (open) {
        $('[data-header]')?.classList.remove('is-hidden');
        if (animate) gsap.fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: .9, ease: 'expo.out', stagger: .06, delay: .2 });
      }
    };
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- Section links: glide to sections on this page ---------- */
  function initSectionLinks() {
    // A pinned section moves while scrolling, so measure its spacer instead.
    const anchorFor = (el) => (el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el);
    const goTo = (id, behavior) => {
      const el = id === 'top' ? document.body : document.getElementById(id);
      if (!el) return;
      const top = id === 'top' ? 0 : anchorFor(el).getBoundingClientRect().top + window.scrollY - Number(el.dataset.anchorOffset || 0);
      window.scrollTo({ top: top, behavior: reduceMotion ? 'instant' : behavior });
      // The full-screen pinned section needs the header out of the way.
      if (el.hasAttribute('data-hscroll') && window.innerWidth >= 1024) window.setTimeout(() => $('[data-header]').classList.add('is-hidden'), 1200);
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.classList.contains('skip-link') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const id = a.getAttribute('href').slice(1);
      if (!id || (id !== 'top' && !document.getElementById(id))) return;
      e.preventDefault();
      // The open mobile menu locks scrolling, so close it first.
      if (document.body.classList.contains('menu-open')) $('[data-menu-toggle]').click();
      goTo(id, 'smooth');
      window.history.pushState(null, '', id === 'top' ? window.location.pathname : '#' + id);
    });

    // Arriving with a hash (for example /#products): jump once layout is final.
    window.addEventListener('load', () => {
      const id = window.location.hash.slice(1);
      if (id) window.setTimeout(() => goTo(id, 'instant'), 100);
    });

    // Highlight the header link for the section currently in view.
    const links = $$('.nav-link[href^="#"], .mobile-link[href^="#"]');
    const mark = () => {
      let current = 'top';
      ['about', 'services', 'products', 'contact'].forEach((id) => {
        const el = document.getElementById(id);
        if (el && anchorFor(el).getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      links.forEach((a) => {
        if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', mark, { passive: true });
    mark();
  }

  /* ---------- Page transitions ---------- */
  function initPageTransitions() {
    const overlay = $('.page-transition');
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a || e.defaultPrevented) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      if (a.target === '_blank' || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      let url;
      try { url = new URL(a.href, window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (!overlay || reduceMotion) return;
      e.preventDefault();
      document.body.classList.remove('menu-open');
      overlay.classList.add('is-leaving');
      window.setTimeout(() => { window.location.href = url.href; }, 820);
    });
    // Restore when returning via back/forward cache
    window.addEventListener('pageshow', (e) => {
      if (e.persisted && overlay) overlay.classList.remove('is-leaving');
    });
  }

  /* ---------- Custom cursor ---------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    root.classList.add('has-cursor');
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.innerHTML = '<span class="cursor-ring__circle"></span><span class="cursor-label"></span>';
    dot.setAttribute('aria-hidden', 'true');
    ring.setAttribute('aria-hidden', 'true');
    document.body.append(dot, ring);
    const label = $('.cursor-label', ring);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      root.classList.add('cursor-visible');
    }, { passive: true });
    document.addEventListener('mouseleave', () => root.classList.remove('cursor-visible'));
    window.addEventListener('mousedown', () => ring.classList.add('is-down'));
    window.addEventListener('mouseup', () => ring.classList.remove('is-down'));

    const loop = () => {
      rx += (mx - rx) * 0.17; ry += (my - ry) * 0.17;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      window.requestAnimationFrame(loop);
    };
    loop();

    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('a, button, summary, label, [data-cursor]');
      const text = t ? (t.getAttribute('data-cursor') || '') : '';
      ring.classList.toggle('is-hover', !!t);
      ring.classList.toggle('has-label', !!text);
      label.textContent = text;
    });
  }

  /* ---------- Word splitting (keeps nested markup) ---------- */
  function splitWords(el) {
    if (el.dataset.splitDone) return $$('.split-inner', el);
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const outer = document.createElement('span');
            outer.className = 'split-word';
            const inner = document.createElement('span');
            inner.className = 'split-inner';
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && !child.matches('br, svg, img')) {
          walk(child);
        }
      });
    };
    walk(el);
    el.dataset.splitDone = 'true';
    return $$('.split-inner', el);
  }

  /* ---------- Scroll-triggered animations ---------- */
  function initScrollAnimations() {
    if (!animate || !ST) return;

    // Headline word reveals
    $$('[data-split]').forEach((el) => {
      const words = splitWords(el);
      const isHero = el.dataset.split === 'hero';
      gsap.from(words, {
        yPercent: 115, rotate: 3, duration: 1.2, ease: 'expo.out', stagger: 0.05,
        delay: isHero ? PAGE_DELAY : 0,
        scrollTrigger: isHero ? null : { trigger: el, start: 'top 88%', once: true }
      });
    });

    // Fade-up blocks (batched)
    const reveals = $$('[data-reveal]');
    gsap.set(reveals, { autoAlpha: 0, y: 50 });
    ST.batch(reveals, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true,
        delay: batch.some((b) => b.closest('[data-page-hero]')) ? PAGE_DELAY + 0.25 : 0
      })
    });

    // Image clip reveals
    $$('[data-reveal-img]').forEach((el) => {
      const img = $('img', el);
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
      if (img) tl.from(img, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.1);
    });

    // Parallax
    $$('[data-parallax]').forEach((el) => {
      const amt = parseFloat(el.dataset.parallax || '10');
      gsap.set(el, { scale: 1 + amt / 50 });
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    // Text that "lights up" while scrolling
    $$('[data-scrub-text]').forEach((el) => {
      const words = splitWords(el);
      gsap.fromTo(words, { opacity: 0.14 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true }
      });
    });

    // Counters
    $$('[data-count]').forEach((el) => {
      const raw = el.dataset.count;
      const target = parseFloat(raw);
      const decimals = (raw.split('.')[1] || '').length;
      const obj = { v: 0 };
      el.textContent = (0).toFixed(decimals);
      gsap.to(obj, {
        v: target, duration: 2.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => { el.textContent = obj.v.toFixed(decimals); }
      });
    });

    // Line draws
    $$('[data-line]').forEach((el) => {
      gsap.fromTo(el, { scaleX: 0 }, {
        scaleX: 1, transformOrigin: '0 50%', duration: 1.4, ease: 'expo.inOut',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });

    // Growing progress line for vertical timelines / steps
    $$('[data-progress-line]').forEach((el) => {
      gsap.fromTo(el, { scaleY: 0 }, {
        scaleY: 1, transformOrigin: '50% 0', ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: true }
      });
    });

    // Pinned horizontal scroll (desktop only)
    const mm = gsap.matchMedia();
    $$('[data-hscroll]').forEach((section) => {
      const track = $('[data-hscroll-track]', section);
      if (!track) return;
      mm.add('(min-width: 1024px)', () => {
        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
        const bar = $('[data-hscroll-bar]', section);
        const tween = gsap.to(track, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: {
            trigger: section, start: 'top top', end: () => '+=' + distance(),
            pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (self) => { if (bar) bar.style.transform = 'scaleX(' + self.progress + ')'; }
          }
        });
        return () => tween.kill();
      });
    });

    window.addEventListener('load', () => ST.refresh());
  }

  /* ---------- Marquee (scroll-velocity aware) ---------- */
  function initMarquee() {
    if (!animate) return;
    $$('[data-marquee]').forEach((m) => {
      const track = $('.marquee__track', m);
      if (!track) return;
      m.classList.add('is-gsap');
      const reverse = m.dataset.marquee === 'reverse';
      const tween = gsap.fromTo(track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: parseFloat(m.dataset.speed || '34'), ease: 'none', repeat: -1 });
      if (ST) {
        ST.create({
          trigger: m, start: 'top bottom', end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 5);
            gsap.to(tween, { timeScale: boost, duration: 0.2, overwrite: true });
            gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.25 });
          }
        });
      }
    });
  }

  /* ---------- Expertise: tool rows that scroll continuously ---------- */
  function initToolMarquee() {
    // With reduced motion the tools stay as a normal wrapped list.
    if (reduceMotion) return;
    const build = () => $$('#expertise .tool').map((t) => t.parentElement).filter((list, i, all) => all.indexOf(list) === i).forEach((list, row) => {
      const originals = Array.from(list.children);
      const box = document.createElement('div');
      box.className = 'tool-marquee lg:col-span-8';
      list.replaceWith(box);
      box.appendChild(list);
      list.classList.add('tool-track');
      const copy = () => originals.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        list.appendChild(clone);
      });
      // One half must be at least as wide as the screen, so no gap ever shows.
      let sets = 1;
      while (list.scrollWidth < Math.max(window.innerWidth, 1600) && sets < 20) { copy(); sets += 1; }
      Array.from(list.children).forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        list.appendChild(clone);
      });
      // Same speed on every row (pixels per second); alternate rows run the other way.
      list.style.animationDuration = (list.scrollWidth / 2 / 55) + 's';
      if (row % 2) list.style.animationDirection = 'reverse';
    });
    // Measure after the web font has loaded.
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
  }

  /* ---------- Magnetic elements ---------- */
  function initMagnetic() {
    if (!animate || !finePointer) return;
    $$('[data-magnetic]').forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic || '0.35') || 0.35;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * strength);
        yTo((e.clientY - r.top - r.height / 2) * strength);
      });
      el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ---------- Home hero ---------- */
  function initHero() {
    const hero = $('[data-hero]');
    if (!hero) return;

    // Intro
    if (animate) {
      const tl = gsap.timeline({ delay: PAGE_DELAY });
      tl.from($$('[data-hero-line]', hero), { yPercent: 120, rotate: 5, duration: 1.4, ease: 'expo.out', stagger: 0.12 })
        .from($$('[data-hero-fade]', hero), { autoAlpha: 0, y: 30, duration: 1.1, ease: 'expo.out', stagger: 0.1 }, '-=1')
        .from($$('[data-hero-scale]', hero), { scale: 0, rotate: -90, duration: 1.2, ease: 'expo.out' }, '-=1');
    }

    // Rotating word
    const rot = $('[data-rotator]', hero);
    if (rot && animate) {
      const words = rot.dataset.words.split(',');
      let i = 0;
      const build = (word) => {
        rot.textContent = '';
        return word.split('').map((c) => {
          const s = document.createElement('span');
          s.className = 'rot-char';
          s.textContent = c;
          rot.appendChild(s);
          return s;
        });
      };
      let chars = build(words[0]);
      const next = () => {
        gsap.to(chars, {
          yPercent: -120, opacity: 0, duration: 0.55, ease: 'power3.in', stagger: 0.025,
          onComplete: () => {
            i = (i + 1) % words.length;
            chars = build(words[i]);
            gsap.from(chars, { yPercent: 120, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.03 });
            gsap.delayedCall(2.6, next);
          }
        });
      };
      gsap.delayedCall(PAGE_DELAY + 2.8, next);
    }

    // Cursor-driven parallax, spotlight and coordinates
    const coords = $('[data-coords]', hero);
    if (finePointer) {
      const layers = animate ? $$('[data-depth]', hero).map((el) => ({
        d: parseFloat(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' })
      })) : [];
      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        const px = e.clientX - r.left, py = e.clientY - r.top;
        hero.style.setProperty('--mx', px + 'px');
        hero.style.setProperty('--my', py + 'px');
        const nx = px / r.width - 0.5, ny = py / r.height - 0.5;
        layers.forEach((l) => { l.x(nx * l.d * -40); l.y(ny * l.d * -22); });
        if (coords) coords.textContent = 'X ' + String(Math.round(px)).padStart(4, '0') + ' · Y ' + String(Math.round(py)).padStart(4, '0');
      });
      hero.addEventListener('mouseleave', () => layers.forEach((l) => { l.x(0); l.y(0); }));
    }

    initHeroCanvas(hero);
  }

  /* Interactive dot field that ripples away from the cursor */
  function initHeroCanvas(hero) {
    const canvas = $('[data-hero-canvas]', hero);
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const GAP = window.innerWidth < 640 ? 26 : 34;
    const RADIUS = window.innerWidth < 640 ? 110 : 170;
    let w = 0, h = 0, points = [], raf = null, visible = true, t = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = [];
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) points.push({ ox: x, oy: y, x: x, y: y, vx: 0, vy: 0 });
      }
    };

    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
    });
    hero.addEventListener('pointerleave', () => { mouse.active = false; });

    const draw = () => {
      t += 1;
      // When idle (or on touch devices) a "ghost" cursor drifts across the field
      if (!mouse.active) {
        mouse.x = w * 0.5 + Math.cos(t * 0.006) * w * 0.32;
        mouse.y = h * 0.5 + Math.sin(t * 0.011) * h * 0.28;
      }
      const dark = root.classList.contains('dark');
      const base = dark ? 'rgba(250,248,245,0.17)' : 'rgba(10,10,10,0.15)';
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < RADIUS) {
          const f = (1 - dist / RADIUS) * 2.4;
          p.vx += (dx / dist) * f; p.vy += (dy / dist) * f;
        }
        p.vx += (p.ox - p.x) * 0.055; p.vy += (p.oy - p.y) * 0.055;
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
        const glow = Math.max(0, 1 - dist / (RADIUS * 1.5));
        ctx.fillStyle = glow > 0.02 ? 'rgba(184,115,51,' + (0.25 + glow * 0.75).toFixed(3) + ')' : base;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1 + glow * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = visible ? window.requestAnimationFrame(draw) : null;
    };

    resize();
    if (reduceMotion) { mouse.x = -9999; draw(); window.cancelAnimationFrame(raf); return; }

    let resizeTimer;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !raf) raf = window.requestAnimationFrame(draw);
    }).observe(hero);
    raf = window.requestAnimationFrame(draw);
  }

  /* ---------- Floating image on list hover ---------- */
  function initHoverReveal() {
    if (!animate || !finePointer) return;
    const rows = $$('[data-hover-img]');
    if (!rows.length) return;
    const box = document.createElement('div');
    box.className = 'hover-reveal';
    box.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.alt = '';
    box.appendChild(img);
    document.body.appendChild(box);
    rows.forEach((r) => { const pre = new Image(); pre.src = r.dataset.hoverImg; });

    gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
    const xTo = gsap.quickTo(box, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(box, 'y', { duration: 0.7, ease: 'power3' });
    const rTo = gsap.quickTo(box, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    window.addEventListener('mousemove', (e) => {
      xTo(e.clientX + 40); yTo(e.clientY);
      rTo(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.8));
      lastX = e.clientX;
    }, { passive: true });
    rows.forEach((r) => {
      r.addEventListener('mouseenter', () => {
        img.src = r.dataset.hoverImg;
        gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
      });
      r.addEventListener('mouseleave', () => gsap.to(box, { autoAlpha: 0, scale: 0.6, duration: 0.4, ease: 'power3.out' }));
    });
  }

  /* ---------- Testimonials ---------- */
  function initQuotes() {
    const wrap = $('[data-quotes]');
    if (!wrap) return;
    const slides = $$('[data-quote]', wrap);
    const counter = $('[data-quote-count]', wrap);
    let i = 0;
    const show = (n) => {
      const prev = slides[i];
      i = (n + slides.length) % slides.length;
      const next = slides[i];
      if (prev === next) return;
      prev.hidden = true;
      next.hidden = false;
      if (counter) counter.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
      if (animate) {
        const q = $('blockquote', next);
        gsap.from(q ? splitWords(q) : next, { yPercent: 100, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.015 });
      }
    };
    $('[data-quote-prev]', wrap)?.addEventListener('click', () => show(i - 1));
    $('[data-quote-next]', wrap)?.addEventListener('click', () => show(i + 1));
  }

  /* ---------- Product filters ---------- */
  function initFilters() {
    const btns = $$('[data-filter]');
    if (!btns.length) return;
    const items = $$('[data-category]');
    const status = $('[data-filter-status]');
    btns.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const shown = [];
      items.forEach((it) => {
        const show = f === 'all' || it.dataset.category.split(' ').includes(f);
        it.hidden = !show;
        if (show) shown.push(it);
      });
      if (status) status.textContent = shown.length + (shown.length === 1 ? ' product' : ' products') + ' shown';
      if (animate) gsap.fromTo(shown, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08, overwrite: true });
      if (ST) ST.refresh();
    }));
  }

  /* ---------- Contact form ---------- */
  function initForm() {
    const form = $('[data-contact-form]');
    if (!form) return;
    const success = $('[data-form-success]');

    // Pre-select interest from ?interest=...
    const interest = new URLSearchParams(window.location.search).get('interest');
    if (interest) {
      const sel = form.querySelector('[name="interest"]');
      const opt = sel && Array.from(sel.options).find((o) => o.value.toLowerCase() === interest.toLowerCase());
      if (opt) sel.value = opt.value;
    }

    const validate = (f) => {
      let msg = '';
      const val = f.type === 'checkbox' ? f.checked : f.value.trim();
      if (f.required && !val) msg = f.dataset.msg || 'This field is required.';
      else if (f.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) msg = 'Please enter a valid email address.';
      else if (f.minLength > 0 && typeof val === 'string' && val.length < f.minLength) msg = 'Please add a little more detail (at least ' + f.minLength + ' characters).';
      f.setAttribute('aria-invalid', String(!!msg));
      const err = form.querySelector('[data-error-for="' + f.name + '"]');
      if (err) err.textContent = msg;
      return !msg;
    };

    $$('input, textarea, select', form).forEach((f) => {
      f.addEventListener('blur', () => { if (f.getAttribute('aria-invalid') === 'true' || f.value) validate(f); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = $$('[required], [type="email"], [minlength]', form);
      let first = null;
      fields.forEach((f) => { if (!validate(f) && !first) first = f; });
      if (first) { first.focus(); return; }

      const btn = form.querySelector('[type="submit"]');
      const label = btn && $('[data-label]', btn);
      if (btn) btn.disabled = true;
      if (label) label.textContent = 'Sending…';

      window.setTimeout(() => {
        const name = (form.querySelector('[name="name"]').value || '').trim().split(' ')[0];
        const nameSlot = success && $('[data-success-name]', success);
        if (nameSlot) nameSlot.textContent = name ? ', ' + name : '';
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.focus();
          if (animate) gsap.from(success.children, { autoAlpha: 0, y: 30, duration: 1, ease: 'expo.out', stagger: 0.1 });
        }
        form.reset();
        if (btn) btn.disabled = false;
        if (label) label.textContent = 'Send message';
      }, 900);
    });

    $('[data-form-reset]')?.addEventListener('click', () => {
      success.hidden = true;
      form.hidden = false;
      form.querySelector('input')?.focus();
    });
  }

  /* ---------- Init ---------- */
  initTheme();
  initHeader();
  initMenu();
  initPageTransitions();
  initSectionLinks();
  initCursor();
  initHero();
  initScrollAnimations();
  initMarquee();
  initToolMarquee();
  initMagnetic();
  initHoverReveal();
  initQuotes();
  initFilters();
  initForm();
})();
