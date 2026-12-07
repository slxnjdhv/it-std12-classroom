/* Detailed notes for days 19–25 (Chapter 5: Server-Side Scripting, PHP).
   Adds to window.NOTES. Plain script, no modules. */
window.NOTES = window.NOTES || {};
(function () {
  /* E(): escape text for HTML. C(): a code block with escaped PHP/HTML. */
  const E = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const C = s => '<pre class="code"><code>' + E(s.replace(/^\n/, '')) + '</code></pre>';
  /* Arrow marker; id must be unique on the whole site (aDAYfN). */
  const mk = id => '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>';

  /* Cells for the string-index picture (day 21, fig 2) */
  const strCells = (() => {
    const s = 'learn php daily';
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const x = 40 + 40 * i, hi = i >= 6 && i <= 8;
      out += '<rect x="' + x + '" y="50" width="40" height="44" class="' + (hi ? 'c5' : 'bx') + '"/>';
      out += s[i] === ' '
        ? '<text x="' + (x + 20) + '" y="77" text-anchor="middle" class="sm">sp</text>'
        : '<text x="' + (x + 20) + '" y="78" text-anchor="middle" class="mono b' + (hi ? ' w' : '') + '">' + s[i] + '</text>';
      out += '<text x="' + (x + 20) + '" y="116" text-anchor="middle" class="sm">' + i + '</text>';
    }
    return out;
  })();

  Object.assign(window.NOTES, {

/* ===================================================== DAY 19 */
19: {
notes: [
{h:'Server and server-side scripting (book definitions)', html:`
<p>A <b>server</b> is a computer that keeps data and programs in one central place (a <b>central repository</b>). Many <b>clients</b> (users' computers, phones) share them.</p>
<p>The software on the server that runs a scripting language is called the <b>web server</b> (for example Apache).</p>
<p><b>Server-side scripting</b>: the user's request is fulfilled by <b>running a script directly on the web server</b>. The script makes a <b>dynamic HTML page</b> (a page made fresh for that user at that moment). Only this HTML is sent to the client's browser.</p>
<ul>
<li>It is used to make <b>interactive websites</b> that work with <b>databases</b> or other data stored on the server.</li>
<li>Languages for server-side programming (book list): <b>1) PHP 2) Java and JSP 3) Python</b>.</li>
<li>PHP is mainly used to: <b>collect form data</b>, <b>generate dynamic page content</b>, and <b>send and receive cookies</b>.</li>
</ul>
<p><b>Three things are needed</b> to make PHP work: the <b>PHP parser</b> (the program that reads and runs PHP code), a <b>web server</b>, and a <b>web browser</b>. You run the web server with PHP installed, then open the page in a browser <b>through the server</b>.</p>
<div class="note"><b>PHP hides the code</b>The browser only receives the output (HTML). If the user does View Source, they never see the PHP code. This keeps passwords, database names and logic safe.</div>`},
{h:'Client-side vs server-side scripting', html:`
<p>You studied client-side scripting (JavaScript) in Chapter 3. Compare it with server-side scripting (PHP):</p>
<div class="tbl"><table>
<tr><th>Point</th><th>Client-side (e.g. JavaScript)</th><th>Server-side (e.g. PHP)</th></tr>
<tr><td>Where it runs</td><td>In the user's <b>browser</b></td><td>On the <b>web server</b></td></tr>
<tr><td>Code visible?</td><td>Yes, View Source shows it</td><td>No, only the HTML output is sent</td></tr>
<tr><td>Database access</td><td>Cannot reach the server database directly</td><td>Can read and write the database</td></tr>
<tr><td>Typical use</td><td>Quick checks on a form, animations, events</td><td>Login, saving form data, results, dynamic pages</td></tr>
<tr><td>Needs a server?</td><td>No, open the .html file directly</td><td>Yes, a web server with PHP</td></tr>
</table></div>
<p>Real websites use <b>both</b>: JavaScript checks that the mobile number has 10 digits, then PHP saves it in the database.</p>`},
{h:'What is PHP? (5.1)', html:`
<p><b>PHP = Hypertext Preprocessor.</b> It is a widely used, <b>open source</b>, <b>general-purpose scripting language</b>, especially suited for web development, and it can be <b>embedded into HTML</b> (written inside an HTML page).</p>
<ul>
<li>Runs on many platforms: <b>Linux, Unix, Mac OS X, Windows</b>.</li>
<li>Works with almost all servers used today, e.g. <b>XAMPP, Apache, NGINX, lighttpd</b>. (The book spells it "XAMMP"; the correct name is <b>XAMPP</b>.)</li>
<li>Supports a <b>wide range of databases</b> (PostgreSQL, MySQL, MariaDB...).</li>
<li><b>Free</b>: download from the official site <b>www.php.net</b>.</li>
<li><b>Easy to learn</b> and runs efficiently on the server side.</li>
</ul>
<div class="note"><b>Word meanings</b><b>Scripting language</b>: a language whose programs (scripts) are run line by line by another program, without making a separate .exe file. <b>Open source</b>: the source code is free to use, see and change. <b>Preprocessor</b>: it processes the page before it is sent to the browser.</div>`},
{h:'Features of PHP (5.3): 9 points', html:`
<div class="tbl"><table>
<tr><th>Feature</th><th>Meaning in simple words</th></tr>
<tr><td><b>Simple</b></td><td>Very simple and easy to use compared to other scripting languages.</td></tr>
<tr><td><b>Interpreted</b></td><td>No need for compilation. The PHP parser runs the code directly.</td></tr>
<tr><td><b>Faster</b></td><td>Faster than other scripting languages such as JSP and ASP.</td></tr>
<tr><td><b>Open source</b></td><td>You need not pay. Download and use it freely.</td></tr>
<tr><td><b>Platform independent</b></td><td>The same code runs on Linux, Unix, Mac OS X and Windows.</td></tr>
<tr><td><b>Case sensitive</b></td><td><b>Variable names</b> are case sensitive. Keywords (if, else, while, echo), classes, functions and user-defined functions are <b>not</b>.</td></tr>
<tr><td><b>Error reporting</b></td><td>Has predefined error reporting constants to give a warning or error notice.</td></tr>
<tr><td><b>Real-time access monitoring</b></td><td>Keeps an access log: a summary of recent accesses by the user.</td></tr>
<tr><td><b>Loosely typed</b></td><td>No need to declare the data type of a variable. The type is decided at run time from the value. You can even add a string to an integer without an error: <code>"5" + 10</code> gives 15.</td></tr>
</table></div>
<div class="note exam"><b>Exam point</b>"Explain any two features of PHP" (Q6-1) is a common 2-mark question. Write the name of the feature in bold and one line of meaning, as in the table.</div>`},
{h:'First program and PHP syntax (5.4)', html:`
<p>A PHP file normally contains <b>HTML tags and some PHP code</b>. PHP code is written between the special start and end tags <code>&lt;?php</code> and <code>?&gt;</code>. These let you move in and out of "PHP mode". A PHP script can be placed <b>anywhere</b> in the HTML document. All PHP files have the extension <b>.php</b>. <code>echo</code> displays text on the web page.</p>
${C(`
<!DOCTYPE html>
<html>
<body>
<h1>My First PHP Page</h1>
<?php
echo "Hello World!";
?>
</body>
</html>`)}
<p><b>Output:</b> a big heading "My First PHP Page" and below it "Hello World!".</p>
<ul>
<li>Every PHP statement ends with a <b>semicolon ;</b></li>
<li>HTML can be put inside the echo string: <code>echo "Hello World!&lt;br&gt;";</code> The browser reads <code>&lt;br&gt;</code> as a line break.</li>
<li>Case sensitivity (Program 5.2): <code>ECHO</code>, <code>echo</code> and <code>EcHO</code> all work, because keywords are not case sensitive. But <code>$age</code> and <code>$AGE</code> are two different variables.</li>
</ul>`},
{h:'How to execute a PHP program (XAMPP and LAMP)', html:`
<ol>
<li>Type the program in a text editor (Notepad, gedit, VS Code) and save it as <b>first.php</b>.</li>
<li>Create a folder with your name in the server's <b>root directory</b>: <code>C:/xampp/htdocs</code> on Windows, <code>/var/www/html</code> on Linux. Example folder: <b>balbharati</b>.</li>
<li>Save first.php inside that folder.</li>
<li>Start <b>Apache</b> (XAMPP Control Panel → Start). Open the browser and type <b>http://localhost/balbharati/</b>, then click first.php (or type the full path).</li>
</ol>
<p><b>XAMPP on Windows</b>: download from apachefriends.org and install. Test it with mydemo.php containing <code>echo "Hurray !!! First PHP Program is working";</code> saved in <code>C:\\XAMPP\\htdocs\\</code>, then open http://localhost/mydemo.php.</p>
<p><b>LAMP on Ubuntu</b> (Linux + Apache + MySQL/database + PHP, all open source), from the book's "for information" page:</p>
${C(`
$ sudo apt update
$ sudo apt install apache2                  # Step 1: Apache web server
$ sudo apt install php-pgsql                # Step 2: PHP to PostgreSQL connector
$ sudo apt install php libapache2-mod-php   # Step 3: PHP
$ sudo systemctl restart apache2            # restart Apache`)}
<p>Then save mydemo.php in <code>/var/www/html/</code> and open <b>http://localhost/mydemo.php</b> (or http://your_server_ip/mydemo.php, where your_server_ip is the server's IP address in digits).</p>
<div class="note"><b>Popular PHP frameworks (Do you know?)</b><b>Laravel</b>: builds robust web applications with <b>MVC</b> (Model-View-Controller) support; makes caching, security and authentication simple. <b>Symfony</b>: fast app development with <b>reusable components</b>, e.g. form management.</div>`}
],
figs: [
{cap:'The request–response cycle: PHP runs on the server, the browser receives only HTML.', svg:`<svg viewBox="0 0 680 300" role="img" aria-label="Browser sends a request to the Apache web server, the server hands the php file to the PHP parser, the parser returns HTML, and only HTML goes back to the browser">${mk('a19f1')}
<text x="340" y="34" text-anchor="middle" class="lg">Opening http://localhost/first.php</text>
<rect x="20" y="95" width="160" height="90" rx="10" class="bx"/>
<text x="100" y="135" text-anchor="middle" class="b">Browser</text>
<text x="100" y="160" text-anchor="middle" class="sm">(client)</text>
<rect x="260" y="95" width="160" height="90" rx="10" class="c5"/>
<text x="340" y="135" text-anchor="middle" class="b w">Web server</text>
<text x="340" y="160" text-anchor="middle" class="sm w">Apache</text>
<rect x="500" y="95" width="160" height="90" rx="10" class="c5"/>
<text x="580" y="135" text-anchor="middle" class="b w">PHP parser</text>
<text x="580" y="160" text-anchor="middle" class="sm w">runs the code</text>
<line x1="182" y1="120" x2="256" y2="120" class="ln" marker-end="url(#a19f1)"/>
<text x="220" y="110" text-anchor="middle" class="sm">1 request</text>
<line x1="422" y1="120" x2="496" y2="120" class="ln" marker-end="url(#a19f1)"/>
<text x="460" y="110" text-anchor="middle" class="sm">2 .php file</text>
<line x1="498" y1="162" x2="424" y2="162" class="ln" marker-end="url(#a19f1)"/>
<text x="460" y="208" text-anchor="middle" class="sm">3 HTML output</text>
<line x1="258" y1="162" x2="184" y2="162" class="ln" marker-end="url(#a19f1)"/>
<text x="220" y="208" text-anchor="middle" class="sm">4 HTML only</text>
<rect x="20" y="228" width="640" height="52" rx="10" class="hl"/>
<text x="340" y="260" text-anchor="middle">View Source in the browser never shows the PHP code.</text>
</svg>`},
{cap:'Client-side and server-side scripting compared.', svg:`<svg viewBox="0 0 680 330" role="img" aria-label="Two columns comparing client-side JavaScript which runs in the browser with server-side PHP which runs on the web server">
<rect x="20" y="20" width="310" height="50" rx="10" class="c3"/>
<text x="175" y="52" text-anchor="middle" class="lg w">Client-side (JavaScript)</text>
<rect x="350" y="20" width="310" height="50" rx="10" class="c5"/>
<text x="505" y="52" text-anchor="middle" class="lg w">Server-side (PHP)</text>
<rect x="20" y="80" width="310" height="190" rx="10" class="bx"/>
<rect x="350" y="80" width="310" height="190" rx="10" class="bx"/>
<text x="40" y="115">Runs in the browser</text>
<text x="40" y="155">Code visible (View Source)</text>
<text x="40" y="195">Quick form checks</text>
<text x="40" y="235">No direct database access</text>
<text x="370" y="115">Runs on the web server</text>
<text x="370" y="155">Code hidden from the user</text>
<text x="370" y="195">Builds pages from data</text>
<text x="370" y="235">Reads and writes the database</text>
<text x="340" y="305" text-anchor="middle" class="b">Real websites use both together.</text>
</svg>`},
{cap:'Where to save the file and what to type in the browser: the server root becomes http://localhost.', svg:`<svg viewBox="0 0 680 270" role="img" aria-label="The Windows folder C colon xampp htdocs and the Linux folder var www html both map to http localhost in the browser">${mk('a19f3')}
<text x="20" y="57" class="b">Windows</text>
<rect x="120" y="30" width="190" height="44" rx="10" class="c5"/>
<text x="215" y="58" text-anchor="middle" class="mono w">C:/xampp/htdocs</text>
<text x="320" y="58" class="mono">/balbharati/first.php</text>
<text x="20" y="127" class="b">Linux</text>
<rect x="120" y="100" width="190" height="44" rx="10" class="c5"/>
<text x="215" y="128" text-anchor="middle" class="mono w">/var/www/html</text>
<text x="320" y="128" class="mono">/balbharati/first.php</text>
<line x1="215" y1="146" x2="215" y2="204" class="ln" marker-end="url(#a19f3)"/>
<text x="232" y="181" class="sm">server root = localhost</text>
<text x="20" y="237" class="b">Browser</text>
<rect x="120" y="210" width="190" height="44" rx="10" class="hl"/>
<text x="215" y="238" text-anchor="middle" class="mono">http://localhost</text>
<text x="320" y="238" class="mono">/balbharati/first.php</text>
</svg>`}
],
scen: [
{t:'Board result website', q:`The Maharashtra board wants a page where a student types a seat number and sees only their own marks. Should this be done with JavaScript alone or with PHP? Why?`, a:`With <b>PHP (server-side)</b>. The marks of lakhs of students are in a <b>database on the server</b>. PHP runs on the server, finds the one matching row and sends back only that student's marks as HTML. If it were done in JavaScript alone, all the marks would have to be sent to every browser, and anyone could read them with View Source.`},
{t:'What does View Source show?', q:`Riya saves this as hello.php, runs it on localhost, then right-clicks → View Page Source. What does she see?
${C(`
<p>Today:
<?php echo "Maths test"; ?>
</p>`)}`, a:`She sees only <code>&lt;p&gt;Today:</code> then <code>Maths test</code> then <code>&lt;/p&gt;</code> (the exact line breaks may differ). The <code>&lt;?php ... ?&gt;</code> part is <b>gone</b>, because the server ran it and replaced it with its output. That is why "PHP hides the code from the user".`},
{t:'What is the output? (case sensitivity)', q:`${C(`
<?php
ECHO "Hello World!<br>";
echo "Hello World!<br>";
EcHO "Hello World!<br>";
?>`)}`, a:`<pre class="code"><code>Hello World!
Hello World!
Hello World!</code></pre>No error. <b>echo is a keyword, and keywords are not case sensitive</b> in PHP. The <code>&lt;br&gt;</code> inside the string puts each line on a new line.`},
{t:'Double-clicking the .php file', q:`Aman double-clicks first.php in File Explorer. The browser shows the raw code (or offers to download it) instead of "Hello World!". What went wrong?`, a:`He opened it as <code>file:///C:/xampp/htdocs/...</code>, so <b>no web server and no PHP parser</b> touched the file. PHP needs all three: parser, web server and browser. Start Apache in XAMPP and open it through the server: <b>http://localhost/foldername/first.php</b>.`},
{t:'Choosing a language for a school', q:`A school has some Windows and some Linux computers and no budget for software. The IT teacher wants one server language for the school website. Which two features of PHP make it a good choice?`, a:`<b>Open source</b>: it is free, so no licence cost. <b>Platform independent</b>: the same PHP code runs on Windows, Linux, Unix and Mac OS X. (It is also simple and supports many databases.)`}
],
mist: [
'Opening a .php file by double-clicking it → always open it through the server: http://localhost/folder/file.php, with Apache started.',
'Saving the file as first.php.txt (Notepad adds .txt) → choose "All files" in the Save dialog and type the name first.php.',
'Saving the file on the Desktop → it must be inside C:/xampp/htdocs (Windows) or /var/www/html (Linux), or the server cannot find it.',
'Writing "PHP is fully case sensitive" → only variable names are case sensitive; keywords, function names and class names are not.',
'Forgetting the semicolon after echo "..." → every PHP statement ends with ; (a missing one gives a "syntax error, unexpected ..." message).'
],
qa: [
{q:'What is server-side scripting? (Q6-3, 2 marks)', a:`Server-side scripting means running a script <b>directly on the web server</b> to fulfil the user's request. The script generates a <b>dynamic HTML page</b>, and only this HTML is sent to the client's browser. It is used for interactive websites that work with databases on the server, to collect form data, generate dynamic content and send/receive cookies. Examples of languages: PHP, Java and JSP, Python.`},
{q:'Explain any two features of PHP. (Q6-1)', a:`<b>1. Interpreted:</b> PHP is an interpreted language, so there is no need for compilation; the parser runs the code directly.<br><b>2. Loosely typed:</b> a variable can be used without declaring its data type; the type is decided at run time from the value.<br>(Others: simple, faster than JSP/ASP, open source, platform independent, case sensitive for variables, error reporting, real-time access monitoring.)`},
{q:'Differentiate between client-side and server-side scripting.', a:`<div class="tbl"><table><tr><th>Client-side</th><th>Server-side</th></tr><tr><td>Runs in the browser</td><td>Runs on the web server</td></tr><tr><td>Code can be seen by the user</td><td>Code is hidden; only HTML is sent</td></tr><tr><td>Cannot directly use the server database</td><td>Works with databases on the server</td></tr><tr><td>e.g. JavaScript</td><td>e.g. PHP, JSP, Python</td></tr></table></div>`},
{q:'Write the steps to execute a PHP program on Windows.', a:`<ol><li>Install XAMPP and start Apache from the XAMPP Control Panel.</li><li>Type the program in a text editor and save it with the .php extension, e.g. first.php.</li><li>Save it in a folder inside <b>C:/xampp/htdocs</b>, e.g. C:/xampp/htdocs/balbharati.</li><li>Open a browser and type <b>http://localhost/balbharati/first.php</b>.</li></ol>`},
{q:'State True or False: (1) PHP is a platform dependent scripting language. (2) PHP cannot be embedded along with HTML tags.', a:`(1) <b>False</b>: PHP is platform independent. (2) <b>False</b>: PHP is embedded in HTML using &lt;?php and ?&gt;.`},
{q:'Write a PHP program to display "Welcome to PHP" as a heading on a web page.', a:`${C(`
<!DOCTYPE html>
<html>
<body>
<?php
echo "<h1>Welcome to PHP</h1>";
?>
</body>
</html>`)}Save it as welcome.php in htdocs and open it through localhost.`}
]
},

/* ===================================================== DAY 20 */
20: {
notes: [
{h:'Variables and the rules to declare them', html:`
<p>A <b>variable</b> is a symbol or name that stands for a value. It stores numbers, characters, strings or memory addresses so they can be used in any part of the program. Think of it as a labelled box.</p>
<p><b>Rules for declaring a PHP variable (Q6-2):</b></p>
<ol>
<li>A variable starts with the <b>$</b> sign, followed by the name: <code>$marks</code></li>
<li>The name must start with a <b>letter or the underscore</b> ( _ ).</li>
<li>The name <b>cannot start with a number</b>.</li>
<li>The name can contain only <b>alpha-numeric characters and underscores</b> (A-z, 0-9 and _ ).</li>
<li>Variable names are <b>case sensitive</b>: <code>$age</code> and <code>$AGE</code> are two different variables.</li>
</ol>
<div class="tbl"><table><tr><th>Name</th><th>Valid?</th><th>Reason</th></tr>
<tr><td><code>$total_marks</code></td><td>Yes</td><td>letters and underscore</td></tr>
<tr><td><code>$_city</code></td><td>Yes</td><td>may start with _</td></tr>
<tr><td><code>$std12</code></td><td>Yes</td><td>digits allowed after the first letter</td></tr>
<tr><td><code>$12std</code></td><td>No</td><td>starts with a number</td></tr>
<tr><td><code>$roll-no</code></td><td>No</td><td>hyphen not allowed</td></tr>
<tr><td><code>marks</code></td><td>No</td><td>no $ sign</td></tr></table></div>
<p>There is no "declare" keyword. A variable is created the moment you assign a value: <code>$city = "Mumbai";</code> (PHP is <b>loosely typed</b>).</p>
<div class="note"><b>Variables inside quotes</b>Inside <b>double quotes</b> PHP puts the value: <code>echo "City: $city";</code> prints <code>City: Mumbai</code>. Inside <b>single quotes</b> it does not: <code>echo 'City: $city';</code> prints <code>City: $city</code>.</div>`},
{h:'Scope: local and global', html:`
<p><b>Scope</b> means the part of the program where a variable can be used. PHP has three scopes: <b>local, global, static</b>.</p>
<ul>
<li><b>Global scope</b>: a variable declared <b>outside</b> a function. It can be used only outside functions.</li>
<li><b>Local scope</b>: a variable declared <b>inside</b> a function. It can be used only inside that function. When the function finishes, its local variables are <b>deleted</b>.</li>
<li>To use a global variable inside a function, write the keyword <b>global</b> before it, inside the function.</li>
</ul>
${C(`
<?php
$a = 20;          // global
$c = 15;          // global
function myFunction() {
  $b = 10;        // local
  global $c;      // now $c can be used here
  echo "<p>value of 'a' inside function is : $a </p>";
  echo "<p>value of 'b' inside function is : $b </p>";
  echo "<p>value of 'c' inside function is : $c </p>";
}
myFunction();
echo "<p>value of 'a' outside function is : $a </p>";
echo "<p>value of 'b' outside function is : $b </p>";
?>`)}
<p><b>Output (Program 5.3):</b></p>
<pre class="code"><code>value of 'a' inside function is :
value of 'b' inside function is : 10
value of 'c' inside function is : 15
value of 'a' outside function is : 20
value of 'b' outside function is :</code></pre>
<p>Line 1 is empty because $a is global and not visible inside. Line 5 is empty because $b was local and is deleted. (PHP 8 also prints a "Warning: Undefined variable" message for these two, if warnings are switched on.)</p>
<div class="note"><b>$GLOBALS</b>PHP also stores every global variable in an array called <b>$GLOBALS[index]</b>, where the index is the variable's name. Inside a function, <code>echo $GLOBALS['a'];</code> prints 20 even without the global keyword.</div>`},
{h:'Static scope', html:`
<p>Normally, when a function finishes, all its variables are deleted. If we want a local variable <b>not to be deleted</b>, so that it <b>remembers its value between calls</b>, we use the keyword <b>static</b>.</p>
${C(`
<?php
function myCount() {
  static $c = 0;   // Static keyword
  echo $c;
  $c++;
}
echo "Output of myCount() with use of 'static' keyword : <br>";
myCount();
echo "<br>";
myCount();
echo "<br>";
myCount();
?>`)}
<p><b>Output (Program 5.4):</b></p>
<pre class="code"><code>Output of myCount() with use of 'static' keyword :
0
1
2</code></pre>
<p><code>static $c = 0;</code> runs only the <b>first time</b>. After that, $c keeps its last value. Without static the output would be 0, 0, 0, because $c would start again at 0 on every call.</p>
<p>Real-life: a page-visit counter, a token number at a bank counter that keeps increasing.</p>`},
{h:'Data types (6) and var_dump()', html:`
<p>Variables can store different types of data. PHP supports <b>six</b> data types (Q6-4):</p>
<div class="tbl"><table><tr><th>Data type</th><th>Meaning</th><th>Example</th><th>var_dump() shows</th></tr>
<tr><td><b>String</b></td><td>text in quotes</td><td><code>$x = "Hello World !";</code></td><td><code>string(13) "Hello World !"</code></td></tr>
<tr><td><b>Integer</b></td><td>whole number, no decimal point</td><td><code>$x = 25;</code></td><td><code>int(25)</code></td></tr>
<tr><td><b>Float</b></td><td>number with a decimal point (also called double)</td><td><code>$x = 3.14;</code></td><td><code>float(3.14)</code></td></tr>
<tr><td><b>Boolean</b></td><td>only true or false</td><td><code>$x = true;</code></td><td><code>bool(true)</code></td></tr>
<tr><td><b>Array</b></td><td>many values in one variable</td><td><code>$x = array(10, 20);</code></td><td><code>array(2) { [0]=&gt; int(10) [1]=&gt; int(20) }</code></td></tr>
<tr><td><b>NULL</b></td><td>no value</td><td><code>$x = null;</code></td><td><code>NULL</code></td></tr></table></div>
<p><b>var_dump()</b> shows the <b>data type and value</b> of a variable. It gives the <b>length</b> for strings, the actual number for integers and true/false for booleans.</p>
<p><b>Program 5.5</b> stores <code>"Hello World !"</code>, then <code>"1234"</code>. Output:</p>
<pre class="code"><code>-- String --
string(13) "Hello World !"
-- Decimal --
string(4) "1234"</code></pre>
<div class="note"><b>Careful</b>The book labels the second part "Decimal", but <code>"1234"</code> is in quotes, so it is a <b>string of length 4</b>. Without quotes, <code>$x = 1234;</code> gives <code>int(1234)</code>.</div>`},
{h:'Comments in PHP (5.4.5)', html:`
<p><b>Comments</b> are lines in the code that are <b>not shown in the output</b> and are <b>ignored during execution</b>. They explain the code to humans.</p>
<ul>
<li>Single-line comment: <code>//</code> or <code>#</code> before the text.</li>
<li>Multi-line comment: start with <code>/*</code> and end with <code>*/</code>.</li>
</ul>
${C(`
<?php
// single-line comment
# also a single-line comment
/* this comment
   covers many lines */
echo "Comments are ignored";
?>`)}
<p><code>&lt;!-- --&gt;</code> is an <b>HTML</b> comment, not a PHP comment. <code>$</code> is not a comment at all.</p>`},
{h:'Operators (same as JavaScript, plus the dot)', html:`
<p>The book notes that <b>PHP operators are similar to JavaScript operators</b>. The big difference: PHP joins strings with a <b>dot ( . )</b>, not with +.</p>
<div class="tbl"><table><tr><th>Type</th><th>Operators</th><th>Example → result</th></tr>
<tr><td>Arithmetic</td><td><code>+ - * / % **</code></td><td><code>10 % 3</code> → 1, <code>2 ** 3</code> → 8, <code>10 / 4</code> → 2.5</td></tr>
<tr><td>Assignment</td><td><code>= += -= *= /= .=</code></td><td><code>$x += 5;</code> means $x = $x + 5</td></tr>
<tr><td>Comparison</td><td><code>== === != !== &lt; &gt; &lt;= &gt;=</code></td><td><code>5 == "5"</code> → true, <code>5 === "5"</code> → false (type differs)</td></tr>
<tr><td>Increment/decrement</td><td><code>++ --</code></td><td><code>$i++</code></td></tr>
<tr><td>Logical</td><td><code>&amp;&amp; || !</code> (also <code>and or xor</code>)</td><td><code>$age &gt;= 18 &amp;&amp; $age &lt;= 60</code></td></tr>
<tr><td>String</td><td><code>.</code> and <code>.=</code></td><td><code>"Std " . "XII"</code> → Std XII</td></tr></table></div>
<div class="note"><b>Loosely typed in action</b><code>"5" + "10"</code> gives <b>15</b> (numbers added). <code>"5" . "10"</code> gives <b>510</b> (strings joined). Accepting values from the user at run time is done with an HTML form (Day 23).</div>`}
],
figs: [
{cap:'Scope: global variables live outside, local ones inside the function; "global $c" lets the function use $c.', svg:`<svg viewBox="0 0 680 320" role="img" aria-label="An outer global area holding a equals 20 and c equals 15, and an inner function box holding local b equals 10 and global c; a is not seen inside the function">
<rect x="20" y="20" width="640" height="280" rx="10" class="bx"/>
<text x="40" y="52" class="lg">Global area (outside functions)</text>
<text x="40" y="110" class="mono">$a = 20;</text>
<text x="40" y="140" class="mono">$c = 15;</text>
<text x="40" y="200" class="sm">outside: $a works (20)</text>
<text x="40" y="225" class="sm">outside: $b not found</text>
<rect x="280" y="76" width="360" height="204" rx="10" class="hl"/>
<text x="300" y="106" class="b">function myFunction()</text>
<text x="300" y="142" class="mono">$b = 10;   // local</text>
<text x="300" y="172" class="mono">global $c; // 15</text>
<text x="300" y="208" class="sm">$a is NOT seen here</text>
<text x="300" y="236" class="sm">$b is deleted when</text>
<text x="300" y="256" class="sm">the function ends</text>
</svg>`},
{cap:'A static variable keeps its value between calls; a normal local variable starts again every time.', svg:`<svg viewBox="0 0 680 260" role="img" aria-label="Three calls of myCount print 0, 1 and 2 because static c remembers its value; without static every call prints 0">${mk('a20f2')}
<rect x="20" y="30" width="190" height="104" rx="10" class="c5"/>
<text x="115" y="60" text-anchor="middle" class="b w">1st call</text>
<text x="115" y="92" text-anchor="middle" class="mono w">echo $c → 0</text>
<text x="115" y="120" text-anchor="middle" class="sm w">then $c = 1</text>
<rect x="245" y="30" width="190" height="104" rx="10" class="c5"/>
<text x="340" y="60" text-anchor="middle" class="b w">2nd call</text>
<text x="340" y="92" text-anchor="middle" class="mono w">echo $c → 1</text>
<text x="340" y="120" text-anchor="middle" class="sm w">then $c = 2</text>
<rect x="470" y="30" width="190" height="104" rx="10" class="c5"/>
<text x="565" y="60" text-anchor="middle" class="b w">3rd call</text>
<text x="565" y="92" text-anchor="middle" class="mono w">echo $c → 2</text>
<text x="565" y="120" text-anchor="middle" class="sm w">then $c = 3</text>
<line x1="212" y1="82" x2="242" y2="82" class="ln" marker-end="url(#a20f2)"/>
<line x1="437" y1="82" x2="467" y2="82" class="ln" marker-end="url(#a20f2)"/>
<rect x="20" y="170" width="310" height="60" rx="10" class="bx"/>
<circle cx="48" cy="200" r="10" class="ok"/>
<text x="70" y="205">with static: 0 1 2</text>
<rect x="350" y="170" width="310" height="60" rx="10" class="bx"/>
<circle cx="378" cy="200" r="10" class="bad"/>
<text x="400" y="205">without static: 0 0 0</text>
</svg>`}
],
scen: [
{t:'What is the output? (static vs normal)', q:`${C(`
<?php
function visit() {
  static $n = 0;
  $m = 0;
  $n++;
  $m++;
  echo "$n-$m ";
}
visit();
visit();
visit();
?>`)}`, a:`<code>1-1 2-1 3-1</code><br>$n is <b>static</b>, so it remembers: 1, 2, 3. $m is a normal <b>local</b> variable, so it is created again as 0 on every call and becomes 1 each time.`},
{t:'What is the output? (global keyword)', q:`${C(`
<?php
$school = "Ruia";
function show() {
  global $school;
  $school = "Xavier's";
}
show();
echo $school;
?>`)}`, a:`<code>Xavier's</code><br>Because of <code>global $school;</code> the function works on the <b>same</b> global variable, so the change is visible outside. Without the global line, the function would make a separate local $school and the output would be <code>Ruia</code>.`},
{t:'What is the output? (+ versus .)', q:`${C(`
<?php
$a = "5";
$b = "10";
echo $a + $b;
echo "<br>";
echo $a . $b;
echo "<br>";
echo 'Sum is $a';
?>`)}`, a:`<pre class="code"><code>15
510
Sum is $a</code></pre><b>+</b> adds as numbers (PHP is loosely typed, so the strings become numbers). <b>.</b> joins as text. In <b>single quotes</b> the variable is not replaced, so $a is printed as it is.`},
{t:'What is the output? (var_dump)', q:`${C(`
<?php
var_dump(10 / 2);
var_dump(10 / 4);
var_dump("Mumbai");
var_dump(5 == "5");
?>`)}`, a:`<pre class="code"><code>int(5)
float(2.5)
string(6) "Mumbai"
bool(true)</code></pre>10/2 divides exactly, so the result is an integer; 10/4 is not exact, so it is a float. "Mumbai" has 6 characters. <code>==</code> compares only the value, so 5 equals "5".`},
{t:'Naming variables for an admission form', q:`A programmer needs variables for student name, 12th marks, roll number and "is the fee paid?". Suggest valid names and the data type each will hold.`, a:`<code>$student_name</code> (String), <code>$marks12</code> (Integer or Float, e.g. 78.5), <code>$roll_no</code> (Integer), <code>$fee_paid</code> (Boolean: true/false). Names like <code>$12marks</code> or <code>$roll-no</code> are invalid: they start with a number or use a hyphen.`}
],
mist: [
'Writing marks = 80; without $ → every PHP variable starts with $: $marks = 80;',
'Thinking $Total and $total are the same → variable names are case sensitive; they are two different variables.',
'Using a global variable inside a function directly → write global $x; inside the function (or use $GLOBALS[\'x\']).',
'Joining strings with + ("Hello" + "Riya") → use the dot: "Hello " . "Riya". + tries to add them as numbers.',
'Writing &lt;!-- --&gt; for a PHP comment → PHP comments are //, # and /* */.'
],
qa: [
{q:'What are the rules to declare a variable in PHP? (Q6-2)', a:`<ol><li>A variable starts with the $ sign, followed by the name of the variable.</li><li>The name must start with a letter or the underscore character.</li><li>The name cannot start with a number.</li><li>The name can contain only alpha-numeric characters and underscores (A-z, 0-9 and _).</li><li>Variable names are case sensitive ($age and $AGE are different).</li></ol>`},
{q:'List the data types supported in PHP. (Q6-4)', a:`PHP supports six data types: <b>1) String 2) Integer 3) Float 4) Boolean 5) Array 6) NULL</b>. The function <b>var_dump()</b> displays the data type and value of a variable.`},
{q:'Explain the scope of variables in PHP with an example.', a:`Scope is the part of the program where a variable can be used. <b>Global</b>: declared outside a function, used outside; to use it inside, write <code>global $x;</code>. <b>Local</b>: declared inside a function, used only inside it, deleted when the function ends. <b>Static</b>: a local variable declared with <code>static</code>; it is not deleted and keeps its value between calls.${C(`
function myCount() {
  static $c = 0;
  echo $c;
  $c++;
}
myCount(); myCount(); myCount();   // prints 012`)}`},
{q:'MCQ (2 correct): The ____ and ____ are valid data types in PHP. a) Double b) Varchar c) Integer d) Array e) BigInt', a:`<b>c) Integer, d) Array.</b> Varchar and BigInt are SQL database types. "Double" is another name for float in some languages, but in the book's list of six the answer is Integer and Array.`},
{q:'MCQ (3 correct): The scope of a variable can be a) local b) global c) universal d) static e) final f) outside', a:`<b>a) local, b) global, d) static.</b>`},
{q:'Fill in the blank: A variable starts with ____ sign followed by the variable name. A variable declared ____ a function has global scope.', a:`<b>$</b> (dollar); <b>outside</b>.`}
]
},

/* ===================================================== DAY 21 */
21: {
notes: [
{h:'if and if-else statements', html:`
<p>A <b>control structure</b> decides which statements run and how many times. PHP's control structures work like JavaScript's.</p>
<p><b>1. if statement</b>: lets the programmer make a decision based on one or more conditions and run a piece of code only if the condition is true.</p>
${C(`
if (condition)
{
  block of statement;
}`)}
<p><b>2. if-else statement</b>: makes a decision between "this" or "that". If the condition is true, the first block runs; otherwise the else block runs.</p>
${C(`
<?php
$marks = 80;
if ($marks >= 60)
{ echo "you passed with first class"; }
else
{ echo "you can do better"; }
?>`)}
<p><b>Output (Program 5.6):</b> <code>you passed with first class</code></p>`},
{h:'else if ladder (used in the BMI program)', html:`
<p>When there are more than two choices, join conditions with <b>else if</b> (PHP also accepts the single word <b>elseif</b>). PHP checks from the top and runs the <b>first</b> block whose condition is true; the rest are skipped.</p>
${C(`
<?php
$m = 72;
if ($m >= 75)
  echo "Distinction";
else if ($m >= 60)
  echo "First class";
else if ($m >= 35)
  echo "Pass";
else
  echo "Fail";
?>`)}
<p><b>Output:</b> <code>First class</code>. 72 is not ≥ 75, but it is ≥ 60, so the second block runs and PHP stops checking.</p>
<div class="note"><b>Also in PHP</b>switch, while and do-while also exist and work just like in JavaScript. The book shows if, if-else, for and foreach, so practise those most.</div>`},
{h:'for loop', html:`
<p><b>Loops</b> run the same block of code again and again <b>as long as a condition is true</b>.</p>
${C(`
for (initialisation; condition; increment or decrement)
{
  statement;
}`)}
<ol><li><b>Initialisation</b> runs once: <code>$i = 1</code></li><li><b>Condition</b> is checked before every round: <code>$i &lt;= 5</code>. If false, the loop ends.</li><li>The <b>body</b> runs.</li><li><b>Increment</b>: <code>$i++</code>, then back to step 2.</li></ol>
${C(`
<?php
for ($i = 1; $i <= 5; $i++)
{
  echo "The number is " . $i . "<br>";
}
?>`)}
<p><b>Output:</b></p>
<pre class="code"><code>The number is 1
The number is 2
The number is 3
The number is 4
The number is 5</code></pre>
<div class="note"><b>Textbook note</b>Program 5.7 in the book has <code>echo "The number is".$i</code> with no space, but the printed output shows "The number is:1". The code as printed really gives <code>The number is1</code>. Put a space (or a colon) inside the quotes to get a neat output.</div>`},
{h:'foreach and the dot (concatenation)', html:`
<p><b>foreach</b> works <b>only on arrays</b>. It loops through each key/value pair (full details on Day 22).</p>
${C(`
foreach ($array as $value) {
  code to be executed;
}`)}
<p><b>The dot ( . )</b> is used for <b>concatenation</b> (joining strings). <code>"The number is " . $i . "&lt;br&gt;"</code> joins three pieces into one string. <code>.=</code> adds to the end of a string: <code>$s = "Std "; $s .= "XII";</code> makes "Std XII".</p>`},
{h:'String functions (5.5, Table 5.1)', html:`
<p>A <b>string</b> is a series of characters. A <b>function</b> is a block of statements that can be used repeatedly. PHP has many <b>built-in</b> functions you can call directly. Positions (index) in a string start at <b>0</b>.</p>
<div class="tbl"><table><tr><th>Function</th><th>What it does</th><th>Example → result</th></tr>
<tr><td><code>strlen()</code></td><td>Length (total number of characters, spaces included)</td><td><code>strlen("learn php daily")</code> → 15</td></tr>
<tr><td><code>str_word_count()</code></td><td>Counts the number of words</td><td><code>str_word_count("learn php daily")</code> → 3</td></tr>
<tr><td><code>strrev()</code></td><td>Reverses a string</td><td><code>strrev("Pune")</code> → enuP</td></tr>
<tr><td><code>strpos()</code></td><td>Position of the <b>first match</b>; returns <b>false</b> if not found</td><td><code>strpos("learn php daily", "php")</code> → 6</td></tr>
<tr><td><code>str_replace()</code></td><td>Replaces some characters with others: (find, replace, string)</td><td><code>str_replace("php", "PHP", "learn php")</code> → learn PHP</td></tr>
<tr><td><code>substr()</code></td><td>Returns a part of a string: (string, start, length)</td><td><code>substr("Balbharati", 0, 3)</code> → Bal</td></tr>
<tr><td><code>strtolower()</code></td><td>Converts to lowercase</td><td><code>strtolower("MUMBAI")</code> → mumbai</td></tr>
<tr><td><code>substr_count()</code></td><td>How many times a substring occurs</td><td><code>substr_count("banana", "an")</code> → 2</td></tr>
<tr><td><code>ucwords()</code></td><td>First character of <b>each word</b> to uppercase</td><td><code>ucwords("navi mumbai city")</code> → Navi Mumbai City</td></tr>
<tr><td><code>trim()</code></td><td>Removes whitespace (and other predefined characters) from <b>both sides</b></td><td><code>trim("  IT  ")</code> → "IT"</td></tr></table></div>
<p>Extra (not in the table but useful): <code>strtoupper()</code> converts to UPPERCASE.</p>`},
{h:'Program 5.8 worked out', html:`
${C(`
<?php
$str = "Textbooks produced by Balbharati are also published in pdf format. ";
echo "<br>String: " . $str;
echo "<br>String Length : " . strlen($str);
echo "<br>String Word Count : " . str_word_count($str);
echo "<br>Reverse String : " . strrev($str);
echo "<br>Return position of string search : " . strpos($str, "Balbharati");
echo "<br>Replace string : " . str_replace("Balbharati", "State Board", $str);
?>`)}
<p><b>Output:</b></p>
<pre class="code"><code>String: Textbooks produced by Balbharati are also published in pdf format.
String Length : 67
String Word Count : 10
Reverse String :  .tamrof fdp ni dehsilbup osla era itarahblaB yb decudorp skoobtxeT
Return position of string search : 22
Replace string : Textbooks produced by State Board are also published in pdf format.</code></pre>
<ul><li><b>67</b>: the string has a space after "format.", and spaces count.</li><li><b>10</b> words: the full stop is not a word.</li><li>The reversed string <b>starts with that space</b>.</li><li><b>22</b>: counting from 0, "Balbharati" starts at the 23rd character.</li></ul>`}
],
figs: [
{cap:'An else-if ladder: PHP runs the first true branch and skips the rest.', svg:`<svg viewBox="0 0 680 340" role="img" aria-label="Flowchart: marks 72; is it at least 75? no; is it at least 60? yes, so First class is printed">${mk('a21f1')}
<rect x="110" y="14" width="180" height="42" rx="10" class="bx"/>
<text x="200" y="41" text-anchor="middle" class="mono">$m = 72</text>
<line x1="200" y1="56" x2="200" y2="78" class="ln" marker-end="url(#a21f1)"/>
<polygon points="200,80 310,110 200,140 90,110" class="bx"/>
<text x="200" y="115" text-anchor="middle" class="mono">$m &gt;= 75 ?</text>
<line x1="310" y1="110" x2="416" y2="110" class="ln" marker-end="url(#a21f1)"/>
<text x="362" y="100" text-anchor="middle" class="sm">yes</text>
<rect x="420" y="88" width="220" height="44" rx="10" class="bx"/>
<text x="530" y="115" text-anchor="middle">Distinction</text>
<line x1="200" y1="140" x2="200" y2="178" class="ln" marker-end="url(#a21f1)"/>
<text x="212" y="164" class="sm">no</text>
<polygon points="200,180 310,210 200,240 90,210" class="bx"/>
<text x="200" y="215" text-anchor="middle" class="mono">$m &gt;= 60 ?</text>
<line x1="310" y1="210" x2="416" y2="210" class="ln" marker-end="url(#a21f1)"/>
<text x="362" y="200" text-anchor="middle" class="sm">yes</text>
<rect x="420" y="188" width="220" height="44" rx="10" class="c5"/>
<text x="530" y="215" text-anchor="middle" class="b w">First class (runs)</text>
<line x1="200" y1="240" x2="200" y2="278" class="ln" marker-end="url(#a21f1)"/>
<text x="212" y="264" class="sm">no</text>
<rect x="110" y="280" width="180" height="44" rx="10" class="bx"/>
<text x="200" y="307" text-anchor="middle">else: Pass / Fail</text>
<rect x="420" y="280" width="220" height="44" rx="10" class="hl"/>
<text x="530" y="307" text-anchor="middle">Output: First class</text>
</svg>`},
{cap:'Index positions in the string "learn php daily". Positions start at 0 and spaces count.', svg:`<svg viewBox="0 0 680 250" role="img" aria-label="The fifteen characters of learn php daily in boxes numbered 0 to 14, with php highlighted at positions 6 to 8">
<text x="40" y="32" class="mono">$s = "learn php daily";</text>
${strCells}
<text x="40" y="160" class="mono">strlen($s)        → 15</text>
<text x="40" y="190" class="mono">strpos($s, "php") → 6</text>
<text x="40" y="220" class="mono">substr($s, 6, 3)  → php</text>
</svg>`},
{cap:'How a for loop runs: start once, test, run the body, increase, test again.', svg:`<svg viewBox="0 0 680 300" role="img" aria-label="For loop cycle: i equals 1, check i less than or equal to 5, if true echo i then i plus plus and check again, if false the loop ends">${mk('a21f3')}
<rect x="20" y="122" width="150" height="56" rx="10" class="bx"/>
<text x="95" y="146" text-anchor="middle" class="sm">1 start once</text>
<text x="95" y="167" text-anchor="middle" class="mono">$i = 1</text>
<line x1="170" y1="150" x2="228" y2="150" class="ln" marker-end="url(#a21f3)"/>
<rect x="230" y="122" width="170" height="56" rx="10" class="c5"/>
<text x="315" y="146" text-anchor="middle" class="sm w">2 test</text>
<text x="315" y="167" text-anchor="middle" class="mono w">$i &lt;= 5 ?</text>
<line x1="400" y1="136" x2="478" y2="78" class="ln" marker-end="url(#a21f3)"/>
<text x="452" y="122" class="sm">true</text>
<rect x="480" y="30" width="180" height="56" rx="10" class="bx"/>
<text x="570" y="54" text-anchor="middle" class="sm">3 body</text>
<text x="570" y="75" text-anchor="middle" class="mono">echo $i;</text>
<line x1="570" y1="86" x2="570" y2="198" class="ln" marker-end="url(#a21f3)"/>
<rect x="480" y="200" width="180" height="56" rx="10" class="bx"/>
<text x="570" y="224" text-anchor="middle" class="sm">4 increase</text>
<text x="570" y="245" text-anchor="middle" class="mono">$i++</text>
<line x1="480" y1="220" x2="402" y2="170" class="ln" marker-end="url(#a21f3)"/>
<line x1="315" y1="178" x2="315" y2="226" class="ln" marker-end="url(#a21f3)"/>
<text x="326" y="206" class="sm">false</text>
<rect x="230" y="228" width="170" height="50" rx="10" class="hl"/>
<text x="315" y="258" text-anchor="middle">loop ends</text>
<text x="95" y="232" text-anchor="middle" class="sm">prints 1 2 3 4 5</text>
</svg>`}
],
scen: [
{t:'What is the output? (strpos trap)', q:`A programmer checks whether a sentence starts with "PHP":
${C(`
<?php
$s = "PHP is fun";
if (strpos($s, "PHP"))
  echo "found";
else
  echo "not found";
?>`)}`, a:`<code>not found</code>, even though PHP is there! strpos() returns <b>0</b> because the match is at position 0, and in an if, 0 is treated as false. The correct test is <code>if (strpos($s, "PHP") !== false)</code>, which prints <code>found</code>. (The book says strpos returns false when there is no match.)`},
{t:'What is the output? (loop with total)', q:`${C(`
<?php
$sum = 0;
for ($i = 2; $i <= 10; $i = $i + 2)
{
  $sum = $sum + $i;
}
echo "Sum = " . $sum;
?>`)}`, a:`<code>Sum = 30</code>. $i takes the values 2, 4, 6, 8, 10 (it jumps by 2). 2+4+6+8+10 = 30.`},
{t:'What is the output? (string functions)', q:`${C(`
<?php
$c = "  navi mumbai  ";
echo strlen($c) . "<br>";
echo strlen(trim($c)) . "<br>";
echo ucwords(trim($c)) . "<br>";
echo substr_count($c, "m");
?>`)}`, a:`<pre class="code"><code>15
11
Navi Mumbai
2</code></pre>The original has 2 spaces on each side: 11 + 4 = 15. trim() removes them, leaving 11. ucwords() capitalises the first letter of each word. "m" appears twice, in "mumbai".`},
{t:'Palindrome check for a quiz app', q:`A quiz app must say whether a word (like "Nitin" or "madam") is a palindrome, that is, the same when reversed. Which string functions are needed?`, a:`Use <b>strtolower()</b> so capital letters do not matter, and <b>strrev()</b> to reverse:${C(`
<?php
$w = strtolower("Nitin");
if ($w == strrev($w))
  echo "Palindrome";
else
  echo "Not a palindrome";
?>`)}Output: <code>Palindrome</code> ("nitin" reversed is "nitin").`},
{t:'Counting words in a message', q:`A school SMS system charges per word. What does <code>str_word_count("Std 12 IT exam on Monday")</code> return?`, a:`<b>5</b>, not 6. str_word_count() counts only <b>words made of letters</b>; the number "12" is not counted. The words are Std, IT, exam, on, Monday.`},
{t:'Fixing a spelling everywhere', q:`A notice says "Balbharti" (wrong spelling) many times. Which function fixes every occurrence in one line?`, a:`<b>str_replace()</b>: <code>$notice = str_replace("Balbharti", "Balbharati", $notice);</code> It replaces <b>all</b> occurrences, not just the first.`}
],
mist: [
'Joining with + : echo "Total " + $t; → use the dot: echo "Total " . $t;',
'Testing if (strpos($s, "x")) → a match at position 0 looks like false; use strpos(...) !== false.',
'Counting positions from 1 → string positions (and array indexes) start at 0.',
'Writing substr($s, 3) and expecting 3 characters → the 2nd argument is the START; give a 3rd argument for the length: substr($s, 0, 3).',
'Putting a semicolon after the condition: if ($m >= 60); { ... } → the ; ends the if, so the block always runs. No semicolon after if (...) or for (...).'
],
qa: [
{q:'Explain any two string manipulation functions with examples. (Q6-5)', a:`<b>1. strlen()</b>: returns the length of a string (total number of characters). <code>echo strlen("Hello");</code> → 5.<br><b>2. strrev()</b>: reverses a string. <code>echo strrev("Hello");</code> → olleH.<br>(Others: str_word_count(), strpos(), str_replace(), substr(), strtolower(), substr_count(), ucwords(), trim().)`},
{q:'Explain if-else in PHP with syntax and an example.', a:`if-else lets the programmer make a decision based on either this or that condition.${C(`
if (condition)
{ statement; }
else
{ statement; }`)}Example: <code>$marks = 80; if ($marks &gt;= 60) { echo "you passed with first class"; } else { echo "you can do better"; }</code> Output: you passed with first class.`},
{q:'Write a PHP program to count the number of words in a given string. (Q7-2)', a:`${C(`
<?php
$str = "Maharashtra State Board of Secondary Education";
echo "String : " . $str . "<br>";
echo "Number of words : " . str_word_count($str);
?>`)}Output: <code>Number of words : 6</code>`},
{q:'Write a PHP program to print the multiplication table of 7 using a for loop.', a:`${C(`
<?php
$n = 7;
for ($i = 1; $i <= 10; $i++)
{
  echo $n . " x " . $i . " = " . ($n * $i) . "<br>";
}
?>`)}Output: 7 x 1 = 7 ... 7 x 10 = 70 (10 lines). The brackets around <code>$n * $i</code> keep the calculation clear.`},
{q:'The ____ function returns a part of a string. a) trim() b) ucwords() c) substr() d) strpos()', a:`<b>c) substr()</b>`},
{q:'What is the use of the dot ( . ) operator in PHP?', a:`The dot is the <b>concatenation</b> operator: it joins two strings into one. Example: <code>echo "Hello " . "World";</code> prints Hello World. <code>.=</code> adds a string to the end of a variable.`}
]
},

/* ===================================================== DAY 22 */
22: {
notes: [
{h:'What is an array?', html:`
<p>An <b>array</b> is a special variable which can <b>hold more than one value at a time</b>. It stores many values under <b>one single name</b>, and you reach each value by its index number or key.</p>
<p>Without an array, 5 subjects need 5 variables ($sub1, $sub2...). With an array, one variable is enough.</p>
<p><b>Creating an array</b>: in PHP the <b>array()</b> function is used.</p>
${C(`
$a = array( values );`)}
<p><b>Three types of arrays</b> (MCQ Q5-1):</p>
<ol><li><b>Indexed arrays</b>: arrays with a <b>numeric index</b>.</li><li><b>Associative arrays</b>: arrays with <b>named keys</b>.</li><li><b>Multi-dimensional arrays</b>: arrays containing <b>one or more arrays</b>.</li></ol>
<p><b>count()</b> returns the length (number of elements) of an array.</p>`},
{h:'Indexed arrays (Program 5.9)', html:`
<p>The index is assigned automatically and <b>always starts at 0</b>.</p>
${C(`
$a = array( value1, value2, ..., value n );`)}
${C(`
<?php
$subjects = array("English", "Hindi", "Marathi");
echo "I like " . $subjects[0] . ", " . $subjects[1] . " and " . $subjects[2];
echo "<br> Count : " . count($subjects);
?>`)}
<p><b>Output:</b></p>
<pre class="code"><code>I like English, Hindi and Marathi
Count : 3</code></pre>
<p>The values are stored as: <code>$subjects[0] = "English"; $subjects[1] = "Hindi"; $subjects[2] = "Marathi";</code></p>
<p><b>Adding and changing</b>: <code>$subjects[] = "IT";</code> adds "IT" at the next index (3). <code>$subjects[1] = "Sanskrit";</code> changes the value at index 1.</p>`},
{h:'Associative arrays (Program 5.10)', html:`
<p>Associative arrays use <b>named keys</b> instead of index numbers to identify a value. <b>=&gt;</b> associates a key with its value.</p>
${C(`
$a = array( key1 => value1, key2 => value2, ..., key n => value n );`)}
${C(`
<?php
$student_mark = array("English"=>"75", "Hindi"=>"64", "Marathi"=>"88");
echo "You have scored " . $student_mark['English'] . " in English .";
?>`)}
<p><b>Output:</b> <code>You have scored 75 in English .</code></p>
<p>Stored as: <code>$student_mark['English'] = "75"</code>, <code>$student_mark['Hindi'] = "64"</code>, <code>$student_mark['Marathi'] = "88"</code>. Here 'English' is the <b>key</b> and 75 is the <b>value</b>.</p>
<p>Real-life: a railway PNR chart: key = seat number, value = passenger name. A kirana price list: key = item, value = price.</p>
<ul><li>Add: <code>$student_mark['IT'] = "95";</code></li><li>Delete: <code>unset($student_mark['Hindi']);</code></li></ul>`},
{h:'Multi-dimensional arrays', html:`
<p>A <b>multi-dimensional array</b> is an array containing one or more arrays. PHP can handle many levels. A <b>two-dimensional</b> array is like a table with rows and columns: the first index picks the row, the second picks the column.</p>
${C(`
<?php
$marks = array(
  array(75, 64, 88),    // row 0: Riya
  array(80, 70, 90),    // row 1: Aman
  array(66, 72, 81)     // row 2: Sara
);
echo $marks[1][2];      // row 1, column 2
?>`)}
<p><b>Output:</b> <code>90</code></p>
<p>Rows can also have keys: <code>$result = array("Riya" =&gt; array("English"=&gt;75, "Hindi"=&gt;64));</code> then <code>$result["Riya"]["Hindi"]</code> gives 64. This is the structure used in <b>PHP SOP 5</b> (5 students × 5 subjects).</p>`},
{h:'foreach loop on arrays (Program 5.11)', html:`
<p><b>foreach</b> works only on arrays. In every round, the value of the <b>current element</b> is put in <code>$value</code> and the <b>array pointer moves by one</b>, until it reaches the last element. You do not need count() or an index counter.</p>
${C(`
<?php
$subjects = array("English", "Hindi", "Marathi");
foreach ($subjects as $value) {
  echo "$value <br>";
}
?>`)}
<p><b>Output:</b></p>
<pre class="code"><code>English
Hindi
Marathi</code></pre>
<p><b>Key and value together</b> (for associative arrays):</p>
${C(`
<?php
$student_mark = array("English"=>75, "Hindi"=>64, "Marathi"=>88);
foreach ($student_mark as $key => $value) {
  echo "$key : $value <br>";
}
?>`)}
<p><b>Output:</b> English : 75 / Hindi : 64 / Marathi : 88 (one per line).</p>
<p><b>Nested foreach</b> for a 2-D array: the outer loop takes each row (student), the inner loop takes each mark in that row.</p>`},
{h:'Useful array tools: count, unset, print_r', html:`
<div class="tbl"><table><tr><th>Tool</th><th>Use</th><th>Example</th></tr>
<tr><td><code>count($a)</code></td><td>number of elements</td><td><code>count(array(5, 6, 7))</code> → 3</td></tr>
<tr><td><code>unset($a[key])</code></td><td>deletes one element</td><td><code>unset($m["Hindi"]);</code></td></tr>
<tr><td><code>print_r($a)</code></td><td>prints the whole array with keys (for checking)</td><td>shows <code>Array ( [0] =&gt; 5 [1] =&gt; 6 [2] =&gt; 7 )</code></td></tr>
<tr><td><code>var_dump($a)</code></td><td>like print_r, plus type of each value</td><td><code>array(3) { [0]=&gt; int(5) ... }</code></td></tr></table></div>
<div class="note"><b>unset does not renumber</b>After <code>unset($a[1])</code> on an indexed array, indexes 0 and 2 remain; there is no index 1 any more. foreach still works fine, which is one more reason to use foreach for arrays.</div>
<div class="note exam"><b>Exam point</b>PHP SOP 3 asks: display elements with keys, display the size, delete an element. That is exactly <b>foreach with $key =&gt; $value</b>, <b>count()</b> and <b>unset()</b>. Full program on Day 25.</div>`}
],
figs: [
{cap:'Indexed array (numbers 0, 1, 2) versus associative array (named keys).', svg:`<svg viewBox="0 0 680 300" role="img" aria-label="Top: subjects array with values English, Hindi, Marathi at index 0, 1, 2. Bottom: student mark array with values 75, 64, 88 under keys English, Hindi, Marathi">
<text x="40" y="34" class="b">Indexed: $subjects</text>
<rect x="40" y="48" width="150" height="48" rx="10" class="bx"/>
<text x="115" y="78" text-anchor="middle">"English"</text>
<rect x="200" y="48" width="150" height="48" rx="10" class="bx"/>
<text x="275" y="78" text-anchor="middle">"Hindi"</text>
<rect x="360" y="48" width="150" height="48" rx="10" class="bx"/>
<text x="435" y="78" text-anchor="middle">"Marathi"</text>
<text x="115" y="120" text-anchor="middle" class="mono sm">[0]</text>
<text x="275" y="120" text-anchor="middle" class="mono sm">[1]</text>
<text x="435" y="120" text-anchor="middle" class="mono sm">[2]</text>
<text x="590" y="78" text-anchor="middle" class="sm">count = 3</text>
<text x="40" y="172" class="b">Associative: $student_mark</text>
<rect x="40" y="186" width="150" height="48" rx="10" class="c5"/>
<text x="115" y="216" text-anchor="middle" class="b w">75</text>
<rect x="200" y="186" width="150" height="48" rx="10" class="c5"/>
<text x="275" y="216" text-anchor="middle" class="b w">64</text>
<rect x="360" y="186" width="150" height="48" rx="10" class="c5"/>
<text x="435" y="216" text-anchor="middle" class="b w">88</text>
<text x="115" y="258" text-anchor="middle" class="mono sm">['English']</text>
<text x="275" y="258" text-anchor="middle" class="mono sm">['Hindi']</text>
<text x="435" y="258" text-anchor="middle" class="mono sm">['Marathi']</text>
<text x="590" y="216" text-anchor="middle" class="sm">key =&gt; value</text>
</svg>`},
{cap:'A two-dimensional array is a table: $m[row][column]. The outer foreach takes rows, the inner foreach takes marks.', svg:`<svg viewBox="0 0 680 290" role="img" aria-label="A three by three table of marks; the cell at row 1 column 2 with value 90 is highlighted as m 1 2">
<text x="205" y="45" text-anchor="middle" class="sm">[0] Eng</text>
<text x="315" y="45" text-anchor="middle" class="sm">[1] Hin</text>
<text x="425" y="45" text-anchor="middle" class="sm">[2] Mar</text>
<text x="20" y="95" class="sm">[0] Riya</text>
<text x="20" y="155" class="sm">[1] Aman</text>
<text x="20" y="215" class="sm">[2] Sara</text>
<rect x="150" y="60" width="110" height="56" class="bx"/><text x="205" y="94" text-anchor="middle">75</text>
<rect x="260" y="60" width="110" height="56" class="bx"/><text x="315" y="94" text-anchor="middle">64</text>
<rect x="370" y="60" width="110" height="56" class="bx"/><text x="425" y="94" text-anchor="middle">88</text>
<rect x="150" y="120" width="110" height="56" class="bx"/><text x="205" y="154" text-anchor="middle">80</text>
<rect x="260" y="120" width="110" height="56" class="bx"/><text x="315" y="154" text-anchor="middle">70</text>
<rect x="370" y="120" width="110" height="56" class="c5"/><text x="425" y="154" text-anchor="middle" class="b w">90</text>
<rect x="150" y="180" width="110" height="56" class="bx"/><text x="205" y="214" text-anchor="middle">66</text>
<rect x="260" y="180" width="110" height="56" class="bx"/><text x="315" y="214" text-anchor="middle">72</text>
<rect x="370" y="180" width="110" height="56" class="bx"/><text x="425" y="214" text-anchor="middle">81</text>
<text x="500" y="140" class="mono">$m[1][2] = 90</text>
<text x="500" y="164" class="sm">row 1, column 2</text>
<text x="500" y="210" class="sm">outer foreach: rows</text>
<text x="500" y="234" class="sm">inner foreach: marks</text>
<text x="315" y="272" text-anchor="middle" class="sm">each row is itself an array</text>
</svg>`}
],
scen: [
{t:'What is the output? (unset and add)', q:`${C(`
<?php
$a = array(10, 20, 30);
unset($a[1]);
$a[] = 40;
echo count($a) . "<br>";
foreach ($a as $k => $v)
  echo "$k=$v ";
?>`)}`, a:`<pre class="code"><code>3
0=10 2=30 3=40</code></pre>unset() removes index 1, and the other indexes are <b>not renumbered</b>. <code>$a[] = 40</code> adds at the next index after the biggest one (2), so 3. Three elements remain.`},
{t:'Kirana shop price list', q:`Raju's kirana shop wants a PHP page listing item prices (Rice 60, Sugar 45, Tea 120) and the total cost of one of each. Which array type and loop? Write it.`, a:`An <b>associative array</b> (item name as key, price as value) with <b>foreach ... as $key =&gt; $value</b>:${C(`
<?php
$price = array("Rice"=>60, "Sugar"=>45, "Tea"=>120);
$total = 0;
foreach ($price as $item => $rs) {
  echo "$item : Rs $rs <br>";
  $total = $total + $rs;
}
echo "Total : Rs $total";
?>`)}Output ends with <code>Total : Rs 225</code>.`},
{t:'What is the output? (2-D array)', q:`${C(`
<?php
$t = array(array(1, 2), array(3, 4), array(5, 6));
echo count($t) . " " . count($t[0]) . " " . $t[2][1];
?>`)}`, a:`<code>3 2 6</code><br>$t has 3 rows. Each row ($t[0]) has 2 values. $t[2][1] is row 2 (the third row: 5, 6), column 1 → 6.`},
{t:'Railway reservation chart', q:`An app must store, for each coach (S1, S2...), the passenger name for each berth number. Which type of array suits it, and how will you read the name in coach S2, berth 14?`, a:`A <b>multi-dimensional associative array</b>: outer key = coach, inner key = berth number. Read it as <code>$chart["S2"][14]</code>. Use a nested foreach to print the whole chart, coach by coach.`},
{t:'What is the output? (foreach with value only)', q:`${C(`
<?php
$cities = array("Mumbai", "Pune", "Nagpur");
foreach ($cities as $c) {
  echo strtoupper(substr($c, 0, 3)) . " ";
}
?>`)}`, a:`<code>MUM PUN NAG</code><br>For each city, substr($c, 0, 3) takes the first 3 letters and strtoupper() makes them capitals.`}
],
mist: [
'Starting the index at 1: $subjects[1] for the first element → indexes start at 0, so the first is $subjects[0].',
'Using = instead of =&gt; in an associative array: array("English" = 75) → write array("English" =&gt; 75).',
'Using strlen() for an array → strlen() is for strings; count() gives the number of array elements.',
'Writing foreach ($value as $array) → the array comes first: foreach ($array as $value).',
'Forgetting quotes around string keys: $m[English] → write $m["English"] or $m[\'English\'].'
],
qa: [
{q:'What is an array? Explain the types of arrays in PHP.', a:`An array is a special variable which can hold more than one value at a time under a single name. It is created with the <b>array()</b> function. Types:<br><b>1. Indexed array</b>: numeric index starting at 0. <code>$s = array("English", "Hindi");</code><br><b>2. Associative array</b>: named keys, with =&gt; joining key and value. <code>$m = array("English"=&gt;75);</code><br><b>3. Multi-dimensional array</b>: an array containing one or more arrays. <code>$t = array(array(1,2), array(3,4));</code>`},
{q:'Differentiate between indexed and associative arrays.', a:`<div class="tbl"><table><tr><th>Indexed</th><th>Associative</th></tr><tr><td>Uses numeric index</td><td>Uses named keys</td></tr><tr><td>Index assigned automatically from 0</td><td>Keys are given by the programmer with =&gt;</td></tr><tr><td><code>$a[0]</code></td><td><code>$a['English']</code></td></tr><tr><td><code>array("A", "B")</code></td><td><code>array("x"=&gt;"A", "y"=&gt;"B")</code></td></tr></table></div>`},
{q:'Explain the foreach loop with an example.', a:`foreach works only on arrays and loops through each key/value pair. In each round the current element's value goes into $value and the array pointer moves by one, until the last element.${C(`
$subjects = array("English", "Hindi", "Marathi");
foreach ($subjects as $value) {
  echo "$value <br>";
}`)}Output: English, Hindi, Marathi on separate lines.`},
{q:'Write a PHP program to store 5 numbers in an array and display their sum and the largest number.', a:`${C(`
<?php
$n = array(12, 45, 7, 30, 21);
$sum = 0;
$max = $n[0];
foreach ($n as $v) {
  $sum = $sum + $v;
  if ($v > $max)
    $max = $v;
}
echo "Sum = $sum <br>";
echo "Largest = $max";
?>`)}Output: <code>Sum = 115</code>, <code>Largest = 45</code>.`},
{q:'Fill in the blank: An ____ is a variable which can hold more than one value at a time. The ____ function returns the length of an array.', a:`<b>array</b>; <b>count()</b>.`}
]
},

/* ===================================================== DAY 23 */
23: {
notes: [
{h:'User-defined functions (5.7)', html:`
<p>A <b>function</b> is a block of statements that can be used repeatedly in a program. It does <b>not</b> run by itself when the page loads; it runs only when it is <b>called</b>.</p>
<p>PHP has <b>built-in</b> functions (strlen(), count()...). We can also create our own: <b>user-defined functions</b>. The declaration starts with the word <b>function</b>.</p>
${C(`
function functionName() {
  code to be executed;
}`)}
<ul><li>A function name can start with a <b>letter or underscore</b>, not a number.</li><li>Function names are <b>NOT case sensitive</b>: writeMsg() and WRITEMSG() call the same function.</li></ul>
${C(`
<?php
function writeMsg() {
  echo "This is user-defined function";
}
writeMsg();   // call the function
?>`)}
<p><b>Output (Program 5.12):</b> <code>This is user-defined function</code></p>
<p>Why use functions? Write once, use many times; the program becomes shorter, easier to read and easier to correct.</p>`},
{h:'Arguments (Program 5.13)', html:`
<p>Information can be passed to functions through <b>arguments</b>. An argument is just like a variable. Arguments are written after the function name, <b>inside the brackets</b>, separated by commas.</p>
${C(`
<?php
function Student($rollno, $name) {
  echo "Roll No is $rollno and Name is $name <br>";
}
Student(1, "Ashwini");
Student(2, "Raj");
Student(3, "Sonam");
?>`)}
<p><b>Output:</b></p>
<pre class="code"><code>Roll No is 1 and Name is Ashwini
Roll No is 2 and Name is Raj
Roll No is 3 and Name is Sonam</code></pre>
<p>In the first call, 1 goes into $rollno and "Ashwini" goes into $name. The <b>order</b> of values matters. (Note from the book: a string is written in double quotes.)</p>`},
{h:'Returning a value (Program 5.14)', html:`
<p>To let a function send a value back to the caller, use the <b>return</b> statement. The returned value can be printed, stored or used in a calculation.</p>
${C(`
<?php
function sum(int $x, int $y) {
  $z = $x + $y;
  return $z;
}
echo "5 + 10 = " . sum(5, 10) . "<br>";
echo "7 + 13 = " . sum(7, 13) . "<br>";
echo "2 + 4 = " . sum(2, 4);
?>`)}
<p><b>Output:</b></p>
<pre class="code"><code>5 + 10 = 15
7 + 13 = 20
2 + 4 = 6</code></pre>
<ul><li><code>int $x</code> is a <b>type declaration</b>: it says $x should be an integer.</li><li>return also <b>ends</b> the function; lines after it do not run.</li><li>A function without return gives back <b>NULL</b> (nothing is printed).</li><li>Variables inside a function are <b>local</b> (Day 20).</li></ul>`},
{h:'Form handling with POST (5.8, Program 5.15)', html:`
<p>A <b>form</b> collects information from the user. When the user clicks Submit, the form data is sent to the PHP file named in the <b>action</b> attribute, using the method named in the <b>method</b> attribute.</p>
${C(`
<html>
<body>
<form action="welcome.php" method="post">
Name: <input type="text" name="name"><br>
E-mail: <input type="text" name="email"><br>
<input type="submit">
</form>
</body>
</html>`)}
<p><b>welcome.php:</b></p>
${C(`
<html>
<body>
Welcome <?php echo $_POST["name"]; ?><br>
Your email address is: <?php echo $_POST["email"]; ?>
</body>
</html>`)}
<p>If the user types balbharti and balbharti@balbharati.in, the output is: <code>Welcome balbharti</code> / <code>Your email address is: balbharti@balbharati.in</code>.</p>
<p><code>$_POST["email"]</code> gets the data of the form field whose <b>name attribute</b> is email. The name in the form and the key in $_POST must match exactly.</p>
<div class="note"><b>Same-page forms</b>If action is left out (<code>&lt;form method="post"&gt;</code>), the form is sent to the same page. Then check <code>if (isset($_POST['submit']))</code> before reading the values, so nothing runs before the button is clicked. Most SOP programs use this style.</div>`},
{h:'Form handling with GET: BMI calculator (Program 5.16)', html:`
${C(`
<form method="get" action="bmioutput.php">
Weight (kg): <input name="weight" id="weight" type="text" /> <br/>
Height (cm): <input name="height" id="height" type="text" /> <br/>
<input name="submit" id="submit" value="Calculate" type="submit" />
</form>`)}
<p><b>bmioutput.php:</b></p>
${C(`
<?php
$height = $_GET["height"];
$weight = $_GET["weight"];
$heightInMs = $height / 100;
$bmi = $weight / ($heightInMs * $heightInMs);
if ($bmi < 18.5)
{ $message = "You are underweight."; }
else if ($bmi >= 18.5 && $bmi <= 24.9)
{ $message = "Congrats!!! You have normal weight."; }
else if ($bmi > 24.9 && $bmi <= 29.9)
{ $message = "You are overweight."; }
else
{ $message = "Be careful!!! You are obese."; }
echo $message;
echo "</br> BMI : " . $bmi;
?>`)}
<p>With weight 45 and height 150, the URL becomes <code>bmioutput.php?weight=45&amp;height=150&amp;submit=Calculate</code> and the output is <code>Congrats!!! You have normal weight.</code> / <code>BMI : 20</code> (1.5 × 1.5 = 2.25, and 45 ÷ 2.25 = 20).</p>`},
{h:'Superglobals and GET vs POST', html:`
<p>The PHP <b>superglobals</b> <code>$_GET</code> and <code>$_POST</code> collect form data. "Superglobal" means they are <b>always accessible, regardless of scope</b>: in any function, class or file, without doing anything special (no global keyword needed).</p>
<ul><li><b>$_GET</b> is an array of variables passed via the <b>URL parameters</b>.</li><li><b>$_POST</b> is an array of variables passed via the <b>HTTP POST method</b>.</li></ul>
<div class="tbl"><table><tr><th>GET</th><th>POST</th></tr>
<tr><td>Data is visible to everyone (all names and values show in the URL)</td><td>Data is invisible to others (embedded in the body of the HTTP request)</td></tr>
<tr><td>Has limits on the amount of information</td><td>No limits on the amount of information</td></tr>
<tr><td>Page can be bookmarked (useful in some cases)</td><td>Cannot be bookmarked (variables are not in the URL)</td></tr>
<tr><td>Only text data in the URL</td><td>Supports advanced functions like multi-part binary input for <b>file upload</b></td></tr>
<tr><td>Used for non-sensitive data, e.g. search, BMI</td><td>Used for sensitive data, e.g. login, admission form</td></tr>
<tr><td><b>NEVER</b> for passwords or sensitive information</td><td>Preferred for passwords</td></tr></table></div>
<div class="note"><b>Good practice (beyond the book)</b>Before printing what a user typed, wrap it in <code>htmlspecialchars()</code>, e.g. <code>echo htmlspecialchars($_POST["name"]);</code>, so typed HTML tags are shown as text and cannot break the page.</div>`}
],
figs: [
{cap:'A function is a machine: arguments go in, the returned value comes out.', svg:`<svg viewBox="0 0 680 220" role="img" aria-label="sum of 5 and 10 goes into the function sum which adds x and y and returns z; the value 15 comes out">${mk('a23f1')}
<rect x="20" y="80" width="130" height="60" rx="10" class="bx"/>
<text x="85" y="116" text-anchor="middle" class="mono">sum(5, 10)</text>
<text x="85" y="168" text-anchor="middle" class="sm">arguments go in</text>
<line x1="152" y1="110" x2="206" y2="110" class="ln" marker-end="url(#a23f1)"/>
<rect x="210" y="34" width="270" height="152" rx="10" class="c5"/>
<text x="345" y="70" text-anchor="middle" class="mono w">function sum($x, $y)</text>
<text x="345" y="110" text-anchor="middle" class="mono w">$z = $x + $y;</text>
<text x="345" y="146" text-anchor="middle" class="mono w">return $z;</text>
<line x1="482" y1="110" x2="536" y2="110" class="ln" marker-end="url(#a23f1)"/>
<rect x="540" y="80" width="120" height="60" rx="10" class="hl"/>
<text x="600" y="117" text-anchor="middle" class="lg">15</text>
<text x="600" y="168" text-anchor="middle" class="sm">value returned</text>
</svg>`},
{cap:'GET is a postcard (data written on the URL); POST is a sealed envelope (data hidden in the request body).', svg:`<svg viewBox="0 0 680 340" role="img" aria-label="Left panel GET: data shown in the URL, size limit, can bookmark, never for passwords. Right panel POST: data hidden in the body, no size limit and file upload, cannot bookmark, use for passwords">
<rect x="20" y="20" width="310" height="50" rx="10" class="c5"/>
<text x="175" y="52" text-anchor="middle" class="lg w">GET = postcard</text>
<rect x="350" y="20" width="310" height="50" rx="10" class="c5"/>
<text x="505" y="52" text-anchor="middle" class="lg w">POST = envelope</text>
<rect x="20" y="84" width="310" height="44" rx="10" class="hl"/>
<text x="175" y="111" text-anchor="middle" class="mono sm">bmi.php?weight=45&amp;height=150</text>
<rect x="350" y="84" width="310" height="44" rx="10" class="hl"/>
<text x="505" y="111" text-anchor="middle" class="mono sm">welcome.php</text>
<rect x="370" y="140" width="270" height="36" rx="8" class="bx dash"/>
<text x="505" y="163" text-anchor="middle" class="sm">body: name=Riya (hidden)</text>
<text x="40" y="168">Visible in the URL</text>
<text x="40" y="208">Limit on data size</text>
<text x="40" y="248">Page can be bookmarked</text>
<text x="40" y="288" class="b">Never for passwords</text>
<text x="370" y="208">No size limit, file upload</text>
<text x="370" y="248">Cannot be bookmarked</text>
<text x="370" y="288" class="b">Use for passwords</text>
<line x1="340" y1="84" x2="340" y2="320" class="dash"/>
</svg>`},
{cap:'The name attribute of each input becomes the key in $_POST on the next page.', svg:`<svg viewBox="0 0 680 250" role="img" aria-label="A form with inputs named name and email; arrows show they arrive in welcome dot php as POST name equals Riya and POST email">${mk('a23f3')}
<rect x="20" y="20" width="300" height="210" rx="10" class="bx"/>
<text x="40" y="50" class="b">Form (method="post")</text>
<text x="40" y="92">Name:</text>
<rect x="110" y="72" width="190" height="30" rx="6" class="bx"/>
<text x="120" y="93" class="sm">Riya</text>
<text x="40" y="120" class="mono sm">name="name"</text>
<text x="40" y="160">E-mail:</text>
<rect x="110" y="140" width="190" height="30" rx="6" class="bx"/>
<text x="120" y="161" class="sm">riya@example.com</text>
<text x="40" y="188" class="mono sm">name="email"</text>
<rect x="380" y="20" width="280" height="210" rx="10" class="c5"/>
<text x="400" y="50" class="b w">welcome.php</text>
<text x="400" y="92" class="mono w">$_POST["name"]</text>
<text x="400" y="114" class="sm w">= Riya</text>
<text x="400" y="160" class="mono w">$_POST["email"]</text>
<text x="400" y="182" class="sm w">= riya@example.com</text>
<line x1="302" y1="88" x2="376" y2="88" class="ln" marker-end="url(#a23f3)"/>
<line x1="302" y1="156" x2="376" y2="156" class="ln" marker-end="url(#a23f3)"/>
</svg>`}
],
scen: [
{t:'Login page for a coaching class', q:`A coaching class website has a login form with username and password. Which method should the form use, and why?`, a:`<b>POST</b>. With GET the password would appear in the URL (<code>login.php?user=riya&amp;pass=...</code>), stay in the browser history and could be seen by anyone nearby. The book says GET should <b>NEVER</b> be used for passwords. POST hides the data in the request body.`},
{t:'Sharing a search result', q:`A student searches for "PHP notes" on a site and wants to WhatsApp the exact result page to a friend. Which method does the search form likely use?`, a:`<b>GET</b>. The search words are in the URL (e.g. <code>search.php?q=PHP+notes</code>), so the page can be bookmarked or shared. Search words are not sensitive, so GET is fine here.`},
{t:'What is the output? (return in a calculation)', q:`${C(`
<?php
function area($l, $b) {
  return $l * $b;
}
echo "Total area = " . (area(4, 5) + area(2, 3));
?>`)}`, a:`<code>Total area = 26</code><br>area(4, 5) returns 20, area(2, 3) returns 6, and 20 + 6 = 26. The brackets make PHP add first and then join the result to the text.`},
{t:'What is the output? (no return)', q:`${C(`
<?php
function twice($x) {
  $y = $x * 2;
}
echo "Answer: " . twice(5);
echo "<br>";
echo "Done";
?>`)}`, a:`<pre class="code"><code>Answer:
Done</code></pre>The function calculates $y but has <b>no return</b>, so it returns NULL, which prints as nothing. Fix: write <code>return $x * 2;</code>, then the output is "Answer: 10".`},
{t:'What is the output? (function names)', q:`${C(`
<?php
function greet($n) {
  echo "Namaste $n! ";
}
greet("Riya");
GREET("Aman");
?>`)}`, a:`<code>Namaste Riya! Namaste Aman!</code><br>No error: <b>function names are not case sensitive</b>, so GREET() calls greet().`},
{t:'Square of a number using a form (Q7-1)', q:`Write a PHP code which calculates the square of any number using a form.`, a:`${C(`
<html>
<body>
<form method="post">
Enter a number: <input type="number" name="num" required>
<input type="submit" name="submit" value="Square">
</form>
<?php
if (isset($_POST['submit'])) {
  $n = $_POST['num'];
  echo "Square of $n is " . ($n * $n);
}
?>
</body>
</html>`)}If the user enters 12, the output is <code>Square of 12 is 144</code>. isset() makes sure the calculation runs only after Submit is clicked.`}
],
mist: [
'Different names in the form and in PHP: &lt;input name="Name"&gt; but $_POST["name"] → keys are case sensitive; they must match exactly.',
'Reading $_POST["num"] before the form is submitted → PHP shows "Undefined array key"; wrap the code in if (isset($_POST[\'submit\'])).',
'Form uses method="get" but PHP reads $_POST → use the same method on both sides ($_GET with get, $_POST with post).',
'Using echo inside a function when a value is needed for a calculation → use return; echo only prints, it does not give a value back.',
'Calling a function with the arguments in the wrong order: Student("Raj", 2) → the values fill the arguments in order: Student(2, "Raj").'
],
qa: [
{q:'Differentiate between GET and POST methods. (4 marks)', a:`<div class="tbl"><table><tr><th>GET</th><th>POST</th></tr><tr><td>$_GET is an array of variables passed via URL parameters</td><td>$_POST is an array of variables passed via the HTTP POST method</td></tr><tr><td>Information is visible to everyone in the URL</td><td>Information is invisible to others</td></tr><tr><td>Limit on the amount of information</td><td>No limit on the amount of information</td></tr><tr><td>Page can be bookmarked</td><td>Page cannot be bookmarked</td></tr><tr><td>Used for non-sensitive data; never for passwords</td><td>Supports file upload; used for sensitive data</td></tr></table></div>`},
{q:'What is a user-defined function? Explain with an example of a function with arguments.', a:`A function is a block of statements that can be used repeatedly. A user-defined function is created by the programmer with the keyword <b>function</b>; it runs only when called. Information is passed through arguments written inside the brackets.${C(`
function Student($rollno, $name) {
  echo "Roll No is $rollno and Name is $name <br>";
}
Student(1, "Ashwini");   // Roll No is 1 and Name is Ashwini`)}`},
{q:'What are superglobals? Name two.', a:`Superglobals are built-in PHP variables that are <b>always accessible, regardless of scope</b>: from any function, class or file, without doing anything special. Two of them are <b>$_GET</b> and <b>$_POST</b>, used to collect form data. ($GLOBALS is another.)`},
{q:'Create a website with two connected PHP pages. The first page takes name and password; on submit, the details are displayed on the second page. (Q7-3)', a:`<b>page1.php</b>${C(`
<html>
<body>
<form action="page2.php" method="post">
Name: <input type="text" name="uname" required><br>
Password: <input type="password" name="pwd" required><br>
<input type="submit" value="Submit">
</form>
</body>
</html>`)}<b>page2.php</b>${C(`
<html>
<body>
<?php
echo "Name : " . $_POST["uname"] . "<br>";
echo "Password : " . $_POST["pwd"];
?>
</body>
</html>`)}The action attribute connects page 1 to page 2. POST is used because the data includes a password. (A real site would never display a password; the exercise asks for it only to practise.)`},
{q:'True/False: (1) $_POST is an array of variables passed via the URL parameters. (2) GET should NEVER be used for sending sensitive information. (3) A function is a block of statements that can be used repeatedly in a program.', a:`(1) <b>False</b>: that is $_GET. (2) <b>True</b>. (3) <b>True</b>.`}
]
},

/* ===================================================== DAY 24 */
24: {
notes: [
{h:'Before you connect: php.ini, database and table', html:`
<p>The book's note: <b>configure the php.ini file before PHP and database connectivity</b>. php.ini is PHP's settings file. Add (or un-comment) these lines at the end:</p>
<div class="tbl"><table><tr><th>System</th><th>php.ini location</th><th>Lines to add</th></tr>
<tr><td>Windows (XAMPP)</td><td><code>C:\\xampp\\php\\php.ini</code> (or the Config button of Apache in XAMPP)</td><td><code>extension=php_pgsql.dll</code><br><code>extension=php_pdo_pgsql.dll</code></td></tr>
<tr><td>Ubuntu</td><td><code>/etc/php/x.x/apache2/php.ini</code></td><td><code>extension=pgsql.so</code></td></tr></table></div>
<p>Restart Apache after changing php.ini. Then create the database and table in PostgreSQL (DBMS chapter of Std XI):</p>
${C(`
CREATE DATABASE college;
\\c college
CREATE TABLE student (name varchar(30), gender varchar(10));`)}
<p>(<code>\\c college</code> connects to the new database in the psql tool; in pgAdmin just select the college database.) The book's programs use username <b>postgres</b> and password <b>postgres</b>; use the values you gave while installing PostgreSQL. You may also use another database such as MySQL or MariaDB.</p>`},
{h:'PDO: PHP Data Object', html:`
<p><b>PDO (PHP Data Object)</b> is a class that helps connect PHP code with <b>almost any database server</b>. It does not depend on database-specific syntax: you can switch the database simply by <b>switching the connection string</b>. It is a <b>database access layer</b> that gives a <b>uniform method of access to multiple databases</b>.</p>
<p><b>Step 1: create the database connection object</b></p>
${C(`
$servername = "pgsql:host=localhost;dbname=college";
$username = "postgres";
$password = "postgres";
$conn = new PDO($servername, $username, $password);`)}
<p>The three parameters:</p>
<ol><li>Server host name or IP address <b>and</b> database name (the connection string: <code>pgsql:</code> = PostgreSQL driver, <code>host=localhost</code>, <code>dbname=college</code>)</li><li>Database username</li><li>Database password</li></ol>
<p><code>new PDO(...)</code> creates an object; <code>$conn</code> is the <b>connectivity object</b>. For MySQL, only the string changes: <code>"mysql:host=localhost;dbname=college"</code>.</p>`},
{h:'Inserting data from a form (Program 5.17)', html:`
${C(`
<h1> Student Admission Form</h1>
<form method="post">
<label> First Name </label>
<input type="text" name="name" id="id_name" maxlength="30" required placeholder="Enter your Name" />
</br>
<label> Gender </label>
<input type="radio" name="gender" value="male"> Male
<input type="radio" name="gender" value="female"> Female
<input type="radio" name="gender" value="other"> Other
</br>
<input type="submit" name="submit" id="submit" value="Submit" />
</form>
<?php
$servername = "pgsql:host=localhost;dbname=college";
$username = "postgres";
$password = "postgres";
$conn = new PDO($servername, $username, $password);
if (isset($_POST['submit']))
{
  $name = $_POST["name"];
  $gender = $_POST["gender"];
  $sql = "INSERT INTO student (name, gender) VALUES ('".$name."', '".$gender."')";
  $conn->exec($sql);
  echo "New record created successfully";
}
?>`)}
<ul>
<li><b>isset()</b> checks whether a variable has a value. Here it tells us whether the <b>Submit button was clicked</b>.</li>
<li><b>Step 2: SQL statement and its execution.</b> <code>$sql</code> holds the INSERT query as a string. <code>$conn-&gt;exec($sql);</code> runs it. <b>-&gt;</b> is used to call a method (function) of the object $conn.</li>
<li>All three radio buttons share <code>name="gender"</code>, so only one can be chosen and its <b>value</b> is sent.</li>
</ul>
<div class="note"><b>Safer version (teaching guide)</b>Joining user input into SQL works for the exam but is open to <b>SQL injection</b> (a user typing SQL code into the form). The book itself says <b>prepare() is the secure way</b>:<br><code>$st = $conn-&gt;prepare("INSERT INTO student (name, gender) VALUES (?, ?)");</code><br><code>$st-&gt;execute([$name, $gender]);</code></div>`},
{h:'Fetching and displaying data (Program 5.18)', html:`
${C(`
<?php
$servername = "pgsql:host=localhost;dbname=college";
$username = "postgres";
$password = "postgres";
try
{
  $conn = new PDO($servername, $username, $password);
}
catch (PDOException $e)
{
  echo "connection error" . $e->getMessage();
}
try
{
  $sql1 = "select * from student";
  $sqlp = $conn->prepare($sql1);
  $sqlp->execute();
  $result = $sqlp->fetchAll();
  echo "Name -- Gender";
  foreach ($result as $row)
  {
    echo $row["name"] . "--";
    echo $row["gender"] . " ";
    echo "</br>";
  }
}
catch (PDOException $e)
{
  echo "connection error" . $e->getMessage();
}
$conn = null;
?>`)}
<ul>
<li><b>PDO exceptions</b> handle errors. Anything you do with PDO should be wrapped in a <b>try / catch</b> block: the code that may fail goes in <code>try { }</code>, the code that handles the error goes in <code>catch { }</code>.</li>
<li>The <b>PDOException</b> class throws errors in database connectivity. <code>$e</code> is the exception object; <b>getMessage()</b> prints the error message.</li>
<li><b>prepare($sql)</b> is the secure way to execute SQL queries. <b>execute()</b> runs the prepared query.</li>
<li><b>fetchAll()</b> gets <b>all the records</b> and stores them in $result. Each $row is one record; <code>$row["name"]</code> is a column.</li>
<li><code>$conn = null;</code> <b>closes</b> the connection. (The book's text writes "$conn -&gt; null", but the program correctly uses <code>$conn = null</code>.)</li>
</ul>
<p>Sample output with two rows (Riya/female, Aman/male): <code>Name -- GenderRiya--female</code> then <code>Aman--male</code>. There is no &lt;br&gt; after the heading, so the first row joins it on the same line; add <code>"&lt;br&gt;"</code> after "Name -- Gender" for a neat display.</p>`},
{h:'Cookies', html:`
<p>A <b>cookie</b> is a <b>small text file that the server sends to the user's computer</b>. It is used to <b>identify the user or the machine</b> and track activities on the user's computer. When the browser requests a server page, the <b>cookies are sent along with the request</b>. PHP can both <b>create and retrieve</b> cookie values.</p>
<p>Book example: cookies store visited pages in the browser to optimise search. Everyday example: a shopping site remembers your language (Marathi) and pin code.</p>
<p>How it is done in PHP (for understanding):</p>
${C(`
<?php
// create: name, value, expiry time (here 30 days from now)
setcookie("lang", "marathi", time() + 86400 * 30);

// read (on a later request)
if (isset($_COOKIE["lang"]))
  echo "Language: " . $_COOKIE["lang"];
?>`)}
<p>setcookie() must be called <b>before any HTML output</b>. The new cookie is available in <code>$_COOKIE</code> from the <b>next</b> page request.</p>`},
{h:'Session, and cookie vs session', html:`
<p>A <b>session</b> is used to <b>store user information on the server</b> to track user activities. It helps a web application <b>maintain user information on all the pages</b>.</p>
<p>Book example: if you log in to your Gmail account, the session helps you access your YouTube account also. Everyday example: after logging in to a college portal, every page shows "Welcome, Riya" without asking for the password again.</p>
${C(`
<?php
session_start();              // first line, before any HTML
$_SESSION["user"] = "Riya";   // store on the server

// on any other page:
session_start();
echo "Welcome " . $_SESSION["user"];

// logout:
session_destroy();
?>`)}
<div class="tbl"><table><tr><th>Cookie</th><th>Session</th></tr>
<tr><td>Stored on the <b>user's computer</b> (browser)</td><td>Stored on the <b>server</b></td></tr>
<tr><td>Small text file sent with every request</td><td>Only a session id travels (usually in a cookie)</td></tr>
<tr><td>Identifies the user/machine, tracks activity</td><td>Keeps user information across all pages</td></tr>
<tr><td>User can see or delete it</td><td>User cannot see the data directly</td></tr>
<tr><td>e.g. remembers visited pages, language</td><td>e.g. logged-in user, shopping cart</td></tr></table></div>`}
],
figs: [
{cap:'PDO is one uniform layer: the PHP code stays the same, only the connection string changes for each database.', svg:`<svg viewBox="0 0 680 320" role="img" aria-label="admission dot php talks to PDO, and PDO connects to PostgreSQL, MySQL or MariaDB">${mk('a24f1')}
<rect x="20" y="110" width="160" height="80" rx="10" class="bx"/>
<text x="100" y="146" text-anchor="middle" class="b">admission.php</text>
<text x="100" y="170" text-anchor="middle" class="sm">PHP code</text>
<line x1="182" y1="150" x2="246" y2="150" class="ln" marker-end="url(#a24f1)"/>
<rect x="250" y="80" width="170" height="140" rx="10" class="c5"/>
<text x="335" y="138" text-anchor="middle" class="lg w">PDO</text>
<text x="335" y="164" text-anchor="middle" class="sm w">one uniform way</text>
<text x="335" y="184" text-anchor="middle" class="sm w">to reach databases</text>
<rect x="500" y="30" width="160" height="56" rx="10" class="bx"/>
<text x="580" y="64" text-anchor="middle">PostgreSQL</text>
<rect x="500" y="122" width="160" height="56" rx="10" class="bx"/>
<text x="580" y="156" text-anchor="middle">MySQL</text>
<rect x="500" y="214" width="160" height="56" rx="10" class="bx"/>
<text x="580" y="248" text-anchor="middle">MariaDB</text>
<line x1="422" y1="120" x2="496" y2="62" class="ln" marker-end="url(#a24f1)"/>
<line x1="422" y1="150" x2="496" y2="150" class="ln" marker-end="url(#a24f1)"/>
<line x1="422" y1="180" x2="496" y2="238" class="ln" marker-end="url(#a24f1)"/>
<text x="340" y="302" text-anchor="middle" class="sm">Switch database = change only "pgsql:host=...;dbname=..."</text>
</svg>`},
{cap:'The five steps of every database program; steps 1 to 4 go inside try { } catch (PDOException $e) { }.', svg:`<svg viewBox="0 0 680 200" role="img" aria-label="Five steps: connect with new PDO, prepare the SQL, execute, fetchAll rows, close with conn equals null; the first four are inside a try catch block">${mk('a24f2')}
<rect x="12" y="20" width="532" height="120" rx="12" class="hl"/>
<rect x="20" y="40" width="112" height="70" rx="10" class="bx"/>
<text x="76" y="68" text-anchor="middle" class="b">1 Connect</text>
<text x="76" y="92" text-anchor="middle" class="mono sm">new PDO()</text>
<rect x="152" y="40" width="112" height="70" rx="10" class="bx"/>
<text x="208" y="68" text-anchor="middle" class="b">2 Prepare</text>
<text x="208" y="92" text-anchor="middle" class="mono sm">prepare()</text>
<rect x="284" y="40" width="112" height="70" rx="10" class="bx"/>
<text x="340" y="68" text-anchor="middle" class="b">3 Run</text>
<text x="340" y="92" text-anchor="middle" class="mono sm">execute()</text>
<rect x="416" y="40" width="112" height="70" rx="10" class="bx"/>
<text x="472" y="68" text-anchor="middle" class="b">4 Get rows</text>
<text x="472" y="92" text-anchor="middle" class="mono sm">fetchAll()</text>
<rect x="556" y="40" width="112" height="70" rx="10" class="c5"/>
<text x="612" y="68" text-anchor="middle" class="b w">5 Close</text>
<text x="612" y="92" text-anchor="middle" class="mono sm w">$conn=null</text>
<line x1="132" y1="75" x2="150" y2="75" class="ln" marker-end="url(#a24f2)"/>
<line x1="264" y1="75" x2="282" y2="75" class="ln" marker-end="url(#a24f2)"/>
<line x1="396" y1="75" x2="414" y2="75" class="ln" marker-end="url(#a24f2)"/>
<line x1="528" y1="75" x2="554" y2="75" class="ln" marker-end="url(#a24f2)"/>
<text x="278" y="132" text-anchor="middle" class="mono sm">try { ... } catch (PDOException $e) { ... }</text>
<text x="340" y="180" text-anchor="middle" class="sm">For INSERT the book uses $conn-&gt;exec($sql) in place of steps 2 to 4.</text>
</svg>`},
{cap:'A cookie is kept in the browser; a session is kept on the server. Only the session id travels in a cookie.', svg:`<svg viewBox="0 0 680 290" role="img" aria-label="The browser holds cookies lang equals marathi and a session id; the server holds the session data user Riya and cart 3 items; requests carry cookies to the server and pages come back">${mk('a24f3')}
<rect x="20" y="50" width="240" height="200" rx="10" class="bx"/>
<text x="140" y="34" text-anchor="middle" class="b">Browser (user's computer)</text>
<rect x="40" y="80" width="200" height="54" rx="8" class="hl"/>
<text x="140" y="104" text-anchor="middle" class="sm">cookie</text>
<text x="140" y="124" text-anchor="middle" class="mono sm">lang=marathi</text>
<rect x="40" y="160" width="200" height="54" rx="8" class="hl"/>
<text x="140" y="184" text-anchor="middle" class="sm">cookie (session id)</text>
<text x="140" y="204" text-anchor="middle" class="mono sm">PHPSESSID=abc123</text>
<rect x="420" y="50" width="240" height="200" rx="10" class="bx"/>
<text x="540" y="34" text-anchor="middle" class="b">Web server</text>
<rect x="440" y="80" width="200" height="134" rx="8" class="c5"/>
<text x="540" y="108" text-anchor="middle" class="sm w">session abc123</text>
<text x="540" y="146" text-anchor="middle" class="mono sm w">user = Riya</text>
<text x="540" y="176" text-anchor="middle" class="mono sm w">cart = 3 items</text>
<line x1="262" y1="110" x2="416" y2="110" class="ln" marker-end="url(#a24f3)"/>
<text x="340" y="100" text-anchor="middle" class="sm">request + cookies</text>
<line x1="418" y1="190" x2="264" y2="190" class="ln" marker-end="url(#a24f3)"/>
<text x="340" y="180" text-anchor="middle" class="sm">page (+ setcookie)</text>
<text x="340" y="278" text-anchor="middle" class="sm">Cookie data: on the client. Session data: on the server.</text>
</svg>`}
],
scen: [
{t:'College admission form', q:`A junior college wants students to fill an online admission form (name, gender) and save it in its PostgreSQL database "college". List the PHP pieces needed, in order.`, a:`1) An HTML form with <code>method="post"</code> and a submit button with <code>name="submit"</code>. 2) <code>$conn = new PDO("pgsql:host=localhost;dbname=college", user, password);</code> 3) <code>if (isset($_POST['submit']))</code> to check the click. 4) Read <code>$_POST["name"]</code> and <code>$_POST["gender"]</code>. 5) Build the INSERT query and run it with <code>$conn-&gt;exec($sql)</code> (or prepare + execute). 6) echo "New record created successfully". 7) <code>$conn = null;</code>`},
{t:'What is the output? (wrong password)', q:`The lab PostgreSQL password is "admin", but the program has:
${C(`
<?php
try {
  $conn = new PDO("pgsql:host=localhost;dbname=college", "postgres", "postgres");
  echo "Connected";
}
catch (PDOException $e) {
  echo "connection error " . $e->getMessage();
}
?>`)}`, a:`"Connected" is <b>not</b> printed. new PDO() fails and throws a <b>PDOException</b>, so control jumps to catch and the page shows <code>connection error</code> followed by the database's message (it starts with SQLSTATE and says the password authentication failed for user "postgres"). That is the purpose of try/catch: a clear message instead of a crash.`},
{t:'Shifting from PostgreSQL to MySQL', q:`The school moves its data from PostgreSQL to MySQL. What must change in a PDO program?`, a:`Only the <b>connection string</b> (and the username/password if different): <code>"mysql:host=localhost;dbname=college"</code> in place of <code>"pgsql:host=localhost;dbname=college"</code>. The rest of the PDO code (exec, prepare, execute, fetchAll) stays the same. This is the main advantage of PDO: a uniform method of access to multiple databases.`},
{t:'Shopping cart and language: cookie or session?', q:`An online stationery shop must (a) remember the user's preferred language for the next 30 days, even after the browser is closed, and (b) keep the logged-in user's cart while they move between pages. Cookie or session for each?`, a:`(a) <b>Cookie</b>: a small, non-secret value stored on the user's computer with an expiry date. (b) <b>Session</b>: user information stored on the server and available on all pages. Login details and cart contents should stay on the server, not in a cookie the user can edit.`},
{t:'What is the output? (exec returns a count)', q:`The table student has 3 rows with gender 'other'.
${C(`
<?php
$conn = new PDO("pgsql:host=localhost;dbname=college", "postgres", "postgres");
$n = $conn->exec("DELETE FROM student WHERE gender = 'other'");
echo $n . " rows deleted";
$conn = null;
?>`)}`, a:`<code>3 rows deleted</code><br><b>exec()</b> runs the SQL and returns the <b>number of rows affected</b>. For one INSERT it returns 1.`}
],
mist: [
'Forgetting to enable the PostgreSQL extensions in php.ini → you get "could not find driver"; add extension=php_pdo_pgsql.dll (and php_pgsql.dll) and restart Apache.',
'Writing $conn.exec($sql) as in JavaScript → PHP calls an object\'s method with -&gt; : $conn-&gt;exec($sql).',
'Running the INSERT without isset($_POST[\'submit\']) → it runs on every page load and inserts empty rows.',
'Writing "$conn -&gt; null" to close → the correct statement is $conn = null;',
'Saying "a cookie is stored on the server" → a cookie is on the user\'s computer; a session is on the server.'
],
qa: [
{q:'What is PDO? Write the statement to connect PHP with a PostgreSQL database and explain its parameters.', a:`PDO (PHP Data Object) is a class that helps connect PHP code with almost any database server. It provides a database access layer with a uniform method of access to multiple databases; the database can be switched by changing the connection string.${C(`
$conn = new PDO("pgsql:host=localhost;dbname=college", "postgres", "postgres");`)}Parameters: 1) server host name or IP address and database name, 2) database username, 3) database password. $conn is the connectivity object.`},
{q:'Explain the use of isset(), exec(), prepare(), fetchAll() and getMessage().', a:`<b>isset()</b>: checks whether a variable has a value; used to know if the submit button was clicked.<br><b>exec()</b>: executes an SQL statement through the connection object: <code>$conn-&gt;exec($sql)</code>.<br><b>prepare()</b>: the secure way to execute SQL queries; followed by execute().<br><b>fetchAll()</b>: gets all the records from the result and stores them in a variable.<br><b>getMessage()</b>: prints the error message of a PDOException object $e.`},
{q:'Differentiate between cookies and sessions.', a:`<div class="tbl"><table><tr><th>Cookie</th><th>Session</th></tr><tr><td>Small text file the server sends to the user's computer</td><td>User information stored on the server</td></tr><tr><td>Identifies the user/machine and tracks activities; sent along with every request</td><td>Maintains user information on all the pages of the web application</td></tr><tr><td>e.g. stores visited pages to optimise search</td><td>e.g. logging in to Gmail also gives access to YouTube</td></tr></table></div>`},
{q:'Why are try and catch used in database programs?', a:`PDO exceptions handle errors. Anything done with PDO should be wrapped in a try/catch block. The code that may give an error (connecting, running a query) is put in <code>try { }</code>, and the code that handles the error is put in <code>catch (PDOException $e) { }</code>, where <code>$e-&gt;getMessage()</code> shows what went wrong. The program shows a clear message instead of stopping with a fatal error.`},
{q:'Write PHP code to display all records (name and gender) of the table student from the database college.', a:`${C(`
<?php
try {
  $conn = new PDO("pgsql:host=localhost;dbname=college", "postgres", "postgres");
  $sqlp = $conn->prepare("select * from student");
  $sqlp->execute();
  $result = $sqlp->fetchAll();
  echo "Name -- Gender<br>";
  foreach ($result as $row) {
    echo $row["name"] . " -- " . $row["gender"] . "<br>";
  }
}
catch (PDOException $e) {
  echo "connection error " . $e->getMessage();
}
$conn = null;
?>`)}`}
]
},

/* ===================================================== DAY 25 */
25: {
notes: [
{h:'Chapter 5 in one page', html:`
<div class="tbl"><table><tr><th>Topic</th><th>Remember</th></tr>
<tr><td>PHP</td><td>Hypertext Preprocessor; open source, server-side, embedded in HTML with &lt;?php ?&gt;; files .php; echo prints.</td></tr>
<tr><td>Server-side scripting</td><td>Script runs on the web server, makes dynamic HTML, only HTML goes to the browser. Needs parser + web server + browser.</td></tr>
<tr><td>Features (9)</td><td>Simple, interpreted, faster, open source, platform independent, case sensitive (variables), error reporting, real-time access monitoring, loosely typed.</td></tr>
<tr><td>Variables</td><td>$ + letter/_ ; letters, digits, _ ; case sensitive. Scope: local, global (global / $GLOBALS), static.</td></tr>
<tr><td>Data types (6)</td><td>String, Integer, Float, Boolean, Array, NULL; var_dump() shows type and value.</td></tr>
<tr><td>Comments</td><td>// and # single line; /* */ multi-line.</td></tr>
<tr><td>Control</td><td>if, if-else, else if, for, foreach (arrays only). Dot ( . ) joins strings.</td></tr>
<tr><td>String functions</td><td>strlen, str_word_count, strrev, strpos, str_replace, substr, strtolower, substr_count, ucwords, trim.</td></tr>
<tr><td>Arrays</td><td>array(); indexed (from 0), associative (key =&gt; value), multi-dimensional; count(), unset().</td></tr>
<tr><td>Functions</td><td>function name($args) { ... return ...; } Names not case sensitive; run only when called.</td></tr>
<tr><td>Forms</td><td>$_GET (URL, visible, limit, bookmark, never passwords) vs $_POST (hidden, no limit, file upload). Both superglobals.</td></tr>
<tr><td>Database</td><td>PDO; new PDO(dsn, user, pass); isset, exec, prepare, execute, fetchAll; try/catch PDOException; $conn = null.</td></tr>
<tr><td>Cookie / session</td><td>Cookie: on user's computer, sent with requests. Session: on server, keeps user info on all pages.</td></tr></table></div>
<p><b>Exercise answer key (p. 77–78):</b> Q1: server, interpreted, $, array, arguments. Q2: F, F, T, F, T. Q3: b) .php, a) outside, c) substr(). Q4: Integer &amp; Array; // &amp; #. Q5: indexed, associative, multidimensional; local, global, static.</p>
<div class="note exam"><b>Practical journal</b>File at least <b>3</b> of the 7 PHP SOPs below. Every program follows the same pattern: form → isset → read $_POST → process → echo.</div>`},
{h:'SOP 1 (voting) and SOP 2 (vowels)', html:`
<p><b>SOP 1</b>: check if a person is eligible to vote. Minimum age 18; use a PHP function and a decision-making statement.</p>
${C(`
<html>
<body>
<form method="post">
Name: <input type="text" name="name" required><br>
Age: <input type="number" name="age" min="1" required><br>
<input type="submit" name="submit" value="Check">
</form>
<?php
function checkVote($name, $age)
{
  if ($age >= 18)
    echo "$name, you are eligible to vote.";
  else
    echo "$name, you are NOT eligible to vote. Wait " . (18 - $age) . " more years.";
}
if (isset($_POST['submit']))
{
  checkVote($_POST['name'], $_POST['age']);
}
?>
</body>
</html>`)}
<p>Name Sneha, age 15 → <code>Sneha, you are NOT eligible to vote. Wait 3 more years.</code> Age exactly 18 → eligible, because the test is <b>&gt;=</b>.</p>
<p><b>SOP 2</b>: a PHP function to count the vowels (a, e, i, o, u) in a string accepted through an HTML form.</p>
${C(`
<html>
<body>
<form method="post">
Enter a string: <input type="text" name="str" required>
<input type="submit" name="submit" value="Count Vowels">
</form>
<?php
function countVowels($s)
{
  $s = strtolower($s);          // so A and a both count
  $count = 0;
  for ($i = 0; $i < strlen($s); $i++)
  {
    $ch = $s[$i];               // one character
    if ($ch == 'a' || $ch == 'e' || $ch == 'i' || $ch == 'o' || $ch == 'u')
      $count++;
  }
  return $count;
}
if (isset($_POST['submit']))
{
  $str = $_POST['str'];
  echo "String : $str <br>";
  echo "Total vowels : " . countVowels($str);
}
?>
</body>
</html>`)}
<p>Input "Information Technology" → <code>Total vowels : 8</code> (I, o, a, i, o in Information; e, o, o in Technology). <code>$s[$i]</code> reads the character at position $i.</p>`},
{h:'SOP 3 (associative array) and SOP 4 (marks)', html:`
<p><b>SOP 3</b>: on an associative array: display elements with keys, display the size, delete an element at a given index (key).</p>
${C(`
<?php
$stud = array("Riya"=>85, "Aman"=>72, "Sara"=>90, "Omkar"=>66);

echo "<b>Elements with keys:</b><br>";
foreach ($stud as $key => $value)
  echo "$key : $value <br>";

echo "Size of array : " . count($stud) . "<br>";

unset($stud["Aman"]);            // delete the element with key Aman
echo "<b>After deleting Aman:</b><br>";
foreach ($stud as $key => $value)
  echo "$key : $value <br>";
echo "Size of array : " . count($stud);
?>`)}
<p><b>Output:</b> Riya : 85, Aman : 72, Sara : 90, Omkar : 66 (one per line), <code>Size of array : 4</code>, then after deleting: Riya : 85, Sara : 90, Omkar : 66, <code>Size of array : 3</code>.</p>
<p><b>SOP 4</b>: save marks of English, Hindi, Marathi, Maths and IT in an array; display each subject's marks, the total and the percentage.</p>
${C(`
<?php
$marks = array("English"=>75, "Hindi"=>64, "Marathi"=>88,
               "Maths"=>92, "Information Technology"=>95);
$total = 0;
foreach ($marks as $sub => $m)
{
  echo "$sub : $m <br>";
  $total = $total + $m;
}
$per = $total * 100 / 500;      // each subject out of 100
echo "Total marks : $total / 500 <br>";
echo "Percentage : $per %";
?>`)}
<p><b>Output ends with:</b> <code>Total marks : 414 / 500</code> and <code>Percentage : 82.8 %</code> (75+64+88+92+95 = 414; 414 × 100 ÷ 500 = 82.8).</p>`},
{h:'SOP 5 (5 students, multi-dimensional array, foreach)', html:`
${C(`
<?php
$result = array(
  "Riya"  => array("English"=>75, "Hindi"=>64, "Marathi"=>88, "Maths"=>92, "IT"=>95),
  "Aman"  => array("English"=>60, "Hindi"=>70, "Marathi"=>65, "Maths"=>80, "IT"=>85),
  "Sara"  => array("English"=>90, "Hindi"=>85, "Marathi"=>80, "Maths"=>95, "IT"=>98),
  "Omkar" => array("English"=>55, "Hindi"=>60, "Marathi"=>58, "Maths"=>62, "IT"=>70),
  "Neha"  => array("English"=>70, "Hindi"=>75, "Marathi"=>72, "Maths"=>68, "IT"=>80)
);
echo "<table border='1'>";
echo "<tr><th>Name</th><th>Total</th><th>Percentage</th></tr>";
foreach ($result as $name => $marks)        // outer loop: each student
{
  $total = 0;
  foreach ($marks as $sub => $m)            // inner loop: each subject
    $total = $total + $m;
  $per = $total * 100 / 500;
  echo "<tr><td>$name</td><td>$total</td><td>$per %</td></tr>";
}
echo "</table>";
?>`)}
<p><b>Output (a table):</b></p>
<div class="tbl"><table><tr><th>Name</th><th>Total</th><th>Percentage</th></tr><tr><td>Riya</td><td>414</td><td>82.8 %</td></tr><tr><td>Aman</td><td>360</td><td>72 %</td></tr><tr><td>Sara</td><td>448</td><td>89.6 %</td></tr><tr><td>Omkar</td><td>305</td><td>61 %</td></tr><tr><td>Neha</td><td>365</td><td>73 %</td></tr></table></div>
<p><b>$total = 0 must be inside the outer loop</b>, so each student's total starts from zero. If it is put before the outer loop, totals keep adding up across students.</p>`},
{h:'SOP 6 (electricity bill)', html:`
<p>Accept the units; first 100 units Rs 4 each, next 100 units Rs 5 each, all units after that Rs 6 each.</p>
${C(`
<html>
<body>
<form method="post">
Enter units consumed: <input type="number" name="units" min="0" required>
<input type="submit" name="submit" value="Calculate Bill">
</form>
<?php
function calcBill($u)
{
  if ($u <= 100)
    $bill = $u * 4;
  else if ($u <= 200)
    $bill = 100 * 4 + ($u - 100) * 5;
  else
    $bill = 100 * 4 + 100 * 5 + ($u - 200) * 6;
  return $bill;
}
if (isset($_POST['submit']))
{
  $units = $_POST['units'];
  echo "Units consumed : $units <br>";
  echo "Electricity bill : Rs. " . calcBill($units);
}
?>
</body>
</html>`)}
<div class="tbl"><table><tr><th>Units</th><th>Working</th><th>Bill</th></tr>
<tr><td>80</td><td>80 × 4</td><td>Rs. 320</td></tr>
<tr><td>150</td><td>100 × 4 + 50 × 5 = 400 + 250</td><td>Rs. 650</td></tr>
<tr><td>250</td><td>100 × 4 + 100 × 5 + 50 × 6 = 400 + 500 + 300</td><td>Rs. 1200</td></tr></table></div>
<p>Common error: writing <code>$u * 6</code> for 250 units (Rs 1500). Only the units <b>above 200</b> are charged at Rs 6.</p>`},
{h:'SOP 7 (insert roll number and name into PostgreSQL)', html:`
<p>First, in PostgreSQL: <code>CREATE TABLE studentinfo (rollno int PRIMARY KEY, name varchar(30));</code> inside the database college.</p>
${C(`
<html>
<body>
<h2>Student Entry</h2>
<form method="post">
Roll No: <input type="number" name="rollno" required><br>
Name: <input type="text" name="name" required><br>
<input type="submit" name="submit" value="Save">
</form>
<?php
$servername = "pgsql:host=localhost;dbname=college";
$username = "postgres";
$password = "postgres";
try
{
  $conn = new PDO($servername, $username, $password);
  if (isset($_POST['submit']))
  {
    $rollno = $_POST['rollno'];
    $name = $_POST['name'];
    $sql = $conn->prepare("INSERT INTO studentinfo (rollno, name) VALUES (?, ?)");
    $sql->execute([$rollno, $name]);
    echo "New record created successfully";
  }
}
catch (PDOException $e)
{
  echo "connection error " . $e->getMessage();
}
$conn = null;
?>
</body>
</html>`)}
<p>Enter 12 and Riya, click Save → <code>New record created successfully</code>. In the journal you may also write the book's style: <code>$sql = "INSERT INTO studentinfo (rollno, name) VALUES ('".$rollno."', '".$name."')"; $conn-&gt;exec($sql);</code> The prepare version is safer. Entering the same roll number twice is rejected by PRIMARY KEY, so the catch block prints the error.</p>`},
{h:'Exercise Q7 programs', html:`
<p><b>Q7(1) Square of a number using a form</b> (two files):</p>
${C(`
<!-- square.html -->
<form action="square.php" method="post">
Enter a number: <input type="number" name="num" required>
<input type="submit" value="Find Square">
</form>`)}
${C(`
<?php
// square.php
$n = $_POST["num"];
echo "Square of $n is " . ($n * $n);
?>`)}
<p>Input 9 → <code>Square of 9 is 81</code>.</p>
<p><b>Q7(2) Count the number of words in a given string</b>:</p>
${C(`
<?php
$str = "Maharashtra State Board of Secondary Education";
echo "Given string : $str <br>";
echo "Number of words : " . str_word_count($str);
?>`)}
<p>Output: <code>Number of words : 6</code>.</p>
<p><b>Q7(3) Two connected PHP pages</b> (name and password on page 1, shown on page 2): page1 has <code>&lt;form action="page2.php" method="post"&gt;</code> with inputs <code>name="uname"</code> and <code>type="password" name="pwd"</code>; page2.php prints <code>$_POST["uname"]</code> and <code>$_POST["pwd"]</code>. Full code is in Day 23's exam Q&amp;A.</p>`}
],
figs: [
{cap:'The five-step pattern behind every PHP SOP program.', svg:`<svg viewBox="0 0 680 180" role="img" aria-label="Five steps in a row: HTML form, check isset, read POST, process with if or loops, show with echo">${mk('a25f1')}
<rect x="20" y="40" width="112" height="80" rx="10" class="c5"/>
<text x="76" y="72" text-anchor="middle" class="b w">1 Form</text>
<text x="76" y="98" text-anchor="middle" class="mono sm w">method=post</text>
<rect x="152" y="40" width="112" height="80" rx="10" class="bx"/>
<text x="208" y="72" text-anchor="middle" class="b">2 Clicked?</text>
<text x="208" y="98" text-anchor="middle" class="mono sm">isset()</text>
<rect x="284" y="40" width="112" height="80" rx="10" class="bx"/>
<text x="340" y="72" text-anchor="middle" class="b">3 Read</text>
<text x="340" y="98" text-anchor="middle" class="mono sm">$_POST[..]</text>
<rect x="416" y="40" width="112" height="80" rx="10" class="bx"/>
<text x="472" y="72" text-anchor="middle" class="b">4 Process</text>
<text x="472" y="98" text-anchor="middle" class="mono sm">if / for</text>
<rect x="548" y="40" width="112" height="80" rx="10" class="c5"/>
<text x="604" y="72" text-anchor="middle" class="b w">5 Show</text>
<text x="604" y="98" text-anchor="middle" class="mono sm w">echo</text>
<line x1="132" y1="80" x2="150" y2="80" class="ln" marker-end="url(#a25f1)"/>
<line x1="264" y1="80" x2="282" y2="80" class="ln" marker-end="url(#a25f1)"/>
<line x1="396" y1="80" x2="414" y2="80" class="ln" marker-end="url(#a25f1)"/>
<line x1="528" y1="80" x2="546" y2="80" class="ln" marker-end="url(#a25f1)"/>
<text x="340" y="158" text-anchor="middle" class="sm">Wrap repeated work in a function; use foreach for arrays.</text>
</svg>`},
{cap:'Electricity bill slabs for 250 units: each slab is charged at its own rate.', svg:`<svg viewBox="0 0 680 240" role="img" aria-label="A bar for 250 units split into 100 units at Rs 4 equal 400, 100 units at Rs 5 equal 500, and 50 units at Rs 6 equal 300; total Rs 1200">
<text x="340" y="30" text-anchor="middle" class="lg">250 units</text>
<rect x="60" y="50" width="200" height="80" class="c5"/>
<text x="160" y="84" text-anchor="middle" class="w">100 × Rs 4</text>
<text x="160" y="110" text-anchor="middle" class="b w">= 400</text>
<rect x="260" y="50" width="200" height="80" class="c3"/>
<text x="360" y="84" text-anchor="middle" class="w">100 × Rs 5</text>
<text x="360" y="110" text-anchor="middle" class="b w">= 500</text>
<rect x="460" y="50" width="100" height="80" class="c6"/>
<text x="510" y="84" text-anchor="middle" class="w">50 × Rs 6</text>
<text x="510" y="110" text-anchor="middle" class="b w">= 300</text>
<line x1="60" y1="130" x2="60" y2="145" class="ln"/>
<line x1="260" y1="130" x2="260" y2="145" class="ln"/>
<line x1="460" y1="130" x2="460" y2="145" class="ln"/>
<line x1="560" y1="130" x2="560" y2="145" class="ln"/>
<text x="60" y="164" text-anchor="middle" class="sm">0</text>
<text x="260" y="164" text-anchor="middle" class="sm">100</text>
<text x="460" y="164" text-anchor="middle" class="sm">200</text>
<text x="560" y="164" text-anchor="middle" class="sm">250</text>
<rect x="160" y="182" width="360" height="44" rx="10" class="hl"/>
<text x="340" y="210" text-anchor="middle" class="b">Total = 400 + 500 + 300 = Rs 1200</text>
</svg>`},
{cap:'Chapter 5 at a glance.', svg:`<svg viewBox="0 0 680 350" role="img" aria-label="Mind map with PHP Chapter 5 in the centre and eight topics around it: features, variables and scope, data types, control and strings, arrays and foreach, functions and forms, GET versus POST, PDO cookie and session">
<line x1="115" y1="80" x2="260" y2="150" class="ln"/>
<line x1="340" y1="80" x2="340" y2="150" class="ln"/>
<line x1="565" y1="80" x2="420" y2="150" class="ln"/>
<line x1="210" y1="180" x2="245" y2="180" class="ln"/>
<line x1="435" y1="180" x2="470" y2="180" class="ln"/>
<line x1="115" y1="280" x2="260" y2="210" class="ln"/>
<line x1="340" y1="280" x2="340" y2="210" class="ln"/>
<line x1="565" y1="280" x2="420" y2="210" class="ln"/>
<rect x="245" y="150" width="190" height="60" rx="10" class="c5"/>
<text x="340" y="186" text-anchor="middle" class="lg w">PHP (Ch 5)</text>
<rect x="20" y="30" width="190" height="50" rx="10" class="bx"/>
<text x="115" y="60" text-anchor="middle">9 features</text>
<rect x="245" y="30" width="190" height="50" rx="10" class="bx"/>
<text x="340" y="60" text-anchor="middle">Variables, scope</text>
<rect x="470" y="30" width="190" height="50" rx="10" class="bx"/>
<text x="565" y="60" text-anchor="middle">6 data types</text>
<rect x="20" y="155" width="190" height="50" rx="10" class="bx"/>
<text x="115" y="185" text-anchor="middle">if, for, strings</text>
<rect x="470" y="155" width="190" height="50" rx="10" class="bx"/>
<text x="565" y="185" text-anchor="middle">Arrays, foreach</text>
<rect x="20" y="280" width="190" height="50" rx="10" class="bx"/>
<text x="115" y="310" text-anchor="middle">Functions, forms</text>
<rect x="245" y="280" width="190" height="50" rx="10" class="bx"/>
<text x="340" y="310" text-anchor="middle">GET vs POST</text>
<rect x="470" y="280" width="190" height="50" rx="10" class="bx"/>
<text x="565" y="310" text-anchor="middle">PDO, cookie, session</text>
</svg>`}
],
scen: [
{t:'What is the output? (bill function)', q:`Using calcBill() from SOP 6:
${C(`
<?php
echo calcBill(150) . " " . calcBill(200) . " " . calcBill(201);
?>`)}`, a:`<code>650 900 906</code><br>150: 400 + 50×5 = 650. 200: 400 + 100×5 = 900 (200 is still in the second slab because the test is &lt;= 200). 201: 400 + 500 + 1×6 = 906.`},
{t:'What is the output? (mixed chapter)', q:`${C(`
<?php
$s = array("php", "html", "css");
$out = "";
foreach ($s as $v)
  $out .= strtoupper($v) . "-";
echo $out . count($s) . " " . strlen($out);
?>`)}`, a:`<code>PHP-HTML-CSS-3 13</code><br>.= keeps adding each word in capitals followed by "-": "PHP-HTML-CSS-" (13 characters). Then count($s) = 3 is joined, and strlen($out) is 13 (measured before the 3 is added, because $out itself was not changed).`},
{t:'What is the output? (static + function)', q:`${C(`
<?php
function token() {
  static $t = 100;
  $t++;
  return "T" . $t;
}
echo token() . " " . token() . " " . token();
?>`)}`, a:`<code>T101 T102 T103</code><br>A bank-counter token machine: the static $t remembers its value, so each call gives the next number.`},
{t:'A total that keeps growing', q:`In Sakshi's SOP 5 program, the totals come out as 414, 774, 1222... instead of 414, 360, 448. What is wrong?`, a:`She wrote <code>$total = 0;</code> <b>before the outer foreach</b>, so each student's marks are added on top of the previous student's. Move <code>$total = 0;</code> to the <b>first line inside</b> the outer loop.`},
{t:'Which SOP matches the task?', q:`An examiner says: "Accept a string from the user through a form and use your own function to return how many a, e, i, o, u it contains." Which SOP is this, and what are the 3 must-have parts?`, a:`<b>PHP SOP 2</b>. Must have: (1) an HTML form with a text input and submit; (2) a user-defined function that loops through the string (strlen + $s[$i]) and <b>returns</b> the count; (3) reading the value with $_POST inside <code>if (isset($_POST['submit']))</code> and echoing the result.`}
],
mist: [
'Forgetting name="submit" on the submit button and then testing isset($_POST[\'submit\']) → the check is never true, so nothing prints.',
'Percentage as $total / 5 when each subject is out of 100 → this works only for 5 subjects of 100 marks; write $total * 100 / 500 (or / (count($marks) * 100)) to show the method.',
'Bill slab written as $units * 6 for all units above 200 → only (units − 200) are at Rs 6; the first 200 are at 4 and 5.',
'Missing closing ?&gt; or a closing brace } → "syntax error, unexpected end of file"; count your { and } pairs.',
'Writing the output in the journal without running the program → run every SOP in XAMPP and copy the real output.'
],
qa: [
{q:'Write a PHP program to check whether a person is eligible to vote using a function. (PHP SOP 1, 4 marks)', a:`${C(`
<?php
function checkVote($name, $age)
{
  if ($age >= 18)
    echo "$name is eligible to vote.<br>";
  else
    echo "$name is not eligible to vote.<br>";
}
checkVote("Aarav", 20);
checkVote("Sneha", 15);
?>`)}Output: <code>Aarav is eligible to vote.</code> / <code>Sneha is not eligible to vote.</code>`},
{q:'Write a PHP program to calculate the electricity bill: first 100 units Rs 4, next 100 units Rs 5, remaining units Rs 6.', a:`${C(`
<?php
$units = 250;
if ($units <= 100)
  $bill = $units * 4;
else if ($units <= 200)
  $bill = 100 * 4 + ($units - 100) * 5;
else
  $bill = 100 * 4 + 100 * 5 + ($units - 200) * 6;
echo "Units : $units <br>";
echo "Bill : Rs. $bill";
?>`)}Output: <code>Bill : Rs. 1200</code>. (For the practical, accept units through a form as in SOP 6.)`},
{q:'Write a PHP program to save the marks of 5 subjects in an array and display the total and percentage. (SOP 4)', a:`${C(`
<?php
$marks = array("English"=>75, "Hindi"=>64, "Marathi"=>88, "Maths"=>92, "IT"=>95);
$total = 0;
foreach ($marks as $sub => $m) {
  echo "$sub : $m <br>";
  $total = $total + $m;
}
echo "Total : $total <br>";
echo "Percentage : " . ($total * 100 / 500) . " %";
?>`)}Output ends: <code>Total : 414</code>, <code>Percentage : 82.8 %</code>.`},
{q:'Write PHP code to insert a roll number and name, accepted from the user, into a PostgreSQL table. (SOP 7)', a:`Form with <code>method="post"</code>, inputs rollno and name, and a submit button named submit. Then:${C(`
<?php
try {
  $conn = new PDO("pgsql:host=localhost;dbname=college", "postgres", "postgres");
  if (isset($_POST['submit'])) {
    $st = $conn->prepare("INSERT INTO studentinfo (rollno, name) VALUES (?, ?)");
    $st->execute([$_POST['rollno'], $_POST['name']]);
    echo "New record created successfully";
  }
}
catch (PDOException $e) {
  echo "connection error " . $e->getMessage();
}
$conn = null;
?>`)}`},
{q:'Fill in the blanks: (1) PHP is ____ side scripting language. (2) PHP is ____ language, i.e. there is no need for compilation. (3) Information can be passed to functions through ____.', a:`(1) <b>server</b> (2) <b>interpreted</b> (3) <b>arguments</b>`},
{q:'Explain any two features of PHP and list its data types. (3 marks)', a:`<b>Open source</b>: PHP is free; you need not pay to download and use it. <b>Platform independent</b>: PHP code runs on Linux, Unix, Mac OS X and Windows. <b>Data types:</b> String, Integer, Float, Boolean, Array, NULL.`}
]
}

  });
})();
