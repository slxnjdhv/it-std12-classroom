{
/* Exam pattern page + mock papers in the board's online-exam layout.
   Questions: window.QB (question bank files) + the class quizzes in LESSONS. */
const L = window.LESSONS, CH = window.CHAPTERS;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mulberry = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let MS = {best:null, runs:[], ch:{}, wrong:[], sets:{}};
try { MS = Object.assign(MS, JSON.parse(localStorage.getItem('it12mock') || '{}')); } catch(e) {}
const saveM = () => { try { localStorage.setItem('it12mock', JSON.stringify(MS)); } catch(e) {} };

const PATTERN = [
  ['Q1', 'Fill in the blanks', 10, 10, 'Software'],
  ['Q2', 'True / False', 10, 10, 'Software'],
  ['Q3', 'MCQ: 1 correct answer', 10, 10, 'Software'],
  ['Q4', 'MCQ: 2 correct answers', 10, 20, 'Software'],
  ['Q5', 'MCQ: 3 correct answers', 2, 6, 'Software'],
  ['Q6', 'Match the following', 4, 4, 'Software'],
  ['Q7', 'Short answers: any 5 of 8', 8, 10, 'Board examiner'],
  ['Q8A', 'HTML program: 1 of 2', 2, 5, 'Board examiner'],
  ['Q8B', 'JavaScript program: 1 of 2', 2, 5, 'Board examiner']];
const WEIGHT = {1:20, 2:10, 3:15, 4:10, 5:15, 6:10};
const FULL = {fill:10, tf:10, one:10, m2:10, m3:2, match:4, short:8};
const MARK = {fill:1, tf:1, one:1, m2:2, m3:3, match:1};
const SETS = 8, SEED = 1207;
const HTMLP = [
  ['Write HTML5 code with CSS: company name with green background and red text; a large heading in "comic sans ms"; the company description in blue in a paragraph.', 4],
  ['Write HTML5 code with CSS: a form to accept name, age and email address; a submit button; the form heading with a background colour and a different font style.', 2],
  ['Write HTML5 code with CSS: an ordered list of tourist cities and an unordered list of tourist places of those cities, divided into left and right sections using CSS.', 6],
  ['Write HTML5 code for a traveller form accepting name, date of travel and telephone number, with an image as the submit button.', 1],
  ['Write HTML5 code for a client-side image map with one rectangular and one circular hotspot linking to two pages.', 7],
  ['Write HTML5 code to play an audio file with controls that starts automatically and loops, giving mp3 and ogg sources.', 7],
  ['Write HTML5 code using header, nav, aside, article and footer with CSS background colours and widths.', 6],
  ['Write HTML5 code showing a page inside an iframe of width 300 and height 200, using srcdoc.', 8],
  ['Write HTML5 code for a registration form with required name, email, password of at least 8 characters (pattern), and age between 18 and 60 (min, max).', 2],
  ['Write HTML5 code using an external style sheet: h1 in blue with centre alignment and p with font size 18px and a border.', 3],
  ['Write HTML5 code to display a video with controls, width 400 and a poster image, with mp4 and ogg sources and a fallback message.', 7],
  ['Write HTML5 code with CSS where a box is positioned absolute 50px from the top and 100px from the left inside a relative container, and an image floats right.', 5]];
const JSP = [
  ['Write an event-driven JavaScript program to display addition, multiplication, division and remainder of two numbers accepted from the user.', 18],
  ['Write a JavaScript program to display the number sequence from 100 to 150 (100 101 102 ... 150).', 13],
  ['Write an event-driven JavaScript program to find and display the factorial of a given number.', 18],
  ['Write an event-driven JavaScript program to accept a string and count the vowels in it.', 16],
  ['Write an event-driven JavaScript program to accept a string, reverse it and check whether it is a palindrome.', 16],
  ['Write an event-driven JavaScript program to convert temperature from Celsius to Fahrenheit and back.', 17],
  ['Write a JavaScript program to accept 6 subject marks, compute the average and display the grade.', 17],
  ['Write a JavaScript program to check whether a number is prime.', 13],
  ['Write a JavaScript program to accept a number from 1 to 7 and display the day of the week using switch...case.', 12],
  ['Write a JavaScript program that changes the background colour of the page every 2 seconds using setInterval.', 15],
  ['Write a JavaScript program to display today\'s date and the current time using the Date object.', 17],
  ['Write a JavaScript program to accept a pincode and check that it is a 6-digit number.', 18]];

const keyOf = q => q.ch + '|' + q.type + '|' + String(q.q || q.l).slice(0, 90);
let BANK = null;
function bank() {
  if (BANK) return BANK;
  const all = [];
  (window.QB || []).forEach(q => all.push({...q}));
  L.forEach(l => {
    l.quiz.forEach(q => { const x = {...q, day:l.day, ch:l.ch};
      if (q.fill) x.type = 'fill'; else if ('tf' in q) x.type = 'tf'; else if (Array.isArray(q.a)) x.type = q.a.length === 2 ? 'm2' : 'm3'; else if (!/^Match/.test(q.q)) x.type = 'one'; else return;
      all.push(x); });
    [].concat(l.anim || []).forEach(a => { if (a.type === 'cards') a.cards.forEach(c => all.push({type:'match', l:c[0], r:c[1], day:l.day, ch:l.ch})); });
    if (l.try && l.try.oral && l.day !== 30) l.try.oral.forEach(o => all.push({type:'short', q:o, day:l.day, ch:l.ch}));
  });
  const seen = new Set();
  BANK = all.filter(q => q.ch && q.type && !(seen.has(keyOf(q)) || !seen.add(keyOf(q)))).map(q => ({...q, k:keyOf(q)}));
  // assign each question to one of the fixed papers, spread evenly per chapter and type
  const rnd = mulberry(SEED);
  const groups = {};
  BANK.forEach(q => (groups[q.type + q.ch] ||= []).push(q));
  Object.values(groups).forEach(g => shuffle(g, rnd).forEach((q, i) => q.set = i % SETS + 1));
  return BANK;
}

/* split n questions across chapters by weight (largest remainder) */
function quota(n, w) {
  const tot = Object.values(w).reduce((a, b) => a + b, 0) || 1, out = {}, rem = [];
  let used = 0;
  Object.keys(w).forEach(c => { const x = n * w[c] / tot; out[c] = Math.floor(x); used += out[c]; rem.push([x - out[c], c]); });
  rem.sort((a, b) => b[0] - a[0]).slice(0, n - used).forEach(([, c]) => out[c]++);
  return out;
}
/* pick n of a type: chapter quotas from `pref` first, then anything */
function pick(type, n, w, pref, rnd, used) {
  const B = bank().filter(q => q.type === type && !used.has(q.k));
  const out = [], qt = quota(n, w);
  const take = (pool, c, m) => { shuffle(pool, rnd).forEach(q => { if (m > 0 && !used.has(q.k) && (type !== 'match' || !out.some(o => o.r === q.r || o.l === q.l))) { out.push(q); used.add(q.k); m--; } }); return m; };
  Object.keys(qt).forEach(c => { let m = qt[c]; m = take(B.filter(q => q.ch == c && pref(q)), c, m); take(B.filter(q => q.ch == c), c, m); });
  if (out.length < n) take(B.filter(q => w[q.ch]), 0, n - out.length);
  return shuffle(out, rnd);
}

function chStats() {
  return CH.map(c => { const s = MS.ch[c.n] || [0, 0]; return {n:c.n, name:c.name, r:s[0], t:s[1], p:s[1] ? s[0] / s[1] : null}; }).sort((a, b) => a.n - b.n);
}

function examPage() {
  document.title = 'Exam pattern and mock papers';
  const app = document.getElementById('app'), B = bank();
  const cnt = t => B.filter(q => q.type === t).length;
  const last = MS.runs.slice(-6).reverse(), st = chStats(), tried = st.filter(s => s.t);
  const weakest = tried.length ? tried.slice().sort((a, b) => a.p - b.p)[0] : null;
  app.innerHTML = `<section class="band hero"><div class="wrap"><h1>Board exam pattern and mock papers</h1>
  <p class="lead">The HSC IT theory paper is an 80-mark online exam taken on a computer at a board centre. The board does not publish these papers, so there are no genuine previous-year questions. These mock papers copy the exam's layout using a bank of ${B.length} questions written from the textbook.</p></div></section>
  <section class="band sec" id="mock"><div class="wrap"><div class="kick"><h2>Mock papers</h2><span>${MS.best !== null ? `best objective score: ${MS.best} / 60` : 'not attempted yet'}</span></div>
  <p style="max-width:72ch">Papers 1 to ${SETS} are fixed and use different questions from each other, so work through them in order. Q1 to Q6 (60 marks) are marked automatically. Q7 and Q8 you mark yourself with the model answers. Each paper has a 2 h 30 min clock.</p>
  <div class="sets">${Array.from({length:SETS}, (_, i) => i + 1).map(k => `<button type="button" class="set" data-set="${k}"><b>Paper ${k}</b><span>${MS.sets[k] != null ? `best ${MS.sets[k]} / 60` : 'not done'}</span></button>`).join('')}</div>
  <h3 style="margin-top:26px">Extra practice</h3>
  <div class="sets">
    <button type="button" class="set" data-mode="random"><b>Random paper</b><span>a fresh mix every time</span></button>
    <button type="button" class="set" data-mode="weak"${tried.length ? '' : ' disabled'}><b>Weak-chapter paper</b><span>${weakest ? `more from Ch ${weakest.n} (${Math.round(weakest.p * 100)}%)` : 'do one paper first'}</span></button>
    <button type="button" class="set" data-mode="wrong"${MS.wrong.length >= 5 ? '' : ' disabled'}><b>My mistakes</b><span>${MS.wrong.length} questions to retry</span></button>
  </div>
  <div class="ctl" style="margin-top:14px"><label for="chsel" class="lbl">Chapter test (30 marks, 30 min):</label><select id="chsel">${CH.slice().sort((a, b) => a.n - b.n).map(c => `<option value="${c.n}">Ch ${c.n}: ${esc(c.name)}</option>`).join('')}</select><button type="button" id="chgo">Start chapter test</button></div>
  <h3 style="margin-top:30px">How strong is each chapter?</h3>
  ${tried.length ? `<div style="max-width:680px">${st.map(s => `<div class="chrow"><a href="#day-${(L.find(l => l.ch === s.n) || {}).day}">Ch ${s.n}: ${esc(s.name)}</a><span class="meter" style="margin:0;height:14px"><i style="width:${s.p == null ? 0 : s.p * 100}%;background:${s.p == null ? 'var(--rule)' : s.p >= .85 ? 'var(--ok)' : s.p >= .6 ? 'var(--c4)' : 'var(--bad)'}"></i></span><b>${s.p == null ? '—' : Math.round(s.p * 100) + '%'}</b></div>`).join('')}</div><p class="lbl">Green 85% and above · yellow 60–84% · red below 60%. Re-read the notes of a red chapter, then take its chapter test.</p>` : '<p>Finish a paper or a chapter test to see your marks for each chapter here.</p>'}
  ${last.length ? `<p class="lbl" style="margin-top:14px">Recent attempts</p><ul>${last.map(r => `<li>${esc(r.d)}: ${esc(r.n || 'Mock paper')}, <b>${r.s} / ${r.of || 60}</b>${r.t != null ? `, total with Q7–Q8: <b>${r.t} / 80</b>` : ''}</li>`).join('')}</ul>` : ''}
  ${MS.runs.length ? '<button type="button" id="mk-reset" class="np" style="margin-top:10px">Clear all scores</button>' : ''}
  <div id="paper"></div></div></section>
  <section class="band sec"><div class="wrap"><h2>Paper pattern (80 marks theory + 20 practical)</h2>
  <div class="tbl"><table><tr><th>Question</th><th>Type</th><th>Questions</th><th>Marks</th><th>Checked by</th><th>In the bank</th></tr>${PATTERN.map((p, i) => `<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td><td>${p[4]}</td><td>${['fill', 'tf', 'one', 'm2', 'm3', 'match', 'short'][i] ? cnt(['fill', 'tf', 'one', 'm2', 'm3', 'match', 'short'][i]) : (i === 7 ? HTMLP.length : JSP.length)}</td></tr>`).join('')}<tr><td></td><td><b>Total</b></td><td></td><td><b>80</b></td><td></td><td><b>${B.length + HTMLP.length + JSP.length}</b></td></tr></table></div>
  <p>Practical exam (held separately, usually in February): <b>15 marks</b> program + <b>5 marks</b> journal. Exam window per shift: 2.5 hours.</p>
  <h3>Marks by chapter</h3><div style="max-width:620px">${Object.entries(WEIGHT).map(([n, m]) => { const c = CH.find(x => x.n === +n); return `<div style="display:grid;grid-template-columns:minmax(0,15em) minmax(0,1fr) 3em;gap:10px;align-items:center;margin-bottom:8px;font-size:15px"><span>Ch ${n}: ${esc(c.name)}</span><span class="meter" style="margin:0;height:14px"><i style="width:${m / 20 * 100}%;background:var(--c${n})"></i></span><b style="text-align:right;white-space:nowrap">${m}</b></div>`; }).join('')}</div>
  <div class="note"><b>About these figures</b>This pattern and chapter split come from teacher blogs (scienceitnotes, Techniyojan), not a board circular. Check with the college before the exam. In the real exam Q1 fill-in-the-blanks may be chosen from options, but typing the answer here is better practice, and exact spellings matter.</div></div></section>`;
  app.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => makePaper({set:+b.dataset.set})));
  app.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => makePaper({mode:b.dataset.mode})));
  document.getElementById('chgo').addEventListener('click', () => makePaper({ch:+document.getElementById('chsel').value}));
  const rs = document.getElementById('mk-reset'); if (rs) rs.addEventListener('click', () => { if (confirm('Clear all mock paper scores and the mistakes list?')) { MS = {best:null, runs:[], ch:{}, wrong:[], sets:{}}; saveM(); examPage(); } });
  window.scrollTo(0, 0);
}

let timer = null;
function makePaper(opt) {
  const P = document.getElementById('paper'), used = new Set();
  let counts = FULL, w = {...WEIGHT}, pref = () => true, rnd = Math.random, name = 'Random paper', mins = 150, progs = true, setKey = null;
  if (opt.set) { rnd = mulberry(SEED * 31 + opt.set); pref = q => q.set === opt.set; name = `Paper ${opt.set}`; setKey = opt.set; }
  if (opt.mode === 'weak') { w = {}; chStats().forEach(s => { w[s.n] = WEIGHT[s.n] * (s.p == null ? 1 : 0.4 + 2 * (1 - s.p)); }); name = 'Weak-chapter paper'; }
  if (opt.mode === 'wrong') { const W = new Set(MS.wrong); pref = q => W.has(q.k); name = 'My mistakes paper'; }
  if (opt.ch) { w = {[opt.ch]:1}; counts = {fill:6, tf:6, one:6, m2:3, m3:1, match:3, short:4}; name = `Chapter ${opt.ch} test`; mins = 30; progs = false; }
  const S = {};
  Object.keys(counts).forEach(t => { S[t] = pick(t, counts[t], w, pref, rnd, used); });
  const rights = shuffle(S.match.map((c, i) => i), rnd);
  const outOf = Object.keys(MARK).reduce((a, t) => a + MARK[t] * S[t].length, 0);
  const S8a = shuffle(HTMLP, rnd).slice(0, 2), S8b = shuffle(JSP, rnd).slice(0, 2);
  const opts = (q, i, sec, multi) => `<div class="os">${q.o.map((o, k) => `<label class="mo"><input type="${multi ? 'checkbox' : 'radio'}" name="${sec}${i}" value="${k}"> <span>${o}</span></label>`).join('')}</div>`;
  const qbox = (sec, i, q, inner, marks) => `<div class="q" data-sec="${sec}" data-i="${i}"><div class="qt">${i + 1}. ${q} <small>(${marks} mark${marks > 1 ? 's' : ''})</small></div>${inner}<div class="why"></div></div>`;
  let qn = 0;
  const sec = (title, body, n) => n ? `<h3 style="margin-top:30px">Q${++qn}. ${title}</h3><div class="qz">${body}</div>` : '';
  const shortAns = q => q.ans ? `<details class="qa"><summary>Model answer</summary><div>${q.ans}</div></details>` : `<p class="lbl">Model content: <a href="#day-${q.day}">Day ${q.day}</a> (notes and Q&amp;A)</p>`;
  P.innerHTML = `<h2 style="margin-top:34px">${esc(name)}</h2><div class="mbar"><span class="score" id="mk-clock"></span><span class="lbl">${progs ? 'Answer all objective questions, any 5 in Q7, one program each in Q8A and Q8B.' : 'Answer all questions.'} Objective part: ${outOf} marks.</span><button class="pri" id="mk-sub">Submit paper</button></div>`
  + sec(`Fill in the blanks (${S.fill.length} marks)`, S.fill.map((q, i) => qbox('f', i, q.q, `<input aria-label="Answer" placeholder="Type the answer" style="width:min(100%,320px)" autocomplete="off">`, 1)).join(''), S.fill.length)
  + sec(`State true or false (${S.tf.length} marks)`, S.tf.map((q, i) => qbox('t', i, q.q, `<div class="os"><label class="mo"><input type="radio" name="t${i}" value="1"> True</label><label class="mo"><input type="radio" name="t${i}" value="0"> False</label></div>`, 1)).join(''), S.tf.length)
  + sec(`Choose one correct answer (${S.one.length} marks)`, S.one.map((q, i) => qbox('o', i, q.q, opts(q, i, 'o', false), 1)).join(''), S.one.length)
  + sec(`Choose two correct answers (${S.m2.length * 2} marks)`, S.m2.map((q, i) => qbox('m', i, q.q, opts(q, i, 'm', true), 2)).join(''), S.m2.length)
  + sec(`Choose three correct answers (${S.m3.length * 3} marks)`, S.m3.map((q, i) => qbox('n', i, q.q, opts(q, i, 'n', true), 3)).join(''), S.m3.length)
  + sec(`Match the following (${S.match.length} marks)`, `<div class="q" data-sec="x"><div class="tbl"><table><tr><th>A</th><th>B (choose)</th></tr>${S.match.map((c, i) => `<tr><td>${c.l}</td><td><select aria-label="Match" data-i="${i}"><option value="">Select</option>${rights.map(r => `<option value="${r}">${esc(String(S.match[r].r).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))}</option>`).join('')}</select></td></tr>`).join('')}</table></div><div class="why"></div></div>`, S.match.length)
  + sec(`Answer any ${progs ? 'FIVE (10 marks, 2 each)' : 'TWO (4 marks)'}. Write in the notebook, then open the model answer.`, S.short.map((q, i) => `<div class="q"><div class="qt">${i + 1}. ${q.q}</div><div class="sh">${shortAns(q)}</div></div>`).join(''), S.short.length)
  + (progs ? sec('HTML program: attempt any ONE (5 marks)', S8a.map((p, i) => `<div class="q"><div class="qt">${String.fromCharCode(97 + i)}) ${p[0]}</div><p class="lbl sh">Model program: <a href="#day-${p[1]}">Day ${p[1]}</a> notes</p></div>`).join(''), 1)
  + sec('JavaScript program: attempt any ONE (5 marks)', S8b.map((p, i) => `<div class="q"><div class="qt">${String.fromCharCode(97 + i)}) ${p[0]}</div><p class="lbl sh">Model program: <a href="#day-${p[1]}">Day ${p[1]}</a> notes</p></div>`).join(''), 1) : '')
  + `<div id="mk-res"></div>`;
  P.querySelectorAll('.sh').forEach(x => x.style.display = 'none');
  P.scrollIntoView({behavior:'smooth'});
  const end = Date.now() + mins * 60 * 1000, ck = document.getElementById('mk-clock');
  const show = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); ck.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; return s; };
  clearInterval(timer); show();
  timer = setInterval(() => { if (!document.body.contains(ck)) return clearInterval(timer); if (!show()) submit(); }, 1000);
  const norm = s => String(s).toLowerCase().replace(/&lt;/g, '').replace(/&gt;/g, '').replace(/[\s<>()"'.;]/g, '');
  const ans = q => q.type === 'fill' ? esc(q.fill[0]) : q.type === 'tf' ? (q.tf ? 'True' : 'False') : Array.isArray(q.a) ? q.a.map(i => q.o[i]).join(', ') : q.o[q.a];
  const tally = {}, wrongSet = new Set(MS.wrong);
  const rec = (q, ok, m) => { const t = tally[q.ch] ||= [0, 0]; t[1] += m; if (ok) { t[0] += m; wrongSet.delete(q.k); } else wrongSet.add(q.k); };
  let done = false;
  function mark(box, ok, q, of) { rec(q, ok, of); box.classList.add('done', ok ? 'right' : 'wrong'); box.querySelector('.why').innerHTML = `${ok ? `✓ ${of} / ${of}` : `✗ 0 / ${of}. Answer: <b>${ans(q)}</b>`}. ${q.why || ''} <a href="#day-${q.day}">Day ${q.day}</a>`; return ok ? of : 0; }
  function submit() {
    if (done) return; done = true; clearInterval(timer);
    const sc = {fill:0, tf:0, one:0, m2:0, m3:0, match:0};
    P.querySelectorAll('[data-sec=f]').forEach(b => { const q = S.fill[+b.dataset.i], v = b.querySelector('input').value; sc.fill += mark(b, v.trim() !== '' && q.fill.some(f => norm(f) === norm(v)), q, 1); });
    P.querySelectorAll('[data-sec=t]').forEach(b => { const q = S.tf[+b.dataset.i], v = b.querySelector('input:checked'); sc.tf += mark(b, !!v && (+v.value === 1) === !!q.tf, q, 1); });
    P.querySelectorAll('[data-sec=o]').forEach(b => { const q = S.one[+b.dataset.i], v = b.querySelector('input:checked'); sc.one += mark(b, !!v && +v.value === q.a, q, 1); });
    [['m', 'm2', 2], ['n', 'm3', 3]].forEach(([k, t, m]) => P.querySelectorAll(`[data-sec=${k}]`).forEach(b => { const q = S[t][+b.dataset.i], v = [...b.querySelectorAll('input:checked')].map(x => +x.value).sort().join(); sc[t] += mark(b, v === [...q.a].sort().join(), q, m); }));
    const mb = P.querySelector('[data-sec=x]');
    if (mb) { mb.querySelectorAll('select').forEach(s => { const q = S.match[+s.dataset.i], ok = s.value === s.dataset.i; rec(q, ok, 1); if (ok) sc.match++; s.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; });
      mb.classList.add('done'); mb.querySelector('.why').innerHTML = `${sc.match} / ${S.match.length}. Correct pairs: ${S.match.map(c => `<b>${c.l}</b> → ${c.r}`).join('; ')}`; }
    P.querySelectorAll('input,select').forEach(x => x.disabled = true);
    P.querySelectorAll('.sh').forEach(x => x.style.display = '');
    const tot = Object.values(sc).reduce((a, b) => a + b, 0);
    Object.entries(tally).forEach(([c, [r, t]]) => { const s = MS.ch[c] ||= [0, 0]; s[0] += r; s[1] += t; });
    MS.wrong = [...wrongSet].slice(-400);
    const run = {d:new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}), n:name, s:tot, of:outOf};
    MS.runs.push(run); MS.runs = MS.runs.slice(-30);
    if (outOf === 60) MS.best = Math.max(MS.best ?? 0, tot);
    if (setKey) MS.sets[setKey] = Math.max(MS.sets[setKey] ?? 0, tot);
    saveM();
    const names = {fill:'Fill in the blanks', tf:'True / False', one:'MCQ: 1 correct', m2:'MCQ: 2 correct', m3:'MCQ: 3 correct', match:'Match'};
    const r = document.getElementById('mk-res');
    r.innerHTML = `<div class="w" style="margin-top:28px"><h3>Objective score: ${tot} / ${outOf}</h3><div class="tbl"><table><tr><th>Section</th><th>Score</th></tr>${Object.keys(sc).filter(t => S[t].length).map(t => `<tr><td>${names[t]}</td><td>${sc[t]} / ${S[t].length * MARK[t]}</td></tr>`).join('')}</table></div>
    <div class="tbl"><table><tr><th>Chapter</th><th>This paper</th></tr>${Object.entries(tally).sort((a, b) => a[0] - b[0]).map(([c, [x, t]]) => `<tr><td>Ch ${c}: ${esc(CH.find(h => h.n === +c).name)}</td><td>${x} / ${t}</td></tr>`).join('')}</table></div>
    ${progs ? `<p>Now mark Q7 and Q8 from the notebook using the model answers that just opened above.</p><div class="ctl"><label class="lbl" for="mk-q7">Q7 (out of 10)</label><input id="mk-q7" type="number" min="0" max="10" style="width:90px"><label class="lbl" for="mk-q8">Q8 (out of 10)</label><input id="mk-q8" type="number" min="0" max="10" style="width:90px"><button id="mk-tot">Total out of 80</button><b id="mk-80"></b></div>` : ''}
    <p>Every wrong answer is saved to <b>My mistakes</b> so you can retry it later. Each one links to the class that teaches it.</p><div class="ctl"><button class="pri" id="mk-again">Back to all papers</button></div></div>`;
    document.getElementById('mk-sub').disabled = true;
    document.getElementById('mk-again').addEventListener('click', () => { examPage(); setTimeout(() => document.getElementById('mock').scrollIntoView()); });
    const tb = document.getElementById('mk-tot');
    if (tb) tb.addEventListener('click', () => { const c = (id, mx) => Math.max(0, Math.min(mx, +document.getElementById(id).value || 0)); const t = tot + c('mk-q7', 10) + c('mk-q8', 10); run.t = t; saveM(); document.getElementById('mk-80').textContent = `${t} / 80 (${Math.round(t / 80 * 100)}%)`; });
    r.scrollIntoView({behavior:'smooth'});
  }
  document.getElementById('mk-sub').addEventListener('click', () => { if (confirm('Submit the paper now?')) submit(); });
}

window.examPage = examPage;
if (location.hash === '#exam') setTimeout(examPage);
}
