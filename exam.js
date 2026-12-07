{
/* Exam pattern page + timed mock paper in the board's online-exam layout.
   Questions come from the site's own bank (textbook exercises + class quizzes). */
const L = window.LESSONS, CH = window.CHAPTERS;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const take = (a, n) => shuffle(a).slice(0, n);
let MS = {best:null, runs:[]};
try { MS = Object.assign(MS, JSON.parse(localStorage.getItem('it12mock') || '{}')); } catch(e) {}
const saveM = () => { try { localStorage.setItem('it12mock', JSON.stringify(MS)); } catch(e) {} };

const PATTERN = [
  ['Q1', 'Fill in the blanks', 10, 10, 'Board examiner'],
  ['Q2', 'True / False', 10, 10, 'Software'],
  ['Q3', 'MCQ: 1 correct answer', 10, 10, 'Software'],
  ['Q4', 'MCQ: 2 correct answers', 10, 20, 'Software'],
  ['Q5', 'MCQ: 3 correct answers', 2, 6, 'Software'],
  ['Q6', 'Match the following', 4, 4, 'Software'],
  ['Q7', 'Short answers: any 5 of 8', 8, 10, 'Board examiner'],
  ['Q8A', 'HTML program: 1 of 2', 2, 5, 'Board examiner'],
  ['Q8B', 'JavaScript program: 1 of 2', 2, 5, 'Board examiner']];
const WEIGHT = [[1, 20], [2, 10], [3, 15], [4, 10], [5, 15], [6, 10]];
const HTMLP = [
  ['Write HTML5 code with CSS: company name with green background and red text; a large heading in "comic sans ms"; the company description in blue in a paragraph.', 4],
  ['Write HTML5 code with CSS: a form to accept name, age and email address; a submit button; the form heading with a background colour and a different font style.', 2],
  ['Write HTML5 code with CSS: an ordered list of tourist cities and an unordered list of tourist places of those cities, divided into left and right sections using CSS.', 6],
  ['Write HTML5 code for a traveller form accepting name, date of travel and telephone number, with an image as the submit button.', 1],
  ['Write HTML5 code for a client-side image map with one rectangular and one circular hotspot linking to two pages.', 7],
  ['Write HTML5 code to play an audio file with controls that starts automatically and loops, giving mp3 and ogg sources.', 7],
  ['Write HTML5 code using header, nav, aside, article and footer with CSS background colours and widths.', 6],
  ['Write HTML5 code showing a page inside an iframe of width 300 and height 200, using srcdoc.', 8]];
const JSP = [
  ['Write an event-driven JavaScript program to display addition, multiplication, division and remainder of two numbers accepted from the user.', 18],
  ['Write a JavaScript program to display the number sequence from 100 to 150 (100 101 102 ... 150).', 13],
  ['Write an event-driven JavaScript program to find and display the factorial of a given number.', 18],
  ['Write an event-driven JavaScript program to accept a string and count the vowels in it.', 16],
  ['Write an event-driven JavaScript program to accept a string, reverse it and check whether it is a palindrome.', 16],
  ['Write an event-driven JavaScript program to convert temperature from Celsius to Fahrenheit and back.', 17],
  ['Write a JavaScript program to accept 6 subject marks, compute the average and display the grade.', 17],
  ['Write a JavaScript program to check whether a number is prime.', 13]];

function bank() {
  const B = {fill:[], tf:[], one:[], m2:[], m3:[], cards:[], short:[]};
  L.forEach(l => {
    l.quiz.forEach(q => { const x = {...q, day:l.day, ch:l.ch};
      if (q.fill) B.fill.push(x); else if ('tf' in q) B.tf.push(x); else if (Array.isArray(q.a)) (q.a.length === 2 ? B.m2 : B.m3).push(x); else if (!/^Match/.test(q.q)) B.one.push(x); });
    [].concat(l.anim || []).forEach(a => { if (a.type === 'cards') a.cards.forEach(c => B.cards.push({a:c[0], b:c[1], day:l.day})); });
    if (l.try && l.try.oral && l.day !== 30) l.try.oral.forEach(o => B.short.push({q:o, day:l.day, ch:l.ch}));
  });
  return B;
}

function examPage() {
  document.title = 'Exam pattern and mock paper';
  const app = document.getElementById('app');
  const last = MS.runs.slice(-5).reverse();
  app.innerHTML = `<section class="band hero"><div class="wrap"><h1>Board exam pattern and mock paper</h1>
  <p class="lead">The HSC IT theory paper is an 80-mark online exam taken on a computer at a board centre. The board does not publish these papers, so there are no genuine previous-year questions to practise. The mock paper below copies the exam's layout using questions from the textbook exercises and this site's quizzes.</p></div></section>
  <section class="band sec"><div class="wrap"><h2>Paper pattern (80 marks theory + 20 practical)</h2>
  <div class="tbl"><table><tr><th>Question</th><th>Type</th><th>Questions</th><th>Marks</th><th>Checked by</th></tr>${PATTERN.map(p => `<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td><td>${p[4]}</td></tr>`).join('')}<tr><td></td><td><b>Total</b></td><td></td><td><b>80</b></td><td></td></tr></table></div>
  <p>Practical exam (held separately, usually in February): <b>15 marks</b> program + <b>5 marks</b> journal. Exam window per shift: 2.5 hours.</p>
  <h3>Marks by chapter</h3><div style="max-width:620px">${WEIGHT.map(([n, m]) => { const c = CH.find(x => x.n === n); return `<div style="display:grid;grid-template-columns:minmax(0,15em) minmax(0,1fr) 3em;gap:10px;align-items:center;margin-bottom:8px;font-size:15px"><span>Ch ${n}: ${esc(c.name)}</span><span class="meter" style="margin:0;height:14px"><i style="width:${m / 20 * 100}%;background:var(--c${n})"></i></span><b style="text-align:right;white-space:nowrap">${m}</b></div>`; }).join('')}</div>
  <div class="note"><b>About these figures</b>This pattern and chapter split come from teacher blogs (scienceitnotes, Techniyojan), not a board circular. Check with the college before the exam. About 60 of the 80 marks are objective and marked by software, so exact spellings matter.</div></div></section>
  <section class="band sec" id="mock"><div class="wrap"><div class="kick"><h2>Timed mock paper</h2><span>${MS.best !== null ? `best objective score: ${MS.best} / 60` : 'not attempted yet'}</span></div>
  <p style="max-width:70ch">A fresh paper is drawn each time. Q1 to Q6 (60 marks) are marked automatically when you submit. Q7 and Q8 are marked by you, like the board examiner would.</p>
  <div class="ctl"><button class="pri" id="mk-start">Start a new mock paper (2 h 30 min)</button></div>
  ${last.length ? `<p class="lbl" style="margin-top:14px">Recent attempts</p><ul>${last.map(r => `<li>${esc(r.d)}: <b>${r.s} / 60</b> objective</li>`).join('')}</ul>` : ''}
  <div id="paper"></div></div></section>`;
  document.getElementById('mk-start').addEventListener('click', makePaper);
  window.scrollTo(0, 0);
}

let timer = null;
function makePaper() {
  const B = bank(), P = document.getElementById('paper');
  const S1 = take(B.fill, 10), S2 = take(B.tf, 10), S3 = take(B.one, 10), S4 = take(B.m2, 10), S5 = take(B.m3, 2), S6 = take(B.cards, 4), S7 = take(B.short, 8), S8a = take(HTMLP, 2), S8b = take(JSP, 2);
  const rights = shuffle(S6.map((c, i) => i));
  const opts = (q, i, sec, multi) => `<div class="os">${q.o.map((o, k) => `<label class="mo"><input type="${multi ? 'checkbox' : 'radio'}" name="${sec}${i}" value="${k}"> <span>${o}</span></label>`).join('')}</div>`;
  const qbox = (sec, i, q, inner, marks) => `<div class="q" data-sec="${sec}" data-i="${i}"><div class="qt">${i + 1}. ${q} <small>(${marks} mark${marks > 1 ? 's' : ''})</small></div>${inner}<div class="why"></div></div>`;
  const sec = (id, title, body) => `<h3 id="${id}" style="margin-top:30px">${title}</h3><div class="qz">${body}</div>`;
  P.innerHTML = `<div class="mbar"><span class="score" id="mk-clock">2:30:00</span><span class="lbl">Answer all of Q1 to Q6, any 5 in Q7, one program each in Q8A and Q8B.</span><button class="pri" id="mk-sub">Submit paper</button></div>`
  + sec('q1', 'Q1. Fill in the blanks (10 marks)', S1.map((q, i) => qbox('f', i, q.q, `<input aria-label="Answer" placeholder="Type the answer" style="width:min(100%,320px)">`, 1)).join(''))
  + sec('q2', 'Q2. State true or false (10 marks)', S2.map((q, i) => qbox('t', i, q.q, `<div class="os"><label class="mo"><input type="radio" name="t${i}" value="1"> True</label><label class="mo"><input type="radio" name="t${i}" value="0"> False</label></div>`, 1)).join(''))
  + sec('q3', 'Q3. Choose one correct answer (10 marks)', S3.map((q, i) => qbox('o', i, q.q, opts(q, i, 'o', false), 1)).join(''))
  + sec('q4', 'Q4. Choose two correct answers (20 marks)', S4.map((q, i) => qbox('m', i, q.q, opts(q, i, 'm', true), 2)).join(''))
  + sec('q5', 'Q5. Choose three correct answers (6 marks)', S5.map((q, i) => qbox('n', i, q.q, opts(q, i, 'n', true), 3)).join(''))
  + sec('q6', 'Q6. Match the following (4 marks)', `<div class="q" data-sec="x"><div class="tbl"><table><tr><th>A</th><th>B (choose)</th></tr>${S6.map((c, i) => `<tr><td>${esc(c.a)}</td><td><select aria-label="Match for ${esc(c.a)}" data-i="${i}"><option value="">Select</option>${rights.map(r => `<option value="${r}">${esc(S6[r].b)}</option>`).join('')}</select></td></tr>`).join('')}</table></div><div class="why"></div></div>`)
  + sec('q7', 'Q7. Answer any FIVE (10 marks, 2 each). Write in the notebook.', S7.map((q, i) => `<div class="q"><div class="qt">${i + 1}. ${q.q}</div><p class="lbl">Model content: <a href="#day-${q.day}">Day ${q.day}</a></p></div>`).join(''))
  + sec('q8', 'Q8A. HTML program: attempt any ONE (5 marks)', S8a.map((p, i) => `<div class="q"><div class="qt">${String.fromCharCode(97 + i)}) ${p[0]}</div><p class="lbl">Revise: <a href="#day-${p[1]}">Day ${p[1]}</a></p></div>`).join(''))
  + sec('q8b', 'Q8B. JavaScript program: attempt any ONE (5 marks)', S8b.map((p, i) => `<div class="q"><div class="qt">${String.fromCharCode(97 + i)}) ${p[0]}</div><p class="lbl">Revise: <a href="#day-${p[1]}">Day ${p[1]}</a></p></div>`).join(''))
  + `<div id="mk-res"></div>`;
  P.scrollIntoView({behavior:'smooth'});
  const end = Date.now() + 150 * 60 * 1000, ck = document.getElementById('mk-clock');
  clearInterval(timer);
  timer = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); ck.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; if (!s) submit(); }, 1000);
  const norm = s => String(s).toLowerCase().replace(/[\s<>()"'.]/g, '');
  const ans = q => q.fill ? esc(q.fill[0]) : 'tf' in q ? (q.tf ? 'True' : 'False') : Array.isArray(q.a) ? q.a.map(i => q.o[i]).join(', ') : q.o[q.a];
  let done = false;
  function mark(box, ok, q, got, of) { box.classList.add('done', ok ? 'right' : 'wrong'); box.querySelector('.why').innerHTML = `${ok ? `✓ ${got} / ${of}` : `✗ 0 / ${of}. Answer: <b>${ans(q)}</b>`}. ${q.why || ''} <a href="#day-${q.day}">Day ${q.day}</a>`; return ok ? got : 0; }
  function submit() {
    if (done) return; done = true; clearInterval(timer);
    let sc = [0, 0, 0, 0, 0, 0];
    P.querySelectorAll('[data-sec=f]').forEach(b => { const q = S1[+b.dataset.i], v = b.querySelector('input').value; sc[0] += mark(b, v.trim() !== '' && q.fill.some(f => norm(f) === norm(v)), q, 1, 1); });
    P.querySelectorAll('[data-sec=t]').forEach(b => { const q = S2[+b.dataset.i], v = b.querySelector('input:checked'); sc[1] += mark(b, !!v && (+v.value === 1) === !!q.tf, q, 1, 1); });
    P.querySelectorAll('[data-sec=o]').forEach(b => { const q = S3[+b.dataset.i], v = b.querySelector('input:checked'); sc[2] += mark(b, !!v && +v.value === q.a, q, 1, 1); });
    [['m', S4, 2, 3], ['n', S5, 3, 4]].forEach(([k, S, m, slot]) => P.querySelectorAll(`[data-sec=${k}]`).forEach(b => { const q = S[+b.dataset.i], v = [...b.querySelectorAll('input:checked')].map(x => +x.value).sort().join(); sc[slot] += mark(b, v === [...q.a].sort().join(), q, m, m); }));
    const mb = P.querySelector('[data-sec=x]'); let mm = 0;
    mb.querySelectorAll('select').forEach(s => { const ok = s.value === s.dataset.i; if (ok) mm++; s.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; });
    sc[5] = mm; mb.classList.add('done'); mb.querySelector('.why').innerHTML = `${mm} / 4. Correct pairs: ${S6.map(c => `<b>${esc(c.a)}</b> → ${esc(c.b)}`).join('; ')}`;
    P.querySelectorAll('input,select').forEach(x => x.disabled = true);
    const tot = sc.reduce((a, b) => a + b, 0), names = ['Q1 Fill', 'Q2 True/False', 'Q3 MCQ-1', 'Q4 MCQ-2', 'Q5 MCQ-3', 'Q6 Match'], outOf = [10, 10, 10, 20, 6, 4];
    MS.runs.push({d:new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}), s:tot}); MS.runs = MS.runs.slice(-20); MS.best = Math.max(MS.best ?? 0, tot); saveM();
    const r = document.getElementById('mk-res');
    r.innerHTML = `<div class="w" style="margin-top:28px"><h3>Objective score: ${tot} / 60</h3><div class="tbl"><table><tr><th>Section</th><th>Score</th></tr>${names.map((n, i) => `<tr><td>${n}</td><td>${sc[i]} / ${outOf[i]}</td></tr>`).join('')}</table></div><p>Now mark Q7 (out of 10) and Q8 (out of 10) from the notebook. Each wrong answer above links to the class that teaches it.</p><button class="pri" id="mk-again">New mock paper</button></div>`;
    document.getElementById('mk-sub').disabled = true;
    document.getElementById('mk-again').addEventListener('click', makePaper);
    r.scrollIntoView({behavior:'smooth'});
  }
  document.getElementById('mk-sub').addEventListener('click', submit);
}

window.examPage = examPage;
}
