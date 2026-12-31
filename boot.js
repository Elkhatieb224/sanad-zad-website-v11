/* المحتوى كله جاي من لوحة التحكم في window.SITE. الملف ده بيرتّبه بالشكل اللي باقي الموقع بيقراه.
   مفيش كلام ولا لينكات هنا. اللي بيتعدّل، بيتعدّل من /admin */
const SZ = window.SITE, UI = SZ.ui || {};
/* أي كلمة في الواجهة ممكن تتغير من اللوحة. المفتاح: العربي الأصلي + الإنجليزي الأصلي */
const TR = (a, b, l) => { const o = UI[a + '\n' + b]; const d = l ? b : a; return o && o[l] ? d.match(/^\s*/)[0] + o[l].trim() + d.match(/\s*$/)[0] : d };
const vis = a => a.filter(x => x.on !== false);

const WA = { eg: SZ.settings.phones.eg.wa, sa: SZ.settings.phones.sa.wa }, PHONES = SZ.settings.phones;
const RENAME_UNTIL = SZ.settings.rename.on ? SZ.settings.rename.until : '', SHOW_PRICES = SZ.settings.showPrices, BE_ALL = SZ.settings.behance, USD = SZ.usd || 3.75;
const REGIONS = SZ.regions.map(r => [r.id, ...r.n, ...r.d, r.cur, r.wa]);
const CUR = { eg: ['جنيه مصري', 'EGP', 'بالجنيه المصري', 'Egyptian pound'], sa: ['ريال سعودي', 'SAR', 'بالريال السعودي', 'Saudi riyal'], us: ['دولار', 'USD', 'بالدولار', 'US dollar'] };

/* المشاريع */
const PRJS = vis(SZ.projects), PJ = Object.fromEntries(PRJS.map(p => [p.id, p]));
/* الخدمات */
const SV = {}; SZ.services.forEach(g => vis(g.items).forEach(s => { SV[s.id] = s }));
const GROUPS = SZ.services.map(g => ({ ar: [g.n[0]], en: [g.n[1]], items: vis(g.items).map(s => [s.id, ...s.n, ...s.d, s.get.map(x => x[0]).join('|'), s.get.map(x => x[1]).join('|'), PJ[s.prj] ? s.prj : '']) }));
const PRICE = Object.fromEntries(Object.values(SV).map(s => [s.id, [s.eg, s.sa, ...s.inc, s.m ? 1 : 0]]));
const real = a => (a || []).filter(id => SV[id]);
const QUICK = SZ.quick.map(q => [...q.n, real(q.sv)]).filter(q => q[2].length);
const WORK = PRJS.map(p => [p.id, ...p.n, ...p.k, ...p.h, ...p.d, SV[p.sv] ? p.sv : '']);
const PRJ = Object.fromEntries(PRJS.map(p => [p.id, { lg: p.logo, c: p.c, ...p.links }]));
/* الشبابيك 15 دايمًا: لو مشروع اتخفى أو اتمسح، اللي مالوش شباك بياخد مكانه */
const WIN = (() => { const w = SZ.windows.slice(0, 15).map(id => PJ[id] ? id : ''), rest = PRJS.map(p => p.id).filter(id => !w.includes(id)), all = PRJS.map(p => p.id); while (w.length < 15) w.push(''); let k = 0; return w.map(id => id || rest.shift() || all[k++ % all.length]) })();
const EXTRA = PRJS.some(p => !WIN.includes(p.id));

const OWN = vis(SZ.own).map(o => [o.id, ...o.n, ...o.k, ...o.d, ...o.st, o.c]), OW = vis(SZ.own);
const STEPS = SZ.steps.map(s => [s.icon, ...s.n, ...s.d]);
const PACKS = SZ.packs.map(p => ({ ar: p.n[0], en: p.n[1], tiers: vis(p.tiers).map(x => ({ ...x, sv: real(x.sv), q: x.q.length ? x.q : null })) })).filter(p => p.tiers.length);
const FAQ = vis(SZ.faq).map(q => [...q.q, ...q.a]);

/* الفريق */
const TEAM = vis(SZ.team.list), SANAD = { id: 'sanad', c: '#8A5CFB', n: ['سند', 'Sanad'], f: ['سند', 'Sanad'], t: ['المسؤول', 'He carries it'], face: 'img/snd/lobby-a.webp' };
const MAIN = TEAM.find(p => p.id === SZ.team.main) || TEAM[0], here = id => TEAM.some(p => p.id === id);
const SOC = Object.fromEntries(TEAM.map(p => [p.id, p.links]));
const BUILD = SZ.build.map(b => { const w = b.who.filter(here); return [...b.n, ...b.d, ...b.get, w.length ? w : [MAIN.id]] });
const SAY = Object.fromEntries(Object.values(SV).filter(s => s.say[0]).map(s => [s.id, [s.who, ...s.say]]));

/* الأدوار: اللي في صورة الأوضة، واللي اتضاف فوقها من اللوحة (ov) */
const CREW = SZ.floors.map(f => f.crew.filter(c => here(c.id)).map(c => [c.id, ...c.box, ...c.say, c.img || '']));
const SPOT = [{ im: 'design', a: [100, 42], b: [100, 54] }, { im: 'code', a: [100, 50], b: [100, 54] }, { im: 'studio', a: [100, 50], b: [100, 50] }, { im: 'tv', a: [100, 50], b: [100, 50] }, { im: 'gallery', a: [100, 50], b: [100, 50] }, { im: 'lobby', a: [100, 46], b: [100, 60] }];
const SND = SZ.floors.map((f, i) => ({ ...SPOT[i], box: f.sanad.box, hi: f.sanad.hi, say: f.sanad.say, end: f.sanad.end || ['', ''], re: f.sanad.re && f.sanad.re.say[0] ? [f.sanad.re.who, ...f.sanad.re.say] : null }));
const PAN0 = SZ.floors.map(f => f.pan);

/* مقاسات ثابتة على صور الأدوار (1344×756). متتغيرش إلا لو الصورة نفسها اتغيرت */
const SCR = {
 design: [527, 320, 287, 137.5], poster: [[1140, 229], [1206.5, 212.5], [1206.5, 436], [1140, 427.5]],
 code: [[485.5, 378, 120.5, 81], [610, 378, 121, 81], [736.5, 378, 122, 81]],
 studio: [540, 322, 262, 160], mon: [[1122.5, 379.5], [1201.8, 377.7], [1201.8, 464.5], [1122.5, 455.4]],
 tv: [[420.7, 455.5, 54, 44], [523.2, 456, 55, 43.5], [632, 440.5, 68, 55], [751.4, 453.6, 58, 46], [853.9, 455.2, 56.4, 45]],
};
const HAND0 = { tarek: [1093, 500], abdulrahman: [1030, 470], ahmed: [835, 480], abdallah: [390, 450], mahmoud: [320, 520] };
const HANDS = Object.fromEntries(CREW[4].map(c => [c[0], !c[7] && HAND0[c[0]] || [c[1] + c[3] / 2, c[2] + c[4] * .42]]));
const POSTERS = ['post/p-ledger', 'post/p-site', 'post/p-wish', 'post/p-id'];
const CTRY = { eg: ['مصر', 'Egypt'], sa: ['السعودية', 'Saudi Arabia'], ae: ['الإمارات', 'UAE'], kw: ['الكويت', 'Kuwait'], qa: ['قطر', 'Qatar'], bh: ['البحرين', 'Bahrain'], om: ['عُمان', 'Oman'], jo: ['الأردن', 'Jordan'], lb: ['لبنان', 'Lebanon'], sy: ['سوريا', 'Syria'], ps: ['فلسطين', 'Palestine'], iq: ['العراق', 'Iraq'], ly: ['ليبيا', 'Libya'], tn: ['تونس', 'Tunisia'], dz: ['الجزائر', 'Algeria'], ma: ['المغرب', 'Morocco'], mr: ['موريتانيا', 'Mauritania'], sd: ['السودان', 'Sudan'], ye: ['اليمن', 'Yemen'] };
const CATS = { app: ['تطبيقات', 'Apps'], sys: ['أنظمة', 'Systems'], brand: ['هويات', 'Identities'], ads: ['إعلانات', 'Ads'] };

/* عداد اللوحة: زيارة، وخدمة اتفتحت، ومشروع اتفتح، وضغطة واتساب. من غير كوكيز */
const HIT = (k, id = '') => { if (!SZ.live) return; try { navigator.sendBeacon('hit.php', new URLSearchParams({ k, id, l: document.documentElement.lang, r: PS.S.form.c || '', m: innerWidth < 900 ? 1 : 0 })) } catch {} };
