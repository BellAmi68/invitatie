// Cerul din final: stele pe distanțe diferite, într-un spațiu 3D prin care înaintăm încet
{
const cer = document.querySelector('.cer'), C = cer.querySelector('canvas'), g = C.getContext('2d');
const linistit = matchMedia('(prefers-reduced-motion:reduce)').matches, r = (a, b) => a + Math.random() * (b - a);
let W = 0, H = 0, F = 1, cadru = 0, ultima = 0, t = 0, sus = false, px = 0, py = 0, tx = 0, ty = 0, urmatoarea = 1.5;
const stele = [], cazatoare = [], cale = document.createElement('canvas');

// Trei stele-model (alb cald, auriu, alb rece), desenate o dată și apoi doar mărite
const model = ['255,248,230', '255,214,150', '214,226,255'].map(c => {
  const m = document.createElement('canvas'), q = m.getContext('2d'); m.width = m.height = 64;
  const s = q.createRadialGradient(32, 32, 0, 32, 32, 32); s.addColorStop(0, '#fff'); s.addColorStop(.12, `rgba(${c},1)`); s.addColorStop(.3, `rgba(${c},.28)`); s.addColorStop(1, `rgba(${c},0)`);
  q.fillStyle = s; q.fillRect(0, 0, 64, 64); return m; });
const naste = (s, z) => { s.z = z; s.x = r(-1, 1) * z; s.y = r(-1, 1) * z; s.m = r(.7, 1.5) * (Math.random() < .06 ? 2.2 : 1); s.f = r(0, 6.28); s.v = r(.6, 2.6); s.c = Math.random() < .6 ? 0 : Math.random() < .6 ? 1 : 2; return s; };

// Calea Lactee: praf fin de stele, pe un strat foarte îndepărtat
const caleaLactee = () => {
  const w = cale.width = Math.ceil(W * 1.3), h = cale.height = Math.ceil(H * 1.2), q = cale.getContext('2d'); q.globalCompositeOperation = 'lighter';
  const punct = (a, abatere) => { const x = a * w, b = (Math.random() + Math.random() + Math.random() - 1.5) * abatere; return [x, h * .72 - a * h * .62 + b * h]; };
  for (let i = 0; i < 46; i++) { const [x, y] = punct(Math.random(), .16), m = r(.08, .22) * Math.max(w, h) * .8, s = q.createRadialGradient(x, y, 0, x, y, m); s.addColorStop(0, Math.random() < .5 ? 'rgba(214,120,84,.045)' : 'rgba(190,150,170,.04)'); s.addColorStop(1, 'rgba(120,40,40,0)'); q.fillStyle = s; q.fillRect(x - m, y - m, 2 * m, 2 * m); }
  for (let i = 0, n = w * h / 420; i < n; i++) { const [x, y] = punct(Math.random(), i % 3 ? .22 : .9); q.fillStyle = `rgba(255,${r(214, 246) | 0},${r(180, 235) | 0},${r(.12, .6)})`; const m = r(.4, 1.3); q.fillRect(x, y, m, m); }
};
const masura = () => {
  const k = Math.min(devicePixelRatio || 1, 2), w = cer.clientWidth, h = cer.clientHeight; if (w === W && h === H) return; W = w; H = h; F = 1;
  C.width = W * k; C.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); caleaLactee();
  const n = Math.min(620, Math.round(W * H / 1500)); while (stele.length < n) stele.push(naste({}, r(.08, 1))); stele.length = n;
};
const deseneaza = dt => {
  t += dt; px += (tx - px) * Math.min(1, dt * 2.5); py += (ty - py) * Math.min(1, dt * 2.5);
  cer.style.setProperty('--px', px.toFixed(3)); cer.style.setProperty('--py', py.toFixed(3));
  g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1;
  g.drawImage(cale, -W * .15 - px * 5 + Math.sin(t * .03) * W * .03, -H * .1 - py * 4);
  const cx = W / 2, cy = H * .36;
  for (const s of stele) {
    s.z -= dt * .016; if (s.z < .07) naste(s, 1);
    const d = 1 / s.z, x = cx + s.x * d * W * .62 - px * d * 7, y = cy + s.y * d * H * .8 - py * d * 6;
    if (x < -30 || x > W + 30 || y < -30 || y > H + 30) { naste(s, r(.6, 1)); s.t = t; continue; }
    const apare = Math.min(1, (1 - s.z) * 7 + (s.t === undefined ? 1 : 0), s.t === undefined ? 1 : (t - s.t) / 2), m = s.m * (2.6 + Math.min(d, 9) * 1.15);
    g.globalAlpha = Math.max(0, apare) * (.62 + .38 * Math.sin(t * s.v + s.f)) * Math.min(1, .45 + d * .12) * Math.max(0, Math.min(1, (H * .84 - y) / (H * .14))); g.drawImage(model[s.c], x - m, y - m, 2 * m, 2 * m);
    if (m > 13) { g.globalAlpha *= .5; g.fillStyle = '#fff3d6'; g.fillRect(x - m * 1.5, y - .4, m * 3, .8); g.fillRect(x - .4, y - m * 1.5, .8, m * 3); }
  }
  // Din când în când cade o stea
  if (!linistit && t > urmatoarea) { urmatoarea = t + r(3.5, 7); const d = Math.random() < .5 ? 1 : -1; cazatoare.push({ x: d > 0 ? r(0, W * .5) : r(W * .5, W), y: r(H * .1, H * .32), vx: d * r(300, 520), vy: r(120, 210), t: 0, d: r(.9, 1.4) }); }
  for (let i = cazatoare.length - 1; i >= 0; i--) { const c = cazatoare[i]; c.t += dt; if (c.t > c.d) { cazatoare.splice(i, 1); continue; }
    c.x += c.vx * dt; c.y += c.vy * dt; const a = Math.sin(Math.PI * c.t / c.d), X = c.x - c.vx * .28, Y = c.y - c.vy * .28, s = g.createLinearGradient(c.x, c.y, X, Y); s.addColorStop(0, 'rgba(255,246,220,.95)'); s.addColorStop(1, 'rgba(255,200,130,0)');
    g.globalAlpha = a; g.strokeStyle = s; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(X, Y); g.stroke(); g.drawImage(model[0], c.x - 9, c.y - 9, 18, 18); }
};
const pas = acum => { const dt = Math.min(.05, (acum - ultima) / 1000); ultima = acum; deseneaza(dt); cadru = sus && !document.hidden ? requestAnimationFrame(pas) : 0; };
const porneste = () => { if (linistit) { masura(); deseneaza(0); } else if (!cadru && sus && !document.hidden) { ultima = performance.now(); cadru = requestAnimationFrame(pas); } };
// Adâncimea răspunde la mouse și la derulare
if (!linistit) {
  addEventListener('pointermove', e => { if (sus && e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  addEventListener('scroll', () => { if (sus && matchMedia('(hover:none)').matches) { const b = cer.getBoundingClientRect(); ty = Math.max(-1, Math.min(1, -b.top / innerHeight)) * 1.6; } }, { passive: true });
}
new IntersectionObserver(([e]) => { sus = e.isIntersecting; if (sus) { masura(); porneste(); } }).observe(cer);
document.addEventListener('visibilitychange', porneste);
new ResizeObserver(() => { if (sus) { masura(); if (linistit) deseneaza(0); } }).observe(cer);
}
