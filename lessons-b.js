(function(){
/* step generators for the program tracer */
function forTrace(a, b) {
  const s = [{l:0, v:{}, n:'Declare variable <b>i</b>.'}, {l:1, v:{i:a}, n:`<b>Initialization</b>: i = ${a}. This runs only once.`}];
  let out = '';
  for (let i = a; i <= b; i++) {
    s.push({l:1, v:{i}, o:out, n:`<b>Condition</b>: is ${i} &lt;= ${b}? Yes, true, so enter the loop.`});
    out += i + ' ';
    s.push({l:3, v:{i}, o:out, n:`Body runs: writeln(${i}) prints <b>${i}</b>.`});
    s.push({l:1, v:{i:i + 1}, o:out, n:`<b>Iteration</b>: i++ so i becomes ${i + 1}.`});
  }
  s.push({l:1, v:{i:b + 1}, o:out, n:`Condition: is ${b + 1} &lt;= ${b}? <b>False</b>, so control comes out of the loop.`});
  s.push({l:5, v:{i:b + 1}, o:out, n:`Loop finished. The body ran ${b - a + 1} times.`});
  return s;
}
function factTrace(n) {
  const s = [{l:0, v:{n, f:1}, n:`n = ${n}, f starts at <b>1</b> (not 0, because we multiply).`}];
  let f = 1;
  s.push({l:1, v:{n, f, i:1}, n:'i = 1 (initialization).'});
  for (let i = 1; i <= n; i++) {
    s.push({l:1, v:{n, f, i}, n:`${i} &lt;= ${n} is true.`});
    f *= i;
    s.push({l:3, v:{n, f, i}, n:`f = f × i = ${f / i} × ${i} = <b>${f}</b>`});
  }
  s.push({l:1, v:{n, f, i:n + 1}, n:`i = ${n + 1}, ${n + 1} &lt;= ${n} is false, so exit.`});
  s.push({l:5, v:{n, f, i:n + 1}, o:`alert: Factorial is ${f}`, n:`Show the answer: ${n}! = ${f}.`});
  return s;
}
const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const sw = [{l:0, v:{day:6}, n:'day gets the value 6.'}, {l:1, v:{day:6}, n:'switch looks at the value of <b>day</b> (6) and compares it with each case, top to bottom.'}];
for (let k = 1; k <= 6; k++) sw.push({l:k + 2, v:{day:6}, o:k === 6 ? 'alert: Saturday' : '', n:k === 6 ? '<b>case 6 matches!</b> Its statement runs: alert("Saturday").' : `case ${k}? 6 is not ${k}, so skip.`});
sw.push({l:8, v:{day:6}, o:'alert: Saturday', n:'<b>break</b> jumps out of the switch. Without break, Sunday would also run (fall-through)!'});
sw.push({l:11, v:{day:6}, o:'alert: Saturday', n:'Control continues after the switch. default was not needed.'});

const word = 'Information Technology'.split('');
const rng = (a, b) => Array.from({length:b - a}, (_, i) => a + i);

window.LESSONS.push(
/* ================= DAY 11 ================= */
{day:11, ch:3, short:'JS intro', title:'JavaScript features; client vs server scripting',
goal:'Explain why JavaScript is special and the 5 differences between client-side and server-side scripting.',
learn:`<h3>JavaScript makes webpages alive</h3>
<p>JavaScript is an <b>interpreted</b> scripting language: the browser runs it line by line, with no compiling. Programs in it are called <b>scripts</b>.</p>
<h3>Features (learn 6 for a 3-mark answer)</h3>
<ul><li><b>Light weight</b>: doesn't support all object-oriented features.</li><li>No special software needed, just a browser.</li><li><b>Object-based</b> and supports <b>event-based</b> programming.</li><li><b>Case sensitive</b> (<code>Total</code> and <code>total</code> are different).</li><li><b>Input validation</b> in the browser, without wasting time going to the web server.</li><li>Handles <b>date and time</b> effectively.</li><li>Control statements are like other languages; functions are made with the <code>function</code> keyword.</li><li><b>Platform independent</b>: runs on any hardware or OS with a JS-enabled browser. Known as the universal client-side scripting language.</li></ul>
<h3>Client-side vs server-side scripting</h3>
<div class="tbl"><table><tr><th>Client-side</th><th>Server-side</th></tr>
<tr><td>Script runs on the client (browser), placed inside the HTML document</td><td>Script resides on the web server and runs there when the client asks</td></tr>
<tr><td>Front end; users can see the source in the browser</td><td>Back end; source code is hidden, so <b>more secure</b></td></tr>
<tr><td>No server interaction needed</td><td>Communicates with the server</td></tr>
<tr><td>HTML5, JavaScript</td><td>PHP, ASP.net, Ruby, ColdFusion, Python, C#</td></tr>
<tr><td>Used for validation; reduces load on the server</td><td>Customises pages, makes dynamic changes</td></tr>
<tr><td>Needs only a web browser</td><td>Needs web server software</td></tr></table></div>
<div class="note"><b>Do you know?</b>Popular JS frameworks: <b>Angular JS</b> (single page apps), <b>Vue JS</b> (interactive UI), <b>React</b> (UI for single page and mobile apps).</div>`,
anim:{type:'flow', title:'Client-side vs server-side, side by side', nodes:[{id:'u', label:'Student', icon:'person'},{id:'b', label:'Browser (JavaScript)', icon:'browser'},{id:'s', label:'Web server (PHP)', icon:'server'}], steps:[
 {f:'u', t:'b', m:'types phone: 98ab', n:'The student fills a form with a wrong phone number.'},
 {f:'b', m:'JS checks', n:'<b>Client side:</b> JavaScript checks it inside the browser instantly. No trip to the server.'},
 {f:'b', t:'u', m:'Error: digits only!', n:'The error is shown at once. The server is not disturbed: less load on the server.'},
 {f:'b', t:'s', m:'valid form data', n:'<b>Server side:</b> when the data is correct, it is sent to the server.'},
 {f:'s', m:'PHP runs, saves to DB', n:'The PHP script runs on the server. Its source code is never sent to the user, so it is more secure.'},
 {f:'s', t:'b', m:'HTML result page', n:'Only the resulting HTML comes back to the browser.'}]},
try:{task:'<p><b>Task:</b> Click the button. Then (1) change the message, (2) prove JS is case sensitive: change <code>msg</code> to <code>Msg</code> in only one place, run, and read the error.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>First JS</title>
<script type="text/javascript">
function greet()
{
  var msg = "Welcome to Std XII JavaScript";
  alert(msg);
}
</script>
</head>
<body>
  <h2>My first script</h2>
  <input type="button" value="Click me" onclick="greet()">
</body>
</html>`},
quiz:[
 {q:'JavaScript is ______ language.', o:['Compiled','Interpreted','Both a and b','None of the above'], a:1, why:'Textbook Q3(1).'},
 {q:'______ script resides on the server computer.', fill:['Server side','server-side','server'], why:'Textbook Q1(1).'},
 {q:'JavaScript features are:', o:['supports event based facilities','is platform dependent language','case insensitive scripting language','provide inbuilt objects','can handle date and time effectively','requires special software to run'], a:[0,3,4], why:'Textbook Q5(2).'},
 {q:'JavaScript is a case sensitive language.', tf:true, why:'Textbook Q2(1).'},
 {q:'Which is more secure?', o:['Client-side scripting','Server-side scripting'], a:1, why:'Server-side source code is hidden from the browser.'},
 {q:'Which of these is a server-side scripting language?', o:['HTML5','JavaScript','PHP','CSS'], a:2},
 {q:'We can declare all types of variables using keyword ______.', o:['var','dim','variable','declare'], a:0, why:'Textbook Q3(4).'}],
hw:'Exercise Q6(1): similarities and differences between client-side and server-side scripting. Q6(2): features of JavaScript.'},

/* ================= DAY 12 ================= */
{day:12, ch:3, short:'switch case', title:'switch...case: many-way decisions',
goal:'Write and trace a switch statement, and know why <code>break</code> and <code>default</code> are used.',
learn:`<h3>Like the buttons in a lift</h3>
<p>Press 6 and the lift goes straight to floor 6. <b>switch</b> is JavaScript's built-in <b>multiway decision statement</b>: it tests one value against a list of cases and runs the matching block.</p>
<pre class="code"><code>switch(expression)
{
  case value1: statement block 1; break;
  case value2: statement block 2; break;
  ...
  default: statement block;
}</code></pre>
<ul><li>No two cases may have the same value (no duplicates).</li><li>Case values must be the same data type as the switch variable.</li><li><b>break</b> exits the switch. Forget it and the next cases also run ("fall-through").</li><li><b>default</b> runs when nothing matches. It is <b>not mandatory</b>.</li></ul>
<div class="note"><b>Textbook note</b>The old <code>language</code> attribute of &lt;script&gt; is replaced by <code>type="text/javascript"</code>.</div>`,
anim:{type:'trace', title:'Trace the textbook switch program', code:`
var day = 6;
switch(day)
{
  case 1: alert("Monday"); break;
  case 2: alert("Tuesday"); break;
  case 3: alert("Wednesday"); break;
  case 4: alert("Thursday"); break;
  case 5: alert("Friday"); break;
  case 6: alert("Saturday"); break;
  case 7: alert("Sunday"); break;
  default: alert("Invalid day");
}`, steps:sw},
try:{task:'<p><b>Task:</b> Type a number 1 to 7 and press the button. Then: (1) try 9 to see <code>default</code>; (2) delete the <code>break</code> after Wednesday and enter 3. What happens? (3) Write a new switch that shows the month name for 1 to 12.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>switch case</title>
<script type="text/javascript">
function show()
{
  var day = parseInt(form1.t1.value);
  switch(day)
  {
    case 1: alert("Monday"); break;
    case 2: alert("Tuesday"); break;
    case 3: alert("Wednesday"); break;
    case 4: alert("Thursday"); break;
    case 5: alert("Friday"); break;
    case 6: alert("Saturday"); break;
    case 7: alert("Sunday"); break;
    default: alert("Invalid day");
  }
}
</script></head>
<body>
<h1>Use of switch case</h1>
<form name="form1">
  Day number: <input type="text" name="t1">
  <input type="button" value="Show day" onclick="show()">
</form>
</body>
</html>`},
quiz:[
 {q:'JavaScript\'s built-in multiway decision statement is:', o:['if','for','switch','while'], a:2},
 {q:'The default statement in switch is mandatory.', tf:false},
 {q:'Which statement takes control out of the switch after a case runs?', o:['continue','stop','break','exit'], a:2},
 {q:'If break is missing after case 3 and the value is 3, then:', o:['Only case 3 runs','Case 3 and the following cases also run','Nothing runs','Error'], a:1, why:'This is called fall-through.'},
 {q:'var d = 3; switch(d){case 3: x = "Wed"; break; default: x = "?";} What is x?', o:['?','Wed','3','undefined'], a:1},
 {q:'Two cases in one switch may have the same value.', tf:false}],
hw:'Exercise Q6(3): explain switch...case with an example (write the day program). Also write a switch program for the month name.'},

/* ================= DAY 13 ================= */
{day:13, ch:3, short:'Loops', title:'Loops: for, while, do...while, break, continue',
goal:'Repeat statements with loops and control them with break and continue.',
learn:`<h3>Iteration = repeating</h3>
<p>Iteration means running statements again and again, a fixed number of times or until a condition becomes false. The condition must be <b>boolean</b> (true/false).</p>
<h3>1. for loop</h3>
<pre class="code"><code>for(initialization; condition; iteration)
{
  statement block;
}</code></pre>
<p>Its benefit: initialization, condition and increment/decrement are in <b>one line</b>. Initialization runs <b>only once</b>.</p>
<h3>2. while loop</h3>
<pre class="code"><code>var i = 1;            // initialization
while(i &lt;= 5)         // condition checked FIRST
{
  document.writeln(i);
  i = i + 1;          // iteration
}</code></pre>
<p>If the condition is always true, the loop runs forever (infinite loop).</p>
<h3>3. do...while (Do it yourself)</h3>
<pre class="code"><code>do {
  statements;
} while(condition);</code></pre>
<p><b>Difference</b>: while checks <i>before</i> running, so it may run 0 times; do...while checks <i>after</i>, so it runs <b>at least once</b>.</p>
<h3>break and continue</h3>
<ul><li><b>break</b>: early exit from the loop. Control goes to the statement after the loop.</li><li><b>continue</b>: skip the rest of this round and go to the next iteration.</li></ul>`,
anim:{type:'trace', title:'Trace: for(i=1; i<=5; i++)', sub:'Watch i change and the output grow.', code:`
var i;
for (i = 1; i <= 5; i++)
{
  document.writeln(i);
}
// after the loop`, steps:forTrace(1, 5)},
try:{task:'<p><b>Task:</b> Enter 7 to see its table. Then: (1) change the loop to print the table only up to 5; (2) make a second button that prints numbers 100 to 150 (Exercise Q7.2); (3) use <code>continue</code> to skip printing 5 × 5.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>Table</title>
<script type="text/javascript">
function display()
{
  var i, a;
  a = form1.t1.value;
  for(i = 1; i <= 10; i++)
  {
    document.getElementById("out").innerHTML += a + " x " + i + " = " + (a * i) + "<br>";
  }
}
</script></head>
<body>
<form name="form1">
  Enter number to display table: <input type="text" name="t1">
  <input type="button" value="Display Table" onclick="display()">
</form>
<p id="out"></p>
</body>
</html>`},
quiz:[
 {q:'______ statement is used to jump out of a loop.', fill:['break'], why:'Textbook Q1(2).'},
 {q:'Which loop runs at least once even if the condition is false?', o:['for','while','do...while','switch'], a:2},
 {q:'Which statement skips the rest of the loop body and goes to the next iteration?', o:['break','continue','skip','next'], a:1},
 {q:'Output of: for(i=5;i>=1;i--) document.writeln(i);', o:['1 2 3 4 5','5 4 3 2 1','5 4 3 2','4 3 2 1'], a:1},
 {q:'In a for loop, the initialization part runs only once.', tf:true},
 {q:'var i=1; while(i<=5){ i=i+1; } How many times does the body run?', o:['4','5','6','infinite'], a:1},
 {q:'The condition of a loop should be a ______ condition.', fill:['boolean']}],
hw:'Exercise Q7(2) number sequence 100 to 150 and Q7(3) factorial of a given number. Write the do...while syntax and its difference from while.'},

/* ================= DAY 14 ================= */
{day:14, ch:3, short:'DOM', title:'Objects, the DOM and innerHTML',
goal:'Understand objects (properties + methods), the Document Object Model, and change a page with <code>getElementById</code> and <code>innerHTML</code>.',
learn:`<h3>Objects: things with properties and methods</h3>
<p>JavaScript is object-based. An object has <b>state (properties)</b> and <b>behaviour (methods)</b>. A car: properties name=Ferrari, model=F430, color=red; methods start(), drive(), brake(), stop(). We use the <b>dot</b>: <code>car.color</code>, <code>car.start()</code>.</p>
<ul><li><b>Built-in objects</b>: Math, String, Array, Date...</li><li><b>User-defined objects</b>: made with the <code>new</code> keyword, e.g. <code>d = new Date();</code></li></ul>
<h3>DOM (Document Object Model)</h3>
<p>When an HTML page loads, the browser turns it into a <b>document object</b>: a family tree (window → document → html → head/body → elements). The DOM defines the <b>logical structure</b> of the document and is the programming interface for HTML and XML. It is standardised by <b>W3C</b>.</p>
<div class="tbl"><table><tr><th>document property</th><th>Meaning</th></tr><tr><td>head</td><td>returns the &lt;head&gt; element</td></tr><tr><td>title</td><td>sets or returns the title</td></tr><tr><td>URL</td><td>full URL of the document</td></tr><tr><td>body, img</td><td>returns &lt;body&gt;, &lt;img&gt; elements</td></tr>
<tr><th>document method</th><th>Meaning</th></tr><tr><td>write()</td><td>writes HTML or JS to the document</td></tr><tr><td>writeln()</td><td>same, plus a newline after each statement</td></tr><tr><td>getElementById()</td><td>easiest way to find an element by its id</td></tr></table></div>
<h3>innerHTML</h3>
<p>The <b>innerHTML property</b> gets or changes the content of any HTML element:</p>
<pre class="code"><code>document.getElementById('para').innerHTML = "New text";</code></pre>`,
anim:[{type:'build', title:'Watch innerHTML change the page', sub:'At the end, click the button inside the preview.', code:`
<!DOCTYPE html>
<html><head>
<script type="text/javascript">
function changeText3()
{
  var style = "<h2 style='color:green'>";
  var text = "Welcome to HTML5 and JavaScript";
  var closestyle = "</h2>";
  document.getElementById('para').innerHTML = style + text + closestyle;
}
</script></head>
<body style="background-color:cyan">
<p id="para">Welcome to the site</p>
<input type="button" onclick="changeText3()" value="Click to change above text">
</body></html>`, steps:[{upto:11, note:'A function that builds new HTML and puts it inside the element whose id is "para".'},{upto:13, note:'The paragraph has <code>id="para"</code>. That is how getElementById finds it.'},{upto:15, note:'The button calls the function on click. Click it in the preview!'}]},
 {type:'cards', title:'Flashcards: tap to flip', cards:[['document.title','Sets or returns the title of the document'],['document.URL','Returns the full URL of the page'],['writeln()','Like write() but adds a newline'],['getElementById()','Finds an element using its id'],['innerHTML','Gets or changes the content of an element'],['new','Keyword to create a new object, e.g. new Date()']]}],
try:{task:'<p><b>Task:</b> (1) Click "Show info": it reads document properties. (2) Add a button that changes the &lt;h1&gt; text using innerHTML. (3) Make a car object: <code>var car = {name:"Ferrari", color:"red"};</code> and show <code>car.name</code>.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>DOM demo</title>
<script type="text/javascript">
function info()
{
  var t = document.title;
  document.getElementById("out").innerHTML =
    "Title: " + t + "<br>Body background: " + document.body.style.backgroundColor;
}
</script>
</head>
<body style="background-color:lightyellow">
  <h1 id="head1">Document Object Model</h1>
  <input type="button" value="Show info" onclick="info()">
  <p id="out"></p>
</body>
</html>`},
quiz:[
 {q:'______ defines the logical structure of a document.', fill:['DOM','Document Object Model'], why:'Textbook Q1(3).'},
 {q:'Properties of the document object are:', o:['URL','title','name','status'], a:[0,1], why:'Textbook Q4(2).'},
 {q:'The easiest way of accessing a form element is:', o:['getElementById()','findById()','write()','search()'], a:0},
 {q:'writeln() is the same as write() but:', o:['adds a newline character','writes in bold','writes to a new window','clears the page'], a:0},
 {q:'Which keyword creates a new object in JavaScript?', o:['create','object','new','make'], a:2},
 {q:'The DOM was standardised by W3C.', tf:true},
 {q:'Which property gets or changes the content of an HTML element?', o:['innerHTML','value','content','text()'], a:0}],
hw:'Draw the DOM hierarchy (window → document → html → head, body → elements). Write a program that changes a paragraph using innerHTML on a button click.'},

/* ================= DAY 15 ================= */
{day:15, ch:3, short:'Window & events', title:'The window object and events',
goal:'Use window methods (alert, confirm, prompt, open, setTimeout...) and react to events like onblur, onchange and onload.',
learn:`<h3>window: the parent of everything</h3>
<p>The window object is at the very top of the hierarchy. It represents an open browser window and is <b>created automatically</b>. Its methods can be used without writing <code>window.</code></p>
<div class="tbl"><table><tr><th>Property</th><th>Meaning</th></tr><tr><td>name</td><td>name of the window</td></tr><tr><td>location</td><td>Location object (the URL)</td></tr><tr><td>document</td><td>the Document object</td></tr><tr><td>closed</td><td>Boolean: is the window closed?</td></tr>
<tr><th>Method</th><th>Meaning</th></tr><tr><td>alert()</td><td>message + OK button</td></tr><tr><td>confirm()</td><td>message + <b>OK and Cancel</b></td></tr><tr><td>prompt()</td><td>box to get input from the user</td></tr><tr><td>open() / close()</td><td>open a new / close the current window</td></tr><tr><td>blur() / focus()</td><td>remove / set focus</td></tr><tr><td>print()</td><td>print the window</td></tr><tr><td>setTimeout()</td><td>call a function after some <b>milliseconds</b></td></tr></table></div>
<div class="note"><b>Textbook slip</b>The book writes <code>setTimeout(next(), 4000)</code>. Correct code is <code>setTimeout(next, 4000)</code>. With the brackets the function runs immediately.</div>
<h3>Events: things the user (or page) does</h3>
<p>From Std XI: onclick, onmousemove, onmouseover, onmouseout, onkeypress, onkeydown, onkeyup. New ones:</p>
<div class="tbl"><table><tr><td><b>onblur</b></td><td>user leaves a field (loses focus)</td></tr><tr><td><b>onfocus</b></td><td>element gets focus</td></tr><tr><td><b>onchange</b></td><td>content changed / drop-down value selected</td></tr><tr><td><b>onselect</b></td><td>text selected</td></tr><tr><td><b>onsubmit / onreset</b></td><td>submit / reset button clicked</td></tr><tr><td><b>onload / onunload</b></td><td>page loaded / page closed</td></tr></table></div>`,
anim:{type:'events', title:'Event detector', sub:'Do things with these controls and watch which event fires.'},
try:{task:'<p><b>Task (JS SOP 1):</b> Move the mouse over the button: the background changes colour every second through 7 colours. (1) Change the speed to 2 seconds. (2) Make the second part of SOP 1: start the colours automatically using <code>onload</code> on &lt;body&gt;.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>SOP 1</title>
<script type="text/javascript">
var colors = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];
var i = 0;
function changeColor()
{
  document.body.style.backgroundColor = colors[i];
  i = i + 1;
  if (i < colors.length)
    setTimeout(changeColor, 1000);
  else
    i = 0;
}
</script>
</head>
<body style="background-color:white">
  <h2>Move the mouse over the button</h2>
  <input type="button" value="Colour button" onmouseover="changeColor()">
  <input type="button" value="Confirm" onclick="confirm('Do you like JavaScript?')">
</body>
</html>`},
quiz:[
 {q:'______ method displays a message box with OK and Cancel buttons.', o:['confirm()','alert()','both a and b','None of these'], a:0, why:'Textbook Q3(3).'},
 {q:'______ property of window object returns a Boolean value indicating whether the window is closed or not.', fill:['closed'], why:'Textbook Q1(4).'},
 {q:'______ event occurs when an element loses its focus.', fill:['onblur','blur'], why:'Textbook Q1(5).'},
 {q:'Select three correct methods of the window object:', o:['write()','alert()','writeln()','close()','open()','charAt()'], a:[1,3,4], why:'Textbook Q5(1). write/writeln belong to document.'},
 {q:'______ and ______ are event handlers used with the text object:', o:['onBlur','onMove','onFocus','onAction'], a:[0,2], why:'Textbook Q4(3).'},
 {q:'onKeydown event occurs when the user moves the mouse pointer.', tf:false, why:'Textbook Q2(5).'},
 {q:'The delay in setTimeout() is given in:', o:['seconds','milliseconds','minutes','frames'], a:1},
 {q:'Which event occurs when a drop-down value is selected?', o:['onselect','onchange','onclick','onload'], a:1}],
hw:'<b>JS SOP 1</b> both parts in the journal. Learn the window methods table.'},

/* ================= DAY 16 ================= */
{day:16, ch:3, short:'String & Math', title:'String and Math objects',
goal:'Cut, search and change text with String methods, and calculate with Math methods.',
learn:`<h3>String object</h3>
<p>A string is zero or more characters in single or double quotes. <b>Positions (index) start at 0.</b></p>
<div class="tbl"><table><tr><th>Property / method</th><th>Does</th></tr><tr><td>length</td><td>number of characters</td></tr><tr><td>charAt(n)</td><td>character at position n</td></tr><tr><td>indexOf(x)</td><td>first position of x, or <b>-1</b> if not found</td></tr><tr><td>lastIndexOf(x)</td><td>last position of x</td></tr><tr><td>substr(start, length)</td><td>(14,7) = 7 characters from the 14th</td></tr><tr><td>substring(start, end)</td><td>(7,14) = characters between 7 and 14</td></tr><tr><td>trim()</td><td>removes spaces from both sides</td></tr><tr><td>toLowerCase() / toUpperCase()</td><td>change case</td></tr></table></div>
<p>Book example: <code>"Information Technology".length</code> is <b>22</b>, and <code>substr(12,10)</code> gives <b>Technology</b>.</p>
<h3>Math object (no need to create it)</h3>
<div class="tbl"><table><tr><td>abs(x)</td><td>absolute value</td></tr><tr><td>cbrt(x) / sqrt(x)</td><td>cube root / square root</td></tr><tr><td><b>ceil(x)</b></td><td>round <b>up</b>: ceil(56.899) = 57</td></tr><tr><td><b>floor(x)</b></td><td>round <b>down</b>: floor(56.899) = 56</td></tr><tr><td>max(), min()</td><td>highest / lowest of a list</td></tr><tr><td>pow(x,y)</td><td>x to the power y</td></tr><tr><td>random()</td><td>number from 0 up to (not including) 1</td></tr></table></div>
<div class="note"><b>Memory trick</b>ceil = ceiling = up. floor = down.</div>`,
anim:{type:'array', title:'String explorer', label:'var str = "Information Technology"  (index below each box)', chars:true, items:word, ops:[
 {label:'str.length', run:st => ({hi:rng(0, 22), m:'<b>22</b>. Counting from 1, there are 22 characters (the space counts too).'})},
 {label:'charAt(3)', run:st => ({hi:[3], m:'charAt(3) = <b>"o"</b>. Index 3 is the 4th character because counting starts at 0.'})},
 {label:'indexOf("o")', run:st => ({hi:[3], m:'First "o" is at index <b>3</b>.'})},
 {label:'lastIndexOf("o")', run:st => ({hi:[19], m:'Last "o" is at index <b>19</b> (in Technol<b>o</b>gy). This is textbook Q3(5): answer 19.'})},
 {label:'indexOf("z")', run:st => ({hi:[], m:'"z" is not in the string, so the answer is <b>-1</b>.'})},
 {label:'substr(12,10)', run:st => ({hi:rng(12, 22), m:'Start at 12, take 10 characters: <b>"Technology"</b>.'})},
 {label:'substring(0,11)', run:st => ({hi:rng(0, 11), m:'From index 0 up to (not including) 11: <b>"Information"</b>.'})},
 {label:'toUpperCase()', run:st => ({st:st.map(x => ({v:x.v.toUpperCase()})), m:'<b>"INFORMATION TECHNOLOGY"</b>'})}]},
try:{task:'<p><b>Task (JS SOP 3):</b> Type any sentence and count its vowels. Then (1) also show the length of the string; (2) add a button for square root and cube root of a number using Math.sqrt and Math.cbrt (Do it yourself on p. 46).</p>', code:`
<!DOCTYPE html>
<html>
<head><title>Vowels</title>
<script type="text/javascript">
function countVowels()
{
  var str = form1.t1.value.toLowerCase();
  var count = 0, i, ch;
  for (i = 0; i < str.length; i++)
  {
    ch = str.charAt(i);
    if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u")
      count++;
  }
  document.getElementById("out").innerHTML = "Number of vowels: " + count;
}
</script></head>
<body>
<form name="form1">
  Enter a string: <input type="text" name="t1" value="Information Technology">
  <input type="button" value="Count vowels" onclick="countVowels()">
</form>
<h3 id="out"></h3>
</body>
</html>`},
quiz:[
 {q:'var str="Information Technology"; document.write(str.lastIndexOf("o")); Output?', o:['18','19','20','21'], a:1, why:'Textbook Q3(5). Count from 0.'},
 {q:'Select the correct method of the String object:', o:['charAt()','characterAt()','valueAt()','lengthAt()'], a:0, why:'Textbook Q3(2).'},
 {q:'Math.ceil() returns the nearest integer less than or equal to a given number.', tf:false, why:'That is floor(). Textbook Q2(2).'},
 {q:'Math.ceil(56.899) = ?', o:['56','57','56.9','55'], a:1},
 {q:'indexOf() returns ______ when the character is not found.', fill:['-1']},
 {q:'Which method removes whitespace from both sides of a string?', o:['trim()','strip()','cut()','clean()'], a:0},
 {q:'"Information Technology".substr(12,10) gives:', o:['Information','Technology','Tech','nformation'], a:1}],
hw:'<b>JS SOP 3</b> (vowel count) and <b>JS SOP 4</b> (reverse a string and check palindrome: loop from the last character down to 0).'},

/* ================= DAY 17 ================= */
{day:17, ch:3, short:'Date & Array', title:'Date, Number and Array objects',
goal:'Work with dates, convert numbers, and store many values in an array.',
learn:`<h3>Date object</h3>
<pre class="code"><code>var d = new Date();                 // now
var d = new Date(2027, 1, 20);      // year, month, day ...</code></pre>
<div class="tbl"><table><tr><td>getDate()</td><td>day of month 1 to 31</td></tr><tr><td><b>getDay()</b></td><td>day of <b>week 0 to 6</b> (0 = Sunday)</td></tr><tr><td><b>getMonth()</b></td><td><b>0 to 11</b> (January = 0!)</td></tr><tr><td>getFullYear()</td><td>4-digit year</td></tr><tr><td>getHours / Minutes / Seconds</td><td>0-23 / 0-59 / 0-59</td></tr><tr><td>getTime(), now()</td><td>milliseconds since 1 Jan 1970</td></tr><tr><td>setDate, setFullYear, setHours, setMinutes, setMonth, setSeconds, setTime</td><td>change parts of a date</td></tr></table></div>
<h3>Number object</h3>
<p>Properties: <b>MAX_VALUE</b> (largest number), <b>MIN_VALUE</b> (smallest positive number), <b>NaN</b> (Not a Number). Methods: <b>isInteger()</b>, <b>parseInt()</b> ("42abc" → 42), <b>parseFloat()</b>, and the method the book calls isFixed() (its real name is <code>toFixed()</code>: fixed digits after the decimal point).</p>
<h3>Array object</h3>
<pre class="code"><code>var fruits = ["Mango","Apple","Orange","Grapes"];
var fruits = new Array("Mango","Apple","Orange","Grapes");
fruits[0]   // "Mango": index starts at 0</code></pre>
<p>Property <b>length</b>. Methods: <b>concat</b>, <b>copyWithin</b>, <b>find</b>, <b>forEach</b>, <b>indexOf</b>, <b>isArray</b>, <b>pop</b> (remove last), <b>push</b> (add at end, returns new length), <b>reverse</b>, <b>sort</b>.</p>`,
anim:{type:'array', title:'Array lab: the textbook city array', label:'var city = [...]  (index below each box)', items:['Pune','Kolhapur','Mumbai','Nashik','Latur','Nagpur'], ops:[
 {label:'push("Kokan")', run:st => { const a = st.map(x => x.v); const r = a.push('Kokan'); return {st:a.map(v => ({v})), hi:[a.length - 1], m:`Added at the end. push returns the new length: <b>${r}</b>.`}; }},
 {label:'pop()', run:st => { const a = st.map(x => x.v); const r = a.pop(); return {st:a.map(v => ({v})), m:`Removed the last element and returned it: <b>${r || 'undefined'}</b>.`}; }},
 {label:'reverse()', run:st => { const a = st.map(x => x.v).reverse(); return {st:a.map(v => ({v})), hi:a.map((_, i) => i), m:'Order reversed.'}; }},
 {label:'sort()', run:st => { const a = st.map(x => x.v).sort(); return {st:a.map(v => ({v})), hi:a.map((_, i) => i), m:'Sorted alphabetically.'}; }},
 {label:'indexOf("Mumbai")', run:st => { const i = st.findIndex(x => x.v === 'Mumbai'); return {hi:i > -1 ? [i] : [], m:`Position of Mumbai: <b>${i}</b>${i < 0 ? ' (not found)' : ''}.`}; }},
 {label:'concat(["Thane"])', run:st => { const a = st.map(x => x.v).concat(['Thane']); return {st:a.map(v => ({v})), hi:[a.length - 1], m:'Joined two arrays. (concat returns a copy; here we show the joined copy.)'}; }},
 {label:'copyWithin(0,3)', run:st => { const a = st.map(x => x.v).copyWithin(0, 3); return {st:a.map(v => ({v})), hi:[0, 1, 2], m:'Copies the elements from index 3 to the end, onto the start: "copy elements at end to the beginning".'}; }},
 {label:'length', run:st => ({hi:st.map((_, i) => i), m:`city.length = <b>${st.length}</b>.`})}]},
try:{task:'<p><b>Task (JS SOP 7):</b> Enter two dates as dd-mm-yyyy and get the difference in days. Then (1) show today\'s day name using getDay() and an array of names; (2) remember that months start from 0.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>Date difference</title>
<script type="text/javascript">
function toDate(s)
{
  var p = s.split("-");          // dd-mm-yyyy
  return new Date(p[2], p[1] - 1, p[0]);   // month - 1 because months start at 0
}
function diff()
{
  var d1 = toDate(form1.t1.value);
  var d2 = toDate(form1.t2.value);
  var days = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  document.getElementById("out").innerHTML = "Difference: " + days + " days";
}
</script></head>
<body>
<form name="form1">
  First date (dd-mm-yyyy): <input type="text" name="t1" value="04-02-2019"><br><br>
  Second date (dd-mm-yyyy): <input type="text" name="t2" value="11-04-2019"><br><br>
  <input type="button" value="Find difference" onclick="diff()">
</form>
<h3 id="out"></h3>
</body>
</html>`},
quiz:[
 {q:'Valid methods of the Date object are:', o:['setTime()','getValidTime()','getTime()','setValidTime()'], a:[0,2], why:'Textbook Q4(1).'},
 {q:'getDay() method of the Date object returns the month in number.', tf:false, why:'It returns the day of the week, 0 to 6. Textbook Q2(4).'},
 {q:'For January, getMonth() returns:', o:['1','0','Jan','12'], a:1},
 {q:'MAX_VALUE property of the Number object returns the smallest possible value.', tf:false, why:'Textbook Q2(3).'},
 {q:'Inbuilt objects in JavaScript are:', o:['Time','Date','Inheritance','Array','Number','function'], a:[1,3,4], why:'Textbook Q5(3).'},
 {q:'Which array method removes the last element?', o:['push()','pop()','shift()','reverse()'], a:1},
 {q:'parseInt("42abc") gives:', o:['42','NaN','"42abc"','0'], a:0}],
hw:'<b>JS SOP 5</b> (Celsius ↔ Fahrenheit: f = c × 9/5 + 32), <b>SOP 6</b> (average of 6 marks with grade), <b>SOP 7</b> (date difference).'},

/* ================= DAY 18 ================= */
{day:18, ch:3, short:'JS test', title:'JavaScript programs practice and Chapter 3 test',
goal:'Write any event-driven program with one fixed recipe, avoid the common mistakes, then test all of Chapter 3.',
learn:`<h3>The 5-step recipe for every event-driven program</h3>
<ol><li><b>Form</b>: text boxes with a name (or id), and a button with <code>onclick="fun()"</code>.</li>
<li><b>Function</b> in &lt;script&gt; inside &lt;head&gt;.</li>
<li><b>Read and convert</b>: <code>a = parseInt(form1.t1.value);</code> (text boxes always give strings).</li>
<li><b>Process</b> with if / switch / loops.</li>
<li><b>Show</b> with <code>alert()</code> or <code>innerHTML</code>.</li></ol>
<h3>Mistakes that cost marks</h3>
<ul><li>Forgetting parseInt: <code>"2" + "3"</code> gives <b>"23"</b>, not 5.</li><li>Wrong case: <code>getElementByID</code> is wrong; it is <code>getElementById</code>.</li><li>Factorial must start with <b>f = 1</b>, a sum with <b>s = 0</b>.</li><li>Missing <code>break</code> in switch.</li><li>Not closing &lt;/script&gt;.</li></ul>
<h3>Programs to know by heart</h3>
<p>Table of a number · prime check · factorial · 100 to 150 · add / multiply / divide / remainder · vowels · reverse + palindrome · temperature · average + grade · date difference · form validation · colour change.</p>`,
anim:{type:'trace', title:'Trace: factorial of 5', code:`
var n = 5, f = 1, i;
for (i = 1; i <= n; i++)
{
  f = f * i;
}
alert("Factorial is " + f);`, steps:factTrace(5)},
try:{task:'<p><b>Task (Exercise Q7.1):</b> The calculator shows addition. Complete multiplication, division and remainder (%) of the two numbers. Then remove parseInt and see what goes wrong with addition.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>Calculator</title>
<script type="text/javascript">
function calc()
{
  var a = parseInt(form1.t1.value);
  var b = parseInt(form1.t2.value);
  var out = "Addition = " + (a + b) + "<br>";
  // add multiplication, division and remainder here

  document.getElementById("res").innerHTML = out;
}
</script></head>
<body>
<form name="form1">
  First number: <input type="text" name="t1" value="17"><br><br>
  Second number: <input type="text" name="t2" value="5"><br><br>
  <input type="button" value="Calculate" onclick="calc()">
</form>
<p id="res"></p>
</body>
</html>`},
quiz:[
 {q:'"2" + "3" in JavaScript gives:', o:['5','"23"','Error','NaN'], a:1, why:'Values from text boxes are strings. Use parseInt.'},
 {q:'Which is the correct spelling?', o:['getElementByID()','getelementbyid()','getElementById()','GetElementById()'], a:2},
 {q:'To compute a factorial, f should start at:', o:['0','1','n','-1'], a:1},
 {q:'Match: floor() →', o:['Returns next integer greater than or equal','Returns next integer less than or equal','Removes whitespace','Sets focus'], a:1, why:'Textbook Q7 match.'},
 {q:'Match: write() →', o:['Writes HTML expression or JavaScript code to a document','Sets focus to current window','Removes white spaces','Rounds up'], a:0},
 {q:'focus() sets focus to the current window.', tf:true},
 {q:'Window object is the parent of all other objects.', tf:true},
 {q:'JavaScript ______ statement is a multiway decision statement.', fill:['switch','switch case']}],
hw:'Solve the whole <b>Chapter 3 exercise</b> (p. 51 to 52), including Q7(1) to Q7(4) programs. Finish 4 JS SOPs in the journal.'}
);
})();
