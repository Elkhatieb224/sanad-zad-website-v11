/* الصور والفيديو: قص، وشيل خلفية، ورفع. كل ده بيحصل على جهازك قبل ما الصورة تترفع */
const MEDIA = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  /* المقاسات المظبوطة لكل مكان في الموقع */
  const K = {
    project: { w: 960, h: 1200, t: 'صورة المشروع', hint: 'طولية 4:5. دي الصورة اللي في الشباك وفي صفحة المشروع.' },
    window: { w: 480, h: 600, t: 'صورة الشباك', hint: 'طولية 4:5.' },
    logo: { w: 600, h: 400, t: 'الشعار', hint: 'كارت بالعرض 3:2. اختار لون الخلفية اللي يبيّن الشعار.', bg: 1, fit: 1 },
    pack: { w: 900, h: 1125, t: 'صورة الباقة', hint: 'طولية 4:5.' },
    chlogo: { w: 560, h: 352, t: 'الشعار', hint: 'بيتحط على خلفية غامقة، فالأفضل يكون من غير خلفية.', alpha: 1, fit: 1 },
    wide: { w: 1280, h: 854, t: 'الصورة', hint: 'بالعرض 3:2.' },
    share: { w: 1200, h: 630, t: 'صورة المشاركة', hint: 'اللي بتظهر لما حد يبعت لينك الموقع على واتساب أو فيسبوك.', jpg: 1 },
    shot: { w: 960, h: 1200, t: 'صورة الخدمة', hint: 'بتظهر مكان العرض الحي.' },
    face: { w: 320, h: 320, t: 'صورة الوش', hint: 'بتظهر في الدواير الصغيرة. خلّي الوش مالي الدايرة.', alpha: 1, round: 1 },
    icon: { w: 300, h: 300, t: 'الأيقونة', hint: 'مربعة، ومن غير خلفية.', alpha: 1, fit: 1 },
    person: { cut: 1, max: 1480, t: 'صورة الشخص', hint: 'واقف ووشه للكاميرا، ومن الراس لحد نص الرجل زي باقي الفريق. الخلفية لازم تتشال.' },
    stand: { cut: 1, max: 1000, t: 'صورته جوّه الدور', hint: 'واقف وباين من الراس للجزمة، عشان رجله تبقى على الأرض.' },
  };
  const load = f => new Promise((ok, no) => { const i = new Image(), u = typeof f === 'string' ? f : URL.createObjectURL(f); i.onload = () => ok(i); i.onerror = () => no(new Error('الملف ده مش صورة بتتفتح. جرّب PNG أو JPG أو WebP.')); i.src = u });
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c };
  const blob = (c, jpg) => new Promise(r => c.toBlob(b => r(b), jpg ? 'image/jpeg' : 'image/webp', .92));
  function shrink(i, max) { const k = Math.min(1, max / Math.max(i.naturalWidth || i.width, i.naturalHeight || i.height)), c = cv((i.naturalWidth || i.width) * k, (i.naturalHeight || i.height) * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c }
  const clear = c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0, t = 0; for (let i = 3; i < d.length; i += 164) { t++; if (d[i] < 20) n++ } return n / t };
  /* شيل الخلفية السادة: بنبدأ من الحواف ونمشي طول ما اللون هو هو. ولو الخلفية خضرا، بنشيل الأخضر اللي جوّه كمان */
  function key(src, tol) {
    const w = src.width, h = src.height, o = cv(w, h), x = o.getContext('2d'); x.drawImage(src, 0, 0); const D = x.getImageData(0, 0, w, h), d = D.data, N = w * h, bg = new Uint8Array(N);
    const e = []; for (let i = 0; i < w; i += 3) e.push(i, i + w * 2); for (let j = 0; j < h * .6; j += 3) e.push(j * w, j * w + w - 1);
    const med = k => { const a = e.map(p => d[p * 4 + k]).sort((a, b) => a - b); return a[a.length >> 1] }, R = med(0), G = med(1), B = med(2), green = G > 90 && G > R * 1.35 && G > B * 1.35, T = tol * tol * 3;
    const near = p => { const q = p * 4, a = d[q] - R, b = d[q + 1] - G, c = d[q + 2] - B; return a * a + b * b + c * c < T || (green && d[q + 1] > 60 && d[q + 1] > d[q] * 1.25 && d[q + 1] > d[q + 2] * 1.25) };
    const st = new Int32Array(N); let n = 0; const put = p => { if (!bg[p] && near(p)) { bg[p] = 1; st[n++] = p } };
    for (let i = 0; i < w; i++) { put(i); put(N - w + i) } for (let j = 0; j < h; j++) { put(j * w); put(j * w + w - 1) }
    while (n) { const p = st[--n], c = p % w; if (c) put(p - 1); if (c < w - 1) put(p + 1); if (p >= w) put(p - w); if (p < N - w) put(p + w) }
    if (green) for (let p = 0; p < N; p++) if (!bg[p] && near(p)) bg[p] = 1;
    for (let p = 0; p < N; p++) { const q = p * 4; if (bg[p]) { d[q + 3] = 0; continue } let s = 0, k = 0; const c = p % w, r = p / w | 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const a = c + i, b = r + j; if (a < 0 || b < 0 || a >= w || b >= h) continue; k++; s += bg[b * w + a] } if (s) d[q + 3] = Math.round(d[q + 3] * Math.max(0, 1 - s / k * 1.25)); if (green && d[q + 1] > Math.max(d[q], d[q + 2])) d[q + 1] = Math.max(d[q], d[q + 2]) }
    x.putImageData(D, 0, 0); return o;
  }
  function trim(c, max) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, row = new Uint32Array(c.height), col = new Uint32Array(c.width); for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 40) { row[y]++; col[x]++ } const f = a => { let i = 0, j = a.length - 1; while (i < j && a[i] < 3) i++; while (j > i && a[j] < 3) j--; return [i, j] }, [t, b] = f(row), [l, r] = f(col), w = r - l + 1, h = b - t + 1, k = Math.min(1, max / h), o = cv(w * k, h * k); o.getContext('2d').drawImage(c, l, t, w, h, 0, 0, o.width, o.height); return o }

  /* نافذة التجهيز. بترجّع الصورة جاهزة للرفع، أو null لو اتقفلت */
  function edit(file, kind) {
    return new Promise(async (ok, no) => {
      let img; try { img = await load(file) } catch (e) { return no(e) }
      const s = K[kind], g = document.createElement('dialog'), src = shrink(img, 2000), has = clear(src) > .02; let done = null;
      g.innerHTML = `<div class="dh"><h2>${s.t}</h2><button type="button" class="b s m" data-no>إلغاء</button></div><div class="db"><div class="cr${s.cut || s.alpha ? ' ck' : ''}"><canvas></canvas></div><p class="hn">${s.hint}</p>
        ${s.cut ? '' : `<div class="f"><label class="fl" for="zm">التكبير</label><input type="range" id="zm" min="0" max="100" value="0"><p class="hn">اسحب الصورة بإيدك عشان تظبط مكانها.</p></div>`}
        ${s.bg ? `<div class="f"><span class="fl">لون الخلفية</span><input type="color" id="bg" value="#ffffff" aria-label="لون الخلفية"></div>` : ''}
        ${s.cut || s.alpha ? `<div class="f"><label class="sw"><input type="checkbox" id="ky"${has || !s.cut ? '' : ' checked'}><i></i>شيل الخلفية</label><div id="tw"><label class="fl" for="tl">قوة الشيل</label><input type="range" id="tl" min="6" max="90" value="30"></div><p class="hn">بيشتغل مع خلفية لون واحد، أبيض أو أخضر. لو الخلفية فيها تفاصيل، شيلها ببرنامج الأول وارفع PNG.</p></div>` : ''}</div>
        <div class="df"><button type="button" class="b" data-ok>استخدم الصورة</button></div>`;
      document.body.append(g); const c = $('canvas', g), x = c.getContext('2d'); let cur = src, z = 1, z0 = 1, px = 0, py = 0;
      const base = () => { const a = s.w / cur.width, b = s.h / cur.height; z0 = s.fit ? Math.min(a, b) * .82 : Math.max(a, b); if (kind === 'face') { z0 = Math.max(a, b); z = s.w / Math.min(cur.width, cur.height * .34); px = s.w / 2 - headX(cur) * z; py = s.h * .06 } else { z = z0; px = (s.w - cur.width * z) / 2; py = (s.h - cur.height * z) / 2 } zmSet() };
      const headX = m => { const h = Math.round(m.height * .14), d = m.getContext('2d').getImageData(0, 0, m.width, h).data; let a = 0, n = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 120) { a += (i >> 2) % m.width; n++ } return n > m.width * h / 4 * .96 || !n ? m.width / 2 : a / n };
      const ZM = () => z0 * 6, zmSet = () => { const e = $('#zm', g); if (e) e.value = Math.log(z / z0) / Math.log(6) * 100 };
      const lim = () => { if (s.fit || kind === 'face') { px = Math.max(-cur.width * z + 40, Math.min(s.w - 40, px)); py = Math.max(-cur.height * z + 40, Math.min(s.h - 40, py)) } else { px = Math.min(0, Math.max(s.w - cur.width * z, px)); py = Math.min(0, Math.max(s.h - cur.height * z, py)) } };
      const draw = f => { if (s.cut) { c.width = cur.width; c.height = cur.height; x.drawImage(cur, 0, 0); return } c.width = s.w; c.height = s.h; lim(); if (s.bg) { x.fillStyle = $('#bg', g).value; x.fillRect(0, 0, s.w, s.h) } else if (s.jpg) { x.fillStyle = '#0D0D25'; x.fillRect(0, 0, s.w, s.h) } x.imageSmoothingQuality = 'high'; x.drawImage(cur, px, py, cur.width * z, cur.height * z); if (s.round && !f) { x.save(); x.fillStyle = '#0D0D25b0'; x.beginPath(); x.rect(0, 0, s.w, s.h); x.moveTo(s.w, s.h / 2); x.arc(s.w / 2, s.h / 2, s.w / 2, 0, Math.PI * 2, true); x.closePath(); x.fill('evenodd'); x.restore() } };
      const rekey = first => { const k = $('#ky', g); cur = k && k.checked ? key(src, +$('#tl', g).value) : src; if ($('#tw', g)) $('#tw', g).hidden = !k.checked; if (s.cut) cur = trim(cur, s.max); if (first && !s.cut) base(); draw() };
      rekey(true); g.showModal();
      let tm; g.addEventListener('input', e => { if (e.target.id === 'zm') { const n = z0 * Math.pow(6, e.target.value / 100), cx = s.w / 2, cy = s.h / 2; px = cx - (cx - px) * n / z; py = cy - (cy - py) * n / z; z = n; draw() } if (e.target.id === 'bg') draw(); if (e.target.id === 'tl' || e.target.id === 'ky') { clearTimeout(tm); tm = setTimeout(rekey, 60) } });
      let m = null; c.addEventListener('pointerdown', e => { if (s.cut) return; m = [e.clientX, e.clientY, px, py]; c.setPointerCapture(e.pointerId) }); c.addEventListener('pointermove', e => { if (!m) return; const k = s.w / c.getBoundingClientRect().width; px = m[2] + (e.clientX - m[0]) * k; py = m[3] + (e.clientY - m[1]) * k; draw() }); c.addEventListener('pointerup', () => m = null);
      g.addEventListener('click', async e => { if (e.target.closest('[data-no]')) return g.close(); if (!e.target.closest('[data-ok]')) return; if (s.cut && clear(cur) < .02 && !confirm('الصورة لسه ليها خلفية، وهتظهر مستطيل في الموقع. تكمّل كده؟')) return; draw(true); const o = { blob: await blob(c, s.jpg), w: c.width, h: c.height, canvas: c }; if (kind === 'project') o.small = await blob((() => { const q = cv(480, 600), y = q.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, 480, 600); return q })()); done = o; g.close() });
      g.addEventListener('close', () => { g.remove(); ok(done) });
    });
  }
  const pick = accept => new Promise(r => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => r(i.files[0] || null); i.addEventListener('cancel', () => r(null)); i.click() });
  return { K, edit, pick, load };
})();
