// 3D로 지은 매장을 세 가지로 보여 준다: 복도로 걸어 들어가기, 스크롤로 문 열기, 방 안 360도 둘러보기.
// 영상이나 WebGL을 못 쓰거나 움직임을 줄인 사람에게는 같은 장면의 사진이 그대로 남는다.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const film = (box, src, ready) => {
  const v = document.createElement('video'); Object.assign(v, { src, muted: true, playsInline: true, preload: 'auto' });
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  v.addEventListener('loadeddata', () => { box.append(v); ready(v); }, { once: true }); v.load(); return v;
};

// 첫 화면: 한 번 걸어 들어간 뒤 마지막 장면에서 멈춘다
if (!calm) film(document.querySelector('.hero .ph'), 'img/walk.mp4', v => v.play().catch(() => v.remove()));

// 방: 스크롤한 만큼 문이 열린다
const room = document.querySelector('.full'), stage = room.querySelector('.stage'), enter = room.querySelector('.enter'), out = room.querySelector('.out'), tip = room.querySelector('.tip');
const open = p => stage.classList.toggle('opened', p > .7);
if (calm) open(1); else {
  room.classList.add('scrub'); let v = null, raf = 0, now = 0;
  const want = () => clamp((parseFloat(getComputedStyle(stage).top) - room.getBoundingClientRect().top) / Math.max(1, room.offsetHeight - stage.offsetHeight), 0, 1);
  const step = () => { const w = want(), d = w - now; now = Math.abs(d) < .002 ? w : now + d * .22; open(now);
    if (v && !v.seeking && v.duration) { const t = now * (v.duration - .05); if (Math.abs(v.currentTime - t) > .012) v.currentTime = t; }
    raf = now === w && !(v && v.seeking) ? 0 : requestAnimationFrame(step); };
  const kick = () => { raf ||= requestAnimationFrame(step); };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); film(stage, matchMedia('(max-width:860px)').matches ? 'img/door_s.mp4' : 'img/door.mp4', x => { v = x; v.pause(); v.addEventListener('seeked', kick); kick(); }); } }, { rootMargin: '900px' }).observe(room);
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); kick();
}

// 360도: 방 한가운데에 서서 둘러본다
const F = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 r;uniform vec3 c;
void main(){vec2 p=v*vec2(r.x/r.y,1.)*tan(c.z*.5);vec3 d=normalize(vec3(p,-1.));float s=sin(c.y),k=cos(c.y);d=vec3(d.x,d.y*k-d.z*s,d.y*s+d.z*k);
float a=atan(d.x,-d.z)+c.x;gl_FragColor=texture2D(t,vec2(fract(a/6.2831853+.5),.5-asin(clamp(d.y,-1.,1.))/3.1415927));}`;
const V = 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}';
let look = null;
async function build() {
  const c = document.createElement('canvas'), g = c.getContext('webgl', { preserveDrawingBuffer: true }); if (!g) return null;
  const im = new Image(); im.src = 'img/pano.jpg'; await im.decode();
  const sh = (k, s) => { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); return x; }, P = g.createProgram();
  g.attachShader(P, sh(g.VERTEX_SHADER, V)); g.attachShader(P, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) return null; g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  let src = im; const max = g.getParameter(g.MAX_TEXTURE_SIZE); if (im.naturalWidth > max) { src = document.createElement('canvas'); src.width = max; src.height = max / 2; src.getContext('2d').drawImage(im, 0, 0, max, max / 2); }
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, src);
  for (const [k, w] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, w);
  const ur = g.getUniformLocation(P, 'r'), uc = g.getUniformLocation(P, 'c'); let yaw = -.12, pit = -.1, ty = yaw, tp = pit, raf = 0, last = 0, idle = !calm, on = false, drag = null;
  const draw = () => { const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio, 2); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); g.viewport(0, 0, c.width, c.height); }
    g.uniform2f(ur, w, h); g.uniform3f(uc, yaw, pit, w > h ? 1.4 : 1.5); g.drawArrays(g.TRIANGLES, 0, 3); };
  const tick = n => { if (!on) return; const dt = Math.min((n - last) / 1000, .05), k = 1 - Math.exp(-dt * 9); last = n; if (idle) ty -= dt * .07; yaw += (ty - yaw) * k; pit += (tp - pit) * k; draw(); raf = requestAnimationFrame(tick); };
  const stop = () => { idle = false; tip.classList.add('gone'); };
  c.tabIndex = 0; c.setAttribute('role', 'img'); c.setAttribute('aria-label', '방 안 360도 화면. 끌거나 좌우 화살표로 둘러봅니다.');
  c.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); stop(); });
  c.addEventListener('pointermove', e => { if (!drag) return; const k = 1.35 / c.clientHeight; ty -= (e.clientX - drag[0]) * k; tp = clamp(tp + (e.clientY - drag[1]) * k * (e.pointerType === 'touch' ? 0 : 1), -.75, .6); drag = [e.clientX, e.clientY]; });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { drag = null; });
  c.addEventListener('keydown', e => { const m = { ArrowLeft: [-.3, 0], ArrowRight: [.3, 0], ArrowUp: [0, .15], ArrowDown: [0, -.15] }[e.key]; if (m) { e.preventDefault(); stop(); ty += m[0]; tp = clamp(tp + m[1], -.75, .6); } });
  return { c, go: s => { on = s && !document.hidden; cancelAnimationFrame(raf); if (on) { last = performance.now(); raf = requestAnimationFrame(tick); } }, at: (y, p) => { idle = false; ty = yaw = y; tp = pit = p; draw(); } };
}
const inside = async s => {
  if (s) { enter.disabled = true; look ||= await build().catch(() => null); enter.disabled = false; if (!look) { enter.hidden = true; return; } stage.append(look.c); }
  stage.classList.toggle('in', s); look?.go(s); if (s) { const head = document.querySelector('header').offsetHeight; scrollTo({ top: room.getBoundingClientRect().bottom + scrollY - stage.offsetHeight - head, behavior: 'instant' }); look.c.focus({ preventScroll: true }); } else { look?.c.remove(); enter.focus({ preventScroll: true }); }
};
enter.addEventListener('click', () => inside(true)); out.addEventListener('click', () => inside(false));
room.addEventListener('keydown', e => { if (e.key === 'Escape' && look) inside(false); });
new IntersectionObserver(e => look && stage.classList.contains('in') && look.go(e[0].isIntersecting)).observe(stage);
document.addEventListener('visibilitychange', () => look && stage.classList.contains('in') && look.go(true));
window.__look = (y, p) => look?.at(y, p);
