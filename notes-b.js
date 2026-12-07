/* Detailed notes for days 11-18 (Chapter 3: Advanced JavaScript). Std XII IT, Maharashtra Board. */
window.NOTES = window.NOTES || {};
Object.assign(window.NOTES, {
  11: {
    notes: [
      {
        h: `What is a script? What is an interpreted language?`,
        html: `
<p>A <b>program</b> is a set of instructions that produces some output. JavaScript was first made to <b>"make webpages alive"</b>, that is, to make a page react when the user clicks, types or moves the mouse. Programs written in JavaScript are called <b>scripts</b>.</p>
<p>JavaScript is an <b>interpreted</b> scripting language. An <b>interpreted language</b> runs its instructions directly, one line after another. There is no separate step of converting the whole program into machine language first (that step is called <b>compiling</b>).</p>
<div class="tbl"><table><tr><th>Compiled language (C, C++)</th><th>Interpreted language (JavaScript)</th></tr>
<tr><td>Whole program is first converted into machine code by a <b>compiler</b>.</td><td>The browser reads and runs the script line by line.</td></tr>
<tr><td>Like translating a full book before anyone reads it.</td><td>Like a live translator at a cricket press conference: sentence by sentence.</td></tr>
<tr><td>Separate compile step is needed before running.</td><td>No compile step. Save the file, open it in the browser, it runs.</td></tr></table></div>
<p>A script is written inside the <code>&lt;script&gt;</code> tag, in the <code>&lt;head&gt;</code> or the <code>&lt;body&gt;</code>:</p>
<pre class="code"><code>&lt;script type="text/javascript"&gt;
  var msg = "Welcome";      // var declares a variable of any type
  alert(msg);
&lt;/script&gt;</code></pre>
<div class="note"><b>Textbook note</b>Old books write <code>&lt;script language="javascript"&gt;</code>. The <code>language</code> attribute is replaced by <code>type="text/javascript"</code> because <code>type</code> is the standard.</div>`
      },
      {
        h: `Features of JavaScript (all points from the textbook)`,
        html: `
<ol>
<li><b>Light weight</b>: it does not support all the features of object oriented programming languages (like C++ or Java), so it is small and simple.</li>
<li><b>No special software</b> is needed to run it. Any web browser (Chrome, Firefox, Edge) is enough.</li>
<li><b>Object oriented / object based</b>: almost everything is an object (document, window, Date, Math).</li>
<li><b>Event based</b>: code runs when an <b>event</b> happens, for example a click (<code>onclick</code>) or page load (<code>onload</code>).</li>
<li><b>Case sensitive</b>: capital and small letters are different. <code>Total</code>, <code>total</code> and <code>TOTAL</code> are three different names.</li>
<li><b>Input validation</b>: the browser itself checks the form (empty box, wrong phone number). The user does not wait for the web server.</li>
<li><b>Date and time</b> are handled very effectively with the Date object.</li>
<li><b>Control statements</b> (if, switch, for, while) have the same syntax as in other languages like C.</li>
<li><b>Functions</b>: we can create our own functions with the <code>function</code> keyword.</li>
<li><b>Platform independent</b>: it runs on any hardware (PC, Mac, SunSparc) and any operating system (Windows, Linux, Mac OS). Any JavaScript-enabled browser can understand and interpret it.</li>
</ol>
<p>Because of all these features, JavaScript is called the <b>universal client-side scripting language</b>.</p>
<div class="note exam"><b>Exam point</b>Textbook Q5(2) "three correct features" answer: supports event based facilities, provides inbuilt objects, can handle date and time effectively. The wrong options are "platform dependent", "case insensitive" and "requires special software".</div>`
      },
      {
        h: `Two types of scripting`,
        html: `
<p><b>Scripting</b> means writing small programs (scripts) for web pages. There are two types:</p>
<ul>
<li><b>Client-side scripting</b>: the script <b>resides on the client computer</b> (in the browser) and runs on the client. Usually the script is placed inside the HTML document. Example: JavaScript checking that the mobile number has 10 digits.</li>
<li><b>Server-side scripting</b>: the script <b>resides on the web server</b>. The client (browser) activates it by sending a request, and then it is <b>executed on the web server</b>. Only the result (plain HTML) comes back. Example: PHP checking your roll number in the board result database.</li>
</ul>
<p><b>Client</b> = the computer or phone of the user, with a browser. <b>Server</b> = a powerful computer that stores the website and answers requests.</p>`
      },
      {
        h: `Differences and similarities: client-side vs server-side`,
        html: `
<div class="tbl"><table><tr><th>Point</th><th>Server-side scripting</th><th>Client-side scripting</th></tr>
<tr><td>Where used</td><td>Back end. Source code is hidden from the browser.</td><td>Front end. User can see the code in the browser (View Source).</td></tr>
<tr><td>Security</td><td><b>More secure</b></td><td>Less secure</td></tr>
<tr><td>Server interaction</td><td>Communicates with the server when processed</td><td>Does not need any server interaction</td></tr>
<tr><td>Languages</td><td>PHP, ASP.net, Ruby, ColdFusion, Python, C#</td><td>HTML5, JavaScript</td></tr>
<tr><td>Use</td><td>Customising web pages, making dynamic changes (results, bank balance)</td><td>Validation; reduces load on the server</td></tr>
<tr><td>Software needed</td><td>Web server software (e.g. Apache)</td><td>Only a web browser</td></tr></table></div>
<p><b>Similarities</b> (Exercise Q6(1) asks for these too):</p>
<ul><li>Both are scripting languages used to build <b>dynamic, interactive websites</b>.</li>
<li>Both work together with HTML pages.</li>
<li>Both use the same programming ideas: variables, if, switch, loops and functions.</li>
<li>Both are run by an interpreter (browser or web server), without a separate compile step by the programmer.</li></ul>`
      },
      {
        h: `Do you know? Popular JavaScript frameworks and libraries`,
        html: `
<p>A <b>framework</b> or <b>library</b> is ready-made code that other programmers can reuse, so they do not start from zero.</p>
<div class="tbl"><table><tr><th>Name</th><th>What it is used for</th></tr>
<tr><td><b>Angular JS</b></td><td>JavaScript-based open source <b>front end framework</b>, mainly for <b>single page applications</b> (the page does not reload fully when you click).</td></tr>
<tr><td><b>Vue JS</b></td><td>Framework for building <b>interactive user interfaces (UI)</b>. Easily joined with other projects and libraries.</td></tr>
<tr><td><b>React</b></td><td>JavaScript <b>libraries</b> for building the UI of single page applications and <b>mobile applications</b>.</td></tr></table></div>
<div class="note"><b>Remember</b>Java and JavaScript are two different languages. The names are similar, nothing more.</div>`
      }
    ],
    figs: [
      {
        cap: `Client-side script runs inside the browser; server-side script runs on the web server and sends back only HTML.`,
        svg: `<svg viewBox="0 0 680 330" role="img" aria-label="Diagram comparing a browser running JavaScript with a web server running PHP, with request and response arrows between them"><defs><marker id="a11f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect class="bx" x="20" y="30" width="260" height="230" rx="10"/>
<text class="lg" x="150" y="62" text-anchor="middle">Client (browser)</text>
<rect class="c3" x="40" y="80" width="220" height="56" rx="10"/>
<text class="w b" x="150" y="114" text-anchor="middle">JavaScript runs here</text>
<text x="150" y="172" text-anchor="middle">Checks a form instantly</text>
<text x="150" y="202" text-anchor="middle">Code visible to user</text>
<text x="150" y="232" text-anchor="middle">Needs only a browser</text>
<rect class="bx" x="400" y="30" width="260" height="230" rx="10"/>
<text class="lg" x="530" y="62" text-anchor="middle">Web server</text>
<rect class="c5" x="420" y="80" width="220" height="56" rx="10"/>
<text class="w b" x="530" y="114" text-anchor="middle">PHP, ASP.net, Python</text>
<text x="530" y="172" text-anchor="middle">Builds dynamic pages</text>
<text x="530" y="202" text-anchor="middle">Code hidden: more secure</text>
<text x="530" y="232" text-anchor="middle">Needs web server software</text>
<line class="ln" x1="282" y1="105" x2="396" y2="105" marker-end="url(#a11f1)"/>
<text x="340" y="95" text-anchor="middle">request</text>
<line class="ln" x1="398" y1="185" x2="284" y2="185" marker-end="url(#a11f1)"/>
<text x="340" y="210" text-anchor="middle">HTML result</text>
<text x="340" y="300" text-anchor="middle">Wrong data is stopped in the browser. Only valid data goes to the server.</text>
</svg>`
      },
      {
        cap: `The features of JavaScript at a glance. Learn any six for a 3-mark answer.`,
        svg: `<svg viewBox="0 0 680 350" role="img" aria-label="Mind map with JavaScript in the centre and eight features around it">
<line class="ln" x1="195" y1="42" x2="270" y2="160"/><line class="ln" x1="195" y1="132" x2="262" y2="172"/>
<line class="ln" x1="195" y1="222" x2="262" y2="188"/><line class="ln" x1="195" y1="312" x2="270" y2="200"/>
<line class="ln" x1="485" y1="42" x2="410" y2="160"/><line class="ln" x1="485" y1="132" x2="418" y2="172"/>
<line class="ln" x1="485" y1="222" x2="418" y2="188"/><line class="ln" x1="485" y1="312" x2="410" y2="200"/>
<ellipse class="c3" cx="340" cy="180" rx="80" ry="34"/>
<text class="w lg" x="340" y="186" text-anchor="middle">JavaScript</text>
<rect class="bx" x="15" y="20" width="180" height="44" rx="10"/><text x="105" y="47" text-anchor="middle">Interpreted</text>
<rect class="bx" x="15" y="110" width="180" height="44" rx="10"/><text x="105" y="137" text-anchor="middle">Light weight</text>
<rect class="bx" x="15" y="200" width="180" height="44" rx="10"/><text x="105" y="227" text-anchor="middle">Case sensitive</text>
<rect class="bx" x="15" y="290" width="180" height="44" rx="10"/><text x="105" y="317" text-anchor="middle">Event based</text>
<rect class="bx" x="485" y="20" width="180" height="44" rx="10"/><text x="575" y="47" text-anchor="middle">Object based</text>
<rect class="bx" x="485" y="110" width="180" height="44" rx="10"/><text x="575" y="137" text-anchor="middle">Platform independent</text>
<rect class="bx" x="485" y="200" width="180" height="44" rx="10"/><text x="575" y="227" text-anchor="middle">Validates input</text>
<rect class="bx" x="485" y="290" width="180" height="44" rx="10"/><text x="575" y="317" text-anchor="middle">Handles date, time</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `Admission form at Riya's junior college`,
        q: `Riya's college has an online admission form. Many students type a 9-digit mobile number by mistake. The principal wants the error to appear immediately, without the page reloading. Which type of scripting should be used, and why?`,
        a: `<b>Client-side scripting (JavaScript).</b> The check runs inside the student's browser, so the error appears at once. There is no trip to the web server, so the student saves time and the server's load is reduced. This is exactly the "input validation" feature of JavaScript.`
      },
      {
        t: `Board result website`,
        q: `On result day, lakhs of students enter their seat number to see their marks. Where must the code that looks up the marks run: client or server? Why?`,
        a: `<b>Server side</b> (for example PHP). The marks are stored in a database on the web server. The server-side script finds the marks and sends back only an HTML page. Its source code and the database stay hidden, so it is <b>more secure</b>. If this were client-side, anyone could open View Source and see the code.`
      },
      {
        t: `Secret discount formula`,
        q: `A Mumbai kirana shop builds a website. The owner does not want customers to see how the discount is calculated. A programmer suggests writing it in JavaScript. Is that a good idea?`,
        a: `No. JavaScript is client-side, so the code is sent to the browser and anyone can read it with View Source. The formula should be written in a <b>server-side</b> language like PHP, where the code stays hidden on the server.`
      },
      {
        t: `What is the output? (case sensitivity)`,
        q: `<pre class="code"><code>var Total = 10;
alert(total);</code></pre>`,
        a: `Nothing is shown. The browser gives an error: <b>total is not defined</b>. JavaScript is <b>case sensitive</b>: <code>Total</code> (capital T) and <code>total</code> (small t) are two different names. Only <code>Total</code> was declared.`
      },
      {
        t: `What is the output? (two different variables)`,
        q: `<pre class="code"><code>var a = 5;
var A = 10;
alert(a + A);</code></pre>`,
        a: `The alert shows <b>15</b>. Because JavaScript is case sensitive, <code>a</code> and <code>A</code> are two separate variables, 5 + 10 = 15.`
      },
      {
        t: `Same page on a laptop and a phone`,
        q: `Aarav opens the same JavaScript page on a Windows laptop and on an Android phone. It works on both. Which feature of JavaScript does this show?`,
        a: `<b>Platform independence.</b> JavaScript does not depend on the hardware or the operating system. Any JavaScript-enabled browser can interpret the script.`
      }
    ],
    mist: [
      `Writing "JavaScript is a compiled language" → it is an <b>interpreted</b> language (textbook Q3(1)).`,
      `Writing "client-side scripting is more secure" → <b>server-side</b> is more secure because its code is hidden.`,
      `Thinking Java and JavaScript are the same → they are different languages.`,
      `Saying JavaScript needs special software → it needs only a web browser.`,
      `Writing <code>&lt;script language="javascript"&gt;</code> → use <code>&lt;script type="text/javascript"&gt;</code>.`
    ],
    qa: [
      {
        q: `What is an interpreted language? Is JavaScript interpreted? (1 mark)`,
        a: `An interpreted language is a programming language that executes its instructions directly, line by line, without first compiling the whole program into machine language. Yes, JavaScript is an interpreted scripting language.`
      },
      {
        q: `Briefly explain features of JavaScript. (Exercise Q6(2), 3 marks)`,
        a: `<ol><li>Light weight scripting language.</li><li>No special software is needed; a browser is enough.</li><li>Object based and supports event based programming.</li><li>Case sensitive.</li><li>Validates input in the browser without accessing the web server.</li><li>Handles date and time effectively.</li><li>Control statement syntax is the same as in other languages; functions are declared with the <code>function</code> keyword.</li><li>Platform independent: runs on any hardware and OS with a JavaScript-enabled browser.</li></ol>`
      },
      {
        q: `What are the similarities and differences between client-side and server-side scripting? (Exercise Q6(1), 4 marks)`,
        a: `<b>Similarities:</b> both are scripting languages used to make dynamic, interactive websites; both work with HTML; both use variables, conditions, loops and functions.<div class="tbl"><table><tr><th>Server-side</th><th>Client-side</th></tr><tr><td>Runs on web server, at the back end; source code is hidden</td><td>Runs in browser, at the front end; source code is visible</td></tr><tr><td>More secure</td><td>Less secure</td></tr><tr><td>Needs server interaction</td><td>No server interaction needed</td></tr><tr><td>PHP, ASP.net, Ruby, ColdFusion, Python, C#</td><td>HTML5, JavaScript</td></tr><tr><td>Customises pages, dynamic changes</td><td>Validation, reduces server load</td></tr><tr><td>Needs web server software</td><td>Needs only a web browser</td></tr></table></div>`
      },
      {
        q: `Fill in the blank: ______ script resides on server computer.`,
        a: `<b>Server-side</b> script.`
      },
      {
        q: `Name any three JavaScript frameworks or libraries and give one use of each.`,
        a: `<b>Angular JS</b>: front end framework for single page applications. <b>Vue JS</b>: building interactive user interfaces. <b>React</b>: building UI for single page and mobile applications.`
      }
    ]
  },
  12: {
    notes: [
      {
        h: `Why do we need switch?`,
        html: `
<p>Sometimes one value can lead to many different actions. Example: a number 1 to 7 must show the day name. With <code>if...else</code> we would write a long ladder: "is it 1? else is it 2? else is it 3?..."</p>
<p>JavaScript has a built-in <b>multiway decision statement</b> called <b>switch</b>. It tests the value of one expression against a list of <b>case values</b>. When a match is found, the block of statements of that case runs.</p>
<div class="note"><b>Real life</b>A railway enquiry IVR: "Press 1 for PNR status, 2 for train running status, 3 for seat availability". Your key press is the expression; each option is a case.</div>`
      },
      {
        h: `Syntax and rules of switch...case`,
        html: `
<pre class="code"><code>switch(expression)
{
  case value1:
       statement block 1;
       break;
  case value2:
       statement block 2;
       break;
  ...
  case value n:
       statement block n;
       break;
  default:
       statement block;
}</code></pre>
<ul>
<li><b>expression</b>: a variable or calculation whose value is checked.</li>
<li><b>case value:</b> a fixed value (constant) followed by a colon <code>:</code>.</li>
<li><b>No duplicate cases</b>: two cases cannot have the same value.</li>
<li>Case values must be of the <b>same data type</b> as the expression. JavaScript compares value <i>and</i> type, so the number <code>2</code> does not match the text <code>"2"</code>.</li>
<li><b>break</b> takes control out of the switch after a case runs.</li>
<li><b>default</b> runs when no case matches. The default statement is <b>not mandatory</b>.</li>
</ul>`
      },
      {
        h: `The textbook program, step by step`,
        html: `
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;head&gt;&lt;title&gt;Javascript Program&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
&lt;h1&gt; use of switch case &lt;/h1&gt;
&lt;script type="text/javascript"&gt;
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
}
&lt;/script&gt;&lt;/body&gt;&lt;/html&gt;</code></pre>
<ol><li><code>day</code> gets the value 6.</li><li>switch compares 6 with case 1, 2, 3, 4, 5: no match, they are skipped.</li><li>case 6 matches, so <code>alert("Saturday")</code> runs.</li><li><code>break</code> sends control out of the switch.</li></ol>
<p><b>Output:</b> an alert box showing <b>Saturday</b>. If <code>day</code> were 9, the output would be <b>Invalid day</b> (default).</p>`
      },
      {
        h: `Fall-through, grouped cases and the position of default`,
        html: `
<p><b>Fall-through:</b> if <code>break</code> is missing, after a matching case runs, the next cases also run (without checking them) until a <code>break</code> or the end of switch.</p>
<p><b>Grouped cases:</b> we can use fall-through on purpose, so that many values share one block:</p>
<pre class="code"><code>switch(ch)
{
  case "a": case "e": case "i": case "o": case "u":
       alert("Vowel"); break;
  default:
       alert("Consonant");
}</code></pre>
<p><b>default</b> is usually written last. It may be written anywhere, but then it also needs a <code>break</code>.</p>`
      },
      {
        h: `switch vs if...else`,
        html: `
<div class="tbl"><table><tr><th>switch</th><th>if...else ladder</th></tr>
<tr><td>Checks one expression for <b>equality</b> with fixed values</td><td>Can check any condition: ranges like <code>marks &gt;= 35</code>, and many variables</td></tr>
<tr><td>Neat and easy to read for many fixed choices (menu, day, month)</td><td>Becomes long when there are many choices</td></tr>
<tr><td>Needs <code>break</code> after every case</td><td>No break needed</td></tr>
<tr><td>Has <code>default</code> for "none matched"</td><td>Has the last <code>else</code> for "none matched"</td></tr></table></div>
<div class="note exam"><b>Exam point</b>For a grade from a range of marks (SOP 6), use if...else. For a menu choice or day number, switch is the better answer.</div>`
      }
    ],
    figs: [
      {
        cap: `How switch works: cases are checked from top to bottom. The first match runs, and break jumps out.`,
        svg: `<svg viewBox="0 0 680 400" role="img" aria-label="Flowchart of a switch statement: the expression is compared with case 1, case 2, case n, then default; each matching block runs and break goes to the statement after the switch"><defs><marker id="a12f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect class="c3" x="215" y="12" width="170" height="40" rx="10"/><text class="w b mono" x="300" y="38" text-anchor="middle">switch(day)</text>
<line class="ln" x1="300" y1="52" x2="300" y2="78" marker-end="url(#a12f1)"/>
<rect class="hl" x="215" y="80" width="170" height="40" rx="10"/><text x="300" y="106" text-anchor="middle">matches value1?</text>
<line class="ln" x1="300" y1="120" x2="300" y2="148" marker-end="url(#a12f1)"/><text x="310" y="140">no</text>
<rect class="hl" x="215" y="150" width="170" height="40" rx="10"/><text x="300" y="176" text-anchor="middle">matches value2?</text>
<line class="dash" x1="300" y1="190" x2="300" y2="218" marker-end="url(#a12f1)"/><text x="310" y="210">no ...</text>
<rect class="hl" x="215" y="220" width="170" height="40" rx="10"/><text x="300" y="246" text-anchor="middle">matches value n?</text>
<line class="ln" x1="300" y1="260" x2="300" y2="288" marker-end="url(#a12f1)"/><text x="310" y="280">no</text>
<rect class="bx" x="215" y="290" width="170" height="40" rx="10"/><text class="b" x="300" y="316" text-anchor="middle">default</text>
<line class="ln" x1="385" y1="100" x2="438" y2="100" marker-end="url(#a12f1)"/><text x="410" y="92" text-anchor="middle">yes</text>
<line class="ln" x1="385" y1="170" x2="438" y2="170" marker-end="url(#a12f1)"/><text x="410" y="162" text-anchor="middle">yes</text>
<line class="ln" x1="385" y1="240" x2="438" y2="240" marker-end="url(#a12f1)"/><text x="410" y="232" text-anchor="middle">yes</text>
<line class="ln" x1="385" y1="310" x2="438" y2="310" marker-end="url(#a12f1)"/>
<rect class="bx" x="440" y="80" width="200" height="40" rx="10"/><text x="540" y="106" text-anchor="middle">block 1 + break</text>
<rect class="bx" x="440" y="150" width="200" height="40" rx="10"/><text x="540" y="176" text-anchor="middle">block 2 + break</text>
<rect class="bx" x="440" y="220" width="200" height="40" rx="10"/><text x="540" y="246" text-anchor="middle">block n + break</text>
<rect class="bx" x="440" y="290" width="200" height="40" rx="10"/><text x="540" y="316" text-anchor="middle">default block</text>
<path class="ln" d="M640 100H662V370H402"/><line class="ln" x1="640" y1="170" x2="662" y2="170"/><line class="ln" x1="640" y1="240" x2="662" y2="240"/><line class="ln" x1="640" y1="310" x2="662" y2="310"/>
<line class="ln" x1="420" y1="370" x2="402" y2="370" marker-end="url(#a12f1)"/>
<rect class="c3" x="200" y="350" width="200" height="40" rx="10"/><text class="w" x="300" y="376" text-anchor="middle">after the switch</text>
</svg>`
      },
      {
        cap: `With break only the matching case runs. Without break the cases below it also run: this is called fall-through.`,
        svg: `<svg viewBox="0 0 680 320" role="img" aria-label="Two columns for day equals 2. With break, only case 2 runs. Without break, case 2, case 3 and default all run.">
<text class="lg" x="170" y="30" text-anchor="middle">With break (day = 2)</text>
<text class="lg" x="510" y="30" text-anchor="middle">Without break (day = 2)</text>
<rect class="bx" x="30" y="55" width="280" height="44" rx="10"/><text x="170" y="82" text-anchor="middle">case 1: skipped</text>
<rect class="bx" x="30" y="115" width="280" height="44" rx="10"/><rect class="ok" x="30" y="115" width="14" height="44"/><text class="b" x="175" y="142" text-anchor="middle">case 2: runs, then break</text>
<rect class="bx" x="30" y="175" width="280" height="44" rx="10"/><text x="170" y="202" text-anchor="middle">case 3: not reached</text>
<rect class="bx" x="30" y="235" width="280" height="44" rx="10"/><text x="170" y="262" text-anchor="middle">default: not reached</text>
<rect class="bx" x="370" y="55" width="280" height="44" rx="10"/><text x="510" y="82" text-anchor="middle">case 1: skipped</text>
<rect class="bx" x="370" y="115" width="280" height="44" rx="10"/><rect class="ok" x="370" y="115" width="14" height="44"/><text class="b" x="515" y="142" text-anchor="middle">case 2: runs</text>
<rect class="bx" x="370" y="175" width="280" height="44" rx="10"/><rect class="bad" x="370" y="175" width="14" height="44"/><text class="b" x="515" y="202" text-anchor="middle">case 3: ALSO runs</text>
<rect class="bx" x="370" y="235" width="280" height="44" rx="10"/><rect class="bad" x="370" y="235" width="14" height="44"/><text class="b" x="515" y="262" text-anchor="middle">default: ALSO runs</text>
<text x="340" y="308" text-anchor="middle">Put break at the end of every case block.</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `College canteen menu`,
        q: `The canteen at Aarav's college has a screen: 1 = Vada pav Rs 20, 2 = Samosa Rs 15, 3 = Poha Rs 25. Any other number should show "Not on menu". Which statement is best? Write the code for item 3.`,
        a: `Use <b>switch</b>, because one value (the item number) is compared with fixed choices.
<pre class="code"><code>var item = 3, msg;
switch(item)
{
  case 1: msg = "Vada pav Rs 20"; break;
  case 2: msg = "Samosa Rs 15"; break;
  case 3: msg = "Poha Rs 25"; break;
  default: msg = "Not on menu";
}
alert(msg);</code></pre>
Output: <b>Poha Rs 25</b>.`
      },
      {
        t: `What is the output? (missing break)`,
        q: `<pre class="code"><code>var x = "";
var d = 2;
switch(d)
{
  case 1: x = x + "A";
  case 2: x = x + "B";
  case 3: x = x + "C"; break;
  default: x = x + "D";
}
alert(x);</code></pre>`,
        a: `Output: <b>BC</b>. case 2 matches and adds "B". There is no break after it, so control <b>falls through</b> into case 3 and adds "C". The break after case 3 stops it, so default does not run.`
      },
      {
        t: `What is the output? (text vs number)`,
        q: `A student reads a number from a text box and uses it directly in switch. The user types 2.
<pre class="code"><code>var n = form1.t1.value;     // n is the text "2"
switch(n)
{
  case 2: alert("two"); break;
  default: alert("other");
}</code></pre>`,
        a: `Output: <b>other</b>. A text box always gives a <b>string</b> ("2"). switch compares value <b>and</b> data type, so the string "2" does not match the number 2. Fix: <code>var n = parseInt(form1.t1.value);</code> The textbook rule "case value must be the same data type as the variable in switch" is exactly this.`
      },
      {
        t: `Simple calculator using an operator`,
        q: `A programmer wants the user to type +, -, * or / and get the answer for 8 and 2. Which statement should be used? What is shown for "*"?`,
        a: `A <b>switch</b> on the operator:
<pre class="code"><code>var op = "*", r;
switch(op)
{
  case "+": r = 8 + 2; break;
  case "-": r = 8 - 2; break;
  case "*": r = 8 * 2; break;
  case "/": r = 8 / 2; break;
  default: r = "Invalid";
}
alert(r);</code></pre>
For "*" the output is <b>16</b>.`
      },
      {
        t: `Vowel or consonant`,
        q: `A teacher wants a program that says whether a letter is a vowel. Writing five separate cases with the same alert looks repetitive. What can be done?`,
        a: `Group the cases. Cases without a break fall through to the shared block:
<pre class="code"><code>switch(ch)
{
  case "a": case "e": case "i": case "o": case "u":
       alert("Vowel"); break;
  default: alert("Consonant");
}</code></pre>
For "e" the output is <b>Vowel</b>; for "k" it is <b>Consonant</b>.`
      }
    ],
    mist: [
      `Forgetting <code>break</code> after a case → the next cases also run (fall-through).`,
      `Writing two cases with the same value, like <code>case 3:</code> twice → each case value must be different.`,
      `Writing <code>case 1;</code> with a semicolon → a case value is followed by a colon: <code>case 1:</code>`,
      `Using a text box value directly in switch → convert it first with <code>parseInt()</code>, otherwise "2" will not match 2.`,
      `Writing ranges like <code>case marks &gt;= 35:</code> → switch checks fixed values. For ranges use if...else.`
    ],
    qa: [
      {
        q: `Explain switch...case conditional statement in JavaScript with example. (Exercise Q6(3), 3 marks)`,
        a: `switch is JavaScript's built-in <b>multiway decision statement</b>. It tests the value of an expression against a list of case values. When a match is found, the block of that case is executed. Rules: no duplicate cases; case value must be the same data type as the expression; <code>break</code> takes control out of switch; <code>default</code> runs when no case matches and is not mandatory.
<pre class="code"><code>var day = 6;
switch(day)
{
  case 1: alert("Monday"); break;
  ...
  case 6: alert("Saturday"); break;
  case 7: alert("Sunday"); break;
  default: alert("Invalid day");
}</code></pre>
Output: <b>Saturday</b>.`
      },
      {
        q: `What is the use of break and default in switch? (2 marks)`,
        a: `<b>break</b> ends the switch after the matching case runs. Without it, control falls through to the next cases. <b>default</b> gives the statements to run when no case value matches. It is optional.`
      },
      {
        q: `State true or false: The default statement in switch is mandatory.`,
        a: `<b>False.</b> The default statement is not mandatory.`
      },
      {
        q: `Write a JavaScript program using switch to display the month name for a month number 1 to 12 entered by the user.`,
        a: `<pre class="code"><code>&lt;html&gt;&lt;head&gt;
&lt;script type="text/javascript"&gt;
function month()
{
  var m = parseInt(form1.t1.value), name;
  switch(m)
  {
    case 1: name = "January"; break;
    case 2: name = "February"; break;
    case 3: name = "March"; break;
    case 4: name = "April"; break;
    case 5: name = "May"; break;
    case 6: name = "June"; break;
    case 7: name = "July"; break;
    case 8: name = "August"; break;
    case 9: name = "September"; break;
    case 10: name = "October"; break;
    case 11: name = "November"; break;
    case 12: name = "December"; break;
    default: name = "Invalid month";
  }
  alert(name);
}
&lt;/script&gt;&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Month number: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Show" onclick="month()"&gt;
&lt;/form&gt;
&lt;/body&gt;&lt;/html&gt;</code></pre>`
      },
      {
        q: `Give two differences between switch and if...else.`,
        a: `<div class="tbl"><table><tr><th>switch</th><th>if...else</th></tr><tr><td>Checks one expression for equality with fixed values</td><td>Can test any condition, including ranges</td></tr><tr><td>Needs break after each case; has default</td><td>No break; the last else handles "no match"</td></tr></table></div>`
      }
    ]
  },
  13: {
    notes: [
      {
        h: `Iteration and the three parts of a loop`,
        html: `
<p><b>Iteration</b> means running a statement or a group of statements again and again, either a <b>fixed number of times</b> or <b>until a condition is satisfied</b>. The condition must be a <b>boolean</b> condition, that is, its answer is either <code>true</code> or <code>false</code>.</p>
<p>Every loop has three parts:</p>
<ol><li><b>Initialization</b>: give a starting value to the loop variable, e.g. <code>i = 1</code>. It runs only once.</li>
<li><b>Condition</b>: checked to decide whether to run the body again, e.g. <code>i &lt;= 5</code>.</li>
<li><b>Iteration</b> (increment or decrement): change the running variable, e.g. <code>i++</code> or <code>i--</code>.</li></ol>
<p>The three commonly used loops in JavaScript: <b>for</b>, <b>while</b> and <b>do...while</b>.</p>`
      },
      {
        h: `1. The for loop`,
        html: `
<pre class="code"><code>for(initialization; condition; iteration)
{
   statement block;
}</code></pre>
<p><b>Order of work:</b> initialization (once) → check condition → if true run the body → iteration → check condition again → ... When the condition becomes false, control goes out of the loop and the rest of the program runs.</p>
<p><b>Benefit:</b> it combines initialization, condition and iteration in a <b>single statement</b>, so it is easy to read.</p>
<div class="tbl"><table><tr><th>Code</th><th>Output</th></tr>
<tr><td><code>for(i=1;i&lt;=5;i++) document.writeln(i);</code></td><td>1 2 3 4 5</td></tr>
<tr><td><code>for(i=5;i&gt;=1;i--) document.writeln(i);</code></td><td>5 4 3 2 1</td></tr>
<tr><td><code>for(i=1;i&lt;=10;i+=3) document.writeln(i);</code></td><td>1 4 7 10</td></tr></table></div>
<p><b>Book program (table of a number):</b> the user types a number in text box <code>t1</code> of <code>form1</code>; the loop runs i = 1 to 10 and writes <code>a*i</code> each time.</p>
<pre class="code"><code>function display()
{
  var i, a;
  a = form1.t1.value;
  for(i = 1; i &lt;= 10; i++)
  {
    document.write(a * i + "&lt;br/&gt;");
  }
}</code></pre>
<p>For 7 the output is 7, 14, 21 ... 70, one per line. (Here <code>*</code> converts the text "7" to a number automatically; with <code>+</code> it would not, so use <code>parseInt</code> to be safe.)</p>`
      },
      {
        h: `2. The while loop`,
        html: `
<pre class="code"><code>initialization;
while(condition)
{
   statement block;
}</code></pre>
<p>The body runs <b>as long as the condition is true</b>. As soon as it becomes false, control comes out of the loop. If the body is a single statement, the curly brackets <code>{ }</code> are optional.</p>
<pre class="code"><code>var i = 1;
while(i &lt;= 5)
{
  document.writeln(i);
  i = i + 1;
}</code></pre>
<p>Output: <b>1 2 3 4 5</b>.</p>
<div class="note"><b>Infinite loop</b>If the condition always stays true (for example you forget <code>i = i + 1</code>), the loop never stops and the browser hangs. Something inside the loop must make the condition false after some time.</div>`
      },
      {
        h: `3. The do...while loop (Do it yourself on p. 39)`,
        html: `
<pre class="code"><code>initialization;
do
{
   statement block;
} while(condition);</code></pre>
<p>The body runs <b>first</b>, then the condition is checked. So the body always runs <b>at least once</b>. Notice the semicolon after <code>while(condition)</code>.</p>
<div class="tbl"><table><tr><th>while</th><th>do...while</th></tr>
<tr><td>Condition is checked <b>before</b> the body (entry controlled)</td><td>Condition is checked <b>after</b> the body (exit controlled)</td></tr>
<tr><td>Body may run <b>zero</b> times</td><td>Body runs <b>at least once</b></td></tr>
<tr><td>No semicolon after <code>while(condition)</code></td><td>Semicolon after <code>while(condition);</code></td></tr>
<tr><td>Example: read a file only if it exists</td><td>Example: show a menu at least once, then ask "again?"</td></tr></table></div>`
      },
      {
        h: `break and continue`,
        html: `
<ul><li><b>break</b>: jumps <b>out of the loop</b>. It makes an early exit. Control goes to the first statement after the loop.</li>
<li><b>continue</b>: <b>skips</b> the remaining statements of the body for this round and takes control to the beginning of the loop for the <b>next iteration</b>.</li></ul>
<pre class="code"><code>for(i = 1; i &lt;= 10; i++)
{
  if(i == 4) break;         // stop the loop at 4
  document.write(i + " ");  // prints 1 2 3
}
for(i = 1; i &lt;= 10; i++)
{
  if(i % 2 == 0) continue;  // skip even numbers
  document.write(i + " ");  // prints 1 3 5 7 9
}</code></pre>
<p><b>Book program (prime number):</b> <code>ans</code> starts as 1 (meaning "prime"). The loop tries every divisor i from 2 to a-1. If <code>a % i == 0</code> (no remainder), a has a divisor, so <code>ans = 0</code> and <code>break</code> stops the loop; there is no need to check more divisors. After the loop, ans tells us the answer. For 17: no divisor found → "Number is prime". For 21: 3 divides it → "Number is not prime".</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Prime number&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function display()
{
  var a, i, ans = 1;
  a = parseInt(form1.t1.value);
  for(i = 2; i &lt; a; i++)
  {
    if(a % i == 0)
    {
      ans = 0;
      break;
    }
  }
  if(ans == 1)
    alert("Number is prime");
  else
    alert("Number is not prime");
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a number (greater than one): &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Check prime" onclick="display()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`
      }
    ],
    figs: [
      {
        cap: `while checks the condition first (the body may run zero times). do...while runs the body first (at least once).`,
        svg: `<svg viewBox="0 0 680 380" role="img" aria-label="Two flowcharts side by side. Left: while loop, initialization, then condition, true goes to body and back to condition, false exits. Right: do while loop, initialization, then body, then condition, true goes back to body, false exits."><defs><marker id="a13f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<text class="lg" x="170" y="28" text-anchor="middle">while: check first</text>
<rect class="bx" x="90" y="45" width="160" height="40" rx="10"/><text x="170" y="71" text-anchor="middle">initialization</text>
<line class="ln" x1="170" y1="85" x2="170" y2="123" marker-end="url(#a13f1)"/>
<polygon class="hl" points="170,125 250,160 170,195 90,160"/><text x="170" y="166" text-anchor="middle">condition?</text>
<line class="ln" x1="170" y1="195" x2="170" y2="228" marker-end="url(#a13f1)"/><text x="180" y="217">true</text>
<rect class="c3" x="90" y="230" width="160" height="40" rx="10"/><text class="w" x="170" y="256" text-anchor="middle">loop body</text>
<path class="ln" d="M170 270V292H50V160H88" marker-end="url(#a13f1)"/>
<path class="ln" d="M250 160H290V338H252" marker-end="url(#a13f1)"/><text x="265" y="150">false</text>
<rect class="bx" x="90" y="320" width="160" height="36" rx="10"/><text x="170" y="344" text-anchor="middle">after loop</text>
<text class="lg" x="510" y="28" text-anchor="middle">do...while: check after</text>
<rect class="bx" x="430" y="45" width="160" height="40" rx="10"/><text x="510" y="71" text-anchor="middle">initialization</text>
<line class="ln" x1="510" y1="85" x2="510" y2="118" marker-end="url(#a13f1)"/>
<rect class="c3" x="430" y="120" width="160" height="40" rx="10"/><text class="w" x="510" y="146" text-anchor="middle">loop body</text>
<line class="ln" x1="510" y1="160" x2="510" y2="198" marker-end="url(#a13f1)"/>
<polygon class="hl" points="510,200 590,235 510,270 430,235"/><text x="510" y="241" text-anchor="middle">condition?</text>
<path class="ln" d="M430 235H390V140H428" marker-end="url(#a13f1)"/><text x="350" y="195">true</text>
<line class="ln" x1="510" y1="270" x2="510" y2="318" marker-end="url(#a13f1)"/><text x="520" y="300">false</text>
<rect class="bx" x="430" y="320" width="160" height="36" rx="10"/><text x="510" y="344" text-anchor="middle">after loop</text>
</svg>`
      },
      {
        cap: `continue skips one round and carries on. break ends the loop completely.`,
        svg: `<svg viewBox="0 0 680 270" role="img" aria-label="Two rows of numbers 1 to 10. Top row: continue skips the even numbers, so 1 3 5 7 9 are printed. Bottom row: break at 4, so only 1 2 3 are printed.">
<text class="b" x="60" y="40">continue when i is even → prints 1 3 5 7 9</text>
<rect class="hl" x="60" y="55" width="50" height="46" rx="8"/><text x="85" y="84" text-anchor="middle">1</text>
<rect class="bx dash" x="120" y="55" width="50" height="46" rx="8"/><text x="145" y="84" text-anchor="middle">2</text>
<rect class="hl" x="180" y="55" width="50" height="46" rx="8"/><text x="205" y="84" text-anchor="middle">3</text>
<rect class="bx dash" x="240" y="55" width="50" height="46" rx="8"/><text x="265" y="84" text-anchor="middle">4</text>
<rect class="hl" x="300" y="55" width="50" height="46" rx="8"/><text x="325" y="84" text-anchor="middle">5</text>
<rect class="bx dash" x="360" y="55" width="50" height="46" rx="8"/><text x="385" y="84" text-anchor="middle">6</text>
<rect class="hl" x="420" y="55" width="50" height="46" rx="8"/><text x="445" y="84" text-anchor="middle">7</text>
<rect class="bx dash" x="480" y="55" width="50" height="46" rx="8"/><text x="505" y="84" text-anchor="middle">8</text>
<rect class="hl" x="540" y="55" width="50" height="46" rx="8"/><text x="565" y="84" text-anchor="middle">9</text>
<rect class="bx dash" x="600" y="55" width="50" height="46" rx="8"/><text x="625" y="84" text-anchor="middle">10</text>
<text class="b" x="60" y="160">break when i is 4 → prints 1 2 3, loop ends</text>
<rect class="hl" x="60" y="175" width="50" height="46" rx="8"/><text x="85" y="204" text-anchor="middle">1</text>
<rect class="hl" x="120" y="175" width="50" height="46" rx="8"/><text x="145" y="204" text-anchor="middle">2</text>
<rect class="hl" x="180" y="175" width="50" height="46" rx="8"/><text x="205" y="204" text-anchor="middle">3</text>
<rect class="bx" x="240" y="175" width="50" height="46" rx="8"/><rect class="mgs" x="236" y="171" width="58" height="54" rx="10"/><text class="b" x="265" y="204" text-anchor="middle">4</text>
<rect class="bx dash" x="300" y="175" width="350" height="46" rx="8"/><text x="475" y="204" text-anchor="middle">5 to 10 never run</text>
<text x="60" y="255">Shaded boxes are printed. Dashed boxes are skipped.</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `What is the output? (step of 3)`,
        q: `<pre class="code"><code>for(i = 1; i &lt;= 10; i += 3)
{
  document.write(i + " ");
}</code></pre>`,
        a: `Output: <b>1 4 7 10</b>. i starts at 1 and increases by 3 each time: 1, 4, 7, 10. The next value 13 fails <code>i &lt;= 10</code>, so the loop ends.`
      },
      {
        t: `What is the output? (do...while with a false condition)`,
        q: `<pre class="code"><code>var i = 10;
do
{
  document.write(i + " ");
  i++;
} while(i &lt; 5);</code></pre>
What would a <code>while(i &lt; 5)</code> loop with the same body print?`,
        a: `do...while prints <b>10</b>. The body runs once <b>before</b> the condition is checked; then 11 &lt; 5 is false and the loop stops. The while loop prints <b>nothing</b>, because 10 &lt; 5 is false at the very first check.`
      },
      {
        t: `What is the output? (semicolon after for)`,
        q: `<pre class="code"><code>for(i = 1; i &lt;= 5; i++);
{
  document.write(i);
}</code></pre>`,
        a: `Output: <b>6</b> (only once). The semicolon right after <code>for(...)</code> ends the loop with an empty body. The loop just counts i up to 6. Then the block in brackets runs once, printing 6. Never put a semicolon after <code>for(...)</code> or <code>while(...)</code>.`
      },
      {
        t: `What is the output? (doubling)`,
        q: `<pre class="code"><code>var k = 1;
while(k &lt;= 20)
{
  document.write(k + " ");
  k = k * 2;
}</code></pre>`,
        a: `Output: <b>1 2 4 8 16</b>. k doubles each time. After 16 it becomes 32, and 32 &lt;= 20 is false.`
      },
      {
        t: `ATM PIN screen`,
        q: `A bank ATM must show the "Enter PIN" screen to every customer at least once, and keep asking again while the PIN is wrong (up to 3 tries). Which loop fits best, and which statement stops early when the PIN is correct?`,
        a: `<b>do...while</b>, because the screen must appear at least once before any check. Inside, when the PIN is correct, <b>break</b> can end the loop early. The condition <code>while(tries &lt; 3)</code> stops it after three wrong tries.`
      },
      {
        t: `Printing roll numbers 1 to 60`,
        q: `Sir wants a page that prints "Roll No 1" to "Roll No 60" for an attendance sheet, skipping roll number 13 (that student left). Which loop and statement?`,
        a: `A <b>for</b> loop (fixed number of times) with <b>continue</b>:
<pre class="code"><code>for(i = 1; i &lt;= 60; i++)
{
  if(i == 13) continue;
  document.write("Roll No " + i + "&lt;br&gt;");
}</code></pre>`
      }
    ],
    mist: [
      `Forgetting to change the loop variable in a while loop → infinite loop. Always write <code>i = i + 1</code> (or i++) inside.`,
      `Putting a semicolon after <code>for(...)</code> or <code>while(...)</code> → the body becomes empty.`,
      `Forgetting the semicolon after <code>while(condition)</code> in do...while → write <code>} while(i &lt;= 5);</code>`,
      `Mixing up break and continue → break <b>leaves</b> the loop; continue <b>skips</b> only this round.`,
      `Writing commas in for: <code>for(i=1, i&lt;=5, i++)</code> → use semicolons: <code>for(i=1; i&lt;=5; i++)</code>`
    ],
    qa: [
      {
        q: `What is iteration? Name the looping statements in JavaScript.`,
        a: `Iteration is the execution of a statement or group of statements repeatedly, for a fixed number of times or till a condition is satisfied. The condition should be boolean. Looping statements: <b>for</b>, <b>while</b> and <b>do...while</b>.`
      },
      {
        q: `Explain the for loop with syntax and example. (3 marks)`,
        a: `The for loop runs statements as long as the condition is true; when it becomes false, control comes out of the loop. Its benefit is that initialization, condition and iteration are written in a single statement.
<pre class="code"><code>for(initialization; condition; iteration)
{
   statement block;
}
for(i = 1; i &lt;= 5; i++)
{
   document.writeln(i);     // Output: 1 2 3 4 5
}</code></pre>
Initialization runs only once; the condition is checked before each round; iteration increments or decrements the running variable.`
      },
      {
        q: `Give the syntax of do...while and differentiate between while and do...while. (Do it yourself)`,
        a: `<pre class="code"><code>do
{
   statement block;
} while(condition);</code></pre>
<div class="tbl"><table><tr><th>while</th><th>do...while</th></tr><tr><td>Condition checked before the body (entry controlled)</td><td>Condition checked after the body (exit controlled)</td></tr><tr><td>May run zero times</td><td>Runs at least once</td></tr><tr><td>No semicolon after while( )</td><td>Semicolon after while( );</td></tr></table></div>`
      },
      {
        q: `Differentiate between break and continue.`,
        a: `<div class="tbl"><table><tr><th>break</th><th>continue</th></tr><tr><td>Jumps out of the loop (early exit)</td><td>Skips the rest of the current round</td></tr><tr><td>Control goes to the statement after the loop</td><td>Control goes to the next iteration of the loop</td></tr><tr><td>Also used in switch</td><td>Used only in loops</td></tr></table></div>`
      },
      {
        q: `Write a JavaScript program to display the number sequence from 100 to 150. (Exercise Q7(2))`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Number sequence&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function show()
{
  var i, ans = "";
  for(i = 100; i &lt;= 150; i++)
  {
    ans = ans + i + " ";
  }
  document.getElementById("res").innerHTML = ans;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;input type="button" value="Show 100 to 150" onclick="show()"&gt;
&lt;p id="res"&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>The for loop starts at 100 and adds each number with a space to <code>ans</code> until 150. The result is shown in the paragraph using innerHTML: 100 101 102 ... 150.`
      },
      {
        q: `Fill in the blank: ______ statement is used to jump out of loop.`,
        a: `<b>break</b>`
      }
    ]
  },
  14: {
    notes: [
      {
        h: `Objects: state and behaviour`,
        html: `
<p>JavaScript is an <b>object based</b> scripting language. Almost everything in it is an object. An <b>object</b> is an entity (a thing) that has:</p>
<ul><li><b>State</b>, stored in <b>properties</b> (what it <i>has</i>), and</li>
<li><b>Behaviour</b>, given by <b>methods</b> (what it <i>does</i>).</li></ul>
<p>An object groups data together with the functions needed to work on that data. Look around: table, board, television, bicycle, shop, bus, car, monitor are all real-world objects.</p>
<div class="tbl"><table><tr><th>Object</th><th>Properties</th><th>Methods</th></tr>
<tr><td>car</td><td>car.name = Ferrari, car.model = F430, car.weight = 1517 kg, car.color = red</td><td>car.start(), car.drive(), car.brake(), car.stop()</td></tr>
<tr><td>mobile phone</td><td>brand, colour, battery %</td><td>call(), sendSMS(), switchOff()</td></tr></table></div>
<p>All cars have the same properties, but the <b>values</b> differ from car to car. All cars have the same methods, but they may <b>perform differently</b>. Properties and methods are accessed with the <b>dot (.) operator</b>: <code>car.color</code>, <code>car.start()</code>. A method always has brackets <code>( )</code>.</p>`
      },
      {
        h: `Built-in objects and user-defined objects`,
        html: `
<p>JavaScript supports two types of objects:</p>
<ol><li><b>Built-in objects</b>: ready-made, given by JavaScript. Examples: <b>Math, String, Array, Date, Number</b>.</li>
<li><b>User-defined objects</b>: created by the programmer as needed. The <b><code>new</code></b> keyword is used to create a new object.</li></ol>
<pre class="code"><code>var d = new Date();          // d is a new instance (copy) of the Date object

var student = new Object();  // a user-defined object
student.name = "Aarav";      // property
student.std = "XII";         // property
alert(student.name + " " + student.std);   // Aarav XII</code></pre>
<p>An <b>instance</b> means one actual object made from a type. <code>d</code> is one instance of Date, just as one particular car is an instance of "car".</p>`
      },
      {
        h: `DOM: the Document Object Model`,
        html: `
<p>When an HTML document is loaded into a web browser, it becomes a <b>document object</b>. The <b>DOM</b> defines the <b>logical structure</b> of the document: which element is inside which, like a family tree. The way in which HTML content is <b>accessed and modified</b> is called the Document Object Model.</p>
<ul><li>DOM is a <b>programming interface</b> for HTML and XML (Extensible Markup Language) documents.</li>
<li>It was standardised by <b>W3C</b> (World Wide Web Consortium), which sets standards for web technologies.</li>
<li>W3C says, in short: the DOM is a <b>platform- and language-neutral</b> interface that lets programs and scripts <b>dynamically access and update the content, structure and style</b> of a document.</li></ul>
<p><b>Hierarchy</b> (Fig. 3.1): window → document → html → head and body → elements like title, h1, p, form, img. Each box in the tree is called a <b>node</b>.</p>`
      },
      {
        h: `Properties and methods of the document object`,
        html: `
<div class="tbl"><table><tr><th>Property</th><th>Description</th><th>Example</th></tr>
<tr><td>head</td><td>Returns the &lt;head&gt; element of the document</td><td><code>document.head</code></td></tr>
<tr><td>title</td><td>Sets or returns the title of the document</td><td><code>document.title = "Result";</code></td></tr>
<tr><td>URL</td><td>Returns the full URL (address) of the document</td><td><code>alert(document.URL);</code></td></tr>
<tr><td>body, img</td><td>Return the &lt;body&gt; and &lt;img&gt; elements</td><td><code>document.body.style.backgroundColor = "cyan";</code></td></tr>
<tr><th>Method</th><th>Description</th><th>Example</th></tr>
<tr><td>write()</td><td>Writes HTML expressions or JavaScript code to a document</td><td><code>document.write("&lt;b&gt;Hi&lt;/b&gt;");</code></td></tr>
<tr><td>writeln()</td><td>Same as write(), but adds a newline character after each statement</td><td><code>document.writeln(5);</code></td></tr>
<tr><td>getElementById()</td><td>Easiest way to access an element: finds it using its <code>id</code></td><td><code>document.getElementById("para")</code></td></tr></table></div>
<div class="note"><b>write vs writeln</b>The newline added by writeln() is visible only inside &lt;pre&gt;. In normal HTML a newline shows as a single space, so <code>writeln(1); writeln(2);</code> shows "1 2" on one line. To go to the next line in HTML, write <code>"&lt;br&gt;"</code>.</div>
<div class="note exam"><b>Exam point</b>Textbook Q4(2): properties of document are <b>URL</b> and <b>title</b>. <code>write()</code> and <code>writeln()</code> are methods of <b>document</b>, not window.</div>`
      },
      {
        h: `getElementById() and the innerHTML property`,
        html: `
<p>The <b>innerHTML</b> property is used to <b>get</b> or <b>change</b> the content of an HTML element (the part between its opening and closing tags). It works for any element, including &lt;html&gt; and &lt;body&gt;.</p>
<pre class="code"><code>var t = document.getElementById("para").innerHTML;   // GET the content
document.getElementById("para").innerHTML = "Hello"; // CHANGE the content</code></pre>
<p><b>Book program explained:</b></p>
<pre class="code"><code>&lt;p id="para"&gt;Welcome to the site&lt;/p&gt;
&lt;input type="button" onclick="changeText3()" value="click this button to change above text"&gt;

function changeText3()
{
  var style = "&lt;h2 style='color:green'&gt;";
  var text = "Welcome to the HTML5 and Javascript";
  var closestyle = "&lt;/h2&gt;";
  document.getElementById('para').innerHTML = style + text + closestyle;
}</code></pre>
<ol><li>The paragraph has <code>id="para"</code>, a unique name.</li>
<li>Clicking the button calls <code>changeText3()</code>.</li>
<li>The function joins three strings to make <code>&lt;h2 style='color:green'&gt;Welcome to the HTML5 and Javascript&lt;/h2&gt;</code>.</li>
<li>innerHTML puts this inside the paragraph. Because it contains tags, the browser shows it as a green heading.</li></ol>
<p><b>Before click:</b> "Welcome to the site". <b>After click:</b> a green heading "Welcome to the HTML5 and Javascript".</p>
<div class="tbl"><table><tr><th>innerHTML</th><th>value</th></tr>
<tr><td>Content of elements like p, div, h1, td, span</td><td>Text typed in form fields: input, textarea, select</td></tr>
<tr><td><code>getElementById("res").innerHTML = "Pass";</code></td><td><code>var n = form1.t1.value;</code></td></tr></table></div>`
      }
    ],
    figs: [
      {
        cap: `The DOM tree: the browser turns the page into a family of objects. getElementById("para") picks one node from it.`,
        svg: `<svg viewBox="0 0 680 380" role="img" aria-label="DOM tree: window at the top, then document, then html, which has head and body. head contains title with text. body contains h1, p with id para, and input. The p node holds the text Welcome to the site.">
<line class="ln" x1="340" y1="56" x2="340" y2="85"/><line class="ln" x1="340" y1="121" x2="340" y2="150"/>
<line class="ln" x1="340" y1="186" x2="170" y2="215"/><line class="ln" x1="340" y1="186" x2="510" y2="215"/>
<line class="ln" x1="170" y1="251" x2="170" y2="280"/>
<line class="ln" x1="510" y1="251" x2="395" y2="280"/><line class="ln" x1="510" y1="251" x2="510" y2="280"/><line class="ln" x1="510" y1="251" x2="625" y2="280"/>
<line class="ln dash" x1="170" y1="316" x2="170" y2="336"/><line class="ln dash" x1="510" y1="316" x2="510" y2="336"/>
<rect class="c3" x="280" y="20" width="120" height="36" rx="10"/><text class="w b" x="340" y="44" text-anchor="middle">window</text>
<rect class="bx" x="270" y="85" width="140" height="36" rx="10"/><text class="b" x="340" y="109" text-anchor="middle">document</text>
<rect class="bx" x="290" y="150" width="100" height="36" rx="10"/><text class="mono" x="340" y="174" text-anchor="middle">html</text>
<rect class="bx" x="120" y="215" width="100" height="36" rx="10"/><text class="mono" x="170" y="239" text-anchor="middle">head</text>
<rect class="bx" x="460" y="215" width="100" height="36" rx="10"/><text class="mono" x="510" y="239" text-anchor="middle">body</text>
<rect class="bx" x="120" y="280" width="100" height="36" rx="10"/><text class="mono" x="170" y="304" text-anchor="middle">title</text>
<rect class="bx" x="355" y="280" width="80" height="36" rx="10"/><text class="mono" x="395" y="304" text-anchor="middle">h1</text>
<rect class="hl" x="450" y="280" width="120" height="36" rx="10"/><text class="mono b" x="510" y="304" text-anchor="middle">p#para</text>
<rect class="bx" x="585" y="280" width="80" height="36" rx="10"/><text class="mono" x="625" y="304" text-anchor="middle">input</text>
<rect class="bx dash" x="105" y="336" width="130" height="34" rx="10"/><text x="170" y="359" text-anchor="middle">"My page"</text>
<rect class="bx dash" x="420" y="336" width="180" height="34" rx="10"/><text x="510" y="359" text-anchor="middle">"Welcome to the site"</text>
<text x="20" y="120">The page as</text><text x="20" y="140">a tree of</text><text x="20" y="160">objects (nodes)</text>
</svg>`
      },
      {
        cap: `An object = properties (what it has) + methods (what it does), joined with the dot operator.`,
        svg: `<svg viewBox="0 0 680 300" role="img" aria-label="A car object in the centre. Left: four properties name, model, weight, color. Right: four methods start, drive, brake, stop.">
<text class="lg" x="150" y="32" text-anchor="middle">Properties (state)</text>
<text class="lg" x="530" y="32" text-anchor="middle">Methods (behaviour)</text>
<line class="ln" x1="280" y1="73" x2="300" y2="125"/><line class="ln" x1="280" y1="123" x2="296" y2="138"/><line class="ln" x1="280" y1="173" x2="296" y2="160"/><line class="ln" x1="280" y1="223" x2="300" y2="172"/>
<line class="ln" x1="400" y1="73" x2="380" y2="125"/><line class="ln" x1="400" y1="123" x2="384" y2="138"/><line class="ln" x1="400" y1="173" x2="384" y2="160"/><line class="ln" x1="400" y1="223" x2="380" y2="172"/>
<circle class="c3" cx="340" cy="148" r="45"/><text class="w lg" x="340" y="154" text-anchor="middle">car</text>
<rect class="bx" x="20" y="55" width="260" height="36" rx="10"/><text class="mono" x="150" y="79" text-anchor="middle">car.name = "Ferrari"</text>
<rect class="bx" x="20" y="105" width="260" height="36" rx="10"/><text class="mono" x="150" y="129" text-anchor="middle">car.model = "F430"</text>
<rect class="bx" x="20" y="155" width="260" height="36" rx="10"/><text class="mono" x="150" y="179" text-anchor="middle">car.weight = "1517kg"</text>
<rect class="bx" x="20" y="205" width="260" height="36" rx="10"/><text class="mono" x="150" y="229" text-anchor="middle">car.color = "red"</text>
<rect class="hl" x="400" y="55" width="260" height="36" rx="10"/><text class="mono" x="530" y="79" text-anchor="middle">car.start()</text>
<rect class="hl" x="400" y="105" width="260" height="36" rx="10"/><text class="mono" x="530" y="129" text-anchor="middle">car.drive()</text>
<rect class="hl" x="400" y="155" width="260" height="36" rx="10"/><text class="mono" x="530" y="179" text-anchor="middle">car.brake()</text>
<rect class="hl" x="400" y="205" width="260" height="36" rx="10"/><text class="mono" x="530" y="229" text-anchor="middle">car.stop()</text>
<text x="340" y="282" text-anchor="middle">Use the dot: object.property and object.method()</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `Live score board`,
        q: `A school website shows the cricket score of the inter-house match in a paragraph <code>&lt;p id="score"&gt;</code>. When the scorer clicks "Update", the new score 145/3 should appear without reloading the page. Which method and property are used?`,
        a: `<code>document.getElementById("score").innerHTML = "145/3";</code> <b>getElementById()</b> finds the paragraph by its id, and the <b>innerHTML</b> property changes its content instantly.`
      },
      {
        t: `What is the output? (adding to innerHTML)`,
        q: `<pre class="code"><code>&lt;p id="out"&gt;A&lt;/p&gt;
&lt;script type="text/javascript"&gt;
for(i = 1; i &lt;= 3; i++)
{
  document.getElementById("out").innerHTML += i;
}
&lt;/script&gt;</code></pre>`,
        a: `The paragraph shows <b>A123</b>. <code>+=</code> adds to the old content instead of replacing it. With <code>=</code> instead of <code>+=</code>, it would show only <b>3</b> (each round replaces the old content).`
      },
      {
        t: `What is the output? (wrong id)`,
        q: `<pre class="code"><code>&lt;p id="para"&gt;Hello&lt;/p&gt;
&lt;script type="text/javascript"&gt;
document.getElementById("Para").innerHTML = "Bye";
&lt;/script&gt;</code></pre>`,
        a: `The text stays <b>Hello</b> and the browser console shows an error. The id is <code>para</code> (small p), but the code asks for <code>Para</code>. JavaScript is case sensitive, so no element is found (the method returns <code>null</code>) and setting innerHTML on null fails.`
      },
      {
        t: `Reading the page title and address`,
        q: `A programmer wants to show the title and the full web address of the current page in an alert. Which document properties are used?`,
        a: `<pre class="code"><code>alert(document.title + " : " + document.URL);</code></pre><b>title</b> returns the title of the document and <b>URL</b> returns its full address. (These are the two correct options in textbook Q4(2).)`
      },
      {
        t: `A student object`,
        q: `Riya wants one variable to store her name, roll number and stream together, and then show "Riya, 12, Science". How?`,
        a: `Create a user-defined object with <code>new</code>:
<pre class="code"><code>var st = new Object();
st.name = "Riya";
st.roll = 12;
st.stream = "Science";
alert(st.name + ", " + st.roll + ", " + st.stream);</code></pre>
Output: <b>Riya, 12, Science</b>. name, roll and stream are its properties.`
      }
    ],
    mist: [
      `Writing <code>getElementByID</code> or <code>getelementbyid</code> → the only correct spelling is <code>getElementById</code> (capital E, B, I; small d).`,
      `Writing <code>innerHtml</code> or <code>InnerHTML</code> → it is <code>innerHTML</code>.`,
      `Using <code>.value</code> for a paragraph or <code>.innerHTML</code> for a text box → p/div/h1 use innerHTML; input boxes use value.`,
      `Saying write() is a window method → write() and writeln() are <b>document</b> methods.`,
      `Giving two elements the same id → an id must be unique in a page.`
    ],
    qa: [
      {
        q: `What is an object? Explain with an example. (2 marks)`,
        a: `An object is an entity having <b>state (properties)</b> and <b>behaviour (methods)</b>. It groups data together with the functions needed to manipulate it. Example: a car object has properties name = Ferrari, model = F430, color = red and methods start(), drive(), brake(), stop(). They are accessed with the dot operator: <code>car.color</code>, <code>car.start()</code>.`
      },
      {
        q: `What is DOM? (2 marks)`,
        a: `When an HTML document is loaded into a browser it becomes a document object. The <b>Document Object Model (DOM)</b> defines the logical structure of the document and the way its content is accessed and modified. It is a programming interface for HTML and XML documents, standardised by W3C. W3C describes it as a platform- and language-neutral interface that allows programs and scripts to dynamically access and update the content, structure and style of a document.`
      },
      {
        q: `Explain any three properties and two methods of the document object.`,
        a: `<b>Properties:</b> <code>title</code> sets or returns the title; <code>URL</code> returns the full URL of the document; <code>head</code> returns the &lt;head&gt; element (<code>body</code> returns &lt;body&gt;). <b>Methods:</b> <code>write()</code> writes HTML expressions or JavaScript code to the document; <code>getElementById()</code> finds an element using its id.`
      },
      {
        q: `What is the use of the innerHTML property? Give an example.`,
        a: `innerHTML is used to get or change the content of an HTML element.
<pre class="code"><code>document.getElementById('para').innerHTML = "Welcome";</code></pre>
This replaces the content of the element with id "para" by "Welcome".`
      },
      {
        q: `Fill in the blank: ______ defines the logical structure of document.`,
        a: `<b>DOM</b> (Document Object Model).`
      },
      {
        q: `Which keyword is used to create a new object? Name four built-in objects.`,
        a: `The <b>new</b> keyword, e.g. <code>d = new Date();</code>. Built-in objects: Math, String, Array, Date (also Number).`
      }
    ]
  },
  15: {
    notes: [
      {
        h: `The window object: the parent of all objects`,
        html: `
<p>At the very top of the object hierarchy is the <b>window</b> object. It is the <b>parent of all other objects</b> (document, location and so on are its children). It represents <b>an open window (or tab) in the browser</b>. The browser <b>creates it automatically</b>; we never write <code>new Window()</code>.</p>
<p>Because window is the top object, its methods can be used <b>without writing "window."</b>. So <code>window.alert("Hi")</code> and <code>alert("Hi")</code> are the same.</p>
<div class="tbl"><table><tr><th>Property</th><th>Description</th><th>Example</th></tr>
<tr><td>name</td><td>Sets or returns the name of a window</td><td><code>window.name = "result";</code></td></tr>
<tr><td>location</td><td>Returns the Location object (address) of the window</td><td><code>alert(window.location);</code></td></tr>
<tr><td>document</td><td>Returns the Document object of the window</td><td><code>window.document.title</code></td></tr>
<tr><td>closed</td><td>Returns a <b>Boolean</b> value (true/false): has the window been closed or not?</td><td><code>if(newwin.closed) ...</code></td></tr></table></div>
<div class="note exam"><b>Exam point</b>Textbook Q1(4): the <b>closed</b> property returns a Boolean value indicating whether the window is closed or not.</div>`
      },
      {
        h: `Methods of the window object`,
        html: `
<div class="tbl"><table><tr><th>Method</th><th>Description</th><th>What it gives back</th></tr>
<tr><td>alert()</td><td>Alert box with a message and an <b>OK</b> button</td><td>nothing</td></tr>
<tr><td>confirm()</td><td>Dialog with a message, <b>OK</b> and <b>Cancel</b> buttons</td><td><code>true</code> for OK, <code>false</code> for Cancel</td></tr>
<tr><td>prompt()</td><td>Dialog box to get <b>input</b> from the user</td><td>the typed text (a string), or <code>null</code> for Cancel</td></tr>
<tr><td>open()</td><td>Opens a new window</td><td>the new window object</td></tr>
<tr><td>close()</td><td>Closes the current window</td><td></td></tr>
<tr><td>blur()</td><td>Removes focus from the current window</td><td></td></tr>
<tr><td>focus()</td><td>Sets focus to the current window</td><td></td></tr>
<tr><td>print()</td><td>Prints the content of the current window</td><td></td></tr>
<tr><td>setTimeout()</td><td>Calls a function or evaluates an expression after a given number of <b>milliseconds</b> (1000 ms = 1 second)</td><td></td></tr></table></div>
<pre class="code"><code>var ok = confirm("Submit the form?");        // true or false
var name = prompt("Enter your name", "");    // the text typed
var age = parseInt(prompt("Enter age"));     // prompt gives text, so convert</code></pre>
<div class="note"><b>Focus</b>An element (or window) "has focus" when it is the one receiving your typing. Clicking in a text box gives it focus; pressing Tab moves focus away.</div>`
      },
      {
        h: `The two textbook programs: open() and setTimeout()`,
        html: `
<p><b>1. Window opener</b>: clicking the button opens a new window, writes a heading in it and makes its background sky blue.</p>
<pre class="code"><code>function makeNewWindow()
{
  var newwin = window.open();
  newwin.document.write("&lt;h1&gt;This is new window&lt;/h1&gt;");
  newwin.document.body.style.backgroundColor = "skyblue";
}</code></pre>
<p><code>window.open()</code> returns the new window, stored in <code>newwin</code>. Then we use <b>its</b> document. (Pop-up blockers may stop windows that open without a click.)</p>
<p><b>2. setTimeout</b>: after the button is clicked, a message appears after 4 seconds.</p>
<pre class="code"><code>function sampleFunction()
{
  window.setTimeout(next, 4000);    // correct: function name WITHOUT ()
}
function next()
{
  alert("4 seconds have passed");
}</code></pre>
<div class="note exam"><b>Textbook error</b>The book prints <code>window.setTimeout(next(), 4000)</code>. With the brackets, <code>next()</code> runs <b>immediately</b> and the alert comes at once, not after 4 s. Pass the function name only: <code>setTimeout(next, 4000)</code>.</div>`
      },
      {
        h: `Events and event handlers`,
        html: `
<p>An <b>event</b> is an action done by the user or by the application on a web page: a click, a key press, the page finishing loading. An <b>event handler</b> is the attribute (like <code>onclick</code>) that tells which JavaScript to run when the event happens.</p>
<p><b>From Std XI:</b> keyboard events <code>onkeypress</code>, <code>onkeydown</code>, <code>onkeyup</code>; mouse events <code>onclick</code>, <code>onmousemove</code>, <code>onmouseout</code>, <code>onmouseover</code>.</p>
<p><b>New in Std XII: events used with form (input) and other objects</b></p>
<div class="tbl"><table><tr><th>Event handler</th><th>Occurs when</th><th>Used with</th></tr>
<tr><td>onblur</td><td>the user leaves a field, i.e. the element <b>loses focus</b></td><td>text box, textarea, select</td></tr>
<tr><td>onfocus</td><td>an element <b>gets focus</b></td><td>text box, textarea, select</td></tr>
<tr><td>onchange</td><td>the user <b>changes the content</b> of an element or <b>selects a drop-down value</b></td><td>text box, password, select, textarea</td></tr>
<tr><td>onselect</td><td>the user <b>selects some text</b> of an element</td><td>text box, textarea</td></tr>
<tr><td>onsubmit</td><td>the user clicks the <b>submit</b> button</td><td>form</td></tr>
<tr><td>onreset</td><td>the user clicks the <b>reset</b> button</td><td>form</td></tr>
<tr><td>onload</td><td>the page or an image <b>has been loaded</b></td><td>body, img</td></tr>
<tr><td>onunload</td><td>the document/page is <b>unloaded or closed</b></td><td>body</td></tr></table></div>
<p>The book summary also lists <b>onresize</b> (window size changes).</p>
<pre class="code"><code>&lt;body onload="alert('Welcome!')"&gt;
Name: &lt;input type="text" onfocus="this.style.backgroundColor='yellow'"
                         onblur="this.style.backgroundColor='white'"&gt;
City: &lt;select onchange="alert('City changed')"&gt;
        &lt;option&gt;Pune&lt;/option&gt;&lt;option&gt;Nagpur&lt;/option&gt;
      &lt;/select&gt;
&lt;/body&gt;</code></pre>`
      },
      {
        h: `Do it yourself (p. 44): three events on one button, and the status bar`,
        html: `
<p><b>1.</b> Three different background colours on onClick, onMousemove and onMouseover of a button:</p>
<pre class="code"><code>&lt;input type="button" value="Try me"
   onclick="document.body.style.backgroundColor='lightgreen'"
   onmousemove="document.body.style.backgroundColor='pink'"
   onmouseover="document.body.style.backgroundColor='yellow'"&gt;</code></pre>
<p><b>2.</b> Status bar: older browsers allowed <code>window.status = "Hi this is status property";</code> to show text in the status bar at the bottom of the window. Modern browsers ignore this property for safety, so you may not see the message. Learn the line for the journal, but do not worry if nothing appears.</p>`
      }
    ],
    figs: [
      {
        cap: `window sits at the top. Its properties include name, location, document and closed. Its methods can be called without writing "window."`,
        svg: `<svg viewBox="0 0 680 340" role="img" aria-label="The window object at the top with four child properties: name, location, document and closed. document leads to forms, images and body. Below, a box lists window methods: alert, confirm, prompt, open, close, blur, focus, print and setTimeout.">
<line class="ln" x1="300" y1="60" x2="75" y2="110"/><line class="ln" x1="300" y1="60" x2="215" y2="110"/><line class="ln" x1="300" y1="60" x2="365" y2="110"/><line class="ln" x1="300" y1="60" x2="505" y2="110"/>
<line class="ln dash" x1="365" y1="146" x2="365" y2="160"/>
<path class="ln dash" d="M370 40H645V200"/>
<rect class="c3" x="230" y="20" width="140" height="40" rx="10"/><text class="w lg" x="300" y="46" text-anchor="middle">window</text>
<rect class="bx" x="20" y="110" width="110" height="36" rx="10"/><text class="mono" x="75" y="134" text-anchor="middle">name</text>
<rect class="bx" x="150" y="110" width="130" height="36" rx="10"/><text class="mono" x="215" y="134" text-anchor="middle">location</text>
<rect class="bx" x="300" y="110" width="130" height="36" rx="10"/><text class="mono" x="365" y="134" text-anchor="middle">document</text>
<rect class="bx" x="450" y="110" width="110" height="36" rx="10"/><text class="mono" x="505" y="134" text-anchor="middle">closed</text>
<text x="365" y="178" text-anchor="middle">body, forms, images ...</text>
<text x="505" y="168" text-anchor="middle">true / false</text>
<rect class="hl" x="30" y="200" width="630" height="120" rx="10"/>
<text class="b" x="345" y="230" text-anchor="middle">window methods (window. can be left out)</text>
<text class="mono" x="345" y="265" text-anchor="middle">alert()  confirm()  prompt()  open()  close()</text>
<text class="mono" x="345" y="298" text-anchor="middle">blur()  focus()  print()  setTimeout()</text>
</svg>`
      },
      {
        cap: `The three dialog boxes of the window object and what each one returns.`,
        svg: `<svg viewBox="0 0 690 270" role="img" aria-label="Three dialog box mock-ups. alert has a message and an OK button and returns nothing. confirm has OK and Cancel and returns true or false. prompt has a text field with OK and Cancel and returns the typed text or null.">
<text class="lg mono" x="115" y="26" text-anchor="middle">alert()</text>
<text class="lg mono" x="345" y="26" text-anchor="middle">confirm()</text>
<text class="lg mono" x="575" y="26" text-anchor="middle">prompt()</text>
<rect class="bx" x="10" y="40" width="210" height="180" rx="10"/>
<rect class="bx" x="240" y="40" width="210" height="180" rx="10"/>
<rect class="bx" x="470" y="40" width="210" height="180" rx="10"/>
<text x="115" y="95" text-anchor="middle">Form saved!</text>
<text x="345" y="95" text-anchor="middle">Delete this file?</text>
<text x="575" y="85" text-anchor="middle">Your name?</text>
<rect class="ln" x="490" y="105" width="170" height="32" rx="4"/><text x="500" y="127">Riya</text>
<rect class="hl" x="80" y="165" width="70" height="34" rx="8"/><text x="115" y="188" text-anchor="middle">OK</text>
<rect class="hl" x="262" y="165" width="70" height="34" rx="8"/><text x="297" y="188" text-anchor="middle">OK</text>
<rect class="bx" x="345" y="165" width="85" height="34" rx="8"/><text x="387" y="188" text-anchor="middle">Cancel</text>
<rect class="hl" x="492" y="165" width="70" height="34" rx="8"/><text x="527" y="188" text-anchor="middle">OK</text>
<rect class="bx" x="575" y="165" width="85" height="34" rx="8"/><text x="617" y="188" text-anchor="middle">Cancel</text>
<text class="b" x="115" y="252" text-anchor="middle">returns nothing</text>
<text class="b" x="345" y="252" text-anchor="middle">true or false</text>
<text class="b" x="575" y="252" text-anchor="middle">the text, or null</text>
</svg>`
      },
      {
        cap: `Which action fires which event. These are the new form events of Std XII.`,
        svg: `<svg viewBox="0 0 680 230" role="img" aria-label="Eight boxes pairing a user action with its event: page opens onload, click in a box onfocus, edit then leave onchange, leave the box onblur, select some text onselect, click Submit onsubmit, click Reset onreset, close the page onunload.">
<rect class="bx" x="15" y="15" width="150" height="90" rx="10"/><text x="90" y="48" text-anchor="middle">Page opens</text><rect class="c3" x="30" y="62" width="120" height="30" rx="8"/><text class="w mono b" x="90" y="83" text-anchor="middle">onload</text>
<rect class="bx" x="180" y="15" width="150" height="90" rx="10"/><text x="255" y="48" text-anchor="middle">Click in a box</text><rect class="c3" x="195" y="62" width="120" height="30" rx="8"/><text class="w mono b" x="255" y="83" text-anchor="middle">onfocus</text>
<rect class="bx" x="345" y="15" width="150" height="90" rx="10"/><text x="420" y="48" text-anchor="middle">Edit, then leave</text><rect class="c3" x="360" y="62" width="120" height="30" rx="8"/><text class="w mono b" x="420" y="83" text-anchor="middle">onchange</text>
<rect class="bx" x="510" y="15" width="150" height="90" rx="10"/><text x="585" y="48" text-anchor="middle">Leave the box</text><rect class="c3" x="525" y="62" width="120" height="30" rx="8"/><text class="w mono b" x="585" y="83" text-anchor="middle">onblur</text>
<rect class="bx" x="15" y="125" width="150" height="90" rx="10"/><text x="90" y="158" text-anchor="middle">Select text</text><rect class="c3" x="30" y="172" width="120" height="30" rx="8"/><text class="w mono b" x="90" y="193" text-anchor="middle">onselect</text>
<rect class="bx" x="180" y="125" width="150" height="90" rx="10"/><text x="255" y="158" text-anchor="middle">Click Submit</text><rect class="c3" x="195" y="172" width="120" height="30" rx="8"/><text class="w mono b" x="255" y="193" text-anchor="middle">onsubmit</text>
<rect class="bx" x="345" y="125" width="150" height="90" rx="10"/><text x="420" y="158" text-anchor="middle">Click Reset</text><rect class="c3" x="360" y="172" width="120" height="30" rx="8"/><text class="w mono b" x="420" y="193" text-anchor="middle">onreset</text>
<rect class="bx" x="510" y="125" width="150" height="90" rx="10"/><text x="585" y="158" text-anchor="middle">Close the page</text><rect class="c3" x="525" y="172" width="120" height="30" rx="8"/><text class="w mono b" x="585" y="193" text-anchor="middle">onunload</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `Before deleting a photo`,
        q: `A photo gallery app must ask "Are you sure you want to delete?" and delete only if the user agrees. Which window method? How does the program know the answer?`,
        a: `<b>confirm()</b>. It shows OK and Cancel and returns <code>true</code> or <code>false</code>:
<pre class="code"><code>if(confirm("Are you sure you want to delete?"))
  alert("Deleted");
else
  alert("Cancelled");</code></pre>`
      },
      {
        t: `What is the output? (prompt gives text)`,
        q: `The user types 5 in the prompt box.
<pre class="code"><code>var n = prompt("Enter a number");
alert(n + 10);</code></pre>`,
        a: `Output: <b>510</b>. prompt() always returns a <b>string</b>. "5" + 10 joins the text, giving "510". Use <code>parseInt(prompt("Enter a number"))</code> to get 15.`
      },
      {
        t: `What is the output? (setTimeout order)`,
        q: `<pre class="code"><code>alert("A");
setTimeout(function(){ alert("B"); }, 2000);
alert("C");</code></pre>`,
        a: `The alerts appear in the order <b>A, C, B</b>. setTimeout does not stop the program. It only plans "show B after 2000 ms", and the program moves on to alert("C"). B comes about 2 seconds later.`
      },
      {
        t: `Checking the mobile number when the user leaves the box`,
        q: `In a Mumbai coaching class registration form, the mobile number should be checked as soon as the student moves out of the text box (not when the form is submitted). Which event?`,
        a: `<b>onblur</b>, because it occurs when the element loses focus (the user leaves the field).
<pre class="code"><code>&lt;input type="text" name="mob" onblur="checkMobile()"&gt;</code></pre>
(Textbook Q1(5): the event that occurs when an element loses its focus is onblur.)`
      },
      {
        t: `Choosing a city from a drop-down`,
        q: `When the user picks a different city in a &lt;select&gt; list, the delivery charge shown on the page must change. Which event handler?`,
        a: `<b>onchange</b>. It occurs when the user changes the content of an element or selects a drop-down value.`
      },
      {
        t: `Session timeout message`,
        q: `An online exam page must show "Time up!" automatically 30 minutes after it opens. Which method and event are used?`,
        a: `Use the <b>onload</b> event of body to start the timer, and <b>setTimeout()</b> with the time in milliseconds (30 × 60 × 1000 = 1800000):
<pre class="code"><code>&lt;body onload="setTimeout(timeUp, 1800000)"&gt;

function timeUp() { alert("Time up!"); }</code></pre>`
      }
    ],
    mist: [
      `Writing <code>setTimeout(next(), 4000)</code> (as printed in the book) → write <code>setTimeout(next, 4000)</code>, otherwise next() runs at once.`,
      `Giving the delay in seconds, like <code>setTimeout(f, 4)</code> → the time is in milliseconds: 4 seconds = 4000.`,
      `Saying onblur occurs when the element gets focus → that is onfocus. onblur = loses focus.`,
      `Counting write(), writeln() as window methods → they belong to document (textbook Q5(1) answer: alert, close, open).`,
      `Doing maths directly on a prompt() value → convert it with parseInt or parseFloat first.`
    ],
    qa: [
      {
        q: `What is the window object? Explain any two properties and four methods. (4 marks)`,
        a: `The window object is at the top of the object hierarchy and is the parent of all other objects. It represents an open window in a browser and is created automatically by the browser. Properties: <b>name</b> sets or returns the name of the window; <b>closed</b> returns a Boolean value showing whether the window is closed. Methods: <b>alert()</b> shows a message with an OK button; <b>confirm()</b> shows a message with OK and Cancel; <b>prompt()</b> shows a dialog box to get input; <b>setTimeout()</b> calls a function after a given number of milliseconds.`
      },
      {
        q: `Select three correct methods of the window object: a) write() b) alert() c) writeln() d) close() e) open() f) charAt()`,
        a: `<b>b) alert(), d) close(), e) open()</b>. write() and writeln() are document methods; charAt() is a String method.`
      },
      {
        q: `Explain any four events used with form objects.`,
        a: `<b>onblur</b>: occurs when the user leaves a field / the element loses focus. <b>onfocus</b>: occurs when an element gets focus. <b>onchange</b>: occurs when the user changes the content of an element or selects a drop-down value. <b>onsubmit</b>: occurs when the user clicks the submit button. (Others: onselect, onreset, onload, onunload.)`
      },
      {
        q: `______ and ______ are event handlers used with the text object. a) onBlur b) onMove c) onFocus d) onAction`,
        a: `<b>a) onBlur and c) onFocus.</b>`
      },
      {
        q: `State true or false: onKeydown event occurs when the user moves the mouse pointer.`,
        a: `<b>False.</b> onkeydown is a keyboard event: it occurs when a key is pressed down. Moving the mouse fires onmousemove.`
      },
      {
        q: `Write JavaScript code that opens a new window and writes "This is new window" in it.`,
        a: `<pre class="code"><code>&lt;script type="text/javascript"&gt;
function makeNewWindow()
{
  var newwin = window.open();
  newwin.document.write("&lt;h1&gt;This is new window&lt;/h1&gt;");
  newwin.document.body.style.backgroundColor = "skyblue";
}
&lt;/script&gt;
&lt;input type="button" value="Create New Window" onclick="makeNewWindow()"&gt;</code></pre>`
      }
    ]
  },
  16: {
    notes: [
      {
        h: `The String object`,
        html: `
<p>A <b>string</b> stores zero or more characters of text written inside single or double quotes: <code>"Mumbai"</code>, <code>'Std XII'</code>, <code>""</code> (an empty string). The <b>String object</b> is used to store and work with text.</p>
<p>Every character has a position number called its <b>index</b>. The index <b>starts at 0</b>. A space is also a character.</p>
<p>Property: <b>length</b> returns the number of characters. <code>"Mumbai".length</code> is 6, but the last index is 5 (length − 1).</p>`
      },
      {
        h: `String methods with examples`,
        html: `
<p>All examples use <code>var str = "Information Technology";</code> (22 characters, index 0 to 21).</p>
<div class="tbl"><table><tr><th>Method</th><th>Description</th><th>Example → result</th></tr>
<tr><td>charAt(n)</td><td>Returns the character at position n</td><td><code>str.charAt(0)</code> → "I"</td></tr>
<tr><td>indexOf(x)</td><td>Index of the <b>first</b> occurrence of x, or <b>-1</b> if it never occurs. So it also tells whether the string contains x.</td><td><code>str.indexOf("o")</code> → 3<br><code>str.indexOf("z")</code> → -1</td></tr>
<tr><td>lastIndexOf(x)</td><td>Index of the <b>last</b> occurrence of x</td><td><code>str.lastIndexOf("o")</code> → 19</td></tr>
<tr><td>substr(start, length)</td><td>Takes <b>length</b> characters starting at index start</td><td><code>str.substr(12,10)</code> → "Technology"</td></tr>
<tr><td>substring(start, end)</td><td>Takes characters from start <b>up to but not including</b> end</td><td><code>str.substring(0,11)</code> → "Information"</td></tr>
<tr><td>trim()</td><td>Removes whitespace (spaces) from <b>both sides</b></td><td><code>"  Mumbai  ".trim()</code> → "Mumbai"</td></tr>
<tr><td>toLowerCase()</td><td>Converts to small letters</td><td>→ "information technology"</td></tr>
<tr><td>toUpperCase()</td><td>Converts to capital letters</td><td>→ "INFORMATION TECHNOLOGY"</td></tr></table></div>
<p><b>Textbook example</b></p>
<pre class="code"><code>var str = "Information Technology";
document.write("length of string is :-" + str.length);
document.write("Substring is :-" + str.substr(12,10));</code></pre>
<p>Output: <b>length of string is :-22</b> and <b>Substring is :-Technology</b>.</p>`
      },
      {
        h: `substr() vs substring(): the one that confuses everyone`,
        html: `
<div class="tbl"><table><tr><th></th><th>substr(start, length)</th><th>substring(start, end)</th></tr>
<tr><td>2nd number means</td><td><b>how many</b> characters to take</td><td>the index to <b>stop before</b></td></tr>
<tr><td><code>"Balbharati"</code> with (3, 5)</td><td>"bhara" (5 characters from index 3)</td><td>"bh" (index 3 and 4)</td></tr>
<tr><td>Book description</td><td>(14,7) returns 7 characters from the 14th</td><td>(7,14) returns the characters between the 7th and the 14th</td></tr></table></div>
<p>Remember: <b>substr = size</b> (how many), <b>substring = stop</b> (where to stop). Both start counting at index 0.</p>
<div class="note"><b>Good to know</b>substr() is an older method. It still works in every browser and is in the syllabus, so learn it. In new code, programmers prefer substring().</div>
<div class="note exam"><b>Exam point</b>Textbook Q3(5): <code>"Information Technology".lastIndexOf("o")</code> is <b>19</b> (the "o" in Technol<b>o</b>gy). Count from 0, and count the space.</div>`
      },
      {
        h: `The Math object`,
        html: `
<p>The built-in <b>Math</b> object has mathematical <b>constants</b> (like <code>Math.PI</code> = 3.141592653589793) and <b>functions</b>. You do <b>not</b> need to create it with <code>new</code>; just write <code>Math.</code> before the method. Example from the book: <code>var x = 56.899; alert(Math.ceil(x));</code> shows <b>57</b>.</p>
<div class="tbl"><table><tr><th>Method</th><th>Description</th><th>Example → result</th></tr>
<tr><td>abs(x)</td><td>Absolute value (removes the minus sign)</td><td><code>Math.abs(-7)</code> → 7</td></tr>
<tr><td>cbrt(x)</td><td>Cube root</td><td><code>Math.cbrt(27)</code> → 3</td></tr>
<tr><td>ceil(x)</td><td>Next integer <b>greater than or equal</b> to x (round <b>up</b>)</td><td><code>Math.ceil(56.899)</code> → 57<br><code>Math.ceil(-4.3)</code> → -4</td></tr>
<tr><td>floor(x)</td><td>Next integer <b>less than or equal</b> to x (round <b>down</b>)</td><td><code>Math.floor(56.899)</code> → 56<br><code>Math.floor(-4.3)</code> → -5</td></tr>
<tr><td>max(x, y, ...)</td><td>Highest number in a list</td><td><code>Math.max(4, 9, 2)</code> → 9</td></tr>
<tr><td>min(x, y, ...)</td><td>Lowest number in a list</td><td><code>Math.min(4, 9, 2)</code> → 2</td></tr>
<tr><td>pow(x, y)</td><td>x to the power y (x<sup>y</sup>)</td><td><code>Math.pow(2, 5)</code> → 32</td></tr>
<tr><td>random()</td><td>Random number from 0 up to 1 (0 included, 1 not included)</td><td>e.g. 0.4271...</td></tr>
<tr><td>sqrt(x)</td><td>Square root</td><td><code>Math.sqrt(81)</code> → 9</td></tr></table></div>
<div class="note"><b>Memory trick</b>ceil = ceiling, it is <b>up</b>. floor is <b>down</b>. For a whole number both give the same number: <code>Math.ceil(7)</code> = 7.</div>`
      },
      {
        h: `Do it yourself: roots, trigonometry and a dice`,
        html: `
<p><b>1. Square root and cube root</b> of a number entered by the user (p. 46):</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Square root and cube root&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function roots()
{
  var n = parseFloat(form1.t1.value);
  document.getElementById("res").innerHTML =
      "Square root = " + Math.sqrt(n) + "&lt;br&gt;Cube root = " + Math.cbrt(n);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a number: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Find roots" onclick="roots()"&gt;
&lt;/form&gt;
&lt;p id="res"&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>For 64 the output is: Square root = 8, Cube root = 4.</p>
<p><b>2. Trigonometric methods</b> (p. 50): <code>Math.sin(x)</code>, <code>Math.cos(x)</code>, <code>Math.tan(x)</code>. The angle x must be in <b>radians</b>: radians = degrees × Math.PI / 180. So <code>Math.sin(30 * Math.PI / 180)</code> is about 0.5.</p>
<p><b>3. A dice (1 to 6)</b> with random(): <code>Math.floor(Math.random() * 6) + 1</code>. random() × 6 gives 0 to 5.99..., floor makes it 0 to 5, and +1 makes it 1 to 6.</p>
<p><b>4. Simple calculator using the Math object</b> (Do it yourself, p. 50). The user types two numbers. Each button sends a short code (like <code>'+'</code> or <code>'pow'</code>) to one function. A <b>switch</b> picks the right operation. The plain sums use + − × ÷; the other buttons use Math methods.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Simple calculator&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function calc(op)
{
  var a = parseFloat(form1.t1.value);
  var b = parseFloat(form1.t2.value);
  var r;
  switch(op)
  {
    case "+":    r = a + b; break;
    case "-":    r = a - b; break;
    case "*":    r = a * b; break;
    case "/":    r = a / b; break;
    case "pow":  r = Math.pow(a, b); break;   // a to the power b
    case "sqrt": r = Math.sqrt(a); break;     // square root of first number
    case "cbrt": r = Math.cbrt(a); break;     // cube root of first number
    case "max":  r = Math.max(a, b); break;
    case "min":  r = Math.min(a, b); break;
    case "abs":  r = Math.abs(a); break;      // removes the minus sign
    default:     r = "Invalid";
  }
  document.getElementById("res").innerHTML = "Answer = " + r;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  First number: &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  Second number: &lt;input type="text" name="t2"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="+" onclick="calc('+')"&gt;
  &lt;input type="button" value="-" onclick="calc('-')"&gt;
  &lt;input type="button" value="*" onclick="calc('*')"&gt;
  &lt;input type="button" value="/" onclick="calc('/')"&gt;
  &lt;input type="button" value="Power" onclick="calc('pow')"&gt;
  &lt;input type="button" value="Square root" onclick="calc('sqrt')"&gt;
  &lt;input type="button" value="Cube root" onclick="calc('cbrt')"&gt;
  &lt;input type="button" value="Max" onclick="calc('max')"&gt;
  &lt;input type="button" value="Min" onclick="calc('min')"&gt;
  &lt;input type="button" value="Absolute" onclick="calc('abs')"&gt;
&lt;/form&gt;
&lt;h3 id="res"&gt;&lt;/h3&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>Output</b> for 64 and 2: + gives 66, − gives 62, * gives 128, / gives 32, Power gives 4096, Square root gives 8, Cube root gives 4, Max gives 64, Min gives 2. For −7, Absolute gives 7. Note: <code>parseFloat</code> is needed because a text box gives text; <code>Math.sqrt</code> of a negative number gives <b>NaN</b>, and dividing by 0 gives <b>Infinity</b>.</p>`
      }
    ],
    figs: [
      {
        cap: `Every character has an index starting from 0. substring(0, 11) stops before 11; substr(12, 10) takes 10 characters from 12.`,
        svg: `<svg viewBox="0 0 680 250" role="img" aria-label="The string Information Technology in 22 boxes numbered 0 to 21. A bracket above boxes 0 to 10 shows substring 0 comma 11 equals Information. Boxes 12 to 21 are shaded for substr 12 comma 10 equals Technology. Arrows mark the o at index 3 and the o at index 19."><defs><marker id="a16f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<path class="ln" d="M32 58V50H340V58"/><text x="186" y="38" text-anchor="middle">substring(0, 11) = Information</text>
<rect class="hl" x="368" y="60" width="280" height="36"/>
<g class="mono">
<rect class="ln" x="32" y="60" width="616" height="36"/>
<text x="46" y="84" text-anchor="middle">I</text><text x="74" y="84" text-anchor="middle">n</text><text x="102" y="84" text-anchor="middle">f</text><text x="130" y="84" text-anchor="middle">o</text><text x="158" y="84" text-anchor="middle">r</text><text x="186" y="84" text-anchor="middle">m</text><text x="214" y="84" text-anchor="middle">a</text><text x="242" y="84" text-anchor="middle">t</text><text x="270" y="84" text-anchor="middle">i</text><text x="298" y="84" text-anchor="middle">o</text><text x="326" y="84" text-anchor="middle">n</text><text x="382" y="84" text-anchor="middle">T</text><text x="410" y="84" text-anchor="middle">e</text><text x="438" y="84" text-anchor="middle">c</text><text x="466" y="84" text-anchor="middle">h</text><text x="494" y="84" text-anchor="middle">n</text><text x="522" y="84" text-anchor="middle">o</text><text x="550" y="84" text-anchor="middle">l</text><text x="578" y="84" text-anchor="middle">o</text><text x="606" y="84" text-anchor="middle">g</text><text x="634" y="84" text-anchor="middle">y</text>
</g>
<path class="ln" d="M60 60V96M88 60V96M116 60V96M144 60V96M172 60V96M200 60V96M228 60V96M256 60V96M284 60V96M312 60V96M340 60V96M368 60V96M396 60V96M424 60V96M452 60V96M480 60V96M508 60V96M536 60V96M564 60V96M592 60V96M620 60V96"/>
<text x="46" y="114" text-anchor="middle">0</text><text x="130" y="114" text-anchor="middle">3</text><text x="326" y="114" text-anchor="middle">10</text><text x="354" y="114" text-anchor="middle">11</text><text x="382" y="114" text-anchor="middle">12</text><text x="578" y="114" text-anchor="middle">19</text><text x="634" y="114" text-anchor="middle">21</text>
<path class="ln" d="M368 122V130H648V122"/><text x="560" y="152" text-anchor="end">substr(12, 10) = Technology</text>
<line class="ln" x1="130" y1="200" x2="130" y2="122" marker-end="url(#a16f1)"/>
<line class="ln" x1="578" y1="200" x2="578" y2="160" marker-end="url(#a16f1)"/>
<text x="130" y="222" text-anchor="middle">indexOf("o") = 3</text>
<text x="578" y="222" text-anchor="middle">lastIndexOf("o") = 19</text>
<text x="340" y="222" text-anchor="middle">length = 22</text>
</svg>`
      },
      {
        cap: `ceil always moves up (to the right) on the number line; floor always moves down (to the left). Watch the negative number.`,
        svg: `<svg viewBox="0 0 680 310" role="img" aria-label="Two number lines. First: 56.899 lies between 56 and 57; floor goes left to 56, ceil goes right to 57. Second: minus 4.3 lies between minus 5 and minus 4; floor goes left to minus 5, ceil goes right to minus 4."><defs><marker id="a16f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<line class="ln" x1="60" y1="90" x2="650" y2="90"/>
<line class="ln" x1="120" y1="80" x2="120" y2="100"/><line class="ln" x1="600" y1="80" x2="600" y2="100"/>
<text class="b" x="120" y="70" text-anchor="middle">56</text><text class="b" x="600" y="70" text-anchor="middle">57</text>
<circle class="mg" cx="552" cy="90" r="7"/><text x="540" y="70" text-anchor="end">56.899</text>
<line class="ln" x1="552" y1="125" x2="124" y2="125" marker-end="url(#a16f2)"/>
<line class="ln" x1="552" y1="125" x2="596" y2="125" marker-end="url(#a16f2)"/>
<text x="330" y="150" text-anchor="middle">Math.floor(56.899) = 56 (down)</text>
<text x="670" y="150" text-anchor="end">ceil = 57 (up)</text>
<line class="ln" x1="60" y1="230" x2="650" y2="230"/>
<line class="ln" x1="120" y1="220" x2="120" y2="240"/><line class="ln" x1="600" y1="220" x2="600" y2="240"/>
<text class="b" x="120" y="210" text-anchor="middle">-5</text><text class="b" x="600" y="210" text-anchor="middle">-4</text>
<circle class="mg" cx="456" cy="230" r="7"/><text x="456" y="210" text-anchor="middle">-4.3</text>
<line class="ln" x1="456" y1="265" x2="124" y2="265" marker-end="url(#a16f2)"/>
<line class="ln" x1="456" y1="265" x2="596" y2="265" marker-end="url(#a16f2)"/>
<text x="290" y="290" text-anchor="middle">Math.floor(-4.3) = -5</text>
<text x="526" y="290" text-anchor="middle">Math.ceil(-4.3) = -4</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `What is the output? (textbook Q3(5))`,
        q: `<pre class="code"><code>var str = "Information Technology";
document.write(str.lastIndexOf("o"));</code></pre>
a) 18 &nbsp; b) 19 &nbsp; c) 20 &nbsp; d) 21`,
        a: `<b>b) 19.</b> Index starts at 0. "Information" is index 0 to 10, the space is 11, "T" is 12. In "Technology" the letters run e13 c14 h15 n16 o17 l18 <b>o19</b> g20 y21. The last "o" is at 19.`
      },
      {
        t: `What is the output? (string methods on "Balbharati")`,
        q: `<pre class="code"><code>var s = "Balbharati";
document.write(s.length + " " + s.charAt(3) + " " + s.indexOf("b") + " ");
document.write(s.substr(3,5) + " " + s.substring(3,5));</code></pre>`,
        a: `Output: <b>10 b 3 bhara bh</b>. length is 10. charAt(3) is "b" (B0 a1 l2 b3). indexOf("b") finds the small b at 3; the capital B at 0 does not match because JavaScript is case sensitive. substr(3,5) takes 5 characters "bhara"; substring(3,5) takes index 3 and 4 only, "bh".`
      },
      {
        t: `Taking the username from an email`,
        q: `A school portal wants to show "Welcome riya.patil" from the email riya.patil@gmail.com. Which String methods can cut out the part before @?`,
        a: `Find the position of "@" with <b>indexOf()</b>, then cut with <b>substring()</b>:
<pre class="code"><code>var e = "riya.patil@gmail.com";
var user = e.substring(0, e.indexOf("@"));   // indexOf gives 10
alert("Welcome " + user);</code></pre>
Output: <b>Welcome riya.patil</b>.`
      },
      {
        t: `Extra spaces in a login box`,
        q: `Users often type "  Aarav  " with spaces, so the name does not match the saved name "Aarav". Which method fixes this?`,
        a: `<b>trim()</b> removes whitespace from both sides: <code>"  Aarav  ".trim()</code> gives "Aarav" (length 5 instead of 9). PAN numbers typed in small letters can be fixed with <b>toUpperCase()</b>.`
      },
      {
        t: `Buses for a school trip`,
        q: `205 students are going on a trip. One bus holds 50 students. How many buses are needed? Which Math method gives the correct answer?`,
        a: `205 / 50 = 4.1. We cannot leave 5 students behind, so we need to round <b>up</b>: <code>Math.ceil(205 / 50)</code> = <b>5</b> buses. <code>Math.floor</code> would give 4, which is wrong here.`
      },
      {
        t: `What is the output? (Math methods)`,
        q: `<pre class="code"><code>document.write(Math.max(78, 92, 65) + " ");
document.write(Math.pow(10, 3) + " ");
document.write(Math.sqrt(144) + " ");
document.write(Math.floor(4.99) + " " + Math.ceil(4.01));</code></pre>`,
        a: `Output: <b>92 1000 12 4 5</b>. max picks 92; 10<sup>3</sup> = 1000; √144 = 12; floor(4.99) rounds down to 4; ceil(4.01) rounds up to 5.`
      }
    ],
    mist: [
      `Counting characters from 1 → the index starts at <b>0</b>, so charAt(3) is the 4th character.`,
      `Forgetting the space when counting → a space is a character too ("Information Technology" has length 22).`,
      `Mixing up substr and substring → substr(start, <b>how many</b>); substring(start, <b>stop before</b>).`,
      `Saying Math.ceil() returns the integer less than or equal → that is floor(). ceil rounds <b>up</b> (textbook Q2(2) is False).`,
      `Writing <code>var m = new Math();</code> → Math is used directly: <code>Math.sqrt(9)</code>.`,
      `Writing <code>str.length()</code> → length is a property, no brackets: <code>str.length</code>.`
    ],
    qa: [
      {
        q: `Explain any four methods of the String object with examples. (4 marks)`,
        a: `Let <code>str = "Information Technology"</code>. <b>charAt()</b> returns the character at a position: <code>str.charAt(0)</code> → "I". <b>indexOf()</b> returns the index of the first occurrence or -1: <code>str.indexOf("o")</code> → 3. <b>substr()</b> returns characters from a start for a given length: <code>str.substr(12,10)</code> → "Technology". <b>toUpperCase()</b> converts to capitals: "INFORMATION TECHNOLOGY". (Also: lastIndexOf, substring, trim, toLowerCase; property length = 22.)`
      },
      {
        q: `Differentiate between Math.ceil() and Math.floor().`,
        a: `<div class="tbl"><table><tr><th>ceil(x)</th><th>floor(x)</th></tr><tr><td>Returns the next integer greater than or equal to x</td><td>Returns the next integer less than or equal to x</td></tr><tr><td>Rounds up</td><td>Rounds down</td></tr><tr><td>Math.ceil(56.899) = 57</td><td>Math.floor(56.899) = 56</td></tr></table></div>`
      },
      {
        q: `Select the correct method name of the String object: a) charAt() b) characterAt() c) valueAt() d) lengthAt()`,
        a: `<b>a) charAt()</b>`
      },
      {
        q: `Match: ceil() / floor() / trim() with their descriptions.`,
        a: `ceil() → returns the next integer greater than or equal to the given number. floor() → returns the next integer less than or equal to the given number. trim() → removes white spaces from both sides of a string.`
      },
      {
        q: `Write an event driven JavaScript program to accept a string and count the number of vowels in it. (Exercise Q7(4), SOP 3)`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Count vowels&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function countVowels()
{
  var str, i, ch, count = 0;
  str = form1.t1.value.toLowerCase();
  for(i = 0; i &lt; str.length; i++)
  {
    ch = str.charAt(i);
    if(ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u")
    {
      count++;
    }
  }
  alert("Number of vowels = " + count);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a string: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Count vowels" onclick="countVowels()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>The string is changed to small letters so "A" and "a" are both counted. The for loop visits every index from 0 to length − 1; charAt(i) gives each character; if it is a, e, i, o or u, count increases. For "Information Technology" the output is <b>Number of vowels = 8</b>.`
      },
      {
        q: `Write the output: <code>Math.abs(-15)</code>, <code>Math.cbrt(125)</code>, <code>Math.min(78, 92, 65)</code>`,
        a: `<b>15</b>, <b>5</b>, <b>65</b>.`
      }
    ]
  },
  17: {
    notes: [
      {
        h: `The Date object: four ways to create a date`,
        html: `
<p>The <b>Date</b> object is used to create and work with date and time values. It is created with the <b>new</b> keyword.</p>
<pre class="code"><code>var currentdate = new Date();                 // now: today's date and time
var currentdate = new Date(milliseconds);     // ms after 1 Jan 1970
var currentdate = new Date(dateString);       // e.g. new Date("2009-06-15")
var currentdate = new Date(year, month, day, hours, minutes, seconds, milliseconds);</code></pre>
<p>Example: <code>new Date(2027, 0, 26)</code> is <b>26 January 2027</b>, because <b>months are numbered 0 to 11</b> (0 = January, 11 = December).</p>
<p>Computers count time in <b>milliseconds since midnight, 1 January 1970</b>. 1 second = 1000 ms; 1 day = 1000 × 60 × 60 × 24 = 86,400,000 ms.</p>`
      },
      {
        h: `get methods and set methods of Date`,
        html: `
<div class="tbl"><table><tr><th>Method</th><th>Returns</th><th>For new Date(2027, 0, 26)</th></tr>
<tr><td>getDate()</td><td>Day of the month (1 to 31)</td><td>26</td></tr>
<tr><td>getDay()</td><td>Day of the <b>week</b> (0 to 6), 0 = Sunday</td><td>2 (Tuesday)</td></tr>
<tr><td>getFullYear()</td><td>Year (four digits)</td><td>2027</td></tr>
<tr><td>getHours()</td><td>Hour (0 to 23)</td><td>0</td></tr>
<tr><td>getMinutes()</td><td>Minutes (0 to 59)</td><td>0</td></tr>
<tr><td>getMonth()</td><td>Month (<b>0 to 11</b>)</td><td>0 (January)</td></tr>
<tr><td>getSeconds()</td><td>Seconds (0 to 59)</td><td>0</td></tr>
<tr><td>getTime()</td><td>Milliseconds since midnight 1 Jan 1970</td><td>a big number</td></tr>
<tr><td>now()</td><td>Milliseconds since midnight 1 Jan 1970, for this moment. Written as <code>Date.now()</code></td><td></td></tr></table></div>
<p><b>set methods</b> change one part of a date: <b>setDate()</b> (day of month), <b>setFullYear()</b>, <b>setHours()</b>, <b>setMinutes()</b>, <b>setMonth()</b>, <b>setSeconds()</b>, and <b>setTime()</b> (sets the date to a number of milliseconds after or before 1 Jan 1970).</p>
<pre class="code"><code>var d = new Date(2027, 0, 26);
d.setDate(d.getDate() + 10);    // 10 days later
alert(d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear());   // 5/2/2027</code></pre>
<p>JavaScript corrects the date by itself: 26 + 10 = 36 January becomes 5 February.</p>
<div class="note exam"><b>Exam point</b>Q4(1): valid Date methods are <b>setTime()</b> and <b>getTime()</b>. Q2(4) "getDay() returns month in number" is <b>False</b>: it returns the day of the week (0 to 6).</div>`
      },
      {
        h: `The Number object`,
        html: `
<p>The Number object helps us work with numbers. Primitive values like 34 or 3.14 cannot normally have properties and methods, but JavaScript makes them available to primitive values too.</p>
<div class="tbl"><table><tr><th>Property</th><th>Meaning</th></tr>
<tr><td>MAX_VALUE</td><td>The largest number JavaScript can represent (about 1.79 × 10<sup>308</sup>)</td></tr>
<tr><td>MIN_VALUE</td><td>The smallest <b>positive</b> number JavaScript can represent (5 × 10<sup>-324</sup>, very close to 0)</td></tr>
<tr><td>NaN</td><td>"Not a Number": the result of an invalid calculation, e.g. <code>parseInt("abc")</code></td></tr>
<tr><th>Method</th><th>Meaning and example</th></tr>
<tr><td>isInteger()</td><td>Is the value an integer? <code>Number.isInteger(5)</code> → true, <code>Number.isInteger(5.5)</code> → false, <code>Number.isInteger("5")</code> → false (it is a string)</td></tr>
<tr><td>parseFloat()</td><td>Converts a string to a decimal number: <code>parseFloat("3.14xyz")</code> → 3.14</td></tr>
<tr><td>parseInt()</td><td>Converts a string to an integer: <code>parseInt("42abc")</code> → 42, <code>parseInt("12.99")</code> → 12</td></tr>
<tr><td>toFixed(n)</td><td>A string with exactly n digits after the decimal point: <code>(10/3).toFixed(2)</code> → "3.33"</td></tr></table></div>
<div class="note exam"><b>Textbook errors</b>(1) The book writes the method as <b>isFixed()</b>; the real name is <b>toFixed()</b>. Choose "isFixed" in an MCQ only if it is the only option. (2) The book says MIN_VALUE is the "largest minimum value"; it is really the <b>smallest positive</b> number. (3) The pincode program on p. 49 uses <code>Number.isInteger(pincode)</code>, but a text box value is a string, so that check never works. Use <code>isNaN(pincode)</code> (is Not a Number?) instead, as shown below.</div>
<div class="note"><b>Browser support (book note, p. 50)</b>The book notes that <code>isInteger()</code> is supported by <b>Mozilla Firefox version 16 and higher</b>. It is a newer method, so very old browsers (for example old Firefox before 16, or Internet Explorer) do not have it and the program shows an error there. All current browsers (Chrome, Firefox, Edge, Safari) support it.</div>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Pincode validation&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function validate()
{
  var pincode = form1.t1.value;
  if(pincode.length == 0)
  {
    alert("please check, enter value");
    form1.t1.focus();
  }
  else if(isNaN(pincode))
  {
    alert("please, enter integer number only");
    form1.t1.focus();
  }
  else if(pincode.length &lt; 6 || pincode.length &gt; 8)
  {
    alert("pincode length range between 6 to 8");
    form1.t1.focus();
  }
  else
    alert("Pincode is accepted");
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter Pincode value: &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Submit value" onclick="validate()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>"4000a1" → "please, enter integer number only"; "4001" → "pincode length range between 6 to 8"; "400001" → "Pincode is accepted".</p>`
      },
      {
        h: `The Array object`,
        html: `
<p>An <b>array</b> is an object that stores a <b>collection of items</b> in a single variable. It is a special variable that holds more than one value at a time, useful for large amounts of data of the same type (like marks of 60 students).</p>
<pre class="code"><code>var fruits = ["Mango", "Apple", "Orange", "Grapes"];
         OR
var fruits = new Array("Mango", "Apple", "Orange", "Grapes");

var fruitname = fruits[0];                                  // "Mango"
document.getElementById("demo").innerHTML = fruits[1];     // shows Apple
fruits[2] = "Chikoo";                                       // change an item</code></pre>
<p>The <b>index of the first element is 0</b>: <code>arrayname[0]</code> is the first element, <code>arrayname[1]</code> the second, and so on. The last element is <code>arrayname[arrayname.length - 1]</code>.</p>
<div class="tbl"><table><tr><th>Property / method</th><th>Meaning</th><th>Example (fruits as above) → result</th></tr>
<tr><td>length</td><td>Number of elements</td><td><code>fruits.length</code> → 4</td></tr>
<tr><td>index</td><td>Book lists it: the zero-based position of a match when an array comes from a string search. For normal arrays, use [ ] and indexOf.</td><td></td></tr>
<tr><td>concat()</td><td>Joins two or more arrays and returns a <b>copy</b> of the joined array</td><td><code>[1,2].concat([3,4])</code> → 1,2,3,4</td></tr>
<tr><td>copyWithin()</td><td>Copies elements within the same array, to and from given positions</td><td>see the city program below</td></tr>
<tr><td>find()</td><td>Value of the <b>first</b> element that passes a test (a function)</td><td><code>[45,78,92].find(function(x){return x &gt; 70;})</code> → 78</td></tr>
<tr><td>forEach()</td><td>Calls a function for <b>each</b> element</td><td>used to add all marks</td></tr>
<tr><td>indexOf()</td><td>Searches for an element and returns its position (-1 if absent)</td><td><code>fruits.indexOf("Orange")</code> → 2</td></tr>
<tr><td>isArray()</td><td>Checks whether an object is an array. Written <code>Array.isArray(x)</code></td><td><code>Array.isArray(fruits)</code> → true</td></tr>
<tr><td>pop()</td><td>Removes the <b>last</b> element and returns it</td><td><code>fruits.pop()</code> → "Grapes"</td></tr>
<tr><td>push()</td><td>Adds new elements at the <b>end</b> and returns the <b>new length</b></td><td><code>fruits.push("Kiwi")</code> → 5</td></tr>
<tr><td>reverse()</td><td>Reverses the order of elements</td><td>Grapes, Orange, Apple, Mango</td></tr>
<tr><td>sort()</td><td>Sorts the elements (alphabetical order)</td><td>Apple, Grapes, Mango, Orange</td></tr></table></div>`
      },
      {
        h: `The textbook city program and its output`,
        html: `
<pre class="code"><code>var city = ['Pune', 'Kolhapur', 'Mumbai', 'Nashik', 'Latur', 'Nagpur'];
document.write(city);                    // original
document.write(city.copyWithin(0, 3));   // copy elements at end to the beginning
city = ['Pune', 'Kolhapur', 'Mumbai', 'Nashik', 'Latur', 'Nagpur'];
document.write(city.copyWithin(3, 0));   // copy elements at the beginning to the end
city = ['Pune', 'Kolhapur', 'Mumbai', 'Nashik', 'Latur', 'Nagpur'];
document.write(city.copyWithin(2, 0, 3));// copy first 3 elements to middle
city = ['Pune', 'Kolhapur', 'Mumbai', 'Nashik', 'Latur', 'Nagpur'];
document.write(city.push('Kokan'));      // adding an element
document.write(city);
document.write(city.reverse());          // reversing</code></pre>
<div class="tbl"><table><tr><th>Line</th><th>Output</th></tr>
<tr><td>Original</td><td>Pune,Kolhapur,Mumbai,Nashik,Latur,Nagpur</td></tr>
<tr><td>copyWithin(0, 3)</td><td>Nashik,Latur,Nagpur,Nashik,Latur,Nagpur</td></tr>
<tr><td>copyWithin(3, 0)</td><td>Pune,Kolhapur,Mumbai,Pune,Kolhapur,Mumbai</td></tr>
<tr><td>copyWithin(2, 0, 3)</td><td>Pune,Kolhapur,Pune,Kolhapur,Mumbai,Nagpur</td></tr>
<tr><td>push('Kokan')</td><td>7 (the new length), then Pune,Kolhapur,Mumbai,Nashik,Latur,Nagpur,Kokan</td></tr>
<tr><td>reverse()</td><td>Kokan,Nagpur,Latur,Nashik,Mumbai,Kolhapur,Pune</td></tr></table></div>
<p><b>copyWithin(target, start, end)</b>: copy the elements from <i>start</i> up to (not including) <i>end</i>, and paste them over the array beginning at position <i>target</i>. The length never changes. If end is not given, it copies till the end of the array.</p>
<p>Notice that <code>document.write(array)</code> prints the elements separated by commas.</p>`
      }
    ],
    figs: [
      {
        cap: `One Date object, many get methods. Remember: months count from 0 and days of the week from 0 (Sunday).`,
        svg: `<svg viewBox="0 0 680 350" role="img" aria-label="A date object for 26 January 2027 with four results: getFullYear 2027, getMonth 0 meaning January, getDate 26, getDay 2 meaning Tuesday. Below, a strip shows months January 0 to December 11, and a strip shows days Sunday 0 to Saturday 6.">
<line class="ln" x1="340" y1="55" x2="90" y2="90"/><line class="ln" x1="340" y1="55" x2="260" y2="90"/><line class="ln" x1="340" y1="55" x2="430" y2="90"/><line class="ln" x1="340" y1="55" x2="600" y2="90"/>
<rect class="c3" x="155" y="15" width="370" height="40" rx="10"/><text class="w mono" x="340" y="41" text-anchor="middle">var d = new Date(2027, 0, 26);</text>
<rect class="bx" x="15" y="90" width="150" height="72" rx="10"/><text class="mono" x="90" y="118" text-anchor="middle">getFullYear()</text><text class="b" x="90" y="146" text-anchor="middle">2027</text>
<rect class="bx" x="185" y="90" width="150" height="72" rx="10"/><text class="mono" x="260" y="118" text-anchor="middle">getMonth()</text><text class="b" x="260" y="146" text-anchor="middle">0 = January</text>
<rect class="bx" x="355" y="90" width="150" height="72" rx="10"/><text class="mono" x="430" y="118" text-anchor="middle">getDate()</text><text class="b" x="430" y="146" text-anchor="middle">26</text>
<rect class="bx" x="525" y="90" width="150" height="72" rx="10"/><text class="mono" x="600" y="118" text-anchor="middle">getDay()</text><text class="b" x="600" y="146" text-anchor="middle">2 = Tuesday</text>
<text x="340" y="200" text-anchor="middle">getMonth(): January is 0 and December is 11</text>
<g>
<rect class="hl" x="40" y="212" width="50" height="50"/><text x="65" y="232" text-anchor="middle">Jan</text><text class="b" x="65" y="254" text-anchor="middle">0</text>
<rect class="bx" x="90" y="212" width="50" height="50"/><text x="115" y="232" text-anchor="middle">Feb</text><text class="b" x="115" y="254" text-anchor="middle">1</text>
<rect class="bx" x="140" y="212" width="50" height="50"/><text x="165" y="232" text-anchor="middle">Mar</text><text class="b" x="165" y="254" text-anchor="middle">2</text>
<rect class="bx" x="190" y="212" width="50" height="50"/><text x="215" y="232" text-anchor="middle">Apr</text><text class="b" x="215" y="254" text-anchor="middle">3</text>
<rect class="bx" x="240" y="212" width="50" height="50"/><text x="265" y="232" text-anchor="middle">May</text><text class="b" x="265" y="254" text-anchor="middle">4</text>
<rect class="bx" x="290" y="212" width="50" height="50"/><text x="315" y="232" text-anchor="middle">Jun</text><text class="b" x="315" y="254" text-anchor="middle">5</text>
<rect class="bx" x="340" y="212" width="50" height="50"/><text x="365" y="232" text-anchor="middle">Jul</text><text class="b" x="365" y="254" text-anchor="middle">6</text>
<rect class="bx" x="390" y="212" width="50" height="50"/><text x="415" y="232" text-anchor="middle">Aug</text><text class="b" x="415" y="254" text-anchor="middle">7</text>
<rect class="bx" x="440" y="212" width="50" height="50"/><text x="465" y="232" text-anchor="middle">Sep</text><text class="b" x="465" y="254" text-anchor="middle">8</text>
<rect class="bx" x="490" y="212" width="50" height="50"/><text x="515" y="232" text-anchor="middle">Oct</text><text class="b" x="515" y="254" text-anchor="middle">9</text>
<rect class="bx" x="540" y="212" width="50" height="50"/><text x="565" y="232" text-anchor="middle">Nov</text><text class="b" x="565" y="254" text-anchor="middle">10</text>
<rect class="bx" x="590" y="212" width="50" height="50"/><text x="615" y="232" text-anchor="middle">Dec</text><text class="b" x="615" y="254" text-anchor="middle">11</text>
</g>
<rect class="hl" x="40" y="290" width="85" height="44" rx="8"/><text x="82" y="318" text-anchor="middle">Sun 0</text>
<rect class="bx" x="125" y="290" width="85" height="44" rx="8"/><text x="167" y="318" text-anchor="middle">Mon 1</text>
<rect class="bx" x="210" y="290" width="85" height="44" rx="8"/><text x="252" y="318" text-anchor="middle">Tue 2</text>
<rect class="bx" x="295" y="290" width="85" height="44" rx="8"/><text x="337" y="318" text-anchor="middle">Wed 3</text>
<rect class="bx" x="380" y="290" width="85" height="44" rx="8"/><text x="422" y="318" text-anchor="middle">Thu 4</text>
<rect class="bx" x="465" y="290" width="85" height="44" rx="8"/><text x="507" y="318" text-anchor="middle">Fri 5</text>
<rect class="bx" x="550" y="290" width="85" height="44" rx="8"/><text x="592" y="318" text-anchor="middle">Sat 6</text>
</svg>`
      },
      {
        cap: `An array is a row of numbered boxes under one name. push adds at the end and returns the new length; pop removes the last one.`,
        svg: `<svg viewBox="0 0 680 250" role="img" aria-label="The city array with Pune, Kolhapur, Mumbai, Nashik, Latur, Nagpur at index 0 to 5, and a dashed box Kokan at index 6 added by push. city[2] points to Mumbai."><defs><marker id="a17f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<text class="mono" x="20" y="32">var city = ["Pune", "Kolhapur", "Mumbai", ...];</text>
<rect class="bx" x="20" y="50" width="90" height="50" rx="8"/><text x="65" y="81" text-anchor="middle">Pune</text>
<rect class="bx" x="115" y="50" width="90" height="50" rx="8"/><text x="160" y="81" text-anchor="middle">Kolhapur</text>
<rect class="hl" x="210" y="50" width="90" height="50" rx="8"/><text x="255" y="81" text-anchor="middle">Mumbai</text>
<rect class="bx" x="305" y="50" width="90" height="50" rx="8"/><text x="350" y="81" text-anchor="middle">Nashik</text>
<rect class="bx" x="400" y="50" width="90" height="50" rx="8"/><text x="445" y="81" text-anchor="middle">Latur</text>
<rect class="bx" x="495" y="50" width="90" height="50" rx="8"/><text x="540" y="81" text-anchor="middle">Nagpur</text>
<rect class="bx dash" x="590" y="50" width="80" height="50" rx="8"/><text x="630" y="81" text-anchor="middle">Kokan</text>
<text class="b" x="65" y="122" text-anchor="middle">0</text><text class="b" x="160" y="122" text-anchor="middle">1</text><text class="b" x="255" y="122" text-anchor="middle">2</text><text class="b" x="350" y="122" text-anchor="middle">3</text><text class="b" x="445" y="122" text-anchor="middle">4</text><text class="b" x="540" y="122" text-anchor="middle">5</text><text class="b" x="630" y="122" text-anchor="middle">6</text>
<line class="ln" x1="255" y1="160" x2="255" y2="130" marker-end="url(#a17f2)"/>
<text x="255" y="182" text-anchor="middle">city[2] is "Mumbai"</text>
<line class="ln" x1="630" y1="160" x2="630" y2="130" marker-end="url(#a17f2)"/>
<text x="660" y="182" text-anchor="end">push("Kokan") returns 7</text>
<text x="340" y="228" text-anchor="middle">city.length is 6 before push and 7 after. pop() removes "Kokan" again.</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `What is the output? (month trap)`,
        q: `<pre class="code"><code>var d = new Date(2027, 1, 14, 10, 30, 15);
document.write(d.getMonth() + " " + d.getDate() + " " + d.getDay() + " " + d.getHours());</code></pre>`,
        a: `Output: <b>1 14 0 10</b>. Month 1 means <b>February</b> (January is 0). getDate() is 14. 14 February 2027 is a Sunday, so getDay() is 0. getHours() is 10. To print the month the human way, write <code>d.getMonth() + 1</code>.`
      },
      {
        t: `Independence Day: which weekday?`,
        q: `Sir asks: "On what day of the week is 15 August 2026?" Write the JavaScript that shows the day name.`,
        a: `<pre class="code"><code>var names = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var d = new Date(2026, 7, 15);          // 7 = August
alert(names[d.getDay()]);</code></pre>
getDay() returns 6, and names[6] is <b>Saturday</b>. An array of names turns the number 0 to 6 into a word.`
      },
      {
        t: `What is the output? (Number methods)`,
        q: `<pre class="code"><code>document.write(parseInt("42abc") + " ");
document.write(parseFloat("98.6") + " ");
document.write(parseInt("abc") + " ");
document.write(Number.isInteger(5.5) + " ");
document.write((10/3).toFixed(2));</code></pre>`,
        a: `Output: <b>42 98.6 NaN false 3.33</b>. parseInt reads digits until a non-digit. "abc" has no digits, so the result is NaN (Not a Number). 5.5 is not an integer. toFixed(2) keeps exactly 2 decimal places.`
      },
      {
        t: `Class marks with an array`,
        q: `The class test marks of four students are 45, 78, 92 and 61. Find the total, the average, and the first mark above 70.`,
        a: `<pre class="code"><code>var m = [45, 78, 92, 61];
var tot = 0;
m.forEach(function(x) { tot = tot + x; });
document.write("Total " + tot + ", Average " + tot / m.length);
document.write(", First above 70: " + m.find(function(x) { return x &gt; 70; }));</code></pre>
Output: <b>Total 276, Average 69, First above 70: 78</b>. forEach visits every element; find stops at the first one that passes the test.`
      },
      {
        t: `What is the output? (push, pop, sort)`,
        q: `<pre class="code"><code>var f = ["Mango", "Apple", "Orange", "Grapes"];
document.write(f.push("Kiwi") + " ");
document.write(f.pop() + " ");
document.write(f.sort());</code></pre>`,
        a: `Output: <b>5 Kiwi Apple,Grapes,Mango,Orange</b>. push adds Kiwi and returns the new length 5. pop removes the last element (Kiwi) and returns it. sort arranges the remaining four alphabetically.`
      },
      {
        t: `Pincode box that accepts letters`,
        q: `Riya copies the textbook pincode program exactly. She types "40A001" and the program says "Pincode is accepted". Why, and how to fix it?`,
        a: `The book checks <code>Number.isInteger(pincode)</code>. A text box value is always a <b>string</b>, so isInteger is false for every input and that check never catches letters. Use <code>else if(isNaN(pincode))</code>: isNaN("40A001") is true, so the alert "please, enter integer number only" appears.`
      }
    ],
    mist: [
      `Thinking getMonth() gives 1 for January → it gives <b>0</b>. Add 1 when you display it.`,
      `Confusing getDate() and getDay() → getDate = day of the month (1 to 31); getDay = day of the week (0 to 6).`,
      `Writing <code>isFixed()</code> in code → the real method is <code>toFixed()</code>.`,
      `Saying MIN_VALUE is the most negative number → it is the smallest <b>positive</b> number.`,
      `Thinking push() returns the array → it returns the <b>new length</b>. pop() returns the removed element.`,
      `Starting array index at 1 → the first element is <code>arr[0]</code>.`
    ],
    qa: [
      {
        q: `Explain any four methods of the Date object. (Also: write two ways to create a Date.)`,
        a: `<code>var d = new Date();</code> (current date and time) and <code>var d = new Date(2027, 0, 26);</code> (year, month, day). <b>getDate()</b> returns the day of the month (1 to 31). <b>getDay()</b> returns the day of the week (0 to 6). <b>getMonth()</b> returns the month (0 to 11). <b>getFullYear()</b> returns the four-digit year. <b>getTime()</b> returns milliseconds since midnight 1 Jan 1970. <b>setDate()</b> sets the day of the month.`
      },
      {
        q: `Valid two methods of the Date object are: a) setTime() b) getValidTime() c) getTime() d) setValidTime()`,
        a: `<b>a) setTime() and c) getTime().</b>`
      },
      {
        q: `Explain the properties of the Number object, and parseInt() and parseFloat().`,
        a: `<b>MAX_VALUE</b>: largest number JavaScript can represent. <b>MIN_VALUE</b>: smallest positive number it can represent. <b>NaN</b>: represents "Not a Number". <b>parseInt()</b> converts a string into an integer: parseInt("42abc") = 42. <b>parseFloat()</b> converts a string into a floating point number: parseFloat("3.14") = 3.14.`
      },
      {
        q: `What is an array? How is it created in JavaScript? Explain push(), pop() and reverse().`,
        a: `An array is an object that stores a collection of items in a single variable; it can hold more than one value at a time. Index of the first element is 0.
<pre class="code"><code>var fruits = ["Mango", "Apple", "Orange", "Grapes"];
var fruits = new Array("Mango", "Apple", "Orange", "Grapes");</code></pre>
<b>push()</b> adds new elements at the end and returns the new length. <b>pop()</b> removes the last element and returns it. <b>reverse()</b> reverses the order of elements.`
      },
      {
        q: `Inbuilt objects in JavaScript are: a) Time b) Date c) Inheritance d) Array e) Number f) function`,
        a: `<b>b) Date, d) Array, e) Number.</b>`
      },
      {
        q: `State true or false: MAX_VALUE property of Number object returns the smallest possible value.`,
        a: `<b>False.</b> MAX_VALUE returns the largest possible value. (MIN_VALUE gives the smallest positive value.)`
      }
    ]
  },
  18: {
    notes: [
      {
        h: `Chapter 3 in one page (revision summary)`,
        html: `
<ul>
<li><b>JavaScript</b>: interpreted, light weight, object based, event based, case sensitive, platform independent scripting language; validates input in the browser; handles date and time.</li>
<li><b>Client-side script</b> resides and runs in the browser (HTML5, JavaScript). <b>Server-side script</b> resides and runs on the web server (PHP, ASP.net, Python...), is hidden and more secure, needs web server software.</li>
<li><b>switch...case</b>: multiway decision; no duplicate cases; break after each case; default optional.</li>
<li><b>Loops</b>: for (all three parts in one line), while (checks first), do...while (runs at least once). <b>break</b> exits; <b>continue</b> skips to the next round.</li>
<li><b>Object</b> = properties + methods, used with the dot. Built-in (Math, String, Array, Date, Number) and user-defined (with <code>new</code>).</li>
<li><b>DOM</b>: logical structure of the document, programming interface for HTML/XML, standardised by W3C. document: head, title, URL, body; write(), writeln(), getElementById(). <b>innerHTML</b> gets/changes content.</li>
<li><b>window</b>: parent of all objects. Properties name, location, document, closed. Methods alert, confirm, prompt, open, close, blur, focus, print, setTimeout.</li>
<li><b>Events</b>: onblur, onfocus, onchange, onselect, onsubmit, onreset, onload, onunload (plus Std XI mouse and key events).</li>
<li><b>String</b>: length, charAt, indexOf, lastIndexOf, substr, substring, trim, toLowerCase, toUpperCase. <b>Math</b>: abs, cbrt, ceil, floor, max, min, pow, random, sqrt.</li>
<li><b>Date</b>: getDate, getDay (0–6), getFullYear, getHours, getMinutes, getMonth (0–11), getSeconds, getTime, now, and set... methods. <b>Number</b>: MAX_VALUE, MIN_VALUE, NaN, isInteger, parseInt, parseFloat, toFixed. <b>Array</b>: length, concat, copyWithin, find, forEach, indexOf, isArray, pop, push, reverse, sort.</li>
</ul>
<div class="note exam"><b>How to write a program answer</b>Write the full HTML page: &lt;html&gt;, &lt;head&gt; with &lt;script type="text/javascript"&gt; and the function, then &lt;body&gt; with a form (text boxes with names) and a button with onclick. Convert input with parseInt/parseFloat. Show the result with alert() or innerHTML. Keep the indentation neat; examiners give marks for logic, correct syntax and output.</div>`
      },
      {
        h: `Exercise Q7(1) and Q7(2): arithmetic and the 100–150 sequence`,
        html: `
<p><b>Q7(1)</b> Display addition, multiplication, division and remainder of two numbers accepted from the user.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Arithmetic of two numbers&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function calculate()
{
  var a = parseInt(form1.t1.value);
  var b = parseInt(form1.t2.value);
  var ans = "Addition = " + (a + b) + "&lt;br&gt;";
  ans = ans + "Multiplication = " + (a * b) + "&lt;br&gt;";
  ans = ans + "Division = " + (a / b) + "&lt;br&gt;";
  ans = ans + "Remainder = " + (a % b);
  document.getElementById("res").innerHTML = ans;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  First number: &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  Second number: &lt;input type="text" name="t2"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Calculate" onclick="calculate()"&gt;
&lt;/form&gt;
&lt;p id="res"&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> <code>parseInt</code> turns the typed text into numbers (without it, "17" + "5" would give "175"). <code>%</code> is the remainder (modulus) operator. The four results are joined with <code>&lt;br&gt;</code> and shown in the paragraph with innerHTML. For 17 and 5: Addition = 22, Multiplication = 85, Division = 3.4, Remainder = 2.</p>
<p><b>Q7(2)</b> Display the number sequence from 100 to 150 in the format 100 101 102 ... 150.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Number sequence&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function show()
{
  var i, ans = "";
  for(i = 100; i &lt;= 150; i++)
  {
    ans = ans + i + " ";
  }
  document.getElementById("res").innerHTML = ans;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;input type="button" value="Show 100 to 150" onclick="show()"&gt;
&lt;p id="res"&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> the for loop starts at 100 and stops after 150. Each number and a space are added to the string <code>ans</code>, which starts empty (""). At the end the whole sequence is shown at once.</p>`
      },
      {
        h: `Exercise Q7(3) and Q7(4): factorial and vowel count (SOP 3)`,
        html: `
<p><b>Q7(3)</b> Find and display the factorial of a given number. (5! = 1 × 2 × 3 × 4 × 5 = 120)</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Factorial&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function factorial()
{
  var n, i, f = 1;
  n = parseInt(form1.t1.value);
  for(i = 1; i &lt;= n; i++)
  {
    f = f * i;
  }
  alert("Factorial of " + n + " is " + f);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a number: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Find factorial" onclick="factorial()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> f starts at <b>1</b> (if it started at 0, every product would be 0). The loop multiplies f by 1, 2, 3 ... n. For 5 the alert says "Factorial of 5 is 120". For 0 the loop does not run and the answer is 1, which is correct (0! = 1).</p>
<p><b>Q7(4) / SOP 3</b> Accept any string and count the vowels in it.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Count vowels&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function countVowels()
{
  var str, i, ch, count = 0;
  str = form1.t1.value.toLowerCase();
  for(i = 0; i &lt; str.length; i++)
  {
    ch = str.charAt(i);
    if(ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u")
    {
      count++;
    }
  }
  alert("Number of vowels = " + count);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a string: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Count vowels" onclick="countVowels()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> toLowerCase() makes capital vowels count too. The loop goes from index 0 to length − 1; <code>charAt(i)</code> takes one character; <code>||</code> means OR. For "Information Technology" → 8 vowels; for "MAHARASHTRA" → 4.</p>`
      },
      {
        h: `SOP 4 and SOP 5: palindrome and temperature`,
        html: `
<p><b>SOP 4</b> Accept a string, reverse it and check whether it is a palindrome (reads the same backwards, like "madam" or "Nayan").</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Reverse and palindrome&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function check()
{
  var str, rev = "", i;
  str = form1.t1.value;
  for(i = str.length - 1; i &gt;= 0; i--)
  {
    rev = rev + str.charAt(i);
  }
  if(str.toLowerCase() == rev.toLowerCase())
    alert("Reverse is " + rev + ". It is a palindrome.");
  else
    alert("Reverse is " + rev + ". It is not a palindrome.");
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a string: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Check" onclick="check()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> the loop runs <b>backwards</b> from the last index (<code>length - 1</code>) down to 0 and adds each character to <code>rev</code>. Then the original and the reverse are compared (both in small letters, so "Nayan" works). "madam" → palindrome; "Mumbai" → reverse "iabmuM", not a palindrome.</p>
<p><b>SOP 5</b> Convert temperature to and from Celsius and Fahrenheit. Formula: c/5 = (f − 32)/9, so <b>f = c × 9/5 + 32</b> and <b>c = (f − 32) × 5/9</b>.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Temperature converter&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function toFahrenheit()
{
  var c = parseFloat(form1.t1.value);
  var f = c * 9 / 5 + 32;
  document.getElementById("res").innerHTML = c + " Celsius = " + f + " Fahrenheit";
}
function toCelsius()
{
  var f = parseFloat(form1.t1.value);
  var c = (f - 32) * 5 / 9;
  document.getElementById("res").innerHTML = f + " Fahrenheit = " + c + " Celsius";
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter temperature: &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Celsius to Fahrenheit" onclick="toFahrenheit()"&gt;
  &lt;input type="button" value="Fahrenheit to Celsius" onclick="toCelsius()"&gt;
&lt;/form&gt;
&lt;h3 id="res"&gt;&lt;/h3&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>Output:</b> 40 → "40 Celsius = 104 Fahrenheit". 45 → "45 Fahrenheit = 7.222222222222222 Celsius" (the book prints 7.22222222; JavaScript shows more digits. Add <code>.toFixed(2)</code> to show 7.22). parseFloat is used because temperatures can have decimals.</p>`
      },
      {
        h: `SOP 6 and SOP 7: average with grade, and date difference`,
        html: `
<p><b>SOP 6</b> Accept six subject marks, find the average and the grade: 35–60 F, 61–70 D, 71–80 C, 81–90 B, 91–100 A.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Average and grade&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function findGrade()
{
  var m1 = parseFloat(form1.s1.value);
  var m2 = parseFloat(form1.s2.value);
  var m3 = parseFloat(form1.s3.value);
  var m4 = parseFloat(form1.s4.value);
  var m5 = parseFloat(form1.s5.value);
  var m6 = parseFloat(form1.s6.value);
  var avg = (m1 + m2 + m3 + m4 + m5 + m6) / 6;
  var grade;
  if(avg &gt;= 91)
    grade = "A";
  else if(avg &gt;= 81)
    grade = "B";
  else if(avg &gt;= 71)
    grade = "C";
  else if(avg &gt;= 61)
    grade = "D";
  else if(avg &gt;= 35)
    grade = "F";
  else
    grade = "Below 35: no grade in the table";
  document.getElementById("res").innerHTML =
      "Average = " + avg.toFixed(2) + "&lt;br&gt;Grade = " + grade;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Marks 1: &lt;input type="text" name="s1"&gt;&lt;br&gt;
  Marks 2: &lt;input type="text" name="s2"&gt;&lt;br&gt;
  Marks 3: &lt;input type="text" name="s3"&gt;&lt;br&gt;
  Marks 4: &lt;input type="text" name="s4"&gt;&lt;br&gt;
  Marks 5: &lt;input type="text" name="s5"&gt;&lt;br&gt;
  Marks 6: &lt;input type="text" name="s6"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Find grade" onclick="findGrade()"&gt;
&lt;/form&gt;
&lt;h3 id="res"&gt;&lt;/h3&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> the six marks are added and divided by 6. The if...else ladder checks from the <b>highest</b> grade down, so each condition only needs a lower limit. Marks 78, 85, 90, 66, 72, 81 → Average = 78.67, Grade = C. An average such as 60.5 falls between the book's ranges; this program gives it F because it is below 61. The book gives no grade below 35, so the program says so.</p>
<p><b>SOP 7</b> A function to get the difference between two dates in days, with dates typed as dd-mm-yyyy (no drop-downs).</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Difference between two dates&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function makeDate(s)
{
  var p = s.split("-");                    // "04-02-2019" becomes ["04","02","2019"]
  return new Date(p[2], p[1] - 1, p[0]);   // year, month (0 to 11), day
}
function date_diff_indays(s1, s2)
{
  var d1 = makeDate(s1);
  var d2 = makeDate(s2);
  var ms = d2.getTime() - d1.getTime();    // difference in milliseconds
  return Math.round(ms / (1000 * 60 * 60 * 24));
}
function show()
{
  var days = date_diff_indays(form1.t1.value, form1.t2.value);
  document.getElementById("res").innerHTML = "Difference = " + days + " days";
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  First date (dd-mm-yyyy): &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  Second date (dd-mm-yyyy): &lt;input type="text" name="t2"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Find difference" onclick="show()"&gt;
&lt;/form&gt;
&lt;h3 id="res"&gt;&lt;/h3&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> <code>split("-")</code> breaks "04-02-2019" into ["04", "02", "2019"]. Month − 1 is needed because months start at 0. <code>getTime()</code> gives milliseconds; their difference divided by 1000 × 60 × 60 × 24 (milliseconds in a day) gives days. 04-02-2019 to 11-04-2019 → <b>66</b> days. If the second date is earlier, the answer is negative: 01-01-2020 to 31-01-2019 → <b>-335</b>. (The book prints -30 for this example, which does not match these dates; a correct program gives -335.)</p>`
      },
      {
        h: `SOP 1 and SOP 2: colour changer and HTML5 form validation`,
        html: `
<p><b>SOP 1</b> Background colour changes on mouseover, and also changes automatically every few seconds after the page loads, with at least 7 visibly different colours.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Changing background colours&lt;/title&gt;
&lt;script type="text/javascript"&gt;
var colours = ["red", "orange", "yellow", "green", "skyblue", "blue", "violet"];
var i = 0;
function nextColour()          // part 1: called on mouseover
{
  document.body.style.backgroundColor = colours[i];
  i = (i + 1) % colours.length;   // after 6 comes 0 again
}
function autoColour()          // part 2: called on page load
{
  nextColour();
  setTimeout(autoColour, 2000);   // call again after 2 seconds
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body onload="autoColour()"&gt;
&lt;h2&gt;Background changes every 2 seconds&lt;/h2&gt;
&lt;input type="button" value="Move mouse over me" onmouseover="nextColour()"&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> the colours are kept in an array. <code>nextColour()</code> applies colour number i and moves i forward; <code>% colours.length</code> brings i back to 0 after the 7th colour. <code>onload</code> calls <code>autoColour()</code>, which changes the colour and uses <code>setTimeout(autoColour, 2000)</code> to call itself again after 2 seconds, so it keeps going forever. Moving the mouse over the button also calls nextColour().</p>
<p><b>SOP 1 as two pages (the journal way).</b> The SOP asks for <b>two</b> pages. Page 1: when the mouse moves over the button, the colour starts changing <b>every 2 seconds</b> (not just once). Page 2 ("another web page"): the colour changes every 2 seconds <b>by itself after the page loads</b>, with no button.</p>
<pre class="code"><code>&lt;!-- Page 1: sop1.html --&gt;
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;SOP 1 page 1: mouseover&lt;/title&gt;
&lt;script type="text/javascript"&gt;
var colours = ["red", "orange", "yellow", "green", "skyblue", "blue", "violet"];
var i = 0;
var started = false;
function change()
{
  document.body.style.backgroundColor = colours[i];
  i = (i + 1) % colours.length;
  setTimeout(change, 2000);      // change again after 2 seconds
}
function start()                 // called on mouseover of the button
{
  if(started == false)           // start the timer only once
  {
    started = true;
    change();
  }
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;h2&gt;Move the mouse over the button&lt;/h2&gt;
&lt;input type="button" value="Change colours" onmouseover="start()"&gt;
&lt;br&gt;&lt;br&gt;&lt;a href="page2.html"&gt;Go to page 2&lt;/a&gt;
&lt;/body&gt;
&lt;/html&gt;

&lt;!-- Page 2: page2.html --&gt;
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;SOP 1 page 2: automatic&lt;/title&gt;
&lt;script type="text/javascript"&gt;
var colours = ["red", "orange", "yellow", "green", "skyblue", "blue", "violet"];
var i = 0;
function change()
{
  document.body.style.backgroundColor = colours[i];
  i = (i + 1) % colours.length;
  setTimeout(change, 2000);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body onload="change()"&gt;
&lt;h2&gt;This page changes colour every 2 seconds by itself&lt;/h2&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>How it works:</b> <code>change()</code> sets one colour, moves i to the next colour, and asks <code>setTimeout</code> to call <code>change()</code> again after 2000 ms (2 seconds). So once it starts, it never stops. On page 1 it starts on <b>onmouseover</b>; the <code>started</code> flag makes sure a second mouseover does not start a second timer (that would make the colours change twice as fast). On page 2 it starts on <b>onload</b> of the body. To fill the blank "every ___ seconds" with another number, change 2000 (for example 3000 = 3 seconds).</p>
<p><b>SOP 2</b> Form validation using HTML5 properties: required fields, a hint in the address box, a 10-digit phone number and a valid email.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Form validation&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function checkEmail()
{
  var e = form1.email.value;
  var at = e.indexOf("@");
  if(at &lt;= 0 || at != e.lastIndexOf("@") || at == e.length - 1 || e.indexOf(".") == -1)
  {
    alert("Enter a valid email address");
    return false;
  }
  return true;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1" onsubmit="return checkEmail()"&gt;
  Name: &lt;input type="text" name="nm" required&gt;&lt;br&gt;&lt;br&gt;
  Address: &lt;textarea name="addr" placeholder="Flat no, street, city" required&gt;&lt;/textarea&gt;&lt;br&gt;&lt;br&gt;
  Contact: &lt;input type="tel" name="phone" maxlength="10" pattern="[0-9]{10}"
           title="10 digits only" required&gt;&lt;br&gt;&lt;br&gt;
  Email: &lt;input type="email" name="email" required
           pattern="[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\\.[a-zA-Z.]+"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="submit" value="Submit"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul><li><b>required</b>: name, address, contact and email cannot be left empty.</li>
<li><b>placeholder</b>: the grey hint in the address box disappears when the user starts typing.</li>
<li><b>maxlength="10"</b> and <b>pattern="[0-9]{10}"</b>: only digits, exactly 10 of them.</li>
<li><b>type="email"</b> and <b>pattern</b>: letters, digits and the symbols . _ - before @, then a domain with at least one dot.</li>
<li>The small <code>checkEmail()</code> function adds the SOP rules with String methods: @ must appear only once (<code>indexOf</code> equals <code>lastIndexOf</code>), not at the beginning (index 0) or the end, and there must be a dot. <code>onsubmit="return checkEmail()"</code> stops the form when the function returns false.</li></ul>`
      }
    ],
    figs: [
      {
        cap: `The 5-step recipe that every event-driven JavaScript program in the exam follows.`,
        svg: `<svg viewBox="0 0 680 320" role="img" aria-label="Five steps in a column with arrows: 1 form with text boxes and a button, 2 function inside script in head, 3 read the value and convert with parseInt, 4 process with if, switch or a loop, 5 show the answer with alert or innerHTML."><defs><marker id="a18f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect class="c3" x="40" y="12" width="48" height="44" rx="10"/><text class="w lg" x="64" y="40" text-anchor="middle">1</text>
<rect class="bx" x="100" y="12" width="540" height="44" rx="10"/><text x="115" y="40"><tspan class="b">Form</tspan>: text boxes with a name, a button with onclick</text>
<line class="ln" x1="64" y1="56" x2="64" y2="72" marker-end="url(#a18f1)"/>
<rect class="c3" x="40" y="74" width="48" height="44" rx="10"/><text class="w lg" x="64" y="102" text-anchor="middle">2</text>
<rect class="bx" x="100" y="74" width="540" height="44" rx="10"/><text x="115" y="102"><tspan class="b">Function</tspan> inside &lt;script&gt; in the &lt;head&gt;</text>
<line class="ln" x1="64" y1="118" x2="64" y2="134" marker-end="url(#a18f1)"/>
<rect class="c3" x="40" y="136" width="48" height="44" rx="10"/><text class="w lg" x="64" y="164" text-anchor="middle">3</text>
<rect class="bx" x="100" y="136" width="540" height="44" rx="10"/><text x="115" y="164"><tspan class="b">Read and convert</tspan>: a = parseInt(form1.t1.value);</text>
<line class="ln" x1="64" y1="180" x2="64" y2="196" marker-end="url(#a18f1)"/>
<rect class="c3" x="40" y="198" width="48" height="44" rx="10"/><text class="w lg" x="64" y="226" text-anchor="middle">4</text>
<rect class="bx" x="100" y="198" width="540" height="44" rx="10"/><text x="115" y="226"><tspan class="b">Process</tspan> with if...else, switch or a loop</text>
<line class="ln" x1="64" y1="242" x2="64" y2="258" marker-end="url(#a18f1)"/>
<rect class="c3" x="40" y="260" width="48" height="44" rx="10"/><text class="w lg" x="64" y="288" text-anchor="middle">5</text>
<rect class="bx" x="100" y="260" width="540" height="44" rx="10"/><text x="115" y="288"><tspan class="b">Show</tspan> the answer with alert() or innerHTML</text>
</svg>`
      },
      {
        cap: `Chapter 3 mind map: six topic groups to revise before the test.`,
        svg: `<svg viewBox="0 0 680 340" role="img" aria-label="Mind map with Chapter 3 Advanced JavaScript in the centre and six branches: features and client versus server; switch and loops; objects and DOM; window and events; String and Math; Date, Number and Array.">
<line class="ln" x1="223" y1="55" x2="270" y2="145"/><line class="ln" x1="223" y1="170" x2="245" y2="170"/><line class="ln" x1="223" y1="285" x2="270" y2="195"/>
<line class="ln" x1="457" y1="55" x2="410" y2="145"/><line class="ln" x1="457" y1="170" x2="435" y2="170"/><line class="ln" x1="457" y1="285" x2="410" y2="195"/>
<ellipse class="c3" cx="340" cy="170" rx="95" ry="44"/>
<text class="w lg" x="340" y="164" text-anchor="middle">Chapter 3</text><text class="w" x="340" y="188" text-anchor="middle">Advanced JavaScript</text>
<rect class="bx" x="8" y="20" width="215" height="70" rx="10"/><text class="b" x="115" y="48" text-anchor="middle">Features, scripting</text><text x="115" y="74" text-anchor="middle">client vs server</text>
<rect class="bx" x="8" y="135" width="215" height="70" rx="10"/><text class="b" x="115" y="163" text-anchor="middle">switch and loops</text><text x="115" y="189" text-anchor="middle">break, continue</text>
<rect class="bx" x="8" y="250" width="215" height="70" rx="10"/><text class="b" x="115" y="278" text-anchor="middle">Objects and DOM</text><text x="115" y="304" text-anchor="middle">getElementById</text>
<rect class="bx" x="457" y="20" width="215" height="70" rx="10"/><text class="b" x="565" y="48" text-anchor="middle">window, events</text><text x="565" y="74" text-anchor="middle">onblur, onchange</text>
<rect class="bx" x="457" y="135" width="215" height="70" rx="10"/><text class="b" x="565" y="163" text-anchor="middle">String and Math</text><text x="565" y="189" text-anchor="middle">substr, ceil, floor</text>
<rect class="bx" x="457" y="250" width="215" height="70" rx="10"/><text class="b" x="565" y="278" text-anchor="middle">Date, Number, Array</text><text x="565" y="304" text-anchor="middle">getMonth 0 to 11</text>
</svg>`
      }
    ],
    scen: [
      {
        t: `What is the output? (forgetting parseInt)`,
        q: `The user types 17 and 5 in the calculator, but the programmer forgot parseInt:
<pre class="code"><code>var a = form1.t1.value;
var b = form1.t2.value;
alert(a + b);</code></pre>`,
        a: `Output: <b>175</b>. Text box values are strings, and + joins strings. With <code>parseInt</code> on both, the answer is 22. (Note: <code>a * b</code> would still give 85, because * converts text to numbers. Only + causes this problem.)`
      },
      {
        t: `What is the output? (factorial started at 0)`,
        q: `<pre class="code"><code>var f = 0, i;
for(i = 1; i &lt;= 5; i++)
  f = f * i;
alert(f);</code></pre>`,
        a: `Output: <b>0</b>. 0 multiplied by anything is 0. For a product, start at <b>f = 1</b>; for a sum, start at 0.`
      },
      {
        t: `Is 1 a prime number?`,
        q: `In the book's prime program, a student enters 1 and the program says "Number is prime". Why?`,
        a: `For a = 1 the loop <code>for(i = 2; i &lt; a; i++)</code> never runs (2 &lt; 1 is false), so ans stays 1. That is why the book asks for a number <b>greater than one</b>. To handle it, add <code>if(a &lt;= 1) ans = 0;</code> before the result check.`
      },
      {
        t: `Choosing the right structure`,
        q: `For each task, say which structure fits: (a) grade from average marks, (b) day name from 1–7, (c) print 100 to 150, (d) keep showing a menu until the user chooses Exit.`,
        a: `(a) <b>if...else ladder</b> (ranges). (b) <b>switch</b> (fixed values). (c) <b>for</b> loop (known number of times). (d) <b>do...while</b> (the menu must appear at least once).`
      },
      {
        t: `What is the output? (reverse loop)`,
        q: `<pre class="code"><code>var s = "IT", r = "", i;
for(i = s.length - 1; i &gt;= 0; i--)
  r = r + s.charAt(i);
document.write(r + " " + s.length);</code></pre>`,
        a: `Output: <b>TI 2</b>. The loop starts at the last index 1 ("T"), then index 0 ("I"). The string length is 2.`
      }
    ],
    mist: [
      `Reading text boxes without parseInt/parseFloat → "2" + "3" becomes "23".`,
      `Starting a factorial at 0 or a sum at 1 → product starts at 1, sum starts at 0.`,
      `Reverse loop written as <code>for(i = str.length; i &gt;= 0; i--)</code> → start at <code>str.length - 1</code>; index length does not exist.`,
      `Writing <code>new Date(2019, 2, 4)</code> for 4 February → month 2 is March. Subtract 1 from the human month.`,
      `Checking grades from the lowest range first with only <code>&gt;=</code> → check from the highest grade down (or give both limits).`
    ],
    qa: [
      {
        q: `Write an event driven JavaScript program to display addition, multiplication, division and remainder of two numbers accepted from the user. (Exercise Q7(1))`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Arithmetic of two numbers&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function calculate()
{
  var a = parseInt(form1.t1.value);
  var b = parseInt(form1.t2.value);
  var ans = "Addition = " + (a + b) + "&lt;br&gt;";
  ans = ans + "Multiplication = " + (a * b) + "&lt;br&gt;";
  ans = ans + "Division = " + (a / b) + "&lt;br&gt;";
  ans = ans + "Remainder = " + (a % b);
  document.getElementById("res").innerHTML = ans;
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  First number: &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  Second number: &lt;input type="text" name="t2"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Calculate" onclick="calculate()"&gt;
&lt;/form&gt;
&lt;p id="res"&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`
      },
      {
        q: `Write a JavaScript program to find and display the factorial of a given number. (Exercise Q7(3))`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Factorial&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function factorial()
{
  var n, i, f = 1;
  n = parseInt(form1.t1.value);
  for(i = 1; i &lt;= n; i++)
  {
    f = f * i;
  }
  alert("Factorial of " + n + " is " + f);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a number: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Find factorial" onclick="factorial()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`
      },
      {
        q: `Write a JavaScript program to accept a string, reverse it and check whether it is a palindrome. (SOP 4)`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Reverse and palindrome&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function check()
{
  var str, rev = "", i;
  str = form1.t1.value;
  for(i = str.length - 1; i &gt;= 0; i--)
  {
    rev = rev + str.charAt(i);
  }
  if(str.toLowerCase() == rev.toLowerCase())
    alert("Reverse is " + rev + ". It is a palindrome.");
  else
    alert("Reverse is " + rev + ". It is not a palindrome.");
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter a string: &lt;input type="text" name="t1"&gt;
  &lt;input type="button" value="Check" onclick="check()"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`
      },
      {
        q: `Write a JavaScript program to convert temperature to and from Celsius and Fahrenheit. (SOP 5)`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Temperature converter&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function toFahrenheit()
{
  var c = parseFloat(form1.t1.value);
  var f = c * 9 / 5 + 32;
  document.getElementById("res").innerHTML = c + " Celsius = " + f + " Fahrenheit";
}
function toCelsius()
{
  var f = parseFloat(form1.t1.value);
  var c = (f - 32) * 5 / 9;
  document.getElementById("res").innerHTML = f + " Fahrenheit = " + c + " Celsius";
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  Enter temperature: &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Celsius to Fahrenheit" onclick="toFahrenheit()"&gt;
  &lt;input type="button" value="Fahrenheit to Celsius" onclick="toCelsius()"&gt;
&lt;/form&gt;
&lt;h3 id="res"&gt;&lt;/h3&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>Formula: f = c × 9/5 + 32 and c = (f − 32) × 5/9. 40 Celsius = 104 Fahrenheit.`
      },
      {
        q: `Trace the output: <code>var str = "JavaScript"; document.write(str.length + " " + str.charAt(4) + " " + str.indexOf("a") + " " + str.lastIndexOf("a") + " " + str.substr(4,6) + " " + str.indexOf("script"));</code>`,
        a: `Output: <b>10 S 1 3 Script -1</b>. Length is 10; index 4 is "S"; the first "a" is at 1 and the last at 3; substr(4,6) is "Script"; "script" with a small s is not found (case sensitive), so -1.`
      },
      {
        q: `Write a JavaScript function to get the difference between two dates in days. (SOP 7)`,
        a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Difference between two dates&lt;/title&gt;
&lt;script type="text/javascript"&gt;
function makeDate(s)
{
  var p = s.split("-");                    // "04-02-2019" becomes ["04","02","2019"]
  return new Date(p[2], p[1] - 1, p[0]);   // year, month (0 to 11), day
}
function date_diff_indays(s1, s2)
{
  var d1 = makeDate(s1);
  var d2 = makeDate(s2);
  var ms = d2.getTime() - d1.getTime();    // difference in milliseconds
  return Math.round(ms / (1000 * 60 * 60 * 24));
}
function show()
{
  var days = date_diff_indays(form1.t1.value, form1.t2.value);
  document.getElementById("res").innerHTML = "Difference = " + days + " days";
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="form1"&gt;
  First date (dd-mm-yyyy): &lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
  Second date (dd-mm-yyyy): &lt;input type="text" name="t2"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="button" value="Find difference" onclick="show()"&gt;
&lt;/form&gt;
&lt;h3 id="res"&gt;&lt;/h3&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>For 04-02-2019 and 11-04-2019 the output is 66 days.`
      }
    ]
  }
});
