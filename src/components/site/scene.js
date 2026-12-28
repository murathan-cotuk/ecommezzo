// Scroll-driven 3D scene: scattered parts assemble into a laptop, the shop lights up, the sun rises behind it.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.min(1, Math.max(0, x));
const span = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (x) => x * x * x * (x * (x * 6 - 15) + 10);
const settle = (x) => { const c = 1.15, y = x - 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + (c + 1) * y * y * y + c * y * y; };
const lerp = (a, b, t) => a + (b - a) * t;

const PX = 0.002;               // one CSS pixel of the shop page in scene units
const PAGE = { w: 1600, h: 2767, view: 1000 };
const SW = PAGE.w * PX, SH = PAGE.view * PX;

const SKY = /* glsl */`
precision highp float;
uniform vec2 uRes; uniform vec2 uSun; uniform float uRise, uTime, uFront, uSize;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(vec2(i,0.)),h(vec2(i+1.,0.)),f);}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; vec2 q=(uv-uSun)*vec2(uRes.x/uRes.y,1.)/uSize;
  float d=length(q), a=atan(q.y,q.x);
  float k=6.2831853;
  float w=(a+3.14159265)/k;
  float r1=n1(w*26.+uTime*.10), r1b=n1((w-1.)*26.+uTime*.10);
  float r2=n1(w*61.-uTime*.16), r2b=n1((w-1.)*61.-uTime*.16);
  float ray=mix(r1,r1b,smoothstep(.9,1.,w))*.62+mix(r2,r2b,smoothstep(.9,1.,w))*.38;
  ray=pow(ray,2.2);
  float o=max(0.,d-.40); float halo=exp(-o*5.2), wide=exp(-o*2.3), core=smoothstep(.43,.405,d);
  float beams=ray*exp(-d*1.15)*smoothstep(.3,.7,d);
  if(uFront>.5){
    vec3 c=vec3(1.,.72,.38)*(halo*.07+beams*.2)*uRise;
    gl_FragColor=vec4(c,1.); return;
  }
  vec3 night=mix(vec3(.105,.045,.075),vec3(.045,.022,.045),uv.y);
  night+=vec3(.10,.03,.05)*exp(-length((uv-vec2(.5,.42))*vec2(1.5,1.))*2.6);
  vec3 dusk=mix(vec3(.30,.055,.10),vec3(.11,.03,.085),uv.y);
  vec3 c=mix(night,dusk,uRise);
  c=mix(c,vec3(.93,.25,.10),clamp(wide*1.05,0.,1.)*uRise);
  c=mix(c,vec3(1.,.58,.16),clamp(halo*1.15,0.,1.)*uRise);
  c+=vec3(1.,.62,.26)*beams*1.1*uRise;
  c=mix(c,mix(vec3(1.,.95,.80),vec3(1.,.76,.36),smoothstep(0.,.43,d)),core*uRise);
  c+=(h(gl_FragCoord.xy+fract(uTime))-.5)/160.;
  gl_FragColor=vec4(c,1.);
}`;

function roundedShape(w, h, r) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
// Flat slab lying in XZ, top face at y = 0
function slab(w, d, t, r, mat) {
  const b = Math.min(0.012, t / 3);
  const g = new T.ExtrudeGeometry(roundedShape(w - 2 * b, d - 2 * b, r), { depth: t - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 14 });
  g.rotateX(-Math.PI / 2); g.translate(0, -t + b, 0);
  return new T.Mesh(g, mat);
}
// Crop of the shop page as rounded face
function face(x, y, w, h, r, mat) {
  const W = w * PX, H = h * PX, g = new T.ShapeGeometry(roundedShape(W, H, Math.max(r * PX, 0.0001)), 10);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (x + (p.getX(i) / W + 0.5) * w) / PAGE.w, 1 - (y + (0.5 - p.getY(i) / H) * h) / PAGE.h);
  return new T.Mesh(g, mat);
}
// fetch + blob keeps the texture readable by WebGL inside sandboxed frames
async function texture(url, maxAniso) {
  const res = await fetch(url); if (!res.ok) throw new Error(url);
  const src = URL.createObjectURL(await res.blob());
  const img = new Image(); img.src = src; await img.decode(); URL.revokeObjectURL(src);
  const t = new T.Texture(img); t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAniso; t.needsUpdate = true; return t;
}
function keycaps(font) {
  const c = document.createElement('canvas'); c.width = 1536; c.height = 640; const x = c.getContext('2d');
  x.fillStyle = '#e9dfe0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `500 34px ${font}`;
  return { c, x };
}

export async function createScene(canvas, screenUrl, font) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = T.ACESFilmicToneMapping; gl.autoClear = false;
  const page = await texture(screenUrl, Math.min(8, gl.capabilities.getMaxAnisotropy()));
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.05, 80);
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose();

  const uni = { uRes: { value: new T.Vector2() }, uSun: { value: new T.Vector2(0.5, 0.5) }, uRise: { value: 0 }, uTime: { value: 0 }, uSize: { value: 1 } };
  const quad = (front) => {
    const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      uniforms: { ...uni, uFront: { value: front ? 1 : 0 } }, fragmentShader: SKY, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      depthTest: false, depthWrite: false, transparent: front, blending: front ? T.AdditiveBlending : T.NoBlending, toneMapped: false }));
    m.frustumCulled = false; m.renderOrder = front ? 100 : -100; scene.add(m); return m;
  };
  quad(false); const bloom = quad(true);

  const key = new T.DirectionalLight('#ffe9da', 1.6); key.position.set(-3, 5, 6); scene.add(key);
  const rimL = new T.PointLight('#ff6b2c', 26, 14); rimL.position.set(-4.5, 1.5, -2); scene.add(rimL);
  const rimR = new T.PointLight('#8f6bff', 16, 14); rimR.position.set(4.5, -1, 1); scene.add(rimR);
  const sun = new T.PointLight('#ffb45a', 0, 16); sun.position.set(0, 1.6, -2.2); scene.add(sun);

  const metal = new T.MeshStandardMaterial({ color: '#b9b0b0', metalness: 1, roughness: 0.27 });
  const metalDark = new T.MeshStandardMaterial({ color: '#8d8583', metalness: 0.95, roughness: 0.36 });
  const black = new T.MeshPhysicalMaterial({ color: '#0b0809', metalness: 0.2, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12 });
  const keyMat = new T.MeshStandardMaterial({ color: '#1b1517', roughness: 0.55, metalness: 0.15 });
  const pcb = new T.MeshStandardMaterial({ color: '#0f4a3c', roughness: 0.5, metalness: 0.25 });
  const gold = new T.MeshStandardMaterial({ color: '#f0a63c', roughness: 0.28, metalness: 1 });
  const chip = new T.MeshStandardMaterial({ color: '#17120f', roughness: 0.4, metalness: 0.4 });
  const cell = new T.MeshStandardMaterial({ color: '#241c20', roughness: 0.48, metalness: 0.55 });

  const rig = new T.Group(), laptop = new T.Group(); rig.add(laptop); scene.add(rig);
  laptop.position.y = -0.92;
  const lid = new T.Group(); lid.position.set(0, 0.02, -1.13); lid.rotation.x = -0.21; laptop.add(lid);
  const parts = [];
  const part = (obj, parent, home, from, rot, a, b) => {
    const g = new T.Group(); g.add(obj); parent.add(g);
    parts.push({ g, home: new T.Vector3(...home), from: new T.Vector3(...from), rot, a, b, seed: parts.length * 1.7 }); return g;
  };
  const BW = 3.42, BD = 2.34;

  // Base
  part(slab(BW, BD, 0.075, 0.13, metal), laptop, [0, -0.03, 0.04], [-4.6, -1.3, -3.4], [0.7, 0.5, 0.6], 0.14, 0.34);
  const board = new T.Group(); board.add(slab(2.3, 0.72, 0.018, 0.05, pcb));
  [[-0.55, 0, 0.34], [0.1, 0.05, 0.24], [0.62, -0.08, 0.3], [-0.95, 0.14, 0.18], [0.95, 0.18, 0.14]].forEach(([x, z, s]) => { const m = new T.Mesh(new RoundedBoxGeometry(s, 0.03, s * 0.8, 2, 0.008), chip); m.position.set(x, 0.013, z); board.add(m); });
  for (let i = 0; i < 26; i++) { const m = new T.Mesh(new T.BoxGeometry(0.035, 0.016, 0.02), gold); m.position.set(-1.08 + (i % 13) * 0.18, 0.008, i < 13 ? -0.31 : 0.31); board.add(m); }
  part(board, laptop, [0, -0.04, -0.55], [2.35, 0.75, 0.9], [1.05, -0.55, 0.3], 0.18, 0.37);
  [-0.98, 0, 0.98].forEach((x, i) => part(new T.Mesh(new RoundedBoxGeometry(0.92, 0.028, 0.86, 3, 0.013), cell), laptop, [x, -0.045, 0.55],
    [[-1.5, -0.55, 2.3], [3.9, -1.1, -2.4], [-4.4, 2.9, -3.8]][i], [[1.2, 0.4, -0.5], [0.8, -0.8, 0.6], [1.1, 0.9, 0.2]][i], 0.19 + i * 0.012, 0.38 + i * 0.012));
  [-1.25, 1.25].forEach((x, i) => {
    const f = new T.Group(), ring = new T.Mesh(new T.TorusGeometry(0.2, 0.022, 10, 40), metalDark); ring.rotation.x = Math.PI / 2; f.add(ring);
    const hub = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 0.03, 24), gold); f.add(hub);
    for (let k = 0; k < 11; k++) { const b = new T.Mesh(new T.BoxGeometry(0.12, 0.018, 0.012), chip); const a = k / 11 * 6.283; b.position.set(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12); b.rotation.y = -a + 0.5; f.add(b); }
    f.scale.setScalar(0.95); part(f, laptop, [x, -0.05, -0.05], i ? [1.55, 1.2, 2.5] : [-2.2, 1.75, 0.6], [1.2, 0.3, i ? -0.5 : 0.6], 0.2, 0.39);
  });
  // Deck with keyboard well and trackpad
  const deck = new T.Group(); deck.add(slab(BW, BD, 0.03, 0.13, metal));
  const well = slab(2.96, 1.06, 0.004, 0.05, black); well.position.set(0, 0.003, -0.34); deck.add(well);
  [-1, 1].forEach((s) => { const g = new T.Mesh(new T.PlaneGeometry(0.1, 1), new T.MeshStandardMaterial({ color: '#7b7371', roughness: 0.8, metalness: 0.4 })); g.rotation.x = -Math.PI / 2; g.position.set(s * 1.59, 0.001, -0.34); deck.add(g); });
  part(deck, laptop, [0, 0, 0.04], [5.0, 3.0, -4.2], [1.1, -0.5, -0.45], 0.24, 0.42);
  part(slab(1.16, 0.7, 0.012, 0.045, metalDark), laptop, [0, 0.006, 0.78], [-1.15, 1.75, 2.7], [1.0, 0.3, 0.45], 0.3, 0.46);
  const hinge = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 2.7, 24), black); hinge.rotation.z = Math.PI / 2;
  part(hinge, laptop, [0, 0.0, -1.12], [2.7, -1.5, 1.4], [0.3, 0.5, 0.9], 0.24, 0.41);

  // Keys: one draw call
  const rows = [14, 14, 13, 12, 11, 8], cells = [];
  rows.forEach((n, r) => {
    const z = -0.76 + r * 0.17, H = r === 0 ? 0.1 : 0.145, W = 2.86;
    if (n === 8) { const w = [0.18, 0.18, 0.2, 1.2, 0.2, 0.18, 0.18, 0.18], tot = w.reduce((a, b) => a + b, 0), gap = (W - tot) / 7; let x = -W / 2; w.forEach((v) => { cells.push([x + v / 2, z, v, H]); x += v + gap; }); }
    else { const e = r < 2 ? 0 : 0.06 + r * 0.045, u = (W - 2 * e - (n - 1) * 0.025) / n; for (let i = 0; i < n; i++) { let w = u, x = -W / 2 + e + i * (u + 0.025) + u / 2; if (i === 0) { w = u + e; x -= e / 2; } if (i === n - 1) { w = u + e; x += e / 2; } cells.push([x, z, w, H]); } }
  });
  const keys = new T.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.09), keyMat, cells.length); keys.frustumCulled = false; laptop.add(keys);
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const kd = cells.map(([x, z, w, h], i) => { const s = i % 2 ? 1 : -1; return { x, z, w, h, f: [s * (1.1 + rnd() * 2.8), -0.7 + rnd() * 3.4, -3 + rnd() * 6.4], r: [rnd() * 6, rnd() * 6, rnd() * 6], a: 0.27 + rnd() * 0.1 + (x + 1.5) * 0.012, s: rnd() * 6 }; });
  const kc = keycaps(font), L = ['esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ', '^ 1 2 3 4 5 6 7 8 9 0 ß ´ ←', '⇥ Q W E R T Z U I O P Ü +', '⇪ A S D F G H J K L Ö Ä', '⇧ Y X C V B N M , . ⇧', 'fn ⌃ ⌥  ⌘ ◂ ▴ ▸'].flatMap((l) => l.split(' '));
  cells.forEach(([x, z, , h], i) => { kc.x.font = `500 ${h < 0.12 ? 20 : 34}px ${font}`; kc.x.fillText(L[i] || '', (x + 1.48) / 2.96 * 1536, (z + 0.34 + 0.53) / 1.06 * 640); });
  const legend = new T.Mesh(new T.PlaneGeometry(2.96, 1.06), new T.MeshBasicMaterial({ map: new T.CanvasTexture(kc.c), transparent: true, opacity: 0, depthWrite: false })); legend.material.map.anisotropy = 8;
  legend.rotation.x = -Math.PI / 2; legend.position.set(0, 0.0335, -0.3); laptop.add(legend);

  // Lid, bezel, screen (built standing, bottom edge on the hinge)
  const LH = 2.24, up = LH / 2 + 0.03;
  const standing = (w, h, t, r, m) => { const s = slab(w, h, t, r, m); const g = new T.Group(); s.rotation.x = Math.PI / 2; g.add(s); return g; };
  part(standing(BW, LH, 0.05, 0.13, metal), lid, [0, up, -0.012], [-5.2, 2.6, -4.6], [-0.3, 0.9, 0.3], 0.26, 0.44);
  part(standing(BW - 0.05, LH - 0.05, 0.012, 0.11, black), lid, [0, up, 0.0], [4.3, -0.9, -3.0], [0.3, -0.7, 0.3], 0.3, 0.47);
  const pageMat = new T.MeshBasicMaterial({ map: page, toneMapped: false });
  const view = page.clone(); view.repeat.set(1, PAGE.view / PAGE.h); view.needsUpdate = true;
  const screenMat = new T.MeshBasicMaterial({ map: view, toneMapped: false, color: 0 });
  const screen = new T.Mesh(new T.PlaneGeometry(SW, SH), screenMat); screen.position.set(0, up + 0.015, 0.004); lid.add(screen); screen.visible = false;

  // Pieces of the shop page fly to their exact place on the screen
  const tiles = [
    [0, 0, 1600, 92, 0, '#fbe7d0', [0.35, 2.75, -2.4], [0.3, -0.25, -0.12]],
    [40, 120, 770, 380, 0, '#fbe7d0', [-2.75, 0.75, -0.6], [0.1, 0.55, 0.1]],
    [830, 104, 714, 608, 28, '#7a2c0c', [2.35, 1.2, -0.6], [-0.08, -0.55, -0.12]],
    [40, 512, 440, 200, 0, '#fbe7d0', [-1.7, 2.35, 1.4], [0.35, 0.5, -0.2]],
    [640, 512, 250, 200, 28, '#ff6b2c', [1.5, -0.05, 1.7], [0.2, -0.5, 0.2]],
    [56, 736, 356, 240, 24, '#d4bd3a', [-1.62, 0.0, 1.5], [0.1, 0.6, -0.2]],
    [433, 736, 356, 240, 24, '#e8b52c', [-2.5, 2.2, -0.8], [0.25, 0.5, 0.22]],
    [810, 736, 356, 240, 24, '#b9a78f', [1.9, 2.5, 0.7], [0.4, -0.45, 0.25]],
    [1187, 736, 356, 240, 24, '#2f3a31', [3.6, 0.1, -1.0], [0.1, -0.7, -0.3]],
  ].map(([x, y, w, h, r, col, from, rot], i) => {
    const g = new T.Group(), W = w * PX, H = h * PX, t = 0.045;
    const f = face(x, y, w, h, r, pageMat); f.position.z = 0.0015; g.add(f);
    const body = new T.Mesh(new T.ExtrudeGeometry(roundedShape(W, H, Math.max(r * PX, 0.004)), { depth: t, bevelEnabled: false, curveSegments: 8 }), new T.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.05 })); body.position.z = -t; g.add(body);
    lid.add(g);
    const p = { g, body, home: new T.Vector3((x + w / 2 - PAGE.w / 2) * PX, up + 0.015 + (PAGE.view / 2 - y - h / 2) * PX, 0.008 + (i === 4 ? 0.003 : 0)), from: new T.Vector3(from[0], from[1], from[2] + 1.1), rot, a: 0.4 + i * 0.011, b: 0.52 + i * 0.011, seed: i * 2.3 };
    parts.push(p); return p;
  });

  // Dust catching the light
  const dn = 420, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) { dp[i * 3] = (rnd() - 0.5) * 13; dp[i * 3 + 1] = (rnd() - 0.5) * 8; dp[i * 3 + 2] = -4 + rnd() * 10; }
  const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dotC = document.createElement('canvas'); dotC.width = dotC.height = 32; { const x = dotC.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }
  const dust = new T.Points(dg, new T.PointsMaterial({ map: new T.CanvasTexture(dotC), size: 0.045, color: '#ffc88a', transparent: true, opacity: 0.5, depthWrite: false, blending: T.AdditiveBlending })); scene.add(dust);

  const m4 = new T.Matrix4(), q = new T.Quaternion(), e3 = new T.Euler(), v = new T.Vector3(), s3 = new T.Vector3();
  let W = 1, H = 1, D = 9, wide = true;
  const tan = Math.tan(17 * Math.PI / 180);
  function resize(w, h) {
    W = w; H = h; wide = w / h > 1.05; gl.setPixelRatio(Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.75)); gl.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix(); gl.getDrawingBufferSize(uni.uRes.value);
    D = Math.max(BW / (wide ? 0.52 : 0.86) / (2 * tan * cam.aspect), 2.5 / 0.66 / (2 * tan)) + 0.4;
  }
  function render(p, time, mx = 0, my = 0) {
    const out = smooth(span(p, 0, 0.36)), rise = smooth(span(p, 0.555, 0.7)), on = smooth(span(p, 0.565, 0.61)), shift = smooth(span(p, 0.7, 0.79));
    const visH = 2 * D * tan, visW = visH * cam.aspect;
    // The camera starts in the middle of the parts and pulls back
    const near = wide ? 4.7 : 6.2; const z = lerp(near, D, out) - 0.5 * smooth(span(p, 0.5, 0.66)) * (1 - shift);
    cam.position.set(mx * 0.35, lerp(0.15, 0.85, out) - my * 0.25, z); cam.lookAt(0, lerp(0.15, 0, out), 0);
    const spin = Math.sin(Math.PI * span(p, 0.12, 0.6));
    rig.rotation.set(0.05 * out, -0.62 * spin * smooth(span(p, 0.12, 0.3)) + 0.42 * shift * (wide ? 1 : 0.35) + mx * 0.08, 0);
    rig.position.set(wide ? -0.235 * visW * shift : 0, (wide ? 0.1 : 0.05 + 0.2 * visH * shift) + Math.sin(time * 0.7) * 0.025 * on, 0);
    rig.scale.setScalar(lerp(1, wide ? 0.9 : 0.8, shift));
    for (const o of parts) {
      const e = settle(smooth(span(p, o.a, o.b))), k = 1 - e, d = Math.max(0, k);
      const spread = wide ? 1 : 0.62;
      o.g.position.set(lerp(o.from.x * spread, o.home.x, e) + Math.sin(time * 0.5 + o.seed) * 0.05 * d, lerp(o.from.y * (wide ? 1 : 1.25), o.home.y, e) + Math.sin(time * 0.62 + o.seed * 2) * 0.07 * d + Math.sin(Math.PI * clamp(e)) * 0.18, lerp(o.from.z, o.home.z, e));
      o.g.rotation.set(o.rot[0] * k + Math.sin(time * 0.4 + o.seed) * 0.08 * d, o.rot[1] * k + Math.sin(time * 0.33 + o.seed) * 0.12 * d, o.rot[2] * k);
    }
    kd.forEach((o, i) => {
      const e = smooth(span(p, o.a, o.a + 0.1)), k = 1 - e, y = 0.02;
      v.set(lerp(o.f[0] * (wide ? 1 : 0.6), o.x, e), lerp(o.f[1] + Math.sin(time * 0.6 + o.s) * 0.08, y, e) + Math.sin(Math.PI * e) * 0.35, lerp(o.f[2], o.z + 0.04, e));
      q.setFromEuler(e3.set((o.r[0] + time * 0.12) * k, (o.r[1] + time * 0.1) * k, o.r[2] * k)); m4.compose(v, q, s3.set(o.w, 0.026 + 0.05 * k, o.h)); keys.setMatrixAt(i, m4);
    });
    keys.instanceMatrix.needsUpdate = true;
    legend.material.opacity = span(p, 0.47, 0.52); legend.visible = p > 0.47;
    for (const t of tiles) { t.g.visible = on < 1; const flat = 1 - smooth(span(p, t.a + 0.05, t.b)); t.body.scale.z = Math.max(0.08, flat); t.body.position.z = -0.045 * t.body.scale.z; t.body.visible = flat > 0.01; }
    screen.visible = on > 0; screenMat.color.setScalar(on);
    const sc = smooth(span(p, 0.78, 0.97)) * 0.93; view.offset.y = (1 - PAGE.view / PAGE.h) * (1 - sc);
    uni.uTime.value = time; uni.uRise.value = rise; uni.uSize.value = (wide ? 1.12 : 0.62) * lerp(0.72, 1, rise) * lerp(1, wide ? 0.86 : 0.8, shift);
    cam.updateMatrixWorld(); rig.updateMatrixWorld(); v.set(0, lerp(-1.6, 0.42, rise), -1.2).applyMatrix4(rig.matrixWorld).project(cam); uni.uSun.value.set(v.x / 2 + 0.5, v.y / 2 + 0.5);
    bloom.visible = rise > 0.01; sun.position.set(rig.position.x, rig.position.y + 1.2, -2.4); sun.intensity = 90 * rise; key.intensity = lerp(1.6, 0.9, rise);
    scene.environmentIntensity = lerp(0.55, 0.8, rise); dust.rotation.y = time * 0.012; dust.material.opacity = 0.35 + 0.4 * rise;
    gl.clear(); gl.render(scene, cam);
  }
  function dispose() {
    scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
    page.dispose(); scene.environment?.dispose(); gl.dispose(); gl.forceContextLoss();
  }
  return { resize, render, dispose };
}
