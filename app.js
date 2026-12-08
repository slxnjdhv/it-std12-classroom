{
const L = window.LESSONS || [], CH = window.CHAPTERS || [];
const app = document.getElementById('app');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const cc = n => `var(--c${n})`;

/* ---------- progress store ---------- */
let S = {done:{}, score:{}};
try { S = Object.assign(S, JSON.parse(localStorage.getItem('it12') || '{}')); } catch(e) {}
const save = () => { try { localStorage.setItem('it12', JSON.stringify(S)); } catch(e) {} };

/* ---------- generated media for the try-it previews ---------- */
let toneURL = null, videoP = null;
function tone() {
  if (toneURL) return toneURL;
  const sr = 22050, notes = [523, 659, 784, 1046], dur = 0.35, n = Math.floor(sr * dur * notes.length);
  const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0,'RIFF'); v.setUint32(4, 36 + n*2, true); w(8,'WAVE'); w(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,n*2,true);
  for (let i = 0; i < n; i++) { const t = i / sr, k = Math.floor(t / dur), lt = t - k*dur; v.setInt16(44 + i*2, Math.sin(2*Math.PI*notes[k]*t) * Math.min(1, (dur-lt)*8) * 9000, true); }
  return toneURL = URL.createObjectURL(new Blob([buf], {type:'audio/wav'}));
}
function video() {
  if (videoP) return videoP;
  videoP = new Promise(res => {
    try {
      const c = document.createElement('canvas'); c.width = 320; c.height = 240; const g = c.getContext('2d');
      const st = c.captureStream(30), rec = new MediaRecorder(st), parts = [];
      rec.ondataavailable = e => parts.push(e.data);
      rec.onstop = () => res(URL.createObjectURL(new Blob(parts, {type:'video/webm'})));
      let f = 0; const t0 = performance.now();
      const draw = () => { f++; const x = 40 + (f*4) % 240;
        g.fillStyle = '#bfe3ee'; g.fillRect(0,0,320,240); g.fillStyle = '#a8551b'; g.fillRect(0,190,320,50);
        g.fillStyle = '#d6127e'; g.beginPath(); g.arc(x, 150 - Math.abs(Math.sin(f/8))*90, 22, 0, 7); g.fill();
        g.fillStyle = '#13242e'; g.font = 'bold 20px sans-serif'; g.fillText('movie.mp4 (sample)', 12, 30);
        if (performance.now() - t0 < 3000) requestAnimationFrame(draw); else rec.stop(); };
      rec.start(); draw();
    } catch(e) { res(null); }
  });
  return videoP;
}
const SCENE = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#bfe3ee"/><circle cx="320" cy="60" r="40" fill="#f2b705"/><polygon points="160,260 250,120 340,260" fill="#7a8f99"/><polygon points="250,120 225,160 275,160" fill="#fff"/><rect x="30" y="150" width="120" height="110" fill="#d6127e"/><polygon points="20,155 90,100 160,155" fill="#a8551b"/><rect x="75" y="205" width="30" height="55" fill="#13242e"/><rect y="260" width="400" height="40" fill="#5c8a3a"/></svg>`);
const SHIM = `<script>(function(){var n=0;function t(m){var d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;left:8px;right:8px;bottom:'+(8+(n++%3)*48)+'px;background:#13242e;color:#fff;padding:10px 12px;border-radius:8px;font:15px sans-serif;z-index:99999;box-shadow:0 3px 0 #d6127e';document.documentElement.appendChild(d);setTimeout(function(){d.remove();n=Math.max(0,n-1)},4000)}
window.alert=function(m){t('alert: '+m)};window.confirm=function(m){t('confirm box: '+m+'  (OK pressed)');return true};window.prompt=function(m,d){t('prompt box: '+m);return d||''};window.print=function(){t('print(): the print dialog would open')};window.close=function(){t('close(): the window would close')};
window.open=function(){t('open(): a new browser window opens');var w={closed:false,document:{write:function(h){t('New window shows: '+String(h).replace(/<[^>]+>/g,''))},body:{style:{}}},close:function(){t('new window closed')}};return w};
document.addEventListener('submit',function(e){e.preventDefault();t('Form is valid and submitted (a real site sends it to the server)')});window.onerror=function(m,s,l){t('Error: '+m+' (line '+l+')')}})()<\/script>`;
async function prep(code) {
  let c = code.replace(/(<source[^>]*?)\s+type=("[^"]*"|'[^']*')/gi, '$1');
  c = c.replace(/(src|href)=(["'])[^"']*\.(mp3|ogg|wav|opus)\2/gi, (m, a) => `${a}="${tone()}"`);
  if (/\.(mp4|webm)["']/i.test(c)) { const u = await video(); if (u) c = c.replace(/(src)=(["'])[^"']*\.(mp4|webm)\2/gi, `src="${u}"`); }
  c = c.replace(/src=(["'])[^"']*\.(jpe?g|png|gif)\1/gi, `src="${SCENE}"`);
  if (/<head[^>]*>/i.test(c)) return c.replace(/<head[^>]*>/i, m => m + SHIM);
  if (/<html[^>]*>/i.test(c)) return c.replace(/<html[^>]*>/i, m => m + SHIM);
  return SHIM + c;
}
async function show(frame, code) { frame.srcdoc = await prep(code); }

/* ---------- icons for flow nodes ---------- */
const IC = {
  browser:'<rect x="6" y="10" width="52" height="42" rx="5" fill="#fff" stroke="currentColor" stroke-width="3"/><rect x="6" y="10" width="52" height="10" rx="4" fill="currentColor"/><rect x="13" y="27" width="26" height="5" rx="2" fill="#d6127e"/><rect x="13" y="37" width="38" height="4" rx="2" fill="#bfe3ee"/><rect x="13" y="44" width="30" height="4" rx="2" fill="#bfe3ee"/>',
  server:'<rect x="16" y="6" width="32" height="52" rx="4" fill="#13242e"/><rect x="21" y="13" width="22" height="7" rx="2" fill="#bfe3ee"/><rect x="21" y="25" width="22" height="7" rx="2" fill="#bfe3ee"/><rect x="21" y="37" width="22" height="7" rx="2" fill="#bfe3ee"/><circle cx="40" cy="51" r="3" fill="#4fd39b"/>',
  db:'<ellipse cx="32" cy="14" rx="20" ry="7" fill="#a8551b"/><path d="M12 14v34c0 4 9 8 20 8s20-4 20-8V14c0 4-9 7-20 7s-20-3-20-7z" fill="#c9773a"/><path d="M12 30c0 4 9 7 20 7s20-3 20-7M12 42c0 4 9 7 20 7s20-3 20-7" fill="none" stroke="#a8551b" stroke-width="2"/>',
  person:'<circle cx="32" cy="18" r="11" fill="#a8551b"/><path d="M12 58c0-14 9-22 20-22s20 8 20 22z" fill="#1868a8"/>',
  shop:'<rect x="10" y="26" width="44" height="30" fill="#fff" stroke="currentColor" stroke-width="3"/><path d="M6 26l6-14h40l6 14z" fill="#d6127e"/><rect x="26" y="38" width="12" height="18" fill="#13242e"/>',
  cloud:'<path d="M18 46a12 12 0 0 1 1-24 16 16 0 0 1 30 4 10 10 0 0 1-1 20z" fill="#bfe3ee" stroke="currentColor" stroke-width="3"/>',
  spider:'<circle cx="32" cy="32" r="12" fill="#13242e"/><path d="M20 28L6 18M20 36L6 46M44 28l14-10M44 36l14 10M24 22L16 8M40 22l8-14" stroke="#13242e" stroke-width="3" fill="none"/><circle cx="28" cy="30" r="2.5" fill="#fff"/><circle cx="36" cy="30" r="2.5" fill="#fff"/>',
  gov:'<path d="M8 22L32 8l24 14z" fill="#a8551b"/><rect x="10" y="22" width="44" height="5" fill="#13242e"/><rect x="14" y="28" width="6" height="22" fill="#7a8f99"/><rect x="29" y="28" width="6" height="22" fill="#7a8f99"/><rect x="44" y="28" width="6" height="22" fill="#7a8f99"/><rect x="8" y="50" width="48" height="6" fill="#13242e"/>',
  phone:'<rect x="18" y="4" width="28" height="56" rx="6" fill="#13242e"/><rect x="21" y="11" width="22" height="38" fill="#bfe3ee"/><circle cx="32" cy="54" r="2.5" fill="#fff"/>',
  lock:'<path d="M20 28v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#13242e" stroke-width="5"/><rect x="14" y="28" width="36" height="28" rx="4" fill="#d6127e"/><circle cx="32" cy="40" r="4" fill="#fff"/>',
  chip:'<rect x="16" y="16" width="32" height="32" rx="4" fill="#13242e"/><rect x="24" y="24" width="16" height="16" fill="#4fd39b"/><path d="M22 10v6M32 10v6M42 10v6M22 48v6M32 48v6M42 48v6M10 22h6M10 32h6M10 42h6M48 22h6M48 32h6M48 42h6" stroke="#13242e" stroke-width="3"/>'
};
const icon = k => `<svg viewBox="-7 -7 78 78" aria-hidden="true" style="color:#13242e"><rect x="-7" y="-7" width="78" height="78" rx="18" fill="#eef5f0" stroke="#bfd4cc" stroke-width="2"/>${IC[k] || IC.browser}</svg>`;

/* ---------- step player used by build / flow / trace ---------- */
function player(el, count, render, opts = {}) {
  let i = -1, playing = false, token = 0;
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  ctl.innerHTML = `<button class="pri" data-a="play">▶ Play</button><button data-a="next">Next step</button><button data-a="reset">Restart</button><span class="stepn"></span>`;
  el.appendChild(ctl);
  const sn = ctl.querySelector('.stepn'), pb = ctl.querySelector('[data-a=play]');
  const go = async (k, tk) => { i = k; sn.textContent = `step ${i + 1} / ${count}`; await render(i, tk, () => tk !== token); };
  const stop = () => { playing = false; token++; pb.textContent = '▶ Play'; };
  ctl.addEventListener('click', async e => {
    const a = e.target.closest('button')?.dataset.a; if (!a) return;
    if (a === 'reset') { stop(); i = -1; sn.textContent = ''; opts.reset && opts.reset(); return; }
    if (a === 'next') { stop(); const tk = token; if (i < count - 1) await go(i + 1, tk); return; }
    if (playing) { stop(); return; }
    playing = true; pb.textContent = '❚❚ Pause'; const tk = ++token;
    if (i >= count - 1) { i = -1; opts.reset && opts.reset(); }
    while (playing && tk === token && i < count - 1) { await go(i + 1, tk); if (tk !== token) return; await sleep(opts.gap || 1600); }
    if (tk === token) stop();
  });
  opts.reset && opts.reset();
}

/* ---------- widgets ---------- */
const W = {};
W.build = (el, c) => {
  const lines = c.code.replace(/^\n/, '').split('\n');
  el.innerHTML += `<div class="split"><div><p class="lbl">Code being typed</p><pre class="code"><code></code></pre></div><div><p class="lbl">What the browser shows</p><div class="bwin"><div class="bar"><i></i><i></i><i></i> ${esc(c.file || 'index.html')}</div><iframe class="frame" title="preview"></iframe></div></div></div><div class="cap">Press Play to watch the page being built line by line.</div>`;
  const pre = el.querySelector('pre code'), fr = el.querySelector('iframe'), cap = el.querySelector('.cap');
  let shown = 0;
  const paint = (n, partial = '') => { pre.innerHTML = lines.slice(0, n).map(l => `<span class="ln">${esc(l) || ' '}</span>`).join('') + (partial !== null && partial !== '' ? `<span class="ln typing">${esc(partial)}</span>` : ''); pre.parentElement.scrollTop = 1e6; };
  player(el, c.steps.length, async (k, tk, dead) => {
    const s = c.steps[k], to = s.upto;
    cap.innerHTML = s.note;
    if (to < shown) shown = 0;
    for (let n = shown; n < to; n++) {
      if (!RM) for (let ch = 0; ch <= lines[n].length; ch += 2) { if (dead()) return; paint(n, lines[n].slice(0, ch)); await sleep(14); }
      paint(n + 1);
    }
    shown = to; paint(to); show(fr, lines.slice(0, to).join('\n'));
  }, {reset: () => { shown = 0; paint(0); fr.srcdoc = ''; cap.textContent = 'Press Play to watch the page being built line by line.'; }, gap: 2200});
};
W.flow = (el, c) => {
  el.innerHTML += `<div class="flow"><div class="nodes">${c.nodes.map(n => `<div class="node">${icon(n.icon)}<span>${esc(n.label)}</span></div>`).join('')}</div><div class="lane"><span class="token" style="opacity:0"></span></div></div><div class="cap">Press Play to watch what travels between them.</div>`;
  const nodes = [...el.querySelectorAll('.node')], tok = el.querySelector('.token'), lane = el.querySelector('.lane'), cap = el.querySelector('.cap');
  const x = idx => { const r = nodes[idx].getBoundingClientRect(), b = lane.getBoundingClientRect(); return r.left + r.width / 2 - b.left; };
  const ix = id => c.nodes.findIndex(n => n.id === id);
  player(el, c.steps.length, async (k, tk, dead) => {
    const s = c.steps[k], f = ix(s.f), t = ix(s.t ?? s.f);
    nodes.forEach(n => n.classList.remove('act'));
    tok.style.transition = 'none'; tok.style.left = x(f) + 'px'; tok.textContent = s.m; tok.style.opacity = 1;
    cap.innerHTML = `<b>${k + 1}.</b> ${s.n}`;
    nodes[f].classList.add('act');
    await sleep(60); if (dead()) return;
    tok.style.transition = ''; tok.style.left = x(t) + 'px';
    await sleep(RM ? 0 : 950); if (dead()) return;
    nodes.forEach(n => n.classList.remove('act')); nodes[t].classList.add('act');
  }, {reset: () => { tok.style.opacity = 0; nodes.forEach(n => n.classList.remove('act')); cap.textContent = 'Press Play to watch what travels between them.'; }, gap: 1900});
};
W.trace = (el, c) => {
  const lines = c.code.replace(/^\n/, '').split('\n');
  el.innerHTML += `<div class="trace"><div><p class="lbl">Program</p><pre class="code">${lines.map(l => `<span class="ln">${esc(l) || ' '}</span>`).join('')}</pre></div><div class="vars"><p class="lbl">Variables in memory</p><div class="vt"></div><p class="lbl" style="margin-top:10px">${esc(c.outLabel || 'Output')}</p><div class="outbox"></div></div></div><div class="cap">Press Play or Next step to run the program one line at a time.</div>`;
  const ls = [...el.querySelectorAll('.ln')], vt = el.querySelector('.vt'), ob = el.querySelector('.outbox'), cap = el.querySelector('.cap');
  let prev = {};
  const vars = v => { const ks = Object.keys(v); vt.innerHTML = ks.length ? `<table><tr><th>Name</th><th>Value</th></tr>${ks.map(k => `<tr><td>${esc(k)}</td><td class="${prev[k] !== v[k] ? 'ch' : ''}">${esc(v[k])}</td></tr>`).join('')}</table>` : '<p class="lbl">(none yet)</p>'; prev = {...v}; };
  player(el, c.steps.length, async k => {
    const s = c.steps[k];
    ls.forEach((l, i) => l.classList.toggle('hl', i === s.l));
    ls[s.l]?.scrollIntoView({block:'nearest'});
    vars(s.v || {}); ob.textContent = s.o || ''; cap.innerHTML = s.n;
  }, {reset: () => { ls.forEach(l => l.classList.remove('hl')); prev = {}; vars({}); ob.textContent = ''; cap.textContent = 'Press Play or Next step to run the program one line at a time.'; }, gap: 1300});
};
W.switch = (el, c) => {
  el.innerHTML += `<div class="opts">${c.options.map((o, i) => `<button data-i="${i}">${esc(o.label)}</button>`).join('')}</div><div class="split"><div><p class="lbl">The CSS / HTML for this choice</p><pre class="code"><code></code></pre><div class="cap"></div></div><div><p class="lbl">Result</p><div class="bwin"><div class="bar"><i></i><i></i><i></i> preview</div><iframe class="frame" title="preview"></iframe></div></div></div>`;
  const bs = [...el.querySelectorAll('.opts button')], code = el.querySelector('pre code'), fr = el.querySelector('iframe'), cap = el.querySelector('.cap');
  const pick = i => { const o = c.options[i]; bs.forEach((b, k) => b.classList.toggle('on', k === i));
    code.textContent = o.show || o.css || o.html; cap.innerHTML = o.note;
    show(fr, `<!DOCTYPE html><html><head><style>body{font-family:Arial,sans-serif;margin:10px}${c.css || ''}${o.css || ''}</style></head><body>${o.html || c.html}</body></html>`); };
  el.querySelector('.opts').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  pick(0);
};
W.sort = (el, c) => {
  el.innerHTML += `<p class="sub">Tap a card, then tap the box it belongs in. <b class="sc">0 / ${c.items.length}</b></p><div class="chips"></div><div class="buckets">${c.buckets.map((b, i) => `<div class="bucket" data-b="${i}" role="button" tabindex="0"><h4>${esc(b)}</h4></div>`).join('')}</div><div class="ctl"><button data-r>Shuffle and restart</button></div><div class="cap">Pick a card first.</div>`;
  const chips = el.querySelector('.chips'), bk = [...el.querySelectorAll('.bucket')], sc = el.querySelector('.sc'), cap = el.querySelector('.cap');
  let sel = null, got = 0;
  const start = () => { got = 0; sel = null; sc.textContent = `0 / ${c.items.length}`; bk.forEach(b => b.querySelectorAll('.chip').forEach(x => x.remove()));
    chips.innerHTML = c.items.map((it, i) => [it, i]).sort(() => Math.random() - .5).map(([it, i]) => `<button class="chip" data-i="${i}">${esc(it[0])}</button>`).join(''); cap.textContent = 'Pick a card first.'; };
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; chips.querySelectorAll('.chip').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; });
  const drop = b => { if (!sel) { cap.textContent = 'Pick a card first, then a box.'; return; }
    const it = c.items[+sel.dataset.i];
    if (it[1] === +b.dataset.b) { const s = document.createElement('span'); s.className = 'chip'; s.textContent = it[0]; b.appendChild(s); sel.remove(); sel = null; got++; sc.textContent = `${got} / ${c.items.length}`; cap.innerHTML = '✓ Correct. ' + (it[2] || ''); if (got === c.items.length) cap.innerHTML = '<b>All sorted!</b> ' + (it[2] || ''); }
    else { sel.classList.remove('bad'); void sel.offsetWidth; sel.classList.add('bad'); cap.innerHTML = `✗ Not "${esc(c.buckets[+b.dataset.b])}". Think again.`; } };
  bk.forEach(b => { b.addEventListener('click', () => drop(b)); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(b); } }); });
  el.querySelector('[data-r]').addEventListener('click', start); start();
};
W.array = (el, c) => {
  el.innerHTML += `<p class="lbl">${esc(c.label || 'The array')}</p><div class="arr ${c.chars ? 'chars' : ''}"></div><div class="opts" style="margin-top:12px">${c.ops.map((o, i) => `<button data-i="${i}">${esc(o.label)}</button>`).join('')}<button data-r>Reset</button></div><div class="cap">Tap a method to see what it does.</div>`;
  const box = el.querySelector('.arr'), cap = el.querySelector('.cap');
  const init = () => c.items.map((v, i) => ({k: c.keys ? c.keys[i] : i, v}));
  let st = init();
  const draw = (hi = []) => { box.innerHTML = st.map((x, i) => `<div class="cell ${hi.includes(i) ? 'hi' : ''}"><b>${esc(x.v)}</b><small>${esc(c.keys ? x.k : i)}</small></div>`).join(''); };
  el.querySelector('.opts').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    el.querySelectorAll('.opts button').forEach(x => x.classList.remove('on'));
    if (b.hasAttribute('data-r')) { st = init(); draw(); cap.textContent = 'Reset to the starting values.'; return; }
    b.classList.add('on'); const r = c.ops[+b.dataset.i].run(st.map(x => ({...x})));
    if (r.st) st = c.keys ? r.st : r.st.map((x, i) => ({k: i, v: x.v}));
    draw(r.hi || []); cap.innerHTML = r.m; });
  draw();
};
W.imap = el => {
  const A = [{s:'rect', c:'30,100,160,260', h:'house.html', t:'Rectangle: 4 numbers = top-left corner (x1,y1) and bottom-right corner (x2,y2).', d:'<rect x="30" y="100" width="130" height="160"/>'},
    {s:'circle', c:'320,60,40', h:'sun.html', t:'Circle: 3 numbers = centre x, centre y and radius.', d:'<circle cx="320" cy="60" r="40"/>'},
    {s:'poly', c:'160,260,250,120,340,260', h:'mountain.html', t:'Poly: an x,y pair for every corner. This triangle has 3 corners, so 6 numbers.', d:'<polygon points="160,260 250,120 340,260"/>'}];
  el.innerHTML += `<div class="split"><div><p class="lbl">Tap the house, sun or mountain (hotspots)</p><svg viewBox="0 0 400 300" style="width:100%;border-radius:10px;border:2px solid var(--ink);display:block"><image href="${SCENE}" width="400" height="300"/>${A.map((a, i) => a.d.replace('/>', ` data-i="${i}" fill="#d6127e" fill-opacity="0" stroke="#d6127e" stroke-width="0" style="cursor:pointer"/>`)).join('')}</svg></div><div><p class="lbl">HTML image map code</p><pre class="code"><code></code></pre></div></div><div class="cap">Tap a shape on the picture.</div>`;
  const code = el.querySelector('pre code'), cap = el.querySelector('.cap'), shapes = [...el.querySelectorAll('[data-i]')];
  const paint = k => { code.innerHTML = [`&lt;img src="scene.jpg" usemap="#city" alt="City scene"&gt;`, `&lt;map name="city"&gt;`, ...A.map((a, i) => `<span class="ln ${i === k ? 'hl' : ''}">  &lt;area shape="${a.s}" coords="${a.c}" href="${a.h}" alt="${a.h.replace('.html','')}"&gt;</span>`), `&lt;/map&gt;`].map(x => x.startsWith('<span') ? x : `<span class="ln">${x}</span>`).join('');
    shapes.forEach((s, i) => { s.setAttribute('fill-opacity', i === k ? .35 : 0); s.setAttribute('stroke-width', i === k ? 4 : 0); }); if (k > -1) cap.innerHTML = `<b>shape="${A[k].s}"</b>: ${A[k].t} Clicking it opens <code>${A[k].h}</code>.`; };
  shapes.forEach(s => s.addEventListener('click', () => paint(+s.dataset.i)));
  paint(-1);
};
W.seo = el => {
  el.innerHTML += `<div class="field"><label for="seo-t">Page &lt;title&gt; (best: up to 60 characters)</label><input id="seo-t" value="Shivaji Science College Pune | Admissions 2027"><div class="meter"><i id="seo-tm"></i></div><span class="lbl" id="seo-tc"></span></div>
  <div class="field"><label for="seo-d">Meta description (best: 70 to 160 characters)</label><textarea id="seo-d" rows="3">Admissions open for Std XI and XII Science with IT. See courses, fees, labs and how to apply online before 30 June.</textarea><div class="meter"><i id="seo-dm"></i></div><span class="lbl" id="seo-dc"></span></div>
  <p class="lbl">How it looks in Google</p><div class="gres"><div class="u">https://www.example-college.in › admissions</div><div class="t" id="seo-gt"></div><div class="d" id="seo-gd"></div></div>`;
  const t = el.querySelector('#seo-t'), d = el.querySelector('#seo-d');
  const up = () => { const tl = t.value.length, dl = d.value.length;
    const tok = tl > 0 && tl <= 60, dok = dl >= 70 && dl <= 160;
    el.querySelector('#seo-tm').style.cssText = `width:${Math.min(100, tl / 60 * 100)}%;background:${tok ? 'var(--ok)' : 'var(--bad)'}`;
    el.querySelector('#seo-dm').style.cssText = `width:${Math.min(100, dl / 160 * 100)}%;background:${dok ? 'var(--ok)' : 'var(--bad)'}`;
    el.querySelector('#seo-tc').textContent = `${tl} characters, ${tok ? 'good' : tl > 60 ? 'too long: Google cuts it off' : 'empty'}`;
    el.querySelector('#seo-dc').textContent = `${dl} characters, ${dok ? 'good' : dl < 70 ? 'too short' : 'too long: Google cuts it off'}`;
    el.querySelector('#seo-gt').textContent = tl > 60 ? t.value.slice(0, 57) + '...' : t.value;
    el.querySelector('#seo-gd').textContent = dl > 160 ? d.value.slice(0, 157) + '...' : d.value; };
  t.addEventListener('input', up); d.addEventListener('input', up); up();
};
W.events = el => {
  el.innerHTML += `<div class="split"><div><div class="field"><label for="ev-i">Text box: click in it, type, select text, click outside</label><input id="ev-i" value="Select some of this text"></div><div class="field"><label for="ev-s">Drop-down: change the city</label><select id="ev-s"><option>Pune</option><option>Mumbai</option><option>Nagpur</option></select></div><button id="ev-b" type="button">Hover, then click me</button></div><div><p class="lbl">Events fired (newest on top)</p><ul class="evlog"><li>Waiting for you to do something…</li></ul></div></div>`;
  const log = el.querySelector('.evlog');
  const add = (n, what) => { const li = document.createElement('li'); li.textContent = `${n}  ← ${what}`; log.prepend(li); while (log.children.length > 7) log.lastChild.remove(); };
  const i = el.querySelector('#ev-i'), s = el.querySelector('#ev-s'), b = el.querySelector('#ev-b');
  i.addEventListener('focus', () => add('onfocus', 'box got focus')); i.addEventListener('blur', () => add('onblur', 'box lost focus'));
  i.addEventListener('change', () => add('onchange', 'content changed & left')); i.addEventListener('select', () => add('onselect', 'text selected'));
  i.addEventListener('keydown', e => add('onkeydown', `key "${e.key}" pressed down`)); i.addEventListener('keyup', e => add('onkeyup', `key "${e.key}" released`));
  s.addEventListener('change', () => add('onchange', `city is now ${s.value}`)); s.addEventListener('focus', () => add('onfocus', 'drop-down got focus'));
  b.addEventListener('mouseover', () => add('onmouseover', 'pointer came over button')); b.addEventListener('mouseout', () => add('onmouseout', 'pointer left button')); b.addEventListener('click', () => add('onclick', 'button clicked'));
};
W.cipher = el => {
  el.innerHTML += `<div class="field"><label for="cp-p">Plain text (readable)</label><input id="cp-p" value="Pay Rs 500 to Amit"></div><div class="field"><label for="cp-k">Secret key: shift each letter by <b id="cp-kv">3</b></label><input id="cp-k" type="range" min="1" max="25" value="3"></div>
  <div class="split"><div><p class="lbl">Cipher text (what a hacker sees on the internet)</p><div class="outbox" id="cp-c"></div></div><div><p class="lbl">Decrypted by receiver with the same key</p><div class="outbox" id="cp-d"></div></div></div><div class="cap">Same key to lock and unlock = <b>symmetric (private key)</b> encryption. Real websites use far stronger maths, but the idea is the same.</div>`;
  const sh = (s, k) => s.replace(/[a-z]/gi, ch => { const b = ch <= 'Z' ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b + k + 26) % 26 + b); });
  const p = el.querySelector('#cp-p'), k = el.querySelector('#cp-k');
  const up = () => { const key = +k.value, c = sh(p.value, key); el.querySelector('#cp-kv').textContent = key; el.querySelector('#cp-c').textContent = c; el.querySelector('#cp-d').textContent = sh(c, -key); };
  p.addEventListener('input', up); k.addEventListener('input', up); up();
};
W.cards = (el, c) => {
  el.innerHTML += `<div class="cards">${c.cards.map(x => `<div class="card" role="button" tabindex="0" data-f="${esc(x[0])}" data-b="${esc(x[1])}">${esc(x[0])}</div>`).join('')}</div>`;
  el.querySelectorAll('.card').forEach(d => { const t = () => { d.classList.toggle('flip'); d.textContent = d.classList.contains('flip') ? d.dataset.b : d.dataset.f; };
    d.addEventListener('click', t); d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } }); });
};

/* ---------- try it ---------- */
function tryIt(el, t) {
  if (!t) return;
  if (t.oral) { el.innerHTML = `<p class="task">Theory day: no coding. Ask these aloud and let the student answer in full sentences, the way they would write in the exam.</p><ol class="oral txt">${t.oral.map(q => `<li>${q}</li>`).join('')}</ol>`; return; }
  if (t.php) {
    el.innerHTML = `<div class="task txt">${t.task}</div><div class="split"><div><p class="lbl">${esc(t.file || 'program.php')}: save in C:/xampp/htdocs and open http://localhost/${esc(t.file || 'program.php')}</p><pre class="code"><code>${esc(t.php.replace(/^\n/, ''))}</code></pre><div class="ctl"><button data-copy>Copy code</button><button class="pri" data-rev>Reveal output</button></div></div><div><p class="lbl">Output in the browser</p><div class="bwin"><div class="bar"><i></i><i></i><i></i> localhost/${esc(t.file || 'program.php')}</div><iframe class="frame" title="output"></iframe></div></div></div>`;
    const fr = el.querySelector('iframe');
    fr.srcdoc = '<p style="font:16px Arial;color:#555;padding:12px">Predict the output first. Write it in the notebook, then press Reveal output.</p>';
    el.querySelector('[data-rev]').addEventListener('click', () => { fr.srcdoc = `<body style="font:16px 'Times New Roman',serif;margin:10px">${t.out}</body>`; });
    copyBtn(el.querySelector('[data-copy]'), t.php.replace(/^\n/, ''));
    return;
  }
  const start = t.code.replace(/^\n/, '');
  el.innerHTML = `<div class="task txt">${t.task}</div><div class="split"><div><p class="lbl">Edit the code (it is real HTML / CSS / JavaScript)</p><textarea class="ed" spellcheck="false" aria-label="Code editor"></textarea><div class="ctl"><button class="pri" data-run>▶ Run</button><button data-reset>Reset code</button><button data-copy>Copy</button></div></div><div><p class="lbl">Live result</p><div class="bwin"><div class="bar"><i></i><i></i><i></i> ${esc(t.file || 'index.html')}</div><iframe class="frame" title="Live result"></iframe></div></div></div>`;
  const ta = el.querySelector('textarea'), fr = el.querySelector('iframe');
  ta.value = start;
  ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); show(fr, ta.value); } });
  el.querySelector('[data-run]').addEventListener('click', () => show(fr, ta.value));
  el.querySelector('[data-reset]').addEventListener('click', () => { ta.value = start; show(fr, start); });
  copyBtn(el.querySelector('[data-copy]'), () => ta.value);
  show(fr, start);
}
function copyBtn(b, txt) { b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(typeof txt === 'function' ? txt() : txt); b.textContent = 'Copied ✓'; } catch(e) { b.textContent = 'Select & copy manually'; } setTimeout(() => b.textContent = 'Copy code', 1800); }); }

/* ---------- quiz ---------- */
const ansText = q => q.fill ? esc(q.fill[0]) : 'tf' in q ? (q.tf ? 'True' : 'False') : Array.isArray(q.a) ? q.a.map(i => q.o[i]).join(', ') : q.o[q.a];
function quiz(el, qs, day) {
  let right = 0, answered = 0;
  el.innerHTML = `<div class="qtop"><span class="score">0 / ${qs.length}</span><span class="lbl">Board-style questions. Answer, then read why.</span><button data-retry>Retry quiz</button></div><div class="qz">${qs.map((q, i) => {
    const kind = q.fill ? 'fill' : 'tf' in q ? 'tf' : Array.isArray(q.a) ? 'multi' : 'one';
    const hint = kind === 'multi' ? ` <small>(select ${q.a.length} correct)</small>` : kind === 'tf' ? ' <small>(true or false)</small>' : '';
    const body = kind === 'fill' ? `<div class="fillrow"><input aria-label="Your answer" placeholder="Type the answer"><button data-chk>Check</button></div>`
      : `<div class="os">${(kind === 'tf' ? ['True', 'False'] : q.o).map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}${kind === 'multi' ? '<button class="pri" data-chk>Check</button>' : ''}</div>`;
    return `<div class="q" data-i="${i}" data-kind="${kind}"><div class="qt">Q${i + 1}. ${q.q}${hint}</div>${body}<div class="why"></div></div>`; }).join('')}</div>`;
  const sc = el.querySelector('.score');
  const finish = (box, ok, q) => { box.classList.add('done', ok ? 'right' : 'wrong'); answered++; if (ok) right++;
    box.querySelector('.why').innerHTML = `${ok ? '✓ Correct.' : `✗ Answer: <b>${ansText(q)}</b>.`} ${q.why || ''}`;
    sc.textContent = `${right} / ${qs.length}`;
    if (answered === qs.length) { S.score[day] = [right, qs.length]; save(); sc.textContent = `${right} / ${qs.length} ${right / qs.length >= .8 ? '· well done' : '· revise and retry'}`; } };
  el.querySelectorAll('.q').forEach(box => { const q = qs[+box.dataset.i], kind = box.dataset.kind;
    box.addEventListener('click', e => { if (box.classList.contains('done')) return; const b = e.target.closest('button'); if (!b) return;
      if (kind === 'one' || kind === 'tf') { const k = +b.dataset.k, good = kind === 'tf' ? (q.tf ? 0 : 1) : q.a;
        box.querySelectorAll('.os button').forEach((x, j) => { if (j === good) x.classList.add('good'); else if (j === k) x.classList.add('no'); }); finish(box, k === good, q); }
      else if (kind === 'multi') { if (b.dataset.k !== undefined) { b.classList.toggle('pick'); return; }
        const picked = [...box.querySelectorAll('.os button.pick')].map(x => +x.dataset.k);
        if (picked.length !== q.a.length) { box.querySelector('.why').style.display = 'block'; box.querySelector('.why').textContent = `Select exactly ${q.a.length}.`; return; }
        box.querySelector('.why').style.display = '';
        box.querySelectorAll('.os button[data-k]').forEach(x => { const k = +x.dataset.k; if (q.a.includes(k)) x.classList.add('good'); else if (picked.includes(k)) x.classList.add('no'); });
        finish(box, picked.sort().join() === [...q.a].sort().join(), q); }
      else if (kind === 'fill' && b.hasAttribute('data-chk')) chkFill(box, q); });
    if (kind === 'fill') box.querySelector('input').addEventListener('keydown', e => { if (e.key === 'Enter' && !box.classList.contains('done')) chkFill(box, q); });
  });
  const norm = s => s.toLowerCase().replace(/[\s<>()"'.]/g, '');
  function chkFill(box, q) { const v = box.querySelector('input').value; if (!v.trim()) return; finish(box, q.fill.some(f => norm(f) === norm(v)), q); }
  el.querySelector('[data-retry]').addEventListener('click', () => quiz(el, qs, day));
}

/* ---------- pages ---------- */
function home() {
  document.title = 'IT Std XII Classroom';
  const done = L.filter(l => S.done[l.day]).length, next = (L.find(l => !S.done[l.day]) || L[0]).day;
  const sc = Object.values(S.score), avg = sc.length ? Math.round(sc.reduce((a, s) => a + s[0] / s[1], 0) / sc.length * 100) : null;
  app.innerHTML = `<section class="band hero"><div class="wrap"><div class="row"><div><h1>Information Technology, Std XII: 30 one-hour classes</h1><p class="lead">The whole Balbharati textbook as a route of daily stops. Every class has a recap, an animated demo, live code to edit, a board-style quiz and homework.</p></div><div class="stat"><div><b>${done}<small style="font-size:.5em">/30</small></b><span>classes done</span></div><div><b>${avg === null ? '–' : avg + '%'}</b><span>average quiz score</span></div><div style="display:flex;flex-direction:column;gap:8px"><a class="btn" href="#exam">Exam pattern &amp; mock paper</a><a class="btn pri" href="#day-${next}" style="background:var(--ink);color:var(--bg)">Start Day ${next} →</a></div></div></div>
  <div class="mapfig" id="mapfig"><svg id="map" role="img" aria-label="Route map of 30 daily classes"></svg></div>
  <div class="legend">${CH.map(c => `<span><i style="background:${cc(c.n)}"></i>Ch ${c.n}: ${esc(c.name)}</span>`).join('')}<span><i style="background:var(--bg);border:3px solid var(--mag)"></i>next class</span></div></div></section>
  <section class="band"><div class="wrap"><h2>How every one-hour class runs</h2><div class="hour"><div><b>5 min</b>Recap</div><div><b>20 min</b>Learn with the animated demo</div><div><b>20 min</b>Try it: edit and run code</div><div><b>10 min</b>Quiz</div><div><b>5 min</b>Homework</div></div>
  <p style="margin-top:14px;max-width:70ch">Press <b>Start class</b> in the top bar to run a 60-minute clock that shows which part you should be on. Practical exams usually come before the theory paper, so the coding chapters (3 and 5) come early.</p>
  <div class="chs">${CH.map(c => `<div class="ch" style="--cc:${cc(c.n)}"><h3>Chapter ${c.n}: ${esc(c.name)}</h3><small>${esc(c.info)}</small><ol>${L.filter(l => l.ch === c.n).map(l => `<li><a href="#day-${l.day}"><b>Day ${l.day}</b><span>${esc(l.title)}</span>${S.done[l.day] ? '<span class="tick">✓</span>' : ''}</a></li>`).join('')}</ol></div>`).join('')}</div></div></section>`;
  const fig = document.getElementById('mapfig'), svg = document.getElementById('map');
  const draw = () => { const Wd = fig.clientWidth; if (!Wd) return;
    const n = Wd >= 1000 ? 10 : Wd >= 700 ? 8 : Wd >= 520 ? 6 : 5, lab = Wd >= 520, rh = lab ? 100 : 74, pad = lab ? 64 : 46, top = 44;
    const rows = Math.ceil(L.length / n), H = top + (rows - 1) * rh + (lab ? 76 : 50), sp = (Wd - pad * 2) / (n - 1);
    const P = L.map((l, i) => { const r = Math.floor(i / n), k = i % n; return {x: pad + (r % 2 ? n - 1 - k : k) * sp, y: top + r * rh, l, r}; });
    let seg = '';
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], col = cc(b.l.ch);
      const d = a.r === b.r ? `M${a.x},${a.y}L${b.x},${b.y}` : `M${a.x},${a.y}A${rh / 2},${rh / 2} 0 0 ${a.r % 2 ? 0 : 1} ${b.x},${b.y}`;
      seg += `<path d="${d}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    svg.setAttribute('viewBox', `0 0 ${Wd} ${H}`); svg.setAttribute('height', H);
    svg.innerHTML = `<defs><pattern id="ct" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11h22" stroke="var(--rule)" stroke-width="1"/></pattern></defs><rect width="${Wd}" height="${H}" fill="url(#ct)"/>${seg}` + P.map(p => { const dn = S.done[p.l.day], nx = p.l.day === next, col = cc(p.l.ch);
      return `<a href="#day-${p.l.day}" aria-label="Day ${p.l.day}: ${esc(p.l.title)}"><title>Day ${p.l.day}: ${esc(p.l.title)}</title>${nx ? `<circle cx="${p.x}" cy="${p.y}" r="24" fill="none" stroke="var(--mag)" stroke-width="3"><animate attributeName="r" values="22;30;22" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/></circle>` : ''}<circle cx="${p.x}" cy="${p.y}" r="18" fill="${dn ? col : 'var(--bg)'}" stroke="${col}" stroke-width="4"/><text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${dn ? '#fff' : 'var(--ink)'}">${p.l.day}</text>${lab ? `<text x="${p.x}" y="${p.y + 40}" text-anchor="middle" font-size="13" fill="var(--ink)" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${esc(p.l.short)}</text>` : ''}</a>`; }).join('');
    if (RM) svg.querySelectorAll('animate').forEach(a => a.remove()); };
  const ro = new ResizeObserver(draw); ro.observe(fig); draw();
}
function keysHTML(d) {
  const k = (window.KEYS || {})[d]; if (!k || !k.length) return '';
  return `<div class="keys"><b>Word meanings &mdash; say these first</b><dl>${k.map(([t, m]) => `<dt>${t}</dt><dd>${m}</dd>`).join('')}</dl></div>`;
}
function notesHTML(d) {
  const n = (window.NOTES || {})[d]; if (!n) return '';
  const figs = n.figs || [], notes = n.notes || [], scen = n.scen || [], mist = n.mist || [], qa = n.qa || [];
  return `<section class="band sec nsec" id="s-notes"><div class="wrap"><div class="kick"><h2>Practice &amp; notes</h2><span>Diagrams and practice for the class. The written notes are for revision at home.</span><button type="button" id="printnotes" class="np">Print notes</button></div>
  ${figs.length ? `<div class="figs">${figs.map((f, i) => `<figure class="fig"><div class="fsvg">${f.svg}</div><figcaption><b>Fig ${d}.${i + 1}</b> ${f.cap}</figcaption></figure>`).join('')}</div>` : ''}
  ${notes.length ? `<details class="fold"><summary>Full written notes for Day ${d} <span>(already taught above &mdash; open at home for revision)</span></summary><div class="ngrid">${notes.map((x, i) => `<article class="nt"><h3><span>${i + 1}</span>${x.h}</h3>${x.html}</article>`).join('')}</div></details>` : ''}
  ${scen.length ? `<h3 class="nh">Scenarios: what would you do?</h3><p class="lbl">Read the situation aloud. Let the student answer first, then show the answer.</p><div class="scns">${scen.map((x, i) => `<div class="scn"><div class="sq"><b>${i + 1}. ${x.t}</b><p>${x.q}</p></div><div class="sa">${x.a}</div><button type="button">Show answer</button></div>`).join('')}</div>` : ''}
  ${mist.length ? `<div class="note mist"><b>Common mistakes to avoid</b><ul>${mist.map(m => `<li>${m}</li>`).join('')}</ul></div>` : ''}
  ${qa.length ? `<h3 class="nh">Board-style questions with model answers</h3><div class="qas">${qa.map(x => `<details class="qa"><summary>${x.q}</summary><div>${x.a}</div></details>`).join('')}</div>` : ''}
  </div></section>`;
}
function lesson(d) {
  const l = L.find(x => x.day === d); if (!l) return home();
  const c = CH.find(x => x.n === l.ch), prev = L.find(x => x.day === d - 1), nxt = L.find(x => x.day === d + 1);
  document.title = `Day ${d}: ${l.title}`;
  const recapQs = prev ? prev.quiz.slice(0, 3) : [{q:'What did you study in Std XI about HTML forms? Name 5 form controls.', fill:['text, radio, checkbox, submit, reset, select, textarea']}, {q:'What does HTML stand for?', fill:['HyperText Markup Language']}, {q:'Which tag inserts an image?', fill:['<img>']}];
  const anims = [].concat(l.anim || []);
  app.innerHTML = `<section class="band lhead" style="--cc:${cc(l.ch)}"><div class="wrap"><div class="crumb"><a href="#">All classes</a><span>›</span><span>Chapter ${l.ch}: ${esc(c.name)}</span></div><h1>Day ${d}: ${esc(l.title)}</h1><p class="goal">${l.goal}</p>
    <nav class="plan" aria-label="Class plan"><a href="#s-recap" data-s="0">Recap · 5 min</a><a href="#s-learn" data-s="1">Learn · 20 min</a><a href="#s-notes" class="nl">Practice &amp; notes</a><a href="#s-try" data-s="2">Try it · 20 min</a><a href="#s-quiz" data-s="3">Quiz · 10 min</a><a href="#s-hw" data-s="4">Homework · 5 min</a></nav></div></section>
  <section class="band sec" id="s-recap"><div class="wrap"><div class="kick"><h2>Recap</h2><span>${prev ? `from Day ${prev.day}: ${esc(prev.title)}` : 'from Std XI'}. Ask aloud, then reveal.</span></div><div class="recap">${recapQs.map(q => `<div class="rc"><div>${q.q}</div><div class="ans">${ansText(q)}</div><button type="button">Reveal answer</button></div>`).join('')}</div></div></section>
  <section class="band sec" id="s-learn"><div class="wrap"><div class="kick"><h2>Learn</h2><span>Read together, then play the demo.</span></div><div class="learn"><div class="txt">${(() => { const sp = (window.SIMPLE || {})[d]; return sp ? `<div class="simple"><b>In simple words</b><p>${sp.s}</p></div>` : ''; })()}${keysHTML(d)}${l.learn}${(() => { const sp = (window.SIMPLE || {})[d]; return sp ? `<div class="note exam"><b>Must remember for the exam</b><ul>${sp.r.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''; })()}</div><div class="demo">${anims.map((a, i) => `<div class="w" data-w="${i}"><h3>${esc(a.title)}</h3>${a.sub ? `<p class="sub">${a.sub}</p>` : ''}</div>`).join('')}</div></div></div></section>
  ${notesHTML(d)}
  <section class="band sec" id="s-try"><div class="wrap"><div class="kick"><h2>Try it</h2><span>${l.try && l.try.php ? 'PHP runs on a server, so predict first, then check.' : l.try && l.try.oral ? 'Speak the answers.' : 'Change the code and press Run (or Ctrl + Enter).'}</span></div><div class="pg"></div></div></section>
  <section class="band sec" id="s-quiz"><div class="wrap"><div class="kick"><h2>Quiz</h2>${S.score[d] ? `<span>last score ${S.score[d][0]} / ${S.score[d][1]}</span>` : ''}</div><div class="qwrap"></div></div></section>
  <section class="band" id="s-hw"><div class="wrap"><div class="kick"><h2>Homework</h2></div><div class="hw txt">${l.hw}</div>
    <div class="endnav" style="margin-top:26px">${prev ? `<a class="btn" href="#day-${prev.day}">← Day ${prev.day}</a>` : '<span></span>'}<button class="pri" id="mark">${S.done[d] ? '✓ Class done (tap to undo)' : 'Mark this class as done'}</button>${nxt ? `<a class="btn" href="#day-${nxt.day}">Day ${nxt.day} →</a>` : '<a class="btn" href="#">All classes</a>'}</div></div></section>`;
  app.querySelectorAll('.rc button').forEach(b => b.addEventListener('click', () => { const r = b.closest('.rc'); r.classList.toggle('open'); b.textContent = r.classList.contains('open') ? 'Hide answer' : 'Reveal answer'; }));
  anims.forEach((a, i) => { const el = app.querySelector(`[data-w="${i}"]`); try { (W[a.type] || (() => {}))(el, a); } catch(e) { el.innerHTML += '<p class="lbl">This demo could not start in this browser.</p>'; } });
  app.querySelectorAll('.scn button').forEach(b => b.addEventListener('click', () => { const r = b.closest('.scn'); r.classList.toggle('open'); b.textContent = r.classList.contains('open') ? 'Hide answer' : 'Show answer'; }));
  const pn = app.querySelector('#printnotes'); if (pn) pn.addEventListener('click', () => { document.body.classList.add('pnotes'); app.querySelectorAll('.qa,.fold').forEach(q => q.open = true); print(); document.body.classList.remove('pnotes'); });
  tryIt(app.querySelector('.pg'), l.try);
  quiz(app.querySelector('.qwrap'), l.quiz, d);
  app.querySelector('#mark').addEventListener('click', e => { S.done[d] = !S.done[d]; if (!S.done[d]) delete S.done[d]; save(); e.target.textContent = S.done[d] ? '✓ Class done (tap to undo)' : 'Mark this class as done'; });
  app.querySelectorAll('.plan a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({behavior: RM ? 'auto' : 'smooth'}); }));
  window.scrollTo(0, 0);
  markSeg();
}
function route() { const m = location.hash.match(/^#day-(\d+)$/); if (m) lesson(+m[1]); else if (location.hash === '#exam' && window.examPage) window.examPage(); else home(); }
addEventListener('hashchange', route);

/* ---------- 60-minute class clock ---------- */
const SEG = [5, 20, 20, 10, 5], tb = document.getElementById('tbtn'), tl = document.getElementById('tlabel'), segEls = [...document.querySelectorAll('#segs i')];
let t0 = null, iv = null, cur = -1;
try { const v = JSON.parse(sessionStorage.getItem('it12clock') || 'null'); if (v) t0 = v; } catch(e) {}
function tick() {
  const el = t0 ? Math.min(3600, (Date.now() - t0) / 1000) : 0, left = 3600 - el;
  tl.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
  let acc = 0; cur = -1; SEG.forEach((m, i) => { const s = m * 60, f = Math.max(0, Math.min(1, (el - acc) / s)); segEls[i].style.width = f * 100 + '%'; if (t0 && el >= acc && el < acc + s) cur = i; acc += s; });
  markSeg(); if (left <= 0 && iv) { clearInterval(iv); iv = null; tb.textContent = 'Class over · reset'; }
}
function markSeg() { document.querySelectorAll('.plan a[data-s]').forEach(a => a.classList.toggle('on', +a.dataset.s === cur)); }
tb.addEventListener('click', () => {
  if (t0) { t0 = null; clearInterval(iv); iv = null; tb.textContent = 'Start class'; try { sessionStorage.removeItem('it12clock'); } catch(e) {} tick(); return; }
  t0 = Date.now(); try { sessionStorage.setItem('it12clock', JSON.stringify(t0)); } catch(e) {}
  tb.textContent = 'Stop'; iv = setInterval(tick, 1000); tick();
});
if (t0) { tb.textContent = 'Stop'; iv = setInterval(tick, 1000); }
tick();
setTimeout(route);
}
