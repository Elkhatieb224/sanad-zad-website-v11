{
const { $, $$, S, L, t, esc, svc, name, cap, ico, still } = PS;
const root = document.documentElement, stk = $('#stk'), ride = $('#ride'), th = $('#th'), hs = $('#hs'), pj = $('#pj'), rms = $('#rms'), small = matchMedia('(max-width:900px)');
const W0 = id => WORK.find(w => w[0] === id), WW = WIN.map(W0), CSSU = p => `--c:${p.c};--u:url(${p.face})`;
/* الأدوار من فوق لتحت: [الرمز، الصورة، عربي، إنجليزي، سطر، سطر]. الكلام من اللوحة */
const FL = [['5', 'design'], ['4', 'code'], ['3', 'studio'], ['2', 'tv'], ['1', 'gallery'], ['G', 'lobby']].map((f, i) => [...f, ...SZ.floors[i].n, ...SZ.floors[i].d]);
/* مين بيستقبل الزائر في الدور الأرضي، وصور التليفزيونات */
const HOST = (CREW[5].find(c => c[0] === 'tarek') || CREW[5][0] || ['sanad'])[0], TVS = OW.map((o, i) => i).filter(i => OW[i].tv && OW[i].loop).slice(0, 5);
const ZO = [[1.04, 672, 640], [1.04, 672, 640], [1.04, 672, 640], [1.04, 672, 640], [1.05, 672, 660], [1.05, 672, 650]], SLAB = 84;
const pic = p => `<img src="${p.img}" alt="">`;
const per = id => id === 'sanad' ? SANAD : TEAM.find(p => p.id === id) || SANAD;
/* مواقف السكرول: 0 الشارع، 1 و2 و3 الواجهة والسطح، 4 المبنى مفتوح، ومن 5 الأدوار */
let hq = null, gl = true, F0 = 5; const NR = FL.length, SR = ['design', 'code', 'studio', 'tv', 'gallery', 'lobby'];
const STOPS = () => F0 + NR - 1, TX = SCR.tv;
const box = (r, c = '') => `style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px${c}"`;
const mq = a => `<div class="mq">${[...a, ...a].map(x => `<img src="img/${x}.webp" alt="">`).join('')}</div>`;
const code = () => `<div class="cod">${Array.from({ length: 15 }, (_, i) => `<i style="--w:${20 + (i * 37) % 48}%;--m:${(i % 4) * 9}%;--d:${i * .16}s;--c:${['#5CB6FF', '#C03EFC', '#53AAFD', '#8C90D8'][i % 4]}"></i>`).join('')}</div>`;
/* صورة على سطح مايل: 4 نقط من الصورة */
function quad(w, h, p) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, k = (dx1 * sy - sx * dy1) / D;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3; return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`;
}
const IN = {
  lobby: () => `<div class="wal up"><canvas id="spin" width="360" height="360" role="img" aria-label="${t('سند، شعار سند زاد', 'Sanad, the Sanad Zad logo')}"></canvas><img src="img/word${t('', '-en')}.svg" alt="Sanad Zad"></div>`,
  design: () => `<div class="sc src" ${box(SCR.design)}>${mq(['post/c-lineup', 'post/w-foshar', 'post/gf-1', 'post/p-id', 'post/c-yaris', 'post/p-invoice'])}</div><div class="sc pos" style="left:0;top:0;width:240px;height:320px;transform-origin:0 0;transform:${quad(240, 320, SCR.poster)}"><img src="img/${POSTERS[0]}.webp" data-p="${POSTERS[0]}" alt=""></div>`,
  code: () => `<div class="sc" ${box(SCR.code[0])}>${code()}</div><div class="sc src" ${box(SCR.code[1])}><img src="img/app/gf-dash.webp" alt=""></div><div class="sc" ${box(SCR.code[2])}>${mq(['app/z-home', 'app/mz-home', 'app/sf-home', 'app/ur-home', 'app/hm-home'])}</div><b class="led"></b>`,
  studio: () => `<div class="sc src" ${box(SCR.studio, ';opacity:.96;border-radius:0')}><video src="img/vid/maaddy-l.mp4" muted loop playsinline></video></div><div class="sc" style="left:0;top:0;width:320px;height:340px;transform-origin:0 0;transform:${quad(320, 340, SCR.mon)}"><video src="img/vid/maaddy-l.mp4" muted loop playsinline></video><b class="rec">REC</b></div>`,
  gallery: () => Object.entries(HANDS).map(([k, p]) => `<i class="fr5 pm" data-f5="${k}" style="left:${p[0] - 30}px;top:${p[1] - 46}px;--c:${per(k).c}"></i>`).join(''),
  tv: () => TVS.map((i, k) => `<button type="button" class="sc" data-o="${i}" ${box(TX[k], ';border-radius:9px')} aria-label="${OWN[i][1 + L()]}"><video src="${OW[i].loop}" muted loop playsinline></video></button>`).join(''),
};
const list = i => GROUPS[i].items.map(s => `<button type="button" data-s="${s[0]}">${ico(s[0])}<span>${s[1 + L()]}</span></button>`).join('');
const DK = [
  () => `<div class="sv2">${list(0)}</div>`, () => `<div class="sv2"><button type="button" class="jr" data-jr>${ico('digital')}<span>${t('المشروع بيمشي إزاي', 'How a project moves')}</span></button>${list(1)}</div>`, () => `<div class="sv2">${list(2)}</div>`,
  () => `<div class="lo2">${OWN.map((o, i) => `<button type="button" data-o="${i}">${OW[i].logo ? `<img src="${OW[i].logo}" alt="${o[1 + L()]}" loading="lazy">` : `<b>${o[1 + L()]}</b>`}</button>`).join('')}</div>`,
  () => `<div class="rly"><button type="button" class="bt" data-relay>${t('سلّم فكرتك للفريق', 'Hand over your idea')}</button><ol>${CREW[4].slice().reverse().map(c => `<li data-st="${c[0]}"><i style="${CSSU(per(c[0]))}"></i><span>${per(c[0]).f[L()]}<small>${per(c[0]).t[L()]}</small></span></li>`).join('')}</ol></div>`,
  () => `<div class="qk cnt"><button type="button" class="bell" data-bell aria-label="${t('رن الجرس', 'Ring the bell')}"><svg viewBox="0 0 80 58" aria-hidden="true"><path d="M8 44a32 32 0 0 1 64 0z" fill="#8A5CFB"/><path d="M18 42a22 22 0 0 1 14-19" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/><rect x="35" y="2" width="10" height="11" rx="4" fill="#C03EFC"/><rect x="3" y="45" width="74" height="10" rx="5" fill="#53AAFD"/></svg></button><p>${t('شغلك إيه؟', 'What do you run?')}</p>${QUICK.map((q, i) => `<button type="button" data-qk="${i}">${q[L()]}</button>`).join('')}</div>`,
];

/* ---------- بناء ---------- */
let act = -1, on = null, oy = 0, q = 0, stage = -1, foc = -1;
function build() {
  const l = L(); shut(true); unfocus();
  rms.innerHTML = FL.map((f, i) => `<div class="rm" data-i="${i}" id="f${i}"><div class="pwin"><div class="pl"><div class="zo" style="--z:${ZO[i][0]};transform-origin:${ZO[i][1]}px ${ZO[i][2]}px"><img class="bg" src="img/room/${f[1]}.webp" alt="" ${i ? 'loading="lazy"' : ''}>${IN[f[1]]()}${folk(i)}</div></div></div>${crew(i)}<div class="sg"><b>${f[0]}</b><h2>${f[2 + l]}</h2><p>${f[4 + l]}</p></div><div class="dk">${DK[i]()}</div></div>`).join('');
  $('#lift').innerHTML = `<button type="button" data-q="3" aria-label="${t('السطح', 'The roof')}">R</button>` + FL.map((f, i) => `<button type="button" data-q="${5 + i}" aria-label="${t('دور', 'Floor')} ${f[2 + l]}">${f[0]}</button>`).join('');
  $('#fls').innerHTML = FL.map((f, i) => `<li><button type="button" data-q="${5 + i}" data-r="${5 - i}"><i>${f[0]}</i>${f[2 + l]}</button></li>`).join('');
  $('#stp').innerHTML = STEPS.map((s, i) => `<li style="--i:${i}">${ico(s[0], 'lt')}<small>${[FL[5], FL[5], FL[0], FL[1], [0, 0, 'السطح', 'The roof']][i][2 + l]}</small><h3>${s[1 + l]}</h3><p>${s[3 + l]}</p></li>`).join('');
  hs.innerHTML = WW.map((w, i) => `<button type="button" class="wn" data-w="${i}" dir="${l ? 'ltr' : 'rtl'}"><b>${w[1 + l]}<span class="sr">، ${w[3 + l]}</span></b></button>`).join('') + FL.map((f, i) => `<button type="button" class="fl" data-q="${5 + i}" data-r="${5 - i}"><b>${f[2 + l]}</b></button>`).join('') + `<button type="button" class="rkb" aria-label="${t('نادي على سند', 'Call Sanad')}"></button>`;
  hb = $$('.wn', hs); fb = $$('.fl', hs); rb = $('.rkb', hs); capt = -1; act = -1; stage = -1; fit(); move(); marks();
  const n = $('#ng ul'); if (n) n.innerHTML = WW.map(w => `<li><button type="button" data-work="${w[0]}"><img src="${PJ[w[0]].win}" alt="" loading="lazy">${w[1 + l]}</button></li>`).join('');
}
let hb = [], fb = [], rb, capt = -1;
/* الفريق جوّه الأدوار: مجسم بنفسجي، ومكان الموس بيكشف الشخص الحقيقي تحته */
const crew = () => `<div class="crew"><div class="orb" aria-hidden="true">${ico('consult')}</div><div class="sy" hidden aria-live="polite"></div></div>`;
/* سند جوّه كل دور: طبقة لوحده فوق الصورة، وضعين (واقف، ورد فعل) */
const snd = i => { const s = SND[i]; return `<div class="cw snd" data-cw="sanad" style="left:${s.box[0]}px;top:${s.box[1]}px;width:${s.box[2]}px;height:${s.box[3]}px;--c1:${SANAD.c}"><b class="shd"></b><span class="sn2"><img class="sa" src="img/snd/${s.im}-a.webp" alt="" style="--w:${s.a[0]}%;--x:${s.a[1]}%"><img class="sb" src="img/snd/${s.im}-b.webp" alt="" loading="lazy" style="--w:${s.b[0]}%;--x:${s.b[1]}%"></span><button type="button" data-sn aria-label="${t('كلّم سند', 'Talk to Sanad')}"></button></div>` };
const folk = i => CREW[i].map((c, k) => { const p = per(c[0]), ov = c[7], g = !ov ? `background-image:url(img/room/${FL[i][1]}.webp);background-position:${-(c[1] - c[3] * .14)}px ${-(c[2] - c[4] * .07)}px` : ''; return `<div class="cw${ov ? ' ovp' : ''}" data-cw="${c[0]}" style="left:${c[1]}px;top:${c[2]}px;width:${c[3]}px;height:${c[4]}px;--c1:${p.c}">${ov ? `<b class="shd"></b><img src="${ov}" alt="" loading="lazy">` : `<i style="${g}"></i>`}<button type="button" aria-label="${p.n[L()]}، ${p.t[L()]}"></button></div>` }).join('') + snd(i);
let who1 = '', st0, greet; const room = () => act >= 0 ? $$('.rm')[act] : null, line = (i, id) => CREW[i].find(c => c[0] === id);
function hush(r = room()) { clearTimeout(st0); who1 = ''; if (!r) return; r.classList.remove('foc'); $$('.cw.on', r).forEach(x => x.classList.remove('on')); $$('.fr5.on', r).forEach(x => x.classList.remove('on')); const y = $('.sy', r); y && (y.hidden = true) }
const later = (ms = 420) => { clearTimeout(st0); st0 = setTimeout(hush, ms) };
/* full: كارت فيه الاسم وأيقونات التواصل. من غيره: جملة بس */
function say(id, text, full, keep) {
  const r = room(); if (!r) return; const w = $(`.cw[data-cw="${id}"]`, r); if (!w) return id === 'sanad' ? 0 : say('sanad', text, false, keep); clearTimeout(st0); clearTimeout(greet); const p = per(id), l = L(), y = $('.sy', r);
  if (who1 === id && full && !y.hidden && y.classList.contains('full')) return; who1 = id;
  $$('.cw', r).forEach(x => x.classList.toggle('on', x === w)); if (act === 4) $$('.fr5', r).forEach(x => x.classList.toggle('on', x.dataset.f5 === id));
  y.className = 'sy' + (full ? ' full' : '') + (id === 'sanad' ? ' sny' : ''); r.classList.toggle('foc', id !== 'sanad'); follow(act, w); y.style.setProperty('--c1', p.c); y.innerHTML = `<b>${p.n[l]}</b>${full ? `<small>${p.t[l]}</small><div class="rw">${socs(p)}<button type="button" class="tx" data-p="${id}">${t('اعرفه', 'About')}</button></div>` : `<p>${text}</p>`}`; y.hidden = false; place(r, w, y); if (keep) later(keep);
}
function place(r, w, y) {
  const R0 = $('.crew', r).getBoundingClientRect(), a = w.getBoundingClientRect(), yw = y.offsetWidth, yh = y.offsetHeight, cx = a.left + a.width / 2 - R0.left, top = a.top - R0.top, m = small.matches, S1 = $('.sg', r).getBoundingClientRect(), D1 = $('.dk>div', r).getBoundingClientRect(), up = m ? 58 : 78, ed = m ? 8 : 84;
  const hit = (x, z) => (!m && x < S1.right - R0.left + 10 && x + yw > S1.left - R0.left - 10 && z < S1.bottom - R0.top + 8 && z + yh > S1.top - R0.top) || z < up;
  let x = Math.max(ed, Math.min(R0.width - yw - ed, cx - yw / 2)), z = top - yh - 12, d = 'd';
  if (!m || hit(x, z) || (act === 5 && !$('.rc', y))) { const x0 = x, z0 = z, lf = cx < R0.width / 2; x = lf ? cx + a.width / 2 + 12 : cx - a.width / 2 - 12 - yw; z = Math.max(up, top + a.height * .06); d = lf ? 'l' : 'r';
    if (!m) {   // الكارت بيختار المكان اللي ميغطّيش وش حد
      const hd = $$('.cw', r).map(o => { const b = o.getBoundingClientRect(); return [b.left - R0.left, b.top - R0.top, b.width, b.height * (o.classList.contains('snd') ? .5 : .34), o === w] }), rt = Math.min(cx + a.width / 2 + 12, R0.width - yw - (L() ? ed : 10)), z2 = Math.max(up, top - yh - 12);
      const bad = (x, z) => hd.reduce((s, h) => s + Math.max(0, Math.min(x + yw, h[0] + h[2]) - Math.max(x, h[0])) * Math.max(0, Math.min(z + yh, h[1] + h[3]) - Math.max(z, h[1])), 0);
      const C = [...(act === 5 && !$('.rc', y) ? [] : [[x0, z0, 'd'], [cx - yw + 34, z0, 'd'], [cx - 34, z0, 'd']]), [x, z, d], [cx - a.width / 2 - 12 - yw, z, 'r'], [rt, z, 'l'], [S1.left - R0.left - yw - 14, z2, ''], [S1.right - R0.left + 14, z2, '']].filter(c => c[0] >= (L() ? 8 : ed) && c[0] + yw <= R0.width - (L() ? ed : 8) && !hit(c[0], c[1])).map((c, i) => [...c, bad(c[0], c[1]) + i * 300 + (c[2] ? 0 : 900 + Math.abs(c[0] + yw / 2 - cx) * 8)]).sort((p, q) => p[3] - q[3]);
      if (C[0]) [x, z, d] = C[0];
    } if (x < 8 || x + yw > R0.width - 8) { x = Math.max(8, Math.min(R0.width - yw - 8, cx - yw / 2)); z = up; d = '' } }
  if ($('.rc', y)) { z = Math.max(up, Math.min(z, (m ? R0.height : D1.top - R0.top) - yh - 14)); if (m) { x = 8; d = '' } }
  y.dataset.d = d; y.style.left = x + 'px'; y.style.top = z + 'px'; y.style.setProperty('--ax', Math.max(20, Math.min(yw - 20, cx - x)) + 'px');
}
/* تحية لما الأسانسير يقف */
const met = {}; function hello() { clearTimeout(greet); hush(); if (act < 0 || met[act + S.lang]) return; const a = act; greet = setTimeout(() => { if (act !== a || on || !inv) return; met[a + S.lang] = 1; say('sanad', SND[a].hi[L()], false, 5200) }, 900) }
/* دوس على سند: جملة، وحركة في الأوضة، وحد من الفريق بيرد عليه */
let sq1 = 0; const nap = ms => new Promise(f => setTimeout(f, ms));
async function sanad() {
  const i = act, r = room(), s = SND[i], w = $('.snd', r), n = ++sq1, l = L(), same = () => n === sq1 && act === i && !on; if (!w) return; clearTimeout(greet);
  $$('.snd.hit').forEach(x => x.classList.remove('hit')); void w.offsetWidth; w.classList.add('hit'); r.classList.add('met');
  if (i === 5) return say('sanad', `${s.say[l]}</p><div class="go5">${FL.slice(0, 5).map((f, k) => `<button type="button" data-q="${5 + k}"><b>${f[0]}</b>${f[2 + l]}</button>`).join('')}</div><p>`);
  say('sanad', s.say[l]); FXR[i] && FXR[i](r);
  if (i === 4) { await nap(still ? 900 : 1500); if (!same()) return; w.classList.remove('hit'); return relay() }
  await nap(2500); if (!same()) return; if (s.re) { say(s.re[0], s.re[1 + l]); await nap(2700) } if (!same()) return; w.classList.remove('hit'); hush();
}
const FXR = {
  0: r => { const m = $('.mq', r); if (m && !still) m.animate([{ filter: 'brightness(2.4)' }, { filter: 'none' }], { duration: 700 }); const p = $('.pos img', r); if (p) { const a = POSTERS, k = (a.indexOf(p.dataset.p) + 1) % a.length; p.dataset.p = a[k]; if (!still) p.animate([{ transform: 'rotateY(90deg)' }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }); p.src = `img/${a[k]}.webp` } },
  1: r => { r.classList.remove('boot'); void r.offsetWidth; r.classList.add('boot'); setTimeout(() => r.classList.remove('boot'), 2600) },
  2: r => { r.classList.remove('clap'); void r.offsetWidth; r.classList.add('clap'); $$('video', r).forEach(v => { v.currentTime = 0; v.play().catch(() => 0) }); setTimeout(() => r.classList.remove('clap'), 5200) },
  3: r => { const v = $$('.sc video', r), u = v.map(x => x.getAttribute('src')), o = v.map(x => x.parentNode.dataset.o), lb = v.map(x => x.parentNode.getAttribute('aria-label')); v.forEach((x, k) => { const j = (k + 1) % v.length; x.src = u[j]; x.parentNode.dataset.o = o[j]; x.parentNode.setAttribute('aria-label', lb[j]); x.play().catch(() => 0) }); r.classList.remove('zap'); void r.offsetWidth; r.classList.add('zap'); setTimeout(() => r.classList.remove('zap'), 700) },
};
/* دور الفريق: الفكرة بتلف من إيد لإيد */
let run = 0;
async function relay() {
  const r = $$('.rm')[4], o = $('.orb', r), n = ++run, C = CREW[4].slice().reverse(), wait = ms => new Promise(f => setTimeout(f, ms)), at = id => { const a = $(`.fr5[data-f5="${id}"]`, r).getBoundingClientRect(), R0 = $('.crew', r).getBoundingClientRect(); return [a.left + a.width / 2 - R0.left, a.top - R0.top + a.height * .5] };
  $$('.rly li,.fr5', r).forEach(x => x.classList.remove('ok', 'on')); r.classList.remove('won'); r.classList.add('run'); let p = null;
  for (const c of C) {
    if (n !== run || act !== 4) return r.classList.remove('run'); const q = at(c[0]), tr = (a, k = 1) => `translate(${a[0]}px,${a[1]}px) scale(${k})`;
    if (p && !still) await o.animate([{ transform: tr(p) }, { transform: tr([(p[0] + q[0]) / 2, Math.min(p[1], q[1]) - o.parentNode.clientHeight * .3], 1.35), easing: 'ease-in' }, { transform: tr(q) }], { duration: 780, easing: 'ease-out' }).finished.catch(() => 0);
    if (n !== run || act !== 4) return r.classList.remove('run'); o.style.transform = tr(q); p = q; say(c[0], c[5 + L()]); $(`.fr5[data-f5="${c[0]}"]`, r).classList.add('ok'); $(`.rly [data-st="${c[0]}"]`, r).classList.add('ok'); await wait(still ? 900 : 1500);
  }
  if (n !== run) return; { const w = $('.snd', r), R0 = $('.crew', r).getBoundingClientRect(), a = w.getBoundingClientRect(), z = [a.left + a.width / 2 - R0.left, a.top - R0.top + a.height * .5], tr = (a, k = 1) => `translate(${a[0]}px,${a[1]}px) scale(${k})`; if (p && !still) await o.animate([{ transform: tr(p) }, { transform: tr([(p[0] + z[0]) / 2, Math.min(p[1], z[1]) - o.parentNode.clientHeight * .3], 1.35), easing: 'ease-in' }, { transform: tr(z, .5) }], { duration: 780, easing: 'ease-out' }).finished.catch(() => 0); if (n !== run || act !== 4) return r.classList.remove('run'); w.classList.add('hit'); say('sanad', SND[4].end[L()]); setTimeout(() => w.classList.remove('hit'), 5200) }
  r.classList.remove('run'); r.classList.add('won'); const b = $('[data-relay]', r); b.textContent = t('ابدأ مشروعك دلوقتي', 'Start your project now'); b.dataset.relay = 'go'; setTimeout(() => { if (r.classList.contains('won')) { r.classList.remove('won'); hush(r) } }, 5600);
}
/* الحبل تحت الشباك: بيتعلّق عليه الشعار والدولة واللينكات، وبيتهز مع الموس */
const tip = $('#tip'); let tw = -1, t1, t2, sv = 0, sq = 0;
function tipOn(i) { clearTimeout(t2); if (tw === i) return; clearTimeout(t1); t1 = setTimeout(() => { tw = i; tip.innerHTML = PS.rope(WW[i][0], i); tip.hidden = false; tipAt() }, tw < 0 ? 150 : 70) }
function tipOff(ms = 320) { clearTimeout(t1); clearTimeout(t2); t2 = setTimeout(() => { tw = -1; tip.hidden = true }, ms) }
function tipAt() { if (tw < 0 || !hq) return; hq.rect(tw, R); const W = stk.clientWidth, w = R[2] * 1.3, g = tip.querySelector('.tgs'), k = Math.min(.86, (w - 6) / g.offsetWidth); g.style.zoom = k.toFixed(3); const h = tip.offsetHeight, x = Math.max(6, Math.min(W - w - 6, R[0] + R[2] / 2 - w / 2)), y = Math.min(stk.clientHeight - h - 8, R[1] + R[3] * 1.13); tip.style.width = w.toFixed(1) + 'px'; tip.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)` }
tip.addEventListener('pointermove', e => { if (still) return; sv = Math.max(-9, Math.min(9, sv * .6 + e.movementX * .55)); tip.style.setProperty('--v', sv.toFixed(1) + 'deg'); clearTimeout(sq); sq = setTimeout(() => { sv = 0; tip.style.setProperty('--v', '0deg') }, 90) });
function caption(k) {                                               // لوحة الشبابيك جنب الواجهة
  if (capt === k) return; capt = k; const a = k === 1 ? [0, 6] : k === 2 ? [6, 12] : [12, 15], l = L();
  $('#p1').innerHTML = (k < 3 ? `<h2>${t('كل شباك وراه مشروع', 'A project behind every window')}</h2><p class="ld">${small.matches ? t('دوس على أي شباك تدخله.', 'Press any window to go in.') : t('قرّب على أي شباك، ودوس تدخله.', 'Move over a window, then press to go in.')}</p>` : `<h2>${t('وصلنا السطح', 'We reached the roof')}</h2><p class="ld">${t('سند واقف هنا، بيبص على المشاريع الكبيرة اللي جاية. نادي عليه.', 'Sanad stands up here, watching for the next big project. Give him a call.')}</p><div class="rf">${list(3)}</div>`) + `<ol>${WW.slice(...a).map((w, i) => `<li><button type="button" data-w="${a[0] + i}"><b>${w[1 + l]}</b><span>${w[3 + l]}</span></button></li>`).join('')}</ol>${BE_ALL ? `<a class="tx beall" href="${esc(BE_ALL)}" target="_blank" rel="noopener">${t('معرض الأعمال كله على بيهانس', 'The whole portfolio on Behance')}</a>` : ''}`;
}
let FT = [0, 0, 0, 0, 1]; const PAN = PAN0.slice();
function aim(p, i) { const [W, H, m, h, k] = FT, y = m ? Math.min(0, h - 756 * k) * .7 : H - SLAB - 756 * k, x = m ? Math.max(W - 1344 * k, Math.min(0, W / 2 - PAN[i] * k)) : (W - 1344 * k) / 2; p.style.transform = `translate(${x}px,${y}px) scale(${k})` }
function follow(i, w) { if (!FT[2] || i < 0) return; const p = $$('.pl')[i], c = w.offsetLeft + w.offsetWidth / 2; if (Math.abs(c - PAN[i]) < 40) return; PAN[i] = c; p.classList.add('glide'); aim(p, i); const y = $('.sy', room()); setTimeout(() => { if (act === i && !y.hidden && w.classList.contains('on')) place(room(), w, y) }, 520) }
{ let g = null; rms.addEventListener('touchstart', e => { const p = e.target.closest('.pwin'); g = p && FT[2] && act >= 0 ? [e.touches[0].clientX, e.touches[0].clientY, PAN[act], 0] : null }, { passive: true });
  rms.addEventListener('touchmove', e => { if (!g) return; const dx = e.touches[0].clientX - g[0], dy = e.touches[0].clientY - g[1]; if (!g[3]) { if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) return void (g = null); if (Math.abs(dx) < 9) return; g[3] = 1; hush() } const p = $$('.pl')[act], hw = FT[0] / 2 / FT[4]; PAN[act] = Math.max(hw, Math.min(1344 - hw, g[2] - dx / FT[4])); p.classList.remove('glide'); aim(p, act) }, { passive: true }) }
function fit() {
  const W = stk.clientWidth, H = stk.clientHeight, m = small.matches, h = m ? H * .45 : H, k = m ? Math.max(h / 756, W / 900) : Math.max(W / 1344, (H - SLAB) / 756);
  FT = [W, H, m, h, k]; $$('.pl').forEach((p, i) => aim(p, i));
  hq && hq.size(W, H, L() ? -1 : 1);
}
const top0 = () => ride.getBoundingClientRect().top + scrollY, span = () => ride.offsetHeight - innerHeight;
const ease = x => { const a = .22; if (x < a) return 0; if (x > 1 - a) return 1; x = (x - a) / (1 - 2 * a); return x * x * (3 - 2 * x) };
function move() {
  q = Math.max(0, Math.min(STOPS(), (scrollY - top0()) / span() * STOPS())); const e = q - F0 + 5;             // e: نفس الترقيم حتى من غير مجسم
  if (hq) { hq.to(Math.min(q, 5)); if (q < 3.6) hq.lift([0, 1.4, 3.4, 5.6][Math.round(Math.min(3, q))]) }
  const k = gl ? (q < .5 ? 0 : q < 1.5 ? 1 : q < 2.5 ? 2 : q < 3.42 ? 3 : q < 4.5 ? 4 : 5) : q < .5 ? 0 : 5;
  if (k !== stage) { stage = k; stk.dataset.k = k; $('#p0').classList.toggle('on', k === 0); if (k > 0 && k < 4) caption(k); $('#p1').classList.toggle('on', k > 0 && k < 4); $('#p4').classList.toggle('on', k === 4); hs.classList.toggle('nm2', k > 0 && k < 4); $('#scrim').style.opacity = k < 5 ? 1 : 0; hq && (hq.hover(-1), hq.film(-1)); $$('.pn').forEach(p => p.inert = !p.classList.contains('on')) }
  const o = Math.max(0, Math.min(1, (e - 4.86) / .13)); rms.style.opacity = o; rms.style.visibility = o ? 'visible' : 'hidden'; rms.style.pointerEvents = o > .9 ? '' : 'none'; $('#lift').style.opacity = e > .55 ? 1 : 0; $('#lift').style.visibility = e > .55 ? '' : 'hidden';
  const z = Math.max(0, e - 5), f = Math.floor(z), p = f + ease(z - f);
  $$('.rm').forEach((r, i) => { const d = i - p; r.style.transform = `translateY(${d * 100}%)`; r.style.visibility = Math.abs(d) < 1 && o ? '' : 'hidden'; r.inert = Math.abs(d) > .5 || o < .9; r.classList.toggle('rest', Math.abs(d) < .03 && e > 4.99) });
  const a = o > .5 ? Math.round(p) : -1; if (a !== act || a < 0) { act = a; const c = a >= 0 ? 5 + a : k === 3 ? 3 : -1; $$('#lift button').forEach(b => b.setAttribute('aria-current', +b.dataset.q === c)); play(); if (a >= 0) { warm(a); hello() } else hush() } if (e > 3.2 && !got[0]) warm(0);
  if ((on || foc >= 0) && Math.abs(scrollY - oy) > 90) { shut(); unfocus() }
  live();
}
const got = {}; function warm(i) { [i, i + 1, i - 1].forEach(k => { if (got[k] || !FL[k]) return; got[k] = 1; const r = $$('.rm')[k]; $$('img[loading=lazy]', r).forEach(x => x.loading = 'eager'); [`room/${FL[k][1]}`, `snd/${SND[k].im}-b`].forEach(s => { new Image().src = `img/${s}.webp` }) }) }
let inv = false; const play = () => $$('.rm video').forEach(v => { const y = inv && !still && +v.closest('.rm').dataset.i === act; y ? v.play().catch(() => 0) : v.pause() });
const live = () => hq && hq.live(inv && q < 5.02 && !document.body.classList.contains('ab'));
new IntersectionObserver(e => { inv = e[0].isIntersecting; play(); live() }).observe(ride);
const go = n => !gl && n > 0 && n < 4 ? $('#ng').scrollIntoView() : scrollTo({ top: top0() + Math.max(0, n > 4 ? n - 5 + F0 : gl ? n : n ? F0 : 0) / STOPS() * span() + 1, behavior: still ? 'auto' : 'smooth' });
addEventListener('scroll', move, { passive: true }); addEventListener('resize', () => { fit(); move() }); small.addEventListener('change', () => { capt = -1; stage = -1; move() });

/* ---------- المجسم ---------- */
const R = [0, 0, 0, 0], put = (b, y) => { if (y) { b.style.transform = `translate(${R[0].toFixed(1)}px,${R[1].toFixed(1)}px)`; b.style.width = R[2].toFixed(1) + 'px'; b.style.height = R[3].toFixed(1) + 'px'; b.style.visibility = '' } else b.style.visibility = 'hidden' };
function spots() {
  tipAt(); if (tw >= 0 && (q > 3.3 || foc >= 0)) tipOff(0);
  const H = stk.clientHeight, y = q < 3.2 && foc < 0, lim = small.matches ? H * (stage === 3 ? .66 : stage ? .84 : 1) : H; hb.forEach((b, i) => { if (y) hq.rect(i, R); put(b, y && R[1] > (small.matches && stage ? 104 : 40) && R[1] + R[3] * (lim < H ? 1 : .6) < lim && R[2] > 26) });
  const o = q > 3.8 && q < 4.35; fb.forEach((b, i) => { if (o) { const f = 5 - i, a = hq.at(-3.1, f * 3.2 + .1, -.3), c = hq.at(3.1, f * 3.2 + 3.1, -.3); R[0] = a[0]; R[1] = c[1]; R[2] = c[0] - a[0]; R[3] = a[1] - c[1] } put(b, o) });
  const r = foc < 0 && (q < 4.4); if (r) { const a = hq.at(-.7, 19.9, -.6), c = hq.at(.9, 22.6, -.6); R[0] = a[0]; R[1] = c[1]; R[2] = c[0] - a[0]; R[3] = a[1] - c[1] } put(rb, r && R[1] > 30 && R[3] > 20);
}
async function start3d() {
  try {
    const c = document.createElement('canvas'); if (!(c.getContext('webgl2'))) throw 0;
    hq = await HQ3D.make($('#c3'), { works: WIN.map(id => ({ id, img: PJ[id].win, film: PJ[id].film })), rooms: SR.slice().reverse(), small: small.matches || (navigator.deviceMemory || 8) < 4, still });
    hq.onframe = spots; fit(); move(); live(); requestAnimationFrame(() => setTimeout(() => $('#c3').classList.add('ok'), 120)); PS.hq = hq; idle();
  } catch (e) { nogl() }
}
function nogl() { gl = false; hq = null; F0 = 1; root.classList.add('nogl'); ride.style.height = `${(STOPS() + 1) * 108}svh`; const s = document.createElement('section'); s.id = 'ng'; s.innerHTML = `<div class="w"><h2>${t('كل شباك وراه مشروع', 'A project behind every window')}</h2><ul></ul></div>`; ride.after(s); s.addEventListener('click', e => { const b = e.target.closest('[data-work]'); b && PS.work(b.dataset.work) }); build() }
/* شباك بيتحرك لوحده في أول الصفحة لحد ما الزائر يقرّب */
let touched = false; function idle() { if (still) return; let k = 3; setInterval(() => { if (!touched && q < .4 && inv && foc < 0) { const n = [0, 4, 2, 1, 5, 3, 7][k++ % 7]; hq.hover(n); small.matches || hq.film(n) } }, 3200) }
const hv = i => { touched = true; hq && (hq.hover(i), hq.film(small.matches ? -1 : i)); $$('.cap [data-w]').forEach(b => b.classList.toggle('hv', +b.dataset.w === i)) };
const over = e => { if (e.target.closest('#tip')) return clearTimeout(t2); const b = e.target.closest('[data-w]'); if (e.pointerType === 'mouse') { if (b && b.classList.contains('wn') && foc < 0) tipOn(+b.dataset.w); else if (tw >= 0) tipOff(); else clearTimeout(t1) } if (foc < 0 && b && (e.pointerType !== 'touch')) hv(+b.dataset.w); else if (foc < 0 && !b && stage < 4) hv(-1); const r = e.target.closest('[data-r]'); $$('[data-r]', stk).forEach(x => x.classList.toggle('hv', !!r && x.dataset.r === r.dataset.r)); if (r && hq) hq.lift(+r.dataset.r) };
stk.addEventListener('pointerover', over); stk.addEventListener('focusin', e => { const b = e.target.closest('[data-w]'); if (b && foc < 0) hv(+b.dataset.w) });
stk.addEventListener('pointermove', e => { if (hq && e.pointerType === 'mouse' && q < 5) hq.mouse(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1) }, { passive: true });

/* ---------- جوّه الشباك ---------- */
const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', AR = d => `<svg viewBox="0 0 24 24"><path d="${d ? 'M5 12h14M13 6l6 6-6 6' : 'M19 12H5M11 6l-6 6 6 6'}"/></svg>`;
function focus(i) {
  tipOff(0); foc = (i + WW.length) % WW.length; HIT('p', WIN[foc]); const w = WW[foc], l = L(), has = S.on.includes(w[9]); oy = scrollY; hq.focus(foc); stk.classList.add('fo'); $$('.pn').forEach(p => p.classList.remove('on'));
  pj.innerHTML = `<button type="button" class="x" data-xw aria-label="${t('ارجع للواجهة', 'Back to the building')}">${X}</button><div class="hdp">${PS.logo(w[0])}<div><b>${w[1 + l]}</b><small>${w[3 + l]}</small>${PS.flag(w[0])}</div></div><h2>${w[5 + l]}</h2><p class="t">${w[7 + l]}</p>${PS.links(w[0])}<div class="f">${w[9] ? `<button type="button" class="bt" data-want="${w[9]}"${has ? ' disabled' : ''}>${has ? t('اتضافت لطلبك', 'In your order') : t('عايز زي ده', 'I want this')}</button>` : ''}<button type="button" class="ar" data-g="-1" aria-label="${t('الشباك اللي قبله', 'Previous window')}">${AR(0)}</button><button type="button" class="ar" data-g="1" aria-label="${t('الشباك اللي بعده', 'Next window')}">${AR(1)}</button></div>`;
  pj.hidden = false; $('[data-xw]', pj).focus({ preventScroll: true });
}
function unfocus() { if (foc < 0) return; const i = foc; foc = -1; pj.hidden = true; pj.innerHTML = ''; stk.classList.remove('fo'); hq && hq.focus(-1); stage = -1; move(); hb[i] && hb[i].focus({ preventScroll: true }) }

/* ---------- الشاشة بتكبر لحد ما تملى المكان ---------- */
function grow(src) {
  run++; hush(); act >= 0 && $$('.rm')[act].classList.add('zm'); th.hidden = false; oy = scrollY; if (still || !src) return;
  const a = src.getBoundingClientRect(), b = th.getBoundingClientRect(); th.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.8,.25,1)' });
}
function shut(k) { if (!on) return; const w = on; on = null; DM.stop($('.stg', th)); th.hidden = true; th.innerHTML = ''; $$('.rm').forEach(r => r.classList.remove('zm')); if (!k) { const b = act >= 0 ? $(`.rm[data-i="${act}"] .dk [data-${w[0]}="${w[1]}"]`) : $(`.cap [data-s="${w[1]}"]`); b && b.focus({ preventScroll: true }) } }
const frame = (stage, info) => { th.innerHTML = `<button type="button" class="x" data-x aria-label="${t('ارجع للدور', 'Back to the floor')}">${X}</button><div class="the"><div class="stg">${stage}</div><div class="inf">${info}</div></div>` };
const from = id => PRICE[id][S.cur === 'eg' ? 0 : 1] == null ? '' : `<i>${t('تبدأ من', 'Starts from')}</i>`;
function open(id, src) {
  const s = svc[id], l = L(), was = on, p = s[7] && W0(s[7]); if (was) DM.stop($('.stg', th)); on = ['s', id]; HIT('s', id);
  frame('', `<h3>${s[1 + l]}</h3><p>${s[3 + l]}</p>${SHOW_PRICES ? `<p class="prc">${from(id)}${PS.price(id)}<small>${PRICE[id][2 + l]}</small></p>` : ''}<h4>${t('هتستلم', 'You receive')}</h4><ul>${cap(s[5 + l]).map(x => `<li>${x}</li>`).join('')}</ul>${p ? `<p><button type="button" class="tx" data-work="${p[0]}">${t('شوفها في مشروع ', 'See it in ')}${p[1 + l]}</button></p>` : ''}<div class="ac"><button type="button" class="bt" data-add></button><button type="button" class="ar" data-n="s" aria-label="${t('الخدمة اللي بعدها', 'Next service')}">${AR(1)}</button></div>`);
  addb(); if (!was) grow(src); { const d = SV[id].demo, h = $('.stg', th), pic = SV[id].img || p && (PJ[p[0]].work || PJ[p[0]].win); DM.has(d) ? DM.mount(h, d, l, S.form.fb || '') : h.innerHTML = pic ? `<div class="dm nod"><img src="${pic}" alt=""></div>` : `<div class="dm nod">${ico(id)}</div>` } $('[data-x]', th).focus({ preventScroll: true });
}
function own(i, src) {
  const o = OWN[i], l = L(), was = on; on = ['o', i];
  frame(OW[i].vid ? `<video src="${OW[i].vid}" poster="${OW[i].img}" muted loop playsinline ${still ? 'controls' : 'autoplay'}></video>` : OW[i].img ? `<img src="${OW[i].img}" alt="">` : '', `<h3>${o[1 + l]}<em>${o[7 + l]}</em></h3><p><b>${o[3 + l]}</b></p><p>${o[5 + l]}</p><div class="ac">${OW[i].link ? `<a class="bt" href="${esc(OW[i].link)}" target="_blank" rel="noopener">${t('افتح الصفحة', 'Open the page')}</a>` : ''}<button type="button" class="ar" data-n="o" aria-label="${t('اللي بعدها', 'Next')}">${AR(1)}</button></div>`);
  const v = $('video', th); if (v) { v.muted = true; still || v.play().catch(() => 0) } if (!was) grow(src); $('[data-x]', th).focus({ preventScroll: true });
}
function addb() { const b = $('[data-add]', th); if (!b) return; const y = S.on.includes(on[1]); b.textContent = y ? t('في طلبك', 'In your order') : t('ضيفها لطلبي', 'Add to my order'); b.setAttribute('aria-pressed', y) }
function marks() { document.body.classList.toggle('has', !!S.on.length); $$('.dk [data-s]').forEach(b => b.classList.toggle('in', S.on.includes(b.dataset.s))) }
stk.addEventListener('click', e => {
  if (e.composedPath().some(n => n.classList && n.classList.contains('stg'))) return; 
  const c = x => e.target.closest(x); let b;
  if (c('[data-x]')) return shut(); if (c('[data-xw]')) return unfocus(); if (b = c('[data-g]')) { focus(foc + +b.dataset.g); return $(`[data-g="${b.dataset.g}"]`, pj).focus({ preventScroll: true }) }
  if (b = c('[data-want]')) { PS.add(b.dataset.want, true); b.textContent = t('اتضافت لطلبك', 'In your order'); b.disabled = true; return }
  if (b = c('[data-work]')) return PS.work(b.dataset.work); if (b = c('[data-w]')) return hq ? focus(+b.dataset.w) : PS.work(WIN[b.dataset.w]);
  if (b = c('[data-n]')) { if (b.dataset.n === 'o') own((+on[1] + 1) % OWN.length); else { const g = GROUPS[svc[on[1]].g].items.map(x => x[0]); open(g[(g.indexOf(on[1]) + 1) % g.length]) } return $('[data-n]', th).focus({ preventScroll: true }) }
  if (c('[data-add]')) return PS.add(on[1]); if (b = c('[data-p]')) return about(true, b.dataset.p);
  if (b = c('[data-s]')) return open(b.dataset.s, act >= 0 && $('.rm[data-i="' + act + '"] .src') || b); if (b = c('[data-o]')) return own(+b.dataset.o, b);
  if (b = c('[data-relay]')) return b.dataset.relay === 'go' ? $('#contact').scrollIntoView() : relay();
  if (c('[data-sn]')) { run++; return sanad() }
  if (b = c('.cw')) { if (b.classList.contains('snd')) return; sq1++; const i = act, id = b.dataset.cw; if (i === 4) run++; return say(id, line(i, id)[5 + L()], true) }
  if (c('[data-bell]')) { const x = c('[data-bell]'); x.classList.remove('rg1'); void x.offsetWidth; x.classList.add('rg1'); return say(HOST, t('أيوه يا فندم، معاك. شغلك إيه؟', 'Yes, I am right here. What do you run?'), false, 5000) }
  if (b = c('[data-qk]')) { const k = QUICK[b.dataset.qk]; $$('[data-qk]', stk).forEach(x => x.setAttribute('aria-pressed', x === b)); return say(HOST, `${t(`تمام. لـ«${k[0]}» أبدأ بدول:`, `Good. For ${k[1].toLowerCase()} I would start with:`)}</p><div class="rc">${k[2].map(x => `<span>${ico(x)}${name(x)}</span>`).join('')}</div><button type="button" class="bt" data-take="${b.dataset.qk}">${t('حطهم في طلبي', 'Put them in my order')}</button><p>`) }
  if (b = c('[data-take]')) { S.on = QUICK[b.dataset.take][2].slice(); S.pack = null; PS.add(S.on[0], true); return $('#contact').scrollIntoView() }
  if (c('[data-jr]')) return $('#build').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); if (c('.rkb')) return hq.launch();
});
addEventListener('keydown', e => { if (e.key !== 'Escape' || $('#dlg').open) return; on ? shut() : unfocus() });
/* الوقوف على شخص أو على خدمة */
rms.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse' || on) return; const w = e.target.closest('.cw'), s1 = e.target.closest('.dk [data-s]'), o1 = e.target.closest('[data-o]');
  if (e.target.closest('.sy')) return clearTimeout(st0); const r = room(); if (r && r.classList.contains('run')) return;
  if (w && w.classList.contains('snd')) return $('.snd.hit', r) ? 0 : say('sanad', SND[act].hi[L()]); if (w) { if ($('.snd.hit', r)) return; return say(w.dataset.cw, line(act, w.dataset.cw)[5 + L()], true) } if ($('.snd.hit', r) && !s1) return; if (s1 && SAY[s1.dataset.s]) return say(SAY[s1.dataset.s][0], SAY[s1.dataset.s][1 + L()]);
  if (o1 && act === 3) { const o = OWN[o1.dataset.o], id = OW[o1.dataset.o].who; return say(id, `<b>${o[1 + L()]}</b> ${o[3 + L()]}. ${o[7 + L()]}.`) }
  if (who1 && !$('.sy .rc', r)) later();
});
rms.addEventListener('focusin', e => { const w = e.target.closest('.cw'), s1 = e.target.closest('.dk [data-s]'); if (w && w.classList.contains('snd')) { if (e.target.matches(':focus-visible')) say('sanad', SND[act].hi[L()]) } else if (w && w.matches(':focus-within') && e.target.matches(':focus-visible')) say(w.dataset.cw, line(act, w.dataset.cw)[5 + L()], true); else if (s1 && e.target.matches(':focus-visible') && SAY[s1.dataset.s]) say(SAY[s1.dataset.s][0], SAY[s1.dataset.s][1 + L()]) });
rms.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || act < 0) return; const r = room(); r.style.setProperty('--px', (e.clientX / innerWidth * 2 - 1).toFixed(3)); r.style.setProperty('--py', (e.clientY / innerHeight * 2 - 1).toFixed(3));
  const w = e.target.closest('.cw'); if (w && !w.classList.contains('on')) spot(w, e);
}, { passive: true });
const spot = (w, e) => { const a = w.getBoundingClientRect(); w.style.setProperty('--mx', ((e.clientX - a.left) / a.width * 100).toFixed(1) + '%'); w.style.setProperty('--my', ((e.clientY - a.top) / a.height * 100).toFixed(1) + '%') };
rms.addEventListener('pointerover', e => { const w = e.pointerType === 'mouse' && e.target.closest('.cw'); if (w) spot(w, e) }, true);
PS.onCur(() => { if (on && on[0] === 's') { const p = $('.prc', th); if (p) p.innerHTML = `${from(on[1])}${PS.price(on[1])}<small>${PRICE[on[1]][2 + L()]}</small>` } });
PS.onOrder(() => { marks(); on && on[0] === 's' && addb() });

/* ---------- لوجو الاستقبال ---------- */
const sp = new Image(); sp.src = 'img/spin.webp'; const spin = n => { const c = $('#spin'); if (!c || !sp.complete || !sp.naturalWidth) return; const k = 12 + (still ? 0 : Math.round(Math.sin(n / 1300) * 11)), x = c.getContext('2d'); x.clearRect(0, 0, 360, 360); x.drawImage(sp, k % 8 * 448, (k >> 3) * 448, 448, 448, 0, 0, 360, 360) };
setInterval(() => act === 5 && inv && spin(performance.now()), 50);

/* ---------- من نحن ---------- */
let sel = TEAM.indexOf(MAIN), back = 0; const NT = TEAM.length, MID = (NT - 1) / 2; const AB = $('#about'), HM = $('#home');
/* أيقونات التواصل: لينك حقيقي، أو زرار بيقول "قريب" لحد ما اللينك ييجي */
const socs = p => Object.entries(SOC[p.id] || {}).map(([k, u], i) => { const s = SOCI[k], l = L(), a = `class="sc1" style="--b:${s[2]};--i:${i}" aria-label="${s[l]}، ${p.n[l]}"`, g = `<svg viewBox="${s[3]}" aria-hidden="true"><path d="${s[4]}"/></svg><span>${s[l]}</span>`; return u ? `<a ${a} href="${esc(u)}" target="_blank" rel="noopener">${g}</a>` : `<button type="button" ${a} data-soon>${g}</button>` }).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-soon]'); if (!b) return; const s = b.querySelector('span'); s.dataset.n ??= s.textContent; s.textContent = t('اللينك قريب', 'Link coming soon'); b.classList.add('on'); clearTimeout(b.tm); b.tm = setTimeout(() => { s.textContent = s.dataset.n; b.classList.remove('on') }, 1800) });
/* مين في كل دور: اللي ظاهر في الأوضة، واللي دوره هو ده */
const sits = i => { const a = CREW[i].slice().reverse().map(c => per(c[0])); return [...new Set(i === 4 ? [...a, ...TEAM] : [...a, ...TEAM.filter(p => p.room === i)])] };
function people() {
  const l = L();
  $('#cast').innerHTML = TEAM.map((p, i) => `<button type="button" data-t="${i}" aria-label="${p.n[l]}، ${p.t[l]}" style="--c1:${p.c};--r:${p.r}">${pic(p)}</button>`).join('') + '<div class="soc" id="soc"></div>'; $('#mysoc').innerHTML = socs(MAIN);
  $('#tabz').innerHTML = TEAM.map((p, i) => `<button type="button" data-t="${i}"><span>${small.matches ? p.f[l] : p.n[l]}</span><small>${p.t[l]}</small></button>`).join('');
  $('#dir').innerHTML = FL.map((f, i) => `<li><button type="button" data-q="${5 + i}"><b>${f[0]}</b><strong>${f[2 + l]}</strong><span class="avs">${sits(i).slice(0, 7).map(p => `<i style="${CSSU(p)}" title="${p.n[l]}"></i>`).join('')}</span><em>${i === 4 ? t('الفريق كله', 'The whole team') : sits(i).map(p => p.f[l]).join(t('، ', ', '))}</em></button></li>`).join('');
  $('#lk').innerHTML = MAIN.s.filter(s => SV[s]).map(s => `<li>${ico(s, 'lt')}${name(s)}</li>`).join(''); const m = $('.mf img'); m.src = MAIN.img; m.alt = MAIN.n[l]; $('#mnm').textContent = MAIN.n[l]; $('#cast').classList.toggle('many', NT > 5); $('#tabz').classList.toggle('many', NT > 5);
  pick(sel, true);
}
/* مكان كل واحد في البوستر: اللي مختاره قدام في النص تقريبًا، والباقي بيوسّعوله */
function pick(i, q) {
  const ch = i !== sel || q; sel = i; const p = TEAM[i], l = L(), m = small.matches, vw = AB.clientWidth || innerWidth, ph = $('#pst').clientHeight || innerHeight;
  if (!ch) return; const step = (m ? vw * .235 : Math.min(vw * .15, 250)) * Math.min(1, 4 / Math.max(1, NT - 1)), dir2 = l ? -1 : 1;
  $$('#cast>button').forEach((b, k) => { const d = k - MID, s = k - i, y = k === i, c0 = Math.abs(d) < 1; const x = m ? s * step * .92 : (d - (i - MID) * ((i - MID) * dir2 > 0 ? .82 : .42)) * step + Math.sign(s) * step * .14, h = m ? (y ? 78 : 60 - Math.abs(s) * 5) : y ? (c0 ? 82 : 78) : c0 ? 72 : 67 - (Math.abs(d) - 1) * 4; b.style.setProperty('--dx', x + 'px'); if (y) $('#soc').style.setProperty('--dx', x + 'px'); b.style.setProperty('--h0', h + '%'); b.style.setProperty('--z', y ? 9 : 6 - Math.abs(s)); b.setAttribute('aria-pressed', y) });
  $$('#tabz button').forEach((b, k) => { b.setAttribute('aria-pressed', k === i); if (k === i && NT > 5) { const z = $('#tabz'); z.scrollLeft += b.getBoundingClientRect().left - z.getBoundingClientRect().left - (z.clientWidth - b.offsetWidth) / 2 } }); $('#pst').style.setProperty('--c', p.c);
  const g = $('#big'); g.innerHTML = `<span>${p.f[l]}</span>`; g.style.setProperty('--lo', l ? 0 : /لله/.test(p.f[l]) ? '.25em' : /[أآإ]/.test(p.f[l]) ? '.13em' : 0); g.style.fontSize = ''; const tw = g.firstChild.offsetWidth, mx = vw * (m ? .95 : .93); if (tw > mx) g.style.fontSize = parseFloat(getComputedStyle(g).fontSize) * mx / tw + 'px';
  if (!q && !still) { g.classList.remove('go'); void g.offsetWidth; g.classList.add('go') }
  const so = $('#soc'); so.innerHTML = socs(p); so.classList.remove('go'); void so.offsetWidth; so.classList.add('go');
  $('#who').innerHTML = `<h2>${p.n[l]}</h2><p class="r">${p.t[l]}${p.partner ? `&zwnj;<em>${t('شريك', 'Partner')}</em>` : ''}</p><p class="t">${p.d[l]}</p><button type="button" class="tx" data-q="${5 + p.room}">${t('روح لدوره في المبنى', 'Go to his floor')}</button>`;
}
/* الاختيار بيتغير لما الموس نفسه يتحرك، مش لما الصور تتحرك تحته */
let px = -1, py = -1, qx = 0, qy = 0, pt = 0, lt = 0;
const look = () => { const w = 420 - (performance.now() - pt); if (w > 0) return void (lt = setTimeout(look, w)); if (Math.hypot(px - qx, py - qy) > 14) { qx = px; qy = py; return void (lt = setTimeout(look, 60)) } lt = 0; const b = document.elementFromPoint(px, py)?.closest('.cast>[data-t]'); if (b && +b.dataset.t !== sel) { pt = performance.now(); pick(+b.dataset.t) } };
AB.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || (Math.abs(e.clientX - px) < 3 && Math.abs(e.clientY - py) < 3)) return; px = e.clientX; py = e.clientY; lt ||= setTimeout(look, 30) });
AB.addEventListener('focusin', e => { const b = e.target.closest('.cast [data-t]'); if (b) pick(+b.dataset.t) });
AB.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) pick(+b.dataset.t) });
$('#pst').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((sel + d + NT) % NT) } });
let sx = null; $('#cast').addEventListener('pointerdown', e => sx = e.clientX); $('#cast').addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 44) pick(Math.max(0, Math.min(NT - 1, sel - Math.sign(e.clientX - sx)))); sx = null });
function about(y, id, push = true) {
  if (y === !AB.hidden) { if (y && id) pick(TEAM.findIndex(p => p.id === id)); if (y) scrollTo({ top: 0, behavior: 'smooth' }); return }
  if (y) { shut(true); unfocus(); back = scrollY } document.body.classList.toggle('ab', y); AB.hidden = !y; HM.hidden = y; if (y) { if (id) sel = TEAM.findIndex(p => p.id === id); people(); scrollTo({ top: 0, behavior: 'instant' }) } else { scrollTo({ top: back, behavior: 'instant' }); fit(); move() } live();
  if (push) try { history.pushState(null, '', y ? '#about' : '#top') } catch {}
}
addEventListener('popstate', () => about(location.hash === '#about', null, false));
document.addEventListener('click', e => {
  if (e.composedPath().some(n => n.classList && n.classList.contains('stg'))) return; 
  const a = e.target.closest('a[href^="#"]'), b = e.target.closest('[data-q]'), h = a && a.hash; if (!h && !b) return;
  if (h === '#about') { e.preventDefault(); return about(true) }
  const n = b ? +b.dataset.q : /^#q\d+$/.test(h) ? +h.slice(2) : h === '#top' ? 0 : -1; const w = !AB.hidden; if (w) about(false);
  if (n >= 0) { e.preventDefault(); shut(true); unfocus(); if (w) scrollTo({ top: top0(), behavior: 'instant' }); return n || w ? go(n) : scrollTo({ top: 0, behavior: 'smooth' }) }
  if (w) { e.preventDefault(); const s = $(h); s && s.scrollIntoView() }
});
addEventListener('resize', () => AB.hidden || pick(sel, true));

/* ---------- شاشة واحدة من القلم للموبايل ---------- */
let bk = 0, bauto = 0, bseen = false; const bs = $('#bs'), bl = $('#bl');
function stages() {
  const l = L(), N = [t('بيفتح التطبيق', 'Opens the app'), t('بيكتب طلبه', 'Writes a request'), t('بتوصله عروض', 'Receives offers'), t('بيختار مندوب', 'Picks a courier'), t('بيتابع على الخريطة', 'Follows the map')], CH = [t('موبايل صغير وكبير', 'Small and large phones'), t('نت بطيء', 'Slow internet'), t('فورم فاضي', 'Empty form'), t('عربي من اليمين', 'Arabic, right to left')];
  bs.innerHTML = `<ul class="nt">${N.map((x, i) => `<li style="--i:${i}">${x}</li>`).join('')}</ul><div class="pho"><div>${['sketch', 'wire', 'ui'].map((x, i) => `<img class="b${i + 1}" src="img/ux/${x}.webp" alt="" width="780" height="1688" loading="lazy">`).join('')}<div class="cd2">${Array.from({ length: 22 }, (_, i) => `<i style="--w:${24 + (i * 41) % 56}%;--m:${(i % 4) * 8}%;--c:${['#5CB6FF', '#53AAFD', '#8C90D8', '#7FE0B5'][i % 4]};--i:${i}"></i>`).join('')}</div><b class="tap"></b></div></div><div class="pal">${['#17B3DB', '#FFD21C', '#0B7A99', '#0B2545', '#CDEFF7'].map((c, i) => `<i style="--c:${c};--i:${i}"></i>`).join('')}<b style="--i:5">أبجد<small>IBM Plex Sans Arabic</small></b></div><ul class="chk">${CH.map((x, i) => `<li style="--i:${i}">${x}</li>`).join('')}</ul>`;
  bl.innerHTML = BUILD.map((b, i) => `<li><button type="button" data-b="${i}" aria-expanded="${i === bk}"><b>${i + 1}</b><span>${b[l]}</span></button><div><p>${b[2 + l]}</p><p class="gt">${t('بتستلم: ', 'You receive: ')}${b[4 + l]}</p><p class="wh">${b[6].map(id => `<i style="${CSSU(per(id))}"></i>`).join('')}${b[6].map(id => per(id).f[l]).join(t(' و', ' and '))}</p></div></li>`).join(''); stg(bk);
}
function stg(i) { bk = i; bs.dataset.b = i; $$('li', bl).forEach((x, k) => { x.classList.toggle('on', k === i); x.classList.toggle('dn', k < i); $('button', x).setAttribute('aria-expanded', k === i) }) }
bl.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) { clearInterval(bauto); bauto = -1; stg(+b.dataset.b) } });
new IntersectionObserver(e => { if (!e[0].isIntersecting || bseen || still) return; bseen = true; if (!bauto) bauto = setInterval(() => { if (bk >= BUILD.length - 1) return clearInterval(bauto); stg(bk + 1) }, 2600) }, { threshold: .45 }).observe(bs);
/* ---------- كل المشاريع: بيظهر لوحده لما المشاريع تزيد عن الشبابيك، أو لما يتفتح من اللوحة ---------- */
let gk = ''; const GA = SZ.settings.gallery, showG = GA.mode === 'on' || GA.mode === 'auto' && EXTRA;
function gallery() {
  if (!showG) return; let s = $('#all'); if (!s) { s = document.createElement('section'); s.id = 'all'; s.className = 'al'; $('#how').before(s); s.addEventListener('click', e => { const f = e.target.closest('[data-f]'), b = e.target.closest('[data-pr]'); if (f) { gk = f.dataset.f; gallery(); $(`[data-f="${gk}"]`, s).focus() } if (b) PS.work(b.dataset.pr, [...s.querySelectorAll('[data-pr]')].map(x => x.dataset.pr)) }) }
  const l = L(), ks = Object.keys(CATS).filter(k => PRJS.some(p => p.cat.includes(k))), a = PRJS.filter(p => !gk || p.cat.includes(gk));
  s.innerHTML = `<div class="w"><h2>${t('كل المشاريع', 'All projects')}</h2>${ks.length > 1 ? `<div class="alf" role="group">${['', ...ks].map(k => `<button type="button" data-f="${k}" aria-pressed="${k === gk}">${k ? t(...CATS[k]) : t('الكل', 'All')}</button>`).join('')}</div>` : ''}<ul class="alg ${GA.look}">${a.map(p => `<li><button type="button" data-pr="${p.id}"><img src="${p.win}" alt="" loading="lazy" width="480" height="600"><b>${p.n[l]}</b><small>${p.k[l]}</small></button></li>`).join('')}</ul></div>`;
}
PS.onDraw(() => { build(); people(); stages(); gallery() });
PS.start(); if (location.hash === '#about') about(true, null, false);
addEventListener('load', () => { fit(); move() }); document.fonts?.addEventListener?.('loadingdone', () => AB.hidden || pick(sel, true)); start3d();
}
