const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const d = $('#d'), f = $('#f');
let step = 1;

$('#ar2').innerHTML = '서울 경기 인천 강원 대전 세종 충북 충남 대구 경북 부산 울산 경남 광주 전북 전남 제주 미정'.split(' ')
  .map(a => `<label><input class="vh" type="radio" name="area" value="${a}">${a}</label>`).join('');
const val = n => f.querySelector(`[name=${n}]:checked`)?.value || '';

function go(n) {
  step = n;
  $$('.st').forEach(e => e.hidden = +e.dataset.s !== n);
  $('#pg').value = Math.min(n, 3);
  $('#back').hidden = n === 1 || n === 4;
  if (n === 3) { $('#q1').textContent = val('situation'); $('#q2').textContent = val('area'); }
  $(`.st[data-s="${n}"] h2`).focus();
}
const next = () => {
  if (step === 1 && val('situation')) go(val('area') ? 3 : 2);
  else if (step === 2 && val('area')) go(3);
};

$$('[data-ask]').forEach(b => b.addEventListener('click', () => {
  if (step === 4) f.reset();
  const v = b.dataset.ask;
  if (v) f.querySelector(`[value="${v}"]`).checked = true;
  d.showModal();
  go(v ? 2 : 1);
}));
// 누르면 바로 다음 단계. 키보드 화살표로 훑을 때는 넘기지 않고 '다음' 단추를 보여 준다.
$$('.opt label, .area label').forEach(l => l.addEventListener('click', e => {
  if (e.target.tagName !== 'INPUT') setTimeout(next, 180);
}));
$$('.nxt').forEach(b => b.onclick = next);
$('#back').onclick = () => go(step - 1);
$('#cl').onclick = $('#fin').onclick = () => d.close();
d.addEventListener('click', e => { if (e.target === d) d.close(); });
$$('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));

const tl = $('#tl');
tl.addEventListener('input', () => {
  const n = tl.value.replace(/\D/g, '').slice(0, 11);
  tl.value = n.length < 4 ? n : n.length < 8 ? n.slice(0, 3) + '-' + n.slice(3) : n.slice(0, 3) + '-' + n.slice(3, 7) + '-' + n.slice(7);
});
const rules = [
  ['#nm', '#e1', e => e.value.trim() ? '' : '성함을 적어 주세요.'],
  ['#tl', '#e2', e => /^01\d-\d{4}-\d{4}$/.test(e.value) ? '' : '휴대폰 번호 11자리를 적어 주세요.'],
  ['#ag', '#e3', e => e.checked ? '' : '동의해 주셔야 연락드릴 수 있습니다.'],
];
const check = ([i, e, r]) => { const el = $(i), m = r(el); $(e).textContent = m; el.setAttribute('aria-invalid', !!m); return !m; };
rules.forEach(r => {
  const el = $(r[0]);
  if (el.type !== 'checkbox') el.addEventListener('blur', () => { if (el.value) check(r); });
  el.addEventListener('input', () => { if ($(r[1]).textContent && !r[2](el)) check(r); });
});
const tip = {
  '점포 있음': '통화 전에 점포 층수와 전용면적을 확인해 두시면 상담이 빨라집니다.',
  '자리 찾는 중': '통화 전에 원하는 동네 두세 곳을 정해 두시면 상담이 빨라집니다.',
  '업종 변경': '통화 전에 임대차 계약이 얼마나 남았는지 확인해 두시면 상담이 빨라집니다.',
};
f.addEventListener('submit', e => {
  e.preventDefault(); // 시안이라 실제로 보내지 않는다
  if (step !== 3) return;
  const bad = rules.filter(r => !check(r));
  if (bad.length) { $(bad[0][0]).focus(); return; }
  const s = val('situation');
  $('#r1').textContent = s; $('#r2').textContent = val('area'); $('#r3').textContent = tl.value;
  $('#nx').textContent = tip[s] || '';
  go(4);
});

const tabs = $$('[role=tab]');
const tab = (t, focus) => {
  tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
  if (focus) t.focus();
};
tabs.forEach((t, i) => {
  t.onclick = () => tab(t);
  t.onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) tab(tabs[(i + k + 3) % 3], true); };
});

const mb = $('.menu'), nv = $('#nav');
const menu = o => { nv.classList.toggle('on', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? '메뉴 닫기' : '메뉴 열기'); };
mb.onclick = () => menu(!nv.classList.contains('on'));
nv.onclick = () => menu(false);

// 시안이라 실제 전화 대신 안내만 보여 준다
const tel = document.querySelector('.bar .tel');
tel.addEventListener('click', e => { e.preventDefault(); let n = document.querySelector('.note'); if (!n) { n = document.createElement('p'); n.className = 'note'; n.setAttribute('role', 'status'); tel.parentElement.append(n); } n.textContent = '실제 사이트에서는 바로 전화가 걸립니다'; clearTimeout(n.t); n.t = setTimeout(() => { n.textContent = ''; }, 2600); });
