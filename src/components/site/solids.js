// CSS 3D objects for the panels and page heroes. Each builder fills a host element and
// returns draw(a, k): a = how far the object has come together, k = how far it flies apart again.
export const clamp = (x) => Math.min(1, Math.max(0, x));
export const span = (p, a, b) => clamp((p - a) / (b - a));
export const ease = (x) => x * x * (3 - 2 * x);
export const out = (x) => 1 - (1 - x) ** 4;

const ORANGE = ['#ff6b2c', '#d44a12', '#ff9a66'], PLUM = ['#54253a', '#3a1626', '#74384f'], GOLD = ['#ffc14d', '#e09a1c', '#ffe09a'];
const WHITE = ['#ffffff', '#dfe9e2', '#ffffff'], MINT = ['#bfe8cf', '#7fb896', '#e3f8ea'];
const INK = '#210d12';

const div = (cls, css = '') => { const el = document.createElement('div'); el.className = cls; el.style.cssText = css; return el; };

function box(w, h, d, [front, side, top], label = '', size = 34) {
  const el = div('solid3', `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h}px`);
  const face = (W, H, l, t, tr, bg, text = '') => {
    const f = document.createElement('i');
    f.style.cssText = `width:${W}px;height:${H}px;left:${l}px;top:${t}px;transform:${tr};background:${bg};font-size:${size}px;color:${front === PLUM[0] ? '#fff' : INK}`;
    f.textContent = text; el.append(f);
  };
  face(w, h, 0, 0, `translateZ(${d / 2}px)`, front, label);
  face(w, h, 0, 0, `rotateY(180deg) translateZ(${d / 2}px)`, side, label);
  face(d, h, (w - d) / 2, 0, `rotateY(90deg) translateZ(${w / 2}px)`, side, d > 100 ? label : '');
  face(d, h, (w - d) / 2, 0, `rotateY(-90deg) translateZ(${w / 2}px)`, side, d > 100 ? label : '');
  face(w, d, 0, (h - d) / 2, `rotateX(90deg) translateZ(${h / 2}px)`, top);
  return el;
}

const fit = (host, w, h, max = 1.12) => Math.min(max, host.clientWidth / w, host.clientHeight / h);
const scene3 = (host) => { const g = div('scene3'); host.append(g); return g; };
const scale = (s) => `scale3d(${s},${s},${s})`;

function phones(host) {
  const el = [...host.querySelectorAll('img')];
  return (a, k = 0) => {
    const e = ease(a), s = innerWidth < 821 ? 0.82 : 1;
    [-1, 0, 1].forEach((d, j) => {
      if (!el[j]) return;
      el[j].style.transform = `translate3d(${d * (78 + 70 * k) * e}%, ${(1 - e) * 60 + Math.abs(d) * 9}%, ${(d ? -60 + 300 * k : 170 + 420 * k) * e}px) rotateY(${-d * 30 * e + (1 - e) * 40}deg) rotateZ(${d * (5 + 14 * k) * e}deg) scale(${s})`;
    });
  };
}

function bars(host) {
  const g = scene3(host);
  const el = [70, 110, 95, 160, 215, 300].map((h, i) => {
    const b = box(58, h, 58, i === 5 ? ORANGE : MINT);
    b.style.left = `${(i - 2.5) * 82 - 29}px`; b.style.transformOrigin = '50% 100%'; g.append(b); return b;
  });
  return (a, k = 0) => {
    const s = fit(host, 620, 460, 1.15);
    g.style.transform = `translateY(${150 * s}px) translateZ(${260 * k}px) ${scale(s)} rotateX(-24deg) rotateY(${-62 + 34 * a + 30 * k}deg)`;
    el.forEach((b, j) => { b.style.transform = `translate3d(${(j - 2.5) * 90 * k}px,0,${(j % 2 ? 1 : -1) * 160 * k}px) scaleY(${0.04 + (0.96 + 0.35 * k) * out(span(a, 0.18 + j * 0.09, 0.55 + j * 0.09))})`; });
  };
}

function boxes(host) {
  const g = scene3(host), names = (host.dataset.labels || 'Amazon,Otto,Zalando,eBay').split(',');
  const spec = [[210, 170, -118, 0, ORANGE], [190, 150, 112, 0, PLUM], [200, 140, -92, -176, GOLD], [180, 150, 108, -156, WHITE]];
  const el = names.slice(0, 4).map((name, i) => {
    const [w, h, x, y, c] = spec[i], b = box(w, h, 170, c, name, name.length > 8 ? 29 : name.length < 2 ? 96 : 34);
    b.style.left = `${x - w / 2}px`; b.dataset.y = y; g.append(b); return b;
  });
  return (a, k = 0) => {
    const s = fit(host, 600, 480);
    g.style.transform = `translateY(${165 * s}px) translateZ(${220 * k}px) ${scale(s)} rotateX(-22deg) rotateY(${40 - 66 * a - 24 * k}deg)`;
    el.forEach((b, j) => {
      const e = out(span(a, 0.1 + j * 0.13, 0.5 + j * 0.13)), side = j % 2 ? 1 : -1;
      b.style.transform = `translate3d(${side * 190 * k}px,${+b.dataset.y - (1 - e) * 300 - (j > 1 ? 150 : -40) * k}px,${(j > 1 ? 260 : 90) * k}px) rotateY(${(1 - e) * 80 + [4, -7, -9, 8][j] + side * 50 * k}deg)`;
      b.style.visibility = e > 0.02 ? 'visible' : 'hidden';
    });
  };
}

// A shop page taken apart into its layers
const LAYERS = [[0, 0, 1600, 92, 1], [40, 120, 770, 300, 2.6], [830, 104, 714, 608, 1.6], [40, 512, 440, 170, 2], [640, 512, 250, 200, 3.6], [56, 736, 356, 240, 2.4], [433, 736, 356, 240, 1.5], [810, 736, 356, 240, 2.8], [1187, 736, 356, 240, 1.9]];
function layers(host) {
  const g = scene3(host), W = 560, q = W / 1600, H = 1000 * q;
  g.append(div('layer base', `width:${W}px;height:${H}px;left:${-W / 2}px;top:${-H / 2}px`));
  const el = LAYERS.map(([x, y, w, h]) => {
    const l = div('layer', `width:${w * q}px;height:${h * q}px;left:${x * q - W / 2}px;top:${y * q - H / 2}px;background-size:${W}px auto;background-position:${-x * q}px ${-y * q}px`);
    g.append(l); return l;
  });
  return (a, k = 0) => {
    const s = fit(host, 640, 500, 1.2), e = ease(a);
    g.style.transform = `${scale(s)} rotateX(${46 - 30 * e - 10 * k}deg) rotateY(${-38 + 12 * e}deg) rotateZ(${20 - 15 * e}deg)`;
    el.forEach((l, i) => {
      const [x, y, w, h, z] = LAYERS[i], cx = (x + w / 2 - 800) * q, cy = (y + h / 2 - 500) * q, far = (1 - e) * 0.9 + k * 1.5;
      l.style.transform = `translate3d(${cx * far}px,${cy * far}px,${z * (18 + 190 * far)}px)`;
    });
  };
}

// The orange result climbs past the others
function rank(host) {
  const g = scene3(host), GAP = 82;
  const el = [0, 1, 2, 3, 4].map((i) => { const b = box(430, 62, 46, i === 4 ? ORANGE : MINT, i === 4 ? 'Ihr Shop' : '', 30); g.append(b); return b; });
  return (a, k = 0) => {
    const s = fit(host, 600, 520), climb = ease(span(a, 0.3, 0.95)) * 4;
    g.style.transform = `translateY(${195 * s}px) translateZ(${200 * k}px) ${scale(s)} rotateX(-16deg) rotateY(${46 - 74 * ease(a) - 20 * k}deg)`;
    el.forEach((b, i) => {
      const own = i === 4, y = own ? climb : 4 - i - ease(span(climb, 3 - i, 4 - i));
      b.style.transform = `translate3d(0,${-y * GAP}px,${own ? 150 * Math.sin(Math.PI * climb / 4) + 50 : -k * 260 * (i % 2 ? 1 : -1)}px)`;
    });
  };
}

function funnel(host) {
  const g = scene3(host), R = [230, 178, 128, 80], C = [WHITE, GOLD, PLUM, ORANGE], D = 10;
  const el = R.map((r, i) => {
    const ring = div('ring3');
    for (let j = 0; j < D; j++) ring.append(div('disc', `width:${r * 2}px;height:${r * 2}px;left:${-r}px;top:${-r}px;background:${j === D - 1 ? C[i][0] : C[i][1]};transform:rotateX(90deg) translateZ(${j * 5}px)`));
    g.append(ring); return ring;
  });
  return (a, k = 0) => {
    const s = fit(host, 560, 520);
    g.style.transform = `translateZ(${200 * k}px) ${scale(s)} rotateX(-24deg)`;
    el.forEach((r, i) => { const e = out(span(a, i * 0.14, 0.5 + i * 0.14)); r.style.transform = `translate3d(0,${-150 + i * (104 + 70 * k) - 50 * k + (1 - e) * 520}px,0)`; r.style.opacity = span(e, 0, 0.3); });
  };
}

function orbit(host) {
  const g = scene3(host), names = (host.dataset.labels || 'DE,FR,IT,ES,UK,US').split(','), C = [ORANGE, WHITE, GOLD, PLUM, WHITE, GOLD];
  const el = names.map((n, i) => { const b = box(116, 116, 116, C[i % 6], n, 40); g.append(b); return b; });
  return (a, k = 0) => {
    const s = fit(host, 640, 480), turn = -140 + 190 * a + 60 * k;
    g.style.transform = `translateY(${50 * s}px) ${scale(s)} rotateX(-20deg)`;
    el.forEach((b, i) => {
      const e = out(span(a, i * 0.06, 0.45 + i * 0.06)), t = (turn + i * 360 / el.length) * Math.PI / 180, r = 225 * e + 240 * k;
      b.style.transform = `translate3d(${Math.sin(t) * r}px,${Math.sin(t * 2) * 26}px,${Math.cos(t) * r}px) rotateY(${turn * 0.35}deg)`;
    });
  };
}

function plate(host) {
  const g = scene3(host), b = box(440, 300, 70, WHITE), img = host.querySelector('img'); b.firstElementChild.append(img); g.append(b);
  return (a, k = 0) => { const s = fit(host, 560, 460); g.style.transform = `translateY(${150 * s}px) translateZ(${420 * k}px) ${scale(s)} rotateX(${-14 + 8 * k}deg) rotateY(${70 - 100 * ease(a) + 24 * k}deg)`; };
}

const BUILD = { phones, bars, boxes, layers, rank, funnel, orbit, plate };
export function build(host) {
  const before = [...host.childNodes];
  const draw = BUILD[host.dataset.art](host);
  return { draw, destroy: () => host.replaceChildren(...before) };
}
