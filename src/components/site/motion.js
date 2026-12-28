import { build, clamp, ease, out, span } from './solids';

// One frame loop per page: reads the scroll position and moves whatever the page contains.
export function startMotion() {
  const root = document.documentElement, find = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  const ac = new AbortController(), listen = (t, e, f) => t.addEventListener(e, f, { signal: ac.signal, passive: true });
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), font = getComputedStyle(document.body).fontFamily;
  let vw = 0, vh = 0, raf = 0, before = 0, dead = false, born = performance.now();

  const arts = new Map(all('[data-art]').map((el) => [el, build(el)]));
  const film = find('.film'), hero = find('.sub'), wall = find('.wall'), tunnel = all('.tunnel'), orb = find('.orb'), end = find('.end');
  const panels = all('.panel').map((el) => ({ el, card: el.firstElementChild, art: arts.get(el.querySelector('[data-art]')) }));
  const rises = all('.rise').map((el) => ({ el, kids: [...el.children].map((kid) => ({ kid, x: 0, y: 0 })) }));

  // Home page: parts assemble into the laptop
  const hint = find('#hint'), cap = find('#cap'), title = find('#hero'), points = find('#points'), lines = points ? [points.querySelector('h2'), ...points.querySelectorAll('li')] : [];
  const canvas = find('#scene');
  let scene = null, prog = -1, mx = 0, my = 0, tx = 0, ty = 0;
  const filmTarget = () => clamp(-film.getBoundingClientRect().top / Math.max(1, film.offsetHeight - vh));
  function drawFilmText(p) {
    const h = ease(span(p, 0.015, 0.13)), c = ease(span(p, 0.27, 0.31));
    title.style.transform = `scale(${1 - 0.62 * h})`; title.style.opacity = 1 - ease(span(p, 0.05, 0.125)); title.style.visibility = p > 0.13 ? 'hidden' : 'visible';
    hint.style.opacity = 1 - span(p, 0.005, 0.03); hint.style.visibility = p > 0.03 ? 'hidden' : 'visible';
    cap.style.opacity = c * (1 - ease(span(p, 0.5, 0.54))); cap.style.transform = `translateY(${(1 - c) * 40}px)`;
    points.style.visibility = p > 0.73 ? 'visible' : 'hidden';
    lines.forEach((el, i) => {
      const e = out(span(p, 0.745 + i * 0.032, 0.8 + i * 0.032));
      el.style.opacity = i ? span(e, 0.55, 0.95) : clamp(e * 1.6);
      el.style.transform = e >= 1 ? 'none' : `translateY(${-(1 - e) * vh * 0.55}px) rotateX(${(1 - e) * 65}deg)`;
    });
  }

  // Sub pages: the object comes together on load, then flies apart while the sun fills the screen
  function drawHero(now) {
    const r = hero.getBoundingClientRect(); if (r.bottom < 0) return;
    const k = span(-r.top, 0, Math.max(1, r.height - vh)), a = out(span(now - born, 150, 2100)), art = arts.get(hero.querySelector('[data-art]'));
    const e = ease(span(k, 0, 0.75)), copy = hero.querySelector('.sub-copy'), sun = hero.querySelector('.sub-sun'), host = hero.querySelector('.sub-art');
    sun.style.transform = `scale(${0.35 + 0.65 * ease(clamp(a)) + 5.4 * ease(span(k, 0.12, 0.95))})`;
    copy.style.transform = `translate3d(0,${-e * vh * 0.34}px,0)`; copy.style.opacity = 1 - ease(span(k, 0.12, 0.42));
    if (art) { art.draw(a, e); host.style.transform = `translate3d(${mx * -26}px,${my * -20}px,0) scale(${1 + 0.9 * e})`; host.style.opacity = 1 - ease(span(k, 0.5, 0.78)); }
  }

  function drawPanels() {
    panels.forEach(({ el, card, art }, i) => {
      const r = el.getBoundingClientRect(); if (r.top > vh * 1.3 || r.bottom < -vh * 0.3) return;
      const e = ease(span(vh - r.top, 0, vh * 0.9)), next = panels[i + 1], n = next ? ease(span(vh - next.el.getBoundingClientRect().top, vh * 0.1, vh * 0.9)) : 0;
      card.style.transform = `translate3d(0,0,${-520 * (1 - e) - 170 * n}px) rotateX(${(1 - e) * 46 - n * 7}deg)`;
      art?.draw(span(vh - r.top, vh * 0.28, vh * 0.9));
    });
  }

  // Cards swing up out of the depth, left to right
  function drawRises() {
    for (const { el, kids } of rises) {
      const r = el.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) continue;
      for (const { kid, x, y } of kids) {
        const e = out(span(vh - r.top - y - x * 0.16 * vh, 0, vh * 0.62));
        kid.style.transform = e >= 1 ? 'none' : `translate3d(0,${(1 - e) * 90}px,${-(1 - e) * 620}px) rotateX(${(1 - e) * 58}deg)`;
      }
    }
  }

  // Steps fly from the depth through the viewer
  function drawTunnels() {
    for (const el of tunnel) {
      const r = el.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) continue;
      const steps = [...el.querySelectorAll('li')], n = steps.length, p = span(-r.top, -vh * 0.35, r.height - vh) * (n - 0.35);
      steps.forEach((li, i) => {
        const t = p - i, last = i === n - 1, z = t < 0 ? t * 2300 : t < 0.5 || last ? Math.min(t, 0.5) * 90 : 45 + ((t - 0.5) ** 1.6) * 3000;
        li.style.transform = `translate3d(${(i % 2 ? 1 : -1) * Math.max(0, -t) * 420}px,${Math.max(0, -t) * 60}px,${Math.min(z, 960)}px)`;
        li.style.opacity = t < 0 ? ease(span(t, -0.5, -0.12)) : last ? 1 : 1 - ease(span(t, 0.5, 0.72));
        li.style.visibility = +li.style.opacity > 0.01 ? 'visible' : 'hidden';
      });
      el.querySelector('.tunnel-sun').style.transform = `scale(${0.45 + 1.1 * ease(span(p, 0, n - 0.4))})`;
    }
  }

  const plane = wall?.querySelector('.plane'), depth = { t1: 90, t2: 40, t3: -160, t4: -90, t5: 140, t6: -40 }, tiles = plane ? Object.entries(depth).map(([c, d]) => [plane.querySelector('.' + c), d]) : [];
  function drawWall() {
    const w = wall.getBoundingClientRect(); if (w.top > vh || w.bottom < 0) return;
    const k = ease(span(-w.top, 0, (w.height - vh) * 0.82)), small = vw < 821, turn = Math.sin(k * Math.PI);
    for (const [t, d] of tiles) t.style.transform = `translateZ(${d * 1.7 * (1 - k)}px)`;
    plane.style.transform = `translate3d(0,${small ? 2 * (1 - k) : 0}%,${(small ? 800 : 725) * (1 - k) - (small ? 40 : 60) * k}px) rotateX(${(8 * turn).toFixed(2)}deg) rotateY(${(-9 * turn).toFixed(2)}deg)`;
  }
  // The zoomed title is a bitmap so it stays sharp at every scale
  function paintTitle() {
    const c = find('#title'), w = c.clientWidth, h = c.clientHeight, k = Math.min(2, devicePixelRatio, 3200 / w); c.width = w * k; c.height = h * k;
    const x = c.getContext('2d'); x.scale(k, k); x.fillStyle = '#210d12'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `700 100px ${font}`; const s = Math.floor(100 * w * 0.76 / x.measureText('Ausgewählte').width); x.font = `700 ${s}px ${font}`;
    x.fillText('Ausgewählte', w / 2, h / 2 - s * 0.45); x.fillText('Projekte', w / 2, h / 2 + s * 0.45);
  }

  function drawAll(now) {
    if (hero) drawHero(now);
    drawPanels(); drawRises(); drawTunnels(); if (wall) drawWall();
    if (end) { const q = end.getBoundingClientRect(); if (q.top < vh) orb.style.setProperty('--o', `${88 - 46 * ease(span(vh - q.top, 0, q.height))}%`); }
  }

  // Reduced motion: everything in its final place, no loop
  function still() {
    root.classList.add('still');
    arts.forEach((art) => art.draw(1, 0));
    panels.forEach(({ card }) => { card.style.transform = 'none'; });
    if (plane) plane.style.transform = 'translateZ(-60px)';
    orb?.style.setProperty('--o', '42%');
    if (film) { drawFilmText(1); title.removeAttribute('style'); points.style.visibility = ''; if (scene) { scene.resize(canvas.clientWidth, canvas.clientHeight); scene.render(0.69, 0); } }
  }
  function size() {
    vw = root.clientWidth; vh = innerHeight;
    scene?.resize(canvas.clientWidth, canvas.clientHeight); if (wall) paintTitle();
    for (const { el, kids } of rises) for (const k of kids) { k.x = k.kid.offsetLeft / Math.max(1, el.clientWidth); k.y = k.kid.offsetTop; }
    if (calm.matches) still();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - before) / 1000); before = now;
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    if (film) {
      const t = filmTarget(); prog = prog < 0 ? t : prog + (t - prog) * (1 - Math.exp(-dt * 7)); if (Math.abs(t - prog) < 0.0001) prog = t;
      if (film.getBoundingClientRect().bottom > 0) { drawFilmText(prog); scene?.render(prog, now / 1000, mx, my); }
    }
    drawAll(now);
  }
  function start() {
    cancelAnimationFrame(raf); root.classList.toggle('still', calm.matches); size();
    if (!calm.matches) raf = requestAnimationFrame(frame);
  }

  listen(window, 'resize', size); listen(calm, 'change', start);
  listen(window, 'pointermove', (e) => { if (e.pointerType === 'mouse') { tx = e.clientX / vw - 0.5; ty = e.clientY / vh - 0.5; } });
  const layout = new ResizeObserver(() => size()); rises.forEach(({ el }) => layout.observe(el));
  start();
  document.fonts.load(`700 34px ${font}`).catch(() => {}).then(async () => {
    if (dead) return; if (wall) paintTitle();
    if (!canvas) return;
    try {
      const { createScene } = await import('./scene'); if (dead) return;
      const made = await createScene(canvas, '/site/screen.jpg', font); if (dead) { made.dispose(); return; }
      scene = made; size();
    } catch (error) { console.error(error); canvas.style.display = 'none'; }
  });

  return () => {
    dead = true; ac.abort(); layout.disconnect(); cancelAnimationFrame(raf); root.classList.remove('still');
    arts.forEach((art) => art.destroy()); scene?.dispose();
  };
}
