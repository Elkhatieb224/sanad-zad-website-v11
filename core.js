/* المشترك بين الصفحات: اللغة، والطلب، والباقات، والأسئلة، ورسالة واتساب، ونافذة المشاريع */
const PS = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const S = { lang: 'ar', on: [], pack: null, tab: 0, form: {}, x: {}, cur: '' }, H = [];
  const L = () => S.lang === 'en' ? 1 : 0, t = (a, b) => TR(a, b, L());
  const svc = {}; GROUPS.forEach((g, i) => g.items.forEach(s => { svc[s[0]] = s; s.g = i }));
  const name = id => svc[id][1 + L()], cap = v => v.split('|'), br = s => esc(s).replace(/\|(.*)$/, '<br><span class="g2">$1</span>');
  const icu = (id, lt) => { const k = SV[id] ? SV[id].icon : id; return /\//.test(k) ? k : ICO[k + (lt ? '-l' : '')] || ICO['consult' + (lt ? '-l' : '')] };
  const ico = (id, c = '') => `<img src="${icu(id, c === 'lt')}" alt="" width="300" height="300" loading="lazy" draggable="false"${c && ` class="${c}"`}>`;

  /* الأسعار: العملة على حسب المنطقة. من غير اختيار، بنبص على توقيت جهاز الزائر بس */
  const reg = id => REGIONS.find(r => r[0] === id) || REGIONS[0], tier = p => PACKS[p[0]].tiers[p[1]];
  const guess = () => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; return /Riyadh|Dubai|Kuwait|Qatar|Bahrain|Muscat/.test(z) ? 'gulf' : /Amman|Beirut|Damascus|Gaza|Hebron|Baghdad/.test(z) ? 'mash' : /Tripoli|Tunis|Algiers|Casablanca|El_Aaiun|Nouakchott/.test(z) ? 'magh' : /Khartoum|Aden/.test(z) ? 'oth' : 'eg' } catch { return 'eg' } };
  const amt = (eg, sa) => { const c = S.cur; return c === 'eg' ? eg : sa == null ? null : c === 'sa' ? sa : Math.ceil(sa / USD / 10) * 10 };
  const cash = (eg, sa, m, big) => { const v = amt(eg, sa), l = L(); if (v == null) return eg == null ? t('السعر بعد مكالمة قصيرة', 'Priced after a short call') : t('حسب المدينة', 'Depends on the city'); const n = v.toLocaleString('en'); return `${big ? `<big>${n}</big>` : `<b>${n}</b>`} ${CUR[S.cur][l]}${m ? t(' في الشهر', ' a month') : ''}` };
  const price = (id, big) => SHOW_PRICES && PRICE[id] ? cash(PRICE[id][0], PRICE[id][1], PRICE[id][4], big) : '';

  /* لينكات المشروع ودولته */
  const flag = id => { const c = CTRY[(PRJ[id] || {}).c]; return c ? `<span class="ctr"><img src="img/fl/${PRJ[id].c}.svg" alt="" width="24" height="18">${c[L()]}</span>` : '' };
  const logo = id => PRJ[id] && PRJ[id].lg ? `<img class="plg" src="${PRJ[id].lg}" alt="" width="300" height="200">` : '';
  const svg = k => `<svg viewBox="${SOCI[k][3]}" aria-hidden="true"><path d="${SOCI[k][4]}"/></svg>`;
  const VB = { be: ['العرض الكامل على', 'Full case study on'], play: ['حمّله من', 'Get it on'], app: ['حمّله من', 'Download on the'], web: ['افتح', 'Open the'] };
  /* الحبل اللي تحت الشباك: الشعار، والدولة، واللينكات متعلقين عليه */
  function rope(id, i) {
    const p = PRJ[id] || {}, l = L(), c = CTRY[p.c], w = WORK.find(x => x[0] === id), T = [`<button type="button" class="tg tl" data-w="${i}" aria-label="${t('ادخل مشروع ', 'Open ')}${w[1 + l]}">${logo(id) || `<b class="nlg">${w[1 + l]}</b>`}</button>`];
    if (c) T.push(`<span class="tg tf"><img src="img/fl/${p.c}.svg" alt="" width="30" height="22">${c[l]}</span>`);
    for (const k of ['be', 'play', 'app', 'web', 'ig', 'fb', 'tt', 'yt', 'x', 'sn', 'li']) if (p[k]) T.push(`<a class="tg tk" style="--b:${SOCI[k][2]}" href="${esc(p[k])}" target="_blank" rel="noopener" aria-label="${SOCI[k][l]}">${svg(k)}<b>${SOCI[k][l]}</b></a>`); else if (k === 'be' && 'be' in p) T.push(`<button type="button" class="tg tk sn1" style="--b:${SOCI.be[2]}" aria-label="${t('بيهانس، قريب', 'Behance, soon')}">${svg(k)}<b>${t('قريب على بيهانس', 'Soon on Behance')}</b></button>`);
    const n = T.length; return `<svg class="wr" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1Q50 27 100 1"/></svg><div class="tgs">${T.map((x, k) => { const u = (k + .5) / n; return `<div style="--y:${(4 * u * (1 - u) * 13).toFixed(1)}px;--i:${k};--a:${k % 2 ? 1 : -1}">${x}</div>` }).join('')}</div>`;
  }
  function links(id, mini) {
    const p = PRJ[id] || {}, l = L(), big = k => p[k] ? `<a class="lb lb-${k}" style="--b:${SOCI[k][2]}" href="${esc(p[k])}" target="_blank" rel="noopener">${svg(k)}<span><small>${VB[k][l]}</small>${SOCI[k][l]}</span></a>` : '';
    const soc = ['ig', 'fb', 'tt', 'yt', 'x', 'sn', 'li'].filter(k => p[k]).map((k, i) => `<a class="sc1" style="--b:${SOCI[k][2]};--i:${i}" href="${esc(p[k])}" target="_blank" rel="noopener" aria-label="${SOCI[k][l]}">${svg(k)}<span>${SOCI[k][l]}</span></a>`).join('');
    const be = big('be') || !('be' in p) ? big('be') : `<p class="lb soon">${svg('be')}<span><small>${t('العرض الكامل', 'Full case study')}</small>${t('قريب على بيهانس', 'soon on Behance')}</span></p>`;
    return `<div class="lks${mini ? ' mini' : ''}">${be}${big('play')}${big('app')}${big('web')}${soc && `<div class="lsoc">${soc}</div>`}</div>`;
  }

  /* اللغة: النص العربي في الصفحة، والإنجليزي في data-en */
  $$('[data-en]').forEach(e => e.dataset.ar = e.innerHTML); $$('[data-enl]').forEach(e => e.dataset.arl = e.getAttribute('aria-label'));
  function lang(l) {
    S.lang = l; root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl'; document.title = SZ.settings.name[L()];
    $$('.lo img').forEach(e => e.src = L() ? 'img/logo-en.svg' : 'img/logo.svg');
    $$('[data-en]').forEach(e => e.innerHTML = L() ? br(e.dataset.en) : e.dataset.ar); $$('[data-enl]').forEach(e => e.setAttribute('aria-label', L() ? e.dataset.enl : e.dataset.arl));
    const b = $('#lang'); b.textContent = t('English', 'عربي'); b.lang = t('en', 'ar'); try { localStorage.setItem('ps-lang', l) } catch {}
    draw();
  }
  function draw() { packs(); regs(); faq(); order(); H.forEach(f => f()) }

  /* الطلب */
  const count = n => L() ? `${n} service${n === 1 ? '' : 's'}` : n === 1 ? 'خدمة واحدة' : n === 2 ? 'خدمتين' : n + (n < 11 ? ' خدمات' : ' خدمة');
  const seen = {}; const O = [];
  function add(id, on = !S.on.includes(id)) { S.on = S.on.filter(x => x !== id); if (on) S.on.push(id); else if (S.pack) S.pack = null; order(); packs() }
  function order() {
    const n = S.on.length; $('#dockt').textContent = n ? t('في طلبك ', 'Your order: ') + count(n) : ''; $('#docki').innerHTML = S.on.slice(0, 6).map(i => ico(i)).join('');
    $('#chips').innerHTML = (S.pack ? `<button type="button" data-p>${t('باقة', 'Package')} ${tier(S.pack).n[L()]}، ${PACKS[S.pack[0]][S.lang]}</button>` : '') + S.on.map(i => `<button type="button" data-d="${i}">${name(i)}</button>`).join('') || `<p>${t('لسه مخترتش حاجة. ممكن تبعت من غير ما تختار.', 'Nothing chosen yet. You can still send your message.')}</p>`;
    dock(); link(); save(); O.forEach(f => f());
  }
  const dock = () => $('#dock').classList.toggle('up', !!S.on.length && !seen.c);
  new IntersectionObserver(e => { seen.c = e[0].isIntersecting; dock() }).observe($('#contact'));
  $('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('p' in b.dataset) { S.pack = null; order(); packs() } else add(b.dataset.d, false) });

  /* الباقات: كل باقة بوستر، ومحتوياتها أيقونات فوقه */
  const ALL = PACKS.length;
  function packs() {
    const l = L(); $('#tabs').innerHTML = [...PACKS.map(p => p[S.lang]), t('كل خدمة لوحدها', 'Each service')].map((p, i) => `<button type="button" role="tab" id="tb${i}" aria-controls="trio" aria-selected="${i === S.tab}" tabindex="${i === S.tab ? 0 : -1}">${p}</button>`).join('');
    $('#curs').hidden = !SHOW_PRICES; $('#curs').innerHTML = `<span>${t('الأسعار', 'Prices in')}</span>` + Object.entries(CUR).map(([k, c]) => `<button type="button" data-cur="${k}" aria-pressed="${k === S.cur}">${c[2 + l]}</button>`).join('');
    const box = $('#trio'); box.className = S.tab === ALL ? 'plist' : 'trio';
    box.innerHTML = S.tab === ALL ? GROUPS.map(g => `<section><h3>${g[S.lang][0]}</h3><ul>${g.items.map(s => { const y = S.on.includes(s[0]), p = PRICE[s[0]]; return `<li>${ico(s[0], 'lt')}<div><b>${s[1 + l]}</b><small>${p[2 + l]}</small></div><p>${SHOW_PRICES ? `${p[S.cur === 'eg' ? 0 : 1] == null ? '' : `<i>${t('تبدأ من', 'from')}</i> `}${price(s[0])}` : ''}</p><button type="button" data-sv="${s[0]}" aria-pressed="${y}" aria-label="${y ? t('شيل من طلبك: ', 'Remove from your order: ') : t('ضيف لطلبك: ', 'Add to your order: ')}${s[1 + l]}"></button></li>` }).join('')}</ul></section>`).join('')
      : PACKS[S.tab].tiers.map((x, i) => { const y = S.pack && S.pack[0] === S.tab && S.pack[1] === i; return `<article class="pk6${x.best ? ' best' : ''}"><figure><img src="${x.img}" alt="${(x.sample ? t('نموذج: ', 'Sample: ') : t('من شغلنا: ', 'From our work: '))}${x.by[l]}" width="900" height="1125" loading="lazy"><figcaption>${(x.sample ? t('نموذج: ', 'Sample: ') : t('من شغلنا: ', 'From our work: '))}${x.by[l]}</figcaption></figure><header><p>${x.n[l]}${x.best ? `<em>${t('اقتراحنا', 'Our pick')}</em>` : ''}</p><h3>${x.h[l]}</h3><small>${x.w[l]}</small></header><div class="con">${x.q ? `<dl>${x.q.map(q => `<div><dt>${q[1 + l]}</dt><dd>${q[0]}</dd></div>`).join('')}</dl>` : ''}<ul>${x.it.map(h => `<li>${h[l]}</li>`).join('')}</ul></div><p class="pr">${SHOW_PRICES ? `<i>${t('تبدأ من', 'Starts from')}</i><span>${cash(x.eg, x.sa, x.m, 1)}</span>` : t('السعر بيوصلك مكتوب بعد مكالمة قصيرة', 'You get the price in writing after a short call')}</p><button type="button" class="bt" data-k="${i}" aria-pressed="${!!y}">${y ? t('اخترتها', 'Chosen') : t('اختار الباقة', 'Choose this package')}</button></article>` }).join('');
    $('#pnote').innerHTML = SHOW_PRICES ? `<p><b>${t('الرقم ده نقطة البداية، مش السعر النهائي.', 'This is the starting point, not the final price.')}</b> ${t('محسوب على المحتويات المكتوبة جنبه بالظبط، وده الحد الأدنى اللي يطلّع شغل نرضى عنه. كل مشروع وليه حجمه، فبنكلّمك ربع ساعة نفهم احتياجك، ويوصلك عرض مكتوب بسعر على قد شغلك قبل ما تلتزم بأي حاجة.', 'It covers exactly the contents written next to it, the minimum that lets us deliver work we stand behind. Every project has its own size, so we talk for fifteen minutes, then send a written offer priced for your work before you commit to anything.')}</p><p class="ex">${t('مش داخل في السعر: ميزانية الإعلانات، والدومين والاستضافة، ورسوم المتاجر وبوابة الدفع، والطباعة والتنفيذ. ويوم التصوير داخل الباقة في مصر، وبرّه مصر بيتحدد حسب المدينة.', 'Not included: ad budget, domain and hosting, store and payment fees, printing and production. The shoot day is included in Egypt; elsewhere it depends on the city.')}</p><a class="bt" href="#contact" data-meet>${t('احجز اجتماع أونلاين', 'Book an online meeting')}</a>` : '';
  }
  const setCur = c => { S.cur = c; packs(); H2.forEach(f => f()); save() }, H2 = [];
  $('#curs').addEventListener('click', e => { const b = e.target.closest('[data-cur]'); if (b) { setCur(b.dataset.cur); $(`[data-cur="${b.dataset.cur}"]`).focus() } });
  $('#pnote').addEventListener('click', e => { if (e.target.closest('[data-meet]')) { $('#m-meet').checked = true; S.form.m = 'meet'; link(); save() } });
  $('#tabs').addEventListener('click', e => { const i = $$('#tabs button').indexOf(e.target.closest('button')); if (i > -1) { S.tab = i; packs(); $('#tb' + i).focus() } });
  $('#tabs').addEventListener('keydown', e => { const d = { ArrowLeft: L() ? -1 : 1, ArrowRight: L() ? 1 : -1 }[e.key]; if (d) { S.tab = (S.tab + d + ALL + 1) % (ALL + 1); packs(); $('#tb' + S.tab).focus() } });
  $('#trio').addEventListener('click', e => { const v = e.target.closest('[data-sv]'); if (v) { add(v.dataset.sv); return $(`[data-sv="${v.dataset.sv}"]`).focus() } const b = e.target.closest('[data-k]'); if (!b) return; const k = +b.dataset.k, same = S.pack && S.pack[0] === S.tab && S.pack[1] === k; if (same) { S.pack = null; S.on = [] } else { S.pack = [S.tab, k]; S.on = PACKS[S.tab].tiers[k].sv.slice() } packs(); order(); $(`[data-k="${k}"]`).focus() });
  function faq() { const l = L(); $('#faq').innerHTML = FAQ.map((q, i) => `<details${i ? '' : ' open'}><summary>${q[l]}</summary><p>${q[2 + l]}</p></details>`).join('') }

  /* رسالة واتساب */
  const F = ['fn', 'fb', 'fm'];
  F.forEach(k => $('#' + k).addEventListener('input', e => { S.form[k] = e.target.value; link(); save() }));
  $('#wa').addEventListener('click', () => HIT('w'));
  $('#frm').addEventListener('submit', e => { e.preventDefault(); $('#wa').click() });
  function regs() { const l = L(), c = S.form.c; $('#regs').innerHTML = REGIONS.map(r => `<label><input type="radio" name="c" value="${r[0]}"${r[0] === c ? ' checked' : ''}><span>${r[1 + l]}${r[3 + l] ? `<small>${r[3 + l]}</small>` : ''}</span></label>`).join('') }
  $('#regs').addEventListener('change', e => { S.form.c = e.target.value; S.cur = reg(S.form.c)[5]; packs(); H2.forEach(f => f()); link(); save() });
  $$('[name=m]').forEach(r => r.addEventListener('change', () => { S.form.m = r.value; link(); save() }));
  function link() {
    const f = S.form, r = reg(f.c), sep = t('، ', ', '), n = r[6];
    const m = [t('السلام عليكم، أنا جاي من موقع سند زاد.', 'Hello, I am coming from the Sanad Zad website.'), f.fn && t('الاسم: ', 'Name: ') + f.fn, f.fb && t('الشغل: ', 'Business: ') + f.fb, t('المنطقة: ', 'Region: ') + r[1 + L()], S.pack && t('الباقة: ', 'Package: ') + tier(S.pack).n[L()] + ' (' + PACKS[S.pack[0]][S.lang] + ')', S.on.length && t('محتاج: ', 'I need: ') + S.on.map(name).join(sep), t('حابب نتكلم في: ', 'I would like: ') + (f.m === 'meet' ? t('اجتماع أونلاين', 'an online meeting') : t('مكالمة', 'a phone call')), f.fm && t('ملاحظات: ', 'Notes: ') + f.fm].filter(Boolean).join('\n');
    $('#wa').href = `https://wa.me/${WA[n]}?text=${encodeURIComponent(m)}`; $('#wan').textContent = (n === 'eg' ? t('هتتبعت على رقم مصر ', 'It goes to our Egypt number, ') : t('هتتبعت على رقم السعودية ', 'It goes to our Saudi number, ')) + PHONES[n].show;
  }

  /* نافذة المشروع */
  const dlg = $('#dlg'), X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', AR = d => `<svg viewBox="0 0 24 24"><path d="${d ? 'M5 12h14M13 6l6 6-6 6' : 'M19 12H5M11 6l-6 6 6 6'}"/></svg>`; let list = [], at = 0;
  function work(id, ids = WORK.map(w => w[0])) {
    list = ids; at = Math.max(0, ids.indexOf(id)); HIT('p', list[at]); const w = WORK.find(x => x[0] === list[at]), l = L(), has = S.on.includes(w[9]);
    dlg.innerHTML = `<button type="button" class="x" data-x aria-label="${t('اقفل', 'Close')}">${X}</button><div class="room"><img src="${PJ[w[0]].work || PJ[w[0]].win}" alt="${esc(w[1 + l])}"><div class="d"><div class="hdp">${logo(w[0])}<div><b>${w[1 + l]}</b><small>${w[3 + l]}</small>${flag(w[0])}</div></div><h3>${w[5 + l]}</h3><p>${w[7 + l]}</p>${links(w[0])}<div class="f">${w[9] ? `<button type="button" class="bt" data-w="${w[9]}"${has ? ' disabled' : ''}>${has ? t('اتضافت لطلبك', 'In your order') : t('عايز زي ده', 'I want this')}</button>` : ''}<button type="button" class="ar" data-g="-1" aria-label="${t('اللي قبله', 'Previous')}">${AR(0)}</button><button type="button" class="ar" data-g="1" aria-label="${t('اللي بعده', 'Next')}">${AR(1)}</button></div></div></div>`;
    if (!dlg.open) dlg.showModal();
  }
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) return dlg.close(); const g = e.target.closest('[data-g]'), w = e.target.closest('[data-w]'); if (g) { work(list[(at + +g.dataset.g + list.length) % list.length], list); $(`[data-g="${g.dataset.g}"]`, dlg).focus() } if (w) { add(w.dataset.w, true); w.textContent = t('اتضافت لطلبك', 'In your order'); w.disabled = true } });

  /* الشريط */
  $('#lang').addEventListener('click', () => lang(L() ? 'ar' : 'en'));
  const nav = $('#nav'), mnu = $('#mnu'), menu = o => { nav.classList.toggle('open', o); mnu.setAttribute('aria-expanded', o) }; mnu.addEventListener('click', () => menu(!nav.classList.contains('open'))); nav.addEventListener('click', () => menu(false));

  const save = () => { try { window.claude?.hot?.snapshot(() => JSON.parse(JSON.stringify(S))) } catch {} };
  function boot(d) {
    let l; try { l = localStorage.getItem('ps-lang') } catch {} const q = new URLSearchParams(location.search).get('lang');
    Object.assign(S, { lang: ['en', 'ar'].includes(q) ? q : l === 'en' ? 'en' : 'ar' }, d && d.form ? d : {}); F.forEach(k => $('#' + k).value = S.form[k] || ''); if (!REGIONS.some(r => r[0] === S.form.c)) S.form.c = guess(); if (!CUR[S.cur]) S.cur = reg(S.form.c)[5]; if (S.form.m) $('#m-' + S.form.m).checked = true; lang(S.lang); HIT('v');
  }
  return { $, $$, S, L, t, esc, still, svc, name, cap, ico, add, work, save, count, price, flag, logo, links, rope, onCur: f => H2.push(f), onDraw: f => H.push(f), onOrder: f => O.push(f), start: () => window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data) };
})();

/* شريط الاسم الجديد: فوق الصفحة، ويختفي مع النزول أو لما يتقفل */
{ const n = document.getElementById('nwn'); let off = 0; try { off = localStorage.getItem('sz-nwn') } catch {}
  if (!off && new Date() < new Date(RENAME_UNTIL)) { n.hidden = false; const f = () => n.classList.toggle('up', scrollY > 90); addEventListener('scroll', f, { passive: true }); f();
    document.getElementById('nwx').onclick = () => { n.hidden = true; try { localStorage.setItem('sz-nwn', 1) } catch {} } } }
