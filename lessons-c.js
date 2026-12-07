(function(){
const chars = 'learn php daily'.split('');
const rng = (a, b) => Array.from({length:b - a}, (_, i) => a + i);
const st0 = [{l:6, v:{}, n:'First call to myCount().'},
 {l:2, v:{'$c':0}, n:'<b>static $c = 0</b> is created the first time only.'},
 {l:3, v:{'$c':0}, o:'0', n:'echo prints 0.'},
 {l:4, v:{'$c':1}, o:'0', n:'$c++ makes it 1. The function ends, but a static variable is <b>not deleted</b>.'},
 {l:7, v:{'$c':1}, o:'0', n:'Second call.'},
 {l:2, v:{'$c':1}, o:'0', n:'static line is skipped now: $c still has 1.'},
 {l:3, v:{'$c':1}, o:'0\n1', n:'echo prints 1.'},
 {l:4, v:{'$c':2}, o:'0\n1', n:'$c becomes 2.'},
 {l:8, v:{'$c':2}, o:'0\n1', n:'Third call.'},
 {l:3, v:{'$c':2}, o:'0\n1\n2', n:'Prints 2. Without static, the output would be 0 0 0, because a normal local variable is deleted when the function ends.'},
 {l:4, v:{'$c':3}, o:'0\n1\n2', n:'Done. Output: 0, 1, 2.'}];
const bill = [{l:0, v:{'$units':250}, n:'250 units used.'},
 {l:1, v:{'$units':250}, n:'Is 250 &lt;= 100? No.'},
 {l:3, v:{'$units':250}, n:'Is 250 &lt;= 200? No.'},
 {l:6, v:{'$units':250, '$bill':1200}, n:'So the else part: first 100 × 4 = 400, next 100 × 5 = 500, remaining 50 × 6 = 300. Total <b>1200</b>.'},
 {l:7, v:{'$units':250, '$bill':1200}, o:'Bill = Rs. 1200', n:'echo with "." joining the text and the number.'}];

window.LESSONS.push(
/* ================= DAY 19 ================= */
{day:19, ch:5, short:'PHP intro', title:'Introduction to PHP and server-side scripting',
goal:'Understand where PHP runs, its features, and run the first PHP program in XAMPP.',
learn:`<h3>PHP = Hypertext Preprocessor</h3>
<p>A widely used, <b>open source</b>, general-purpose scripting language, especially for web development, which can be <b>embedded into HTML</b>. It runs on Linux, Unix, Mac OS X and Windows, works with servers like XAMPP, Apache, NGINX and lighttpd, supports many databases, and is free from <b>www.php.net</b>.</p>
<h3>Server-side scripting</h3>
<p>The browser asks for a page, the <b>web server runs the script</b>, and only the generated HTML is sent back. Used to collect form data, generate dynamic content and send/receive cookies. Three things are needed: the <b>PHP parser</b>, a <b>web server</b> and a <b>web browser</b>. PHP hides its code from the user.</p>
<h3>Features</h3>
<p><b>Simple</b> · <b>Interpreted</b> (no compiling) · <b>Faster</b> than JSP and ASP · <b>Open source</b> · <b>Platform independent</b> · <b>Case sensitive</b> for variables · <b>Error reporting</b> constants · <b>Real-time access monitoring</b> (access log) · <b>Loosely typed</b> (no need to declare data type).</p>
<h3>First program</h3>
<pre class="code"><code>&lt;?php
  echo "Hello World!";
?&gt;</code></pre>
<ol><li>Save as <b>first.php</b> (extension .php).</li><li>Put it in a folder inside <b>C:/xampp/htdocs</b> (Windows) or <b>/var/www/html</b> (Linux).</li><li>Start Apache in XAMPP. Open <b>http://localhost/foldername/first.php</b>.</li></ol>
<div class="note"><b>Case sensitivity</b>Variable names are case sensitive. Keywords (if, else, echo...), function names and class names are not. So ECHO, echo and EcHO all work.</div>
<div class="note"><b>Frameworks</b>Laravel (MVC, caching, security, authentication) and Symfony (reusable components).</div>`,
anim:{type:'flow', title:'What happens when you open a .php page', nodes:[{id:'b', label:'Browser', icon:'browser'},{id:'w', label:'Apache web server', icon:'server'},{id:'p', label:'PHP parser', icon:'chip'}], steps:[
 {f:'b', t:'w', m:'GET /first.php', n:'You type localhost/first.php. The browser requests the file from the web server.'},
 {f:'w', t:'p', m:'first.php', n:'The server sees .php and hands the file to the PHP parser.'},
 {f:'p', m:'runs echo', n:'PHP runs the code between &lt;?php and ?&gt; on the server.'},
 {f:'p', t:'w', m:'<h1>..Hello World!', n:'The output is plain HTML.'},
 {f:'w', t:'b', m:'HTML only', n:'The browser receives only HTML. View Source shows "Hello World!", never the PHP code. That is why server-side is secure.'}]},
try:{php:`
<!DOCTYPE html>
<html>
<body>
<h1>My First PHP Page</h1>
<?php
  echo "Hello World!<br>";
  ECHO "Hello World!<br>";
  EcHO "Hello World!<br>";
?>
</body>
</html>`, file:'first.php', out:'<h1>My First PHP Page</h1>Hello World!<br>Hello World!<br>Hello World!<br>', task:'<p><b>Predict:</b> will ECHO and EcHO cause an error? Write your guess, then reveal. Then install XAMPP on the lab computer and run this file for real.</p>'},
quiz:[
 {q:'PHP stands for:', o:['Personal Home Page','Hypertext Preprocessor','Private Hosting Program','Hyper Page Processor'], a:1},
 {q:'PHP is ______ side scripting language.', fill:['server'], why:'Textbook Q1(1).'},
 {q:'PHP is ______ language, i.e. there is no need for compilation.', fill:['interpreted'], why:'Textbook Q1(2).'},
 {q:'The program file of PHP has the extension:', o:['.asp','.php','.js','.txt'], a:1, why:'Textbook Q3(1).'},
 {q:'PHP is a platform dependent scripting language.', tf:false, why:'Textbook Q2(1).'},
 {q:'PHP cannot be embedded along with HTML tags.', tf:false, why:'Textbook Q2(4).'},
 {q:'On Windows, PHP files are saved in:', o:['C:/xampp/htdocs','C:/Windows','/var/www/html','Desktop'], a:0}],
hw:'Install XAMPP on the lab computer. Make mydemo.php that prints "Hurray !!! First PHP Program is working" and open it at http://localhost/mydemo.php. Exercise Q6(1) and Q6(3).'},

/* ================= DAY 20 ================= */
{day:20, ch:5, short:'Variables', title:'PHP variables, scope, data types and comments',
goal:'Name variables correctly, understand local, global and static scope, and know the 6 data types.',
learn:`<h3>Rules for PHP variables</h3>
<ul><li>Starts with <b>$</b>, then the name: <code>$marks</code></li><li>Name starts with a <b>letter or underscore</b>, never a number</li><li>Only letters, digits and _ (A-z, 0-9, _)</li><li>Case sensitive: <b>$age and $AGE are different</b></li></ul>
<h3>Three scopes</h3>
<ul><li><b>Global</b>: declared outside a function; used only outside. To use inside, write <code>global $c;</code> (PHP also keeps globals in the array <code>$GLOBALS[index]</code>).</li>
<li><b>Local</b>: declared inside a function; used only inside it, deleted when the function ends.</li>
<li><b>Static</b>: a local variable that is <b>not deleted</b>; it remembers its value between calls.</li></ul>
<h3>Data types (6)</h3>
<p><b>String, Integer, Float, Boolean, Array, NULL.</b> <code>var_dump($x)</code> shows the type and value (length for strings).</p>
<h3>Comments</h3>
<p>Single line: <code>//</code> or <code>#</code>. Multi-line: <code>/* ... */</code>. Comments are ignored when the code runs.</p>
<p>PHP operators are like JavaScript operators. Use <b>.</b> (dot) to join strings.</p>`,
anim:{type:'trace', title:'Trace: why static remembers', outLabel:'Browser output', code:`
<?php
function myCount() {
  static $c = 0;
  echo $c;
  $c++;
}
myCount();
myCount();
myCount();
?>`, steps:st0},
try:{php:`
<?php
$a = 20;
$c = 15;
function myFunction() {
  $b = 10;
  global $c;
  echo "<p>value of 'a' inside function is : $a </p>";
  echo "<p>value of 'b' inside function is : $b </p>";
  echo "<p>value of 'c' inside function is : $c </p>";
}
myFunction();
echo "<p>value of 'a' outside function is : $a </p>";
echo "<p>value of 'b' outside function is : $b </p>";
?>`, file:'scope.php', out:"<p>value of 'a' inside function is : </p><p>value of 'b' inside function is : 10 </p><p>value of 'c' inside function is : 15 </p><p>value of 'a' outside function is : 20 </p><p>value of 'b' outside function is : </p><p style='color:#a8551b;font:14px Arial'>(Newer PHP versions also print a 'Warning: Undefined variable' line for the two empty values.)</p>", task:'<p><b>Predict</b> all five lines. Hint: $a is global (not visible inside), $b is local (not visible outside), $c is made visible with <code>global</code>.</p>'},
quiz:[
 {q:'A variable starts with ______ sign followed by the variable name.', fill:['$','dollar'], why:'Textbook Q1(3).'},
 {q:'$age and $AGE are the same variable.', tf:false},
 {q:'The scope of a variable can be:', o:['local','global','universal','static','final','outside'], a:[0,1,3], why:'Textbook Q5(2).'},
 {q:'Single line comment in PHP is possible using:', o:['//','/* */','#','&lt;!-- --&gt;','$'], a:[0,2], why:'Textbook Q4(2).'},
 {q:'A variable declared ______ a function has global scope.', o:['outside','anywhere','inside','none'], a:0, why:'Textbook Q3(2).'},
 {q:'Which is a valid variable name?', o:['$1marks','$_marks','marks','$my-marks'], a:1},
 {q:'The ______ & ______ are valid datatypes in PHP.', o:['Double','Varchar','Integer','Array','BigInt'], a:[2,3], why:'Textbook Q4(1).'}],
hw:'Exercise Q6(2) rules to declare a variable and Q6(4) list the data types. Write program 5.4 (static) and its output.'},

/* ================= DAY 21 ================= */
{day:21, ch:5, short:'If & strings', title:'Control structures and string functions',
goal:'Use if, if-else and for in PHP, join strings with a dot, and use the 10 string functions.',
learn:`<h3>Control structures (same idea as JavaScript)</h3>
<pre class="code"><code>$marks = 80;
if ($marks >= 60)
{ echo "you passed with first class"; }
else
{ echo "you can do better"; }

for ($i = 1; $i &lt;= 5; $i++)
{ echo "The number is " . $i . "&lt;br&gt;"; }</code></pre>
<p>The <b>.</b> (dot) is used for <b>concatenation</b> (joining). <b>foreach</b> works only on arrays (next class).</p>
<h3>String functions</h3>
<div class="tbl"><table><tr><td>strlen()</td><td>length of a string</td></tr><tr><td>str_word_count()</td><td>number of words</td></tr><tr><td>strrev()</td><td>reverses a string</td></tr><tr><td>strpos()</td><td>position of the first match, or <b>false</b></td></tr><tr><td>str_replace()</td><td>replaces some characters with others</td></tr><tr><td>substr()</td><td>returns a part of a string</td></tr><tr><td>strtolower()</td><td>to lowercase</td></tr><tr><td>substr_count()</td><td>how many times a substring occurs</td></tr><tr><td>ucwords()</td><td>first character of each word to uppercase</td></tr><tr><td>trim()</td><td>removes whitespace from both sides</td></tr></table></div>`,
anim:{type:'array', title:'PHP string function lab', label:'$s = "learn php daily"  (index below)', chars:true, items:chars, ops:[
 {label:'strlen($s)', run:() => ({hi:rng(0, 15), m:'<b>15</b> characters, spaces included.'})},
 {label:'str_word_count($s)', run:() => ({hi:[], m:'<b>3</b> words.'})},
 {label:'strpos($s,"php")', run:() => ({hi:[6, 7, 8], m:'"php" starts at index <b>6</b>.'})},
 {label:'substr($s,6,3)', run:() => ({hi:[6, 7, 8], m:'From index 6, take 3 characters: <b>"php"</b>.'})},
 {label:'substr_count($s,"a")', run:() => ({hi:[2, 11], m:'"a" occurs <b>2</b> times.'})},
 {label:'ucwords($s)', run:st => ({st:'Learn Php Daily'.split('').map(v => ({v})), hi:[0, 6, 10], m:'<b>"Learn Php Daily"</b>: first letter of each word in capitals.'})},
 {label:'strrev($s)', run:st => ({st:st.map(x => x.v).reverse().map(v => ({v})), m:'<b>"yliad php nrael"</b>'})},
 {label:'str_replace("php","PHP",$s)', run:st => ({st:'learn PHP daily'.split('').map(v => ({v})), hi:[6, 7, 8], m:'<b>"learn PHP daily"</b>'})}]},
try:{php:`
<?php
$str = "Textbooks produced by Balbharati are also published in pdf format. ";
echo "<br>String: " . $str;
echo "<br>String Length : " . strlen($str);
echo "<br>String Word Count : " . str_word_count($str);
echo "<br>Reverse String : " . strrev($str);
echo "<br>Return position of string search : " . strpos($str, "Balbharati");
echo "<br>Replace string : " . str_replace("Balbharati", "State Board", $str);
?>`, file:'string.php', out:'<br>String: Textbooks produced by Balbharati are also published in pdf format. <br>String Length : 67<br>String Word Count : 10<br>Reverse String : .tamrof fdp ni dehsilbup osla era itarahblaB yb decudorp skoobtxeT<br>Return position of string search : 22<br>Replace string : Textbooks produced by State Board are also published in pdf format.', task:'<p><b>Predict</b> the length, word count and position (textbook program 5.8). Hint: the string ends with a space after "format."</p>'},
quiz:[
 {q:'The ______ function returns a part of a string.', o:['trim()','ucwords()','substr()','strpos()'], a:2, why:'Textbook Q3(3).'},
 {q:'Which function reverses a string?', o:['strrev()','reverse()','strflip()','rev()'], a:0},
 {q:'strlen() returns:', o:['number of words','length of the string','position','uppercase string'], a:1},
 {q:'Which operator joins (concatenates) strings in PHP?', o:['+','.','&amp;',','], a:1},
 {q:'If strpos() finds no match it returns:', o:['-1','0','false','null'], a:2},
 {q:'ucwords("i like php") gives:', o:['I LIKE PHP','I like php','I Like Php','i like php'], a:2},
 {q:'Which function counts the number of words?', fill:['str_word_count()','str_word_count']}],
hw:'Exercise Q7(2): count number of words in a given string. <b>PHP SOP 1</b>: voting eligibility with a function and if-else. Exercise Q6(5).'},

/* ================= DAY 22 ================= */
{day:22, ch:5, short:'Arrays', title:'PHP arrays and foreach',
goal:'Create indexed, associative and multi-dimensional arrays, and loop through them with foreach.',
learn:`<h3>One variable, many values</h3>
<p>The <b>array()</b> function creates an array. <b>count()</b> gives its length.</p>
<h3>1. Indexed array: numbered from 0</h3>
<pre class="code"><code>$subjects = array("English", "Hindi", "Marathi");
echo $subjects[0];            // English</code></pre>
<h3>2. Associative array: named keys</h3>
<pre class="code"><code>$student_mark = array("English"=>"75", "Hindi"=>"64", "Marathi"=>"88");
echo $student_mark['English'];   // 75</code></pre>
<p><b>=&gt;</b> associates a key with its value.</p>
<h3>3. Multi-dimensional array</h3>
<p>An array containing one or more arrays (e.g. marks of 5 students, each an array of 5 subjects: <b>PHP SOP 5</b>).</p>
<h3>foreach</h3>
<pre class="code"><code>foreach ($subjects as $value) { echo "$value &lt;br&gt;"; }
foreach ($student_mark as $key => $value) { echo "$key : $value"; }</code></pre>
<p>Each time round, the current element goes into $value and the pointer moves on, until the last element. To delete an element: <code>unset($arr["Hindi"]);</code> (needed for PHP SOP 3).</p>`,
anim:{type:'array', title:'Associative array lab', label:'$m = array("English"=>75, "Hindi"=>64, "Marathi"=>88)  (key below each box)', items:[75, 64, 88], keys:['English','Hindi','Marathi'], ops:[
 {label:'echo $m["English"]', run:st => { const i = st.findIndex(x => x.k === 'English'); return {hi:i > -1 ? [i] : [], m:i > -1 ? `Prints <b>${st[i].v}</b>. We use the key, not a number.` : 'English was removed.'}; }},
 {label:'count($m)', run:st => ({hi:st.map((_, i) => i), m:`<b>${st.length}</b> elements.`})},
 {label:'$m["Maths"] = 90', run:st => { if (!st.some(x => x.k === 'Maths')) st.push({k:'Maths', v:90}); return {st, hi:[st.length - 1], m:'A new key "Maths" with value 90 is added.'}; }},
 {label:'unset($m["Hindi"])', run:st => ({st:st.filter(x => x.k !== 'Hindi'), m:'The element with key "Hindi" is deleted.'})},
 {label:'foreach ... total', run:st => ({hi:st.map((_, i) => i), m:'foreach visits every element: ' + st.map(x => `${x.k} : ${x.v}`).join(', ') + `. Total = <b>${st.reduce((a, x) => a + x.v, 0)}</b>.`})}]},
try:{php:`
<?php
// PHP SOP 4: marks in an array, total and percentage
$marks = array("English"=>75, "Hindi"=>64, "Marathi"=>88,
               "Maths"=>92, "IT"=>95);
$total = 0;
foreach ($marks as $sub => $m)
{
  echo "$sub : $m <br>";
  $total = $total + $m;
}
$per = $total / (count($marks) * 100) * 100;
echo "Total = $total out of 500 <br>";
echo "Percentage = $per %";
?>`, file:'marks.php', out:'English : 75 <br>Hindi : 64 <br>Marathi : 88 <br>Maths : 92 <br>IT : 95 <br>Total = 414 out of 500 <br>Percentage = 82.8 %', task:'<p><b>Predict</b> the total and percentage. Then change the program for PHP SOP 5: 5 students, using a multi-dimensional array and nested foreach.</p>'},
quiz:[
 {q:'In PHP, three types of arrays are:', o:['Indexed','Simple','Associative','Multidimensional','Complex','General'], a:[0,2,3], why:'Textbook Q5(1).'},
 {q:'An ______ is a variable which can hold more than one value at a time.', fill:['array'], why:'Textbook Q1(4).'},
 {q:'Which function returns the length of an array?', o:['length()','count()','size()','strlen()'], a:1},
 {q:'Associative arrays use:', o:['numeric index','named keys','only strings','two dimensions'], a:1},
 {q:'Which symbol associates a key and a value?', o:['->','=>','::','=='], a:1},
 {q:'The foreach loop works only on arrays.', tf:true},
 {q:'The index of an indexed array starts at 1.', tf:false}],
hw:'<b>PHP SOP 3</b> (associative array: display with keys, size, delete an element), <b>SOP 4</b> and <b>SOP 5</b>.'},

/* ================= DAY 23 ================= */
{day:23, ch:5, short:'Functions & forms', title:'Functions, form handling, GET vs POST',
goal:'Write functions with arguments and return values, and receive form data with $_GET and $_POST.',
learn:`<h3>User-defined functions</h3>
<pre class="code"><code>function sum(int $x, int $y) {
  $z = $x + $y;
  return $z;          // send a value back
}
echo "5 + 10 = " . sum(5, 10);</code></pre>
<ul><li>Starts with the word <b>function</b>; runs only when called.</li><li>Name starts with a letter or _ (not a number); function names are <b>not</b> case sensitive.</li><li>Information is passed through <b>arguments</b> inside the brackets.</li></ul>
<h3>Form handling</h3>
<pre class="code"><code>&lt;form action="welcome.php" method="post"&gt;
  Name: &lt;input type="text" name="name"&gt;
&lt;/form&gt;
// welcome.php
Welcome &lt;?php echo $_POST["name"]; ?&gt;</code></pre>
<p><b>$_GET</b> and <b>$_POST</b> are <b>superglobals</b>: arrays available everywhere, in any function, class or file.</p>
<div class="tbl"><table><tr><th>GET</th><th>POST</th></tr><tr><td>Array of variables passed via <b>URL parameters</b></td><td>Passed via the <b>HTTP POST method</b> (in the body)</td></tr><tr><td>Visible to everyone in the URL</td><td>Invisible</td></tr><tr><td>Limit on amount of data</td><td>No limit; supports file upload</td></tr><tr><td>Page can be <b>bookmarked</b></td><td>Cannot be bookmarked</td></tr><tr><td>For non-sensitive data; <b>never for passwords</b></td><td>For sensitive data</td></tr></table></div>`,
anim:{type:'flow', title:'GET vs POST: where the data travels', nodes:[{id:'f', label:'Form in browser', icon:'browser'},{id:'s', label:'bmioutput.php on server', icon:'server'}], steps:[
 {f:'f', t:'s', m:'?weight=60&height=170', n:'<b>GET</b>: the data is added to the URL: bmioutput.php?weight=60&amp;height=170. Anyone can see it, and you can bookmark it.'},
 {f:'s', m:'$_GET["weight"]', n:'PHP reads it with $_GET["weight"] and $_GET["height"], then calculates BMI.'},
 {f:'s', t:'f', m:'BMI : 20.76', n:'The result page comes back.'},
 {f:'f', t:'s', m:'[hidden in body]', n:'<b>POST</b>: the same data travels hidden inside the request body. The URL stays clean, so use it for passwords.'},
 {f:'s', m:'$_POST["name"]', n:'PHP reads it with $_POST["..."].'}]},
try:{php:`
<?php
function Student($rollno, $name) {
  echo "Roll No is $rollno and Name is $name <br>";
}
Student(1, "Ashwini");
Student(2, "Raj");

function sum(int $x, int $y) {
  $z = $x + $y;
  return $z;
}
echo "5 + 10 = " . sum(5, 10) . "<br>";
echo "7 + 13 = " . sum(7, 13) . "<br>";
echo "2 + 4 = " . sum(2, 4);
?>`, file:'functions.php', out:'Roll No is 1 and Name is Ashwini <br>Roll No is 2 and Name is Raj <br>5 + 10 = 15<br>7 + 13 = 20<br>2 + 4 = 6', task:'<p><b>Predict</b> all lines. Then write Exercise Q7(1): an HTML form that sends a number, and square.php that prints its square using $_POST.</p>'},
quiz:[
 {q:'Information can be passed to functions through ______.', fill:['arguments','argument'], why:'Textbook Q1(5).'},
 {q:'$_POST is an array of variables passed via the URL parameters.', tf:false, why:'That is $_GET. Textbook Q2(2).'},
 {q:'GET should NEVER be used for sending sensitive information.', tf:true, why:'Textbook Q2(5).'},
 {q:'A function is a block of statements that can be used repeatedly in a program.', tf:true, why:'Textbook Q2(3).'},
 {q:'Which method shows the form data in the URL?', o:['GET','POST','Both','Neither'], a:0},
 {q:'Which method has no limit on the amount of data and supports file upload?', o:['GET','POST'], a:1},
 {q:'Which keyword sends a value back from a function?', o:['send','return','echo','give'], a:1}],
hw:'Exercise Q7(1) square using a form, Q7(3) two connected PHP pages (name and password shown on the second page). Learn the GET vs POST table.'},

/* ================= DAY 24 ================= */
{day:24, ch:5, short:'Database', title:'Database connectivity, cookies and session',
goal:'Connect PHP to PostgreSQL with PDO, insert and fetch records, and tell cookies from sessions.',
learn:`<h3>PDO: PHP Data Object</h3>
<p>PDO connects PHP to almost any database server in a <b>uniform</b> way. Change only the connection string to switch databases. (Configure <b>php.ini</b> first: <code>extension=php_pgsql.dll</code> and <code>extension=php_pdo_pgsql.dll</code>.)</p>
<pre class="code"><code>$servername = "pgsql:host=localhost;dbname=college";
$conn = new PDO($servername, "postgres", "postgres");  // 1. connect
if (isset($_POST['submit'])) {                         // 2. button clicked?
  $sql = "INSERT INTO student (name, gender) VALUES ('$name', '$gender')";
  $conn->exec($sql);                                    // 3. run SQL
  echo "New record created successfully";
}</code></pre>
<ul><li>The 3 connection parameters: host + database name, username, password.</li><li><b>-&gt;</b> calls a method of the object $conn.</li><li><b>isset()</b> checks whether a variable has a value (was the button clicked?).</li><li><b>try { } catch (PDOException $e) { echo $e->getMessage(); }</b> handles connection errors.</li><li><b>prepare($sql)</b> is the secure way to run queries, then <b>execute()</b>, then <b>fetchAll()</b> gets all records.</li><li><b>$conn = null</b> closes the connection.</li></ul>
<h3>Cookies vs session</h3>
<div class="tbl"><table><tr><th>Cookie</th><th>Session</th></tr><tr><td>Small text file the server sends to the <b>user's computer</b></td><td>User information stored <b>on the server</b></td></tr><tr><td>Identifies the user/machine; sent with every request</td><td>Keeps user info across all pages</td></tr><tr><td>e.g. remembers visited pages</td><td>e.g. log in to Gmail and YouTube is also logged in</td></tr></table></div>`,
anim:{type:'flow', title:'Admission form → PHP → PostgreSQL', nodes:[{id:'b', label:'Admission form', icon:'browser'},{id:'p', label:'admission.php', icon:'server'},{id:'d', label:'PostgreSQL college DB', icon:'db'}], steps:[
 {f:'b', t:'p', m:'name=Riya&gender=female', n:'The student fills name and gender and clicks Submit (method post).'},
 {f:'p', m:'isset($_POST["submit"])', n:'PHP checks that the button was clicked and reads the values with $_POST.'},
 {f:'p', t:'d', m:'new PDO(...) connect', n:'A PDO connection object $conn is created with host, database, username and password.'},
 {f:'p', t:'d', m:'INSERT INTO student...', n:'$conn->exec($sql) runs the INSERT query.'},
 {f:'d', t:'p', m:'1 row inserted', n:'The database stores the row.'},
 {f:'p', t:'b', m:'New record created', n:'PHP echoes the success message back to the browser.'}]},
try:{php:`
<!-- PHP SOP 7: insert roll number and name -->
<form method="post">
  Roll No: <input type="number" name="roll" required><br>
  Name: <input type="text" name="name" required><br>
  <input type="submit" name="submit" value="Save">
</form>
<?php
try {
  $conn = new PDO("pgsql:host=localhost;dbname=college", "postgres", "postgres");
  if (isset($_POST['submit'])) {
    $sql = $conn->prepare("INSERT INTO student (rollno, name) VALUES (?, ?)");
    $sql->execute([$_POST['roll'], $_POST['name']]);
    echo "New record created successfully";
  }
} catch (PDOException $e) {
  echo "connection error " . $e->getMessage();
}
$conn = null;
?>`, file:'sop7.php', out:'<form>Roll No: <input type="number" value="12"><br>Name: <input type="text" value="Riya"><br><input type="submit" value="Save"></form>New record created successfully', task:'<p><b>Predict</b> what shows after Save. First create the database <code>college</code> and table <code>student(rollno int, name varchar(30))</code> in PostgreSQL. This version uses prepare() with ? placeholders: the book itself calls prepare the secure way.</p>'},
quiz:[
 {q:'PDO stands for:', o:['PHP Data Object','PHP Database Operator','Personal Data Object','PHP Direct Output'], a:0},
 {q:'Which function checks whether a variable has a value (e.g. the button was clicked)?', o:['isset()','empty()','check()','exists()'], a:0},
 {q:'Which method gets all records from a result?', o:['fetch()','fetchAll()','getAll()','select()'], a:1},
 {q:'How do you close a PDO connection?', o:['$conn->close()','$conn = null','close($conn)','end()'], a:1},
 {q:'A cookie is stored on:', o:['the server','the user\'s computer','the database','the router'], a:1},
 {q:'A session stores user information on:', o:['the server','the user\'s computer','a cookie only','the URL'], a:0},
 {q:'PDO exceptions are handled with a try / ______ block.', fill:['catch']}],
hw:'<b>PHP SOP 7</b> in the journal. Write the cookie vs session difference.'},

/* ================= DAY 25 ================= */
{day:25, ch:5, short:'PHP test', title:'PHP programs practice and Chapter 5 test',
goal:'Write the PHP SOP programs confidently and test the whole chapter.',
learn:`<h3>Program pattern</h3>
<ol><li>An HTML form (method post, inputs with names, submit with name="submit").</li><li>&lt;?php if (isset($_POST['submit'])) { ... } ?&gt;</li><li>Read: <code>$u = $_POST['units'];</code></li><li>Process with if / for / foreach / functions.</li><li>Print with echo and the dot.</li></ol>
<h3>Electricity bill (PHP SOP 6)</h3>
<p>First 100 units Rs 4, next 100 Rs 5, rest Rs 6. For 250 units: 100×4 + 100×5 + 50×6 = 400 + 500 + 300 = <b>Rs 1200</b>.</p>
<h3>Vowel count (PHP SOP 2)</h3>
<pre class="code"><code>function countVowels($s) {
  $s = strtolower($s); $n = 0;
  for ($i = 0; $i &lt; strlen($s); $i++)
    if (strpos("aeiou", $s[$i]) !== false) $n++;
  return $n;
}</code></pre>`,
anim:{type:'trace', title:'Trace: electricity bill for 250 units', outLabel:'Browser output', code:`
$units = 250;
if ($units <= 100)
  $bill = $units * 4;
else if ($units <= 200)
  $bill = 100*4 + ($units-100)*5;
else
  $bill = 100*4 + 100*5 + ($units-200)*6;
echo "Bill = Rs. " . $bill;`, steps:bill},
try:{php:`
<?php
// PHP SOP 1: voting eligibility using a function
function checkVote($name, $age)
{
  if ($age >= 18)
    echo "$name, you are eligible to vote.<br>";
  else
    echo "$name, you are NOT eligible to vote. Wait " . (18 - $age) . " years.<br>";
}
checkVote("Aarav", 20);
checkVote("Sneha", 15);
checkVote("Omkar", 18);
?>`, file:'vote.php', out:'Aarav, you are eligible to vote.<br>Sneha, you are NOT eligible to vote. Wait 3 years.<br>Omkar, you are eligible to vote.<br>', task:'<p><b>Predict</b> the three lines (careful with age exactly 18). Then convert it to take the name and age from an HTML form.</p>'},
quiz:[
 {q:'Bill for 150 units (first 100 at Rs 4, next 100 at Rs 5):', o:['Rs 600','Rs 650','Rs 750','Rs 900'], a:1, why:'100×4 + 50×5 = 400 + 250.'},
 {q:'A function is a block of statements that can be used repeatedly.', tf:true},
 {q:'$_GET is an array of variables passed via:', o:['URL parameters','HTTP POST','cookies','sessions'], a:0},
 {q:'Which loop is best to visit every element of an array?', o:['while','do-while','foreach','switch'], a:2},
 {q:'PHP keywords like echo are case sensitive.', tf:false},
 {q:'Which is NOT a PHP data type in the book?', o:['String','Boolean','Char','NULL'], a:2},
 {q:'In PHP the string join operator is:', o:['+','.','&amp;','||'], a:1},
 {q:'PHP stands for ______.', fill:['Hypertext Preprocessor','PHP Hypertext Preprocessor']}],
hw:'Solve the whole <b>Chapter 5 exercise</b> (p. 77 to 78). Finish 3 PHP SOPs in the journal (suggested: 1, 4, 6 or 7).'},

/* ================= DAY 26 ================= */
{day:26, ch:4, short:'IoT & Cloud', title:'IoT and cloud computing',
goal:'Explain IoT with its advantages and applications, and the cloud models (IaaS, PaaS, SaaS) and types (public, private, hybrid).',
learn:`<h3>IoT (Internet of Things)</h3>
<p>A network of physical devices, vehicles, home appliances and other items <b>embedded with electronics, software, sensors, actuators and connectivity</b>, so they can connect, collect and exchange data. Ordinary "dumb" objects can be monitored and controlled remotely.</p>
<p><b>Advantages:</b> efficient resource utilisation · minimises human effort · saves time · enhanced data collection · improved security. <b>Disadvantages:</b> privacy · complexity.</p>
<p><b>Applications:</b> smart lighting (by daylight) · smart thermostats · smart locks and garage-door openers · smart security cameras · smart traffic signals.</p>
<h3>Cloud computing</h3>
<p>On-demand network access to a shared pool of computing resources: network, servers, storage, applications and services.</p>
<div class="tbl"><table><tr><th>Model</th><th>You get</th><th>Examples</th></tr><tr><td><b>IaaS</b> Infrastructure as a Service</td><td>Storage, networking, servers; pay on demand, scalable; you still manage apps and data</td><td>AWS EC2, Microsoft Azure VM, Google Compute Engine</td></tr><tr><td><b>PaaS</b> Platform as a Service</td><td>Ready environment and tools to develop, test and host apps; provider manages OS, security, backups</td><td>e.g. Google App Engine</td></tr><tr><td><b>SaaS</b> Software as a Service</td><td>Ready software over the internet by subscription; nothing to install</td><td>Google G Suite, GitHub, SAP, Slack, Dropbox</td></tr></table></div>
<p><b>Types:</b> <b>Public</b> (shared, cheapest; AWS, Azure, Google Cloud) · <b>Private</b> (selected users, behind a firewall, more security and privacy) · <b>Hybrid</b> (both, connected by encryption, most flexible). <b>Benefits:</b> cost saving, reliable, mobility.</p>
<div class="note"><b>Pizza way to remember</b>IaaS = rent a kitchen, cook yourself. PaaS = ready pizza base, you add toppings. SaaS = pizza delivered, just eat.</div>`,
anim:[{type:'sort', title:'Which cloud model?', buckets:['IaaS','PaaS','SaaS'], items:[['AWS EC2',0],['Google Compute Engine',0],['Pay for servers & storage on demand',0],['Tools to develop, test & host apps',1],['Provider manages OS and backups for your app',1],['Google App Engine',1],['Dropbox',2],['Slack',2],['Use software by subscription, no install',2]]},
 {type:'cards', title:'IoT applications: tap to flip', cards:[['Smart lighting','Light controlled on the basis of daylight'],['Smart thermostat','Schedule, monitor and remotely control home temperature'],['Smart lock','Password or face-recognition based doors'],['Smart camera','Identifies known and unknown persons and raises an alarm'],['Smart traffic signal','Adjusts timing for commute and holiday traffic']]}],
try:{oral:['Give some applications of IoT. (Q4.1)','Explain cloud computing in detail. (Q4.2)','Explain the models of cloud computing. (Q4.3)','Which cloud type would a bank choose, and why?','Why is privacy a disadvantage of IoT?']},
quiz:[
 {q:'IoT is referred to as ______.', fill:['Internet of Things'], why:'Textbook Q1(1).'},
 {q:'Smart Home is the application of ______ technology.', fill:['IoT','Internet of Things'], why:'Textbook Q1(2).'},
 {q:'Amazon is the ______ service provider.', fill:['cloud','cloud computing','IaaS'], why:'Textbook Q1(3).'},
 {q:'PaaS provides a platform with tools to test, develop and host applications in the same environment.', tf:true, why:'Textbook Q3(1).'},
 {q:'Cloud computing means to store and access data and programs over the internet.', tf:true, why:'Textbook Q3(2).'},
 {q:'Match: SaaS →', o:['Software as a Service','Platform as a Service','IoT','Cloud computing'], a:0},
 {q:'Which cloud type is preferred for enhanced security and privacy?', o:['Public','Private','Hybrid','Free'], a:1},
 {q:'A disadvantage of IoT is:', o:['Time saving','Privacy','Data collection','Security'], a:1}],
hw:'Write answers to Chapter 4 exercise Q4(1) to Q4(3). Make a table of IaaS, PaaS and SaaS with features and examples.'},

/* ================= DAY 27 ================= */
{day:27, ch:4, short:'AI & 5G', title:'Artificial Intelligence and 5G',
goal:'Explain AI and its subfields, advantages and disadvantages, and the concept and applications of 5G.',
learn:`<h3>AI (Artificial Intelligence)</h3>
<p>The area of computer science that creates <b>intelligent machines that work and react like humans</b>. AI is different from robotics, but related.</p>
<ul><li><b>Machine learning</b>: builds analytical models automatically and finds hidden insights in data.</li><li><b>Neural networks</b>: imitate the brain's interconnected neurons.</li><li><b>Deep learning</b>: very big neural networks to find complex patterns (image and speech recognition).</li><li><b>Cognitive computing</b>: natural, human-like interaction (understands speech and responds).</li><li><b>Computer vision</b>: understands pictures and videos.</li><li><b>Natural language processing</b>: understands and responds to human language.</li></ul>
<p><b>Advantages:</b> reduction in human error · digital assistants (chatbots) · faster decisions · daily applications (Siri, Cortana, OK Google). <b>Disadvantages:</b> high cost of creation · unemployment.</p>
<h3>5G</h3>
<p>The <b>fifth generation</b> of cellular network technology, many times faster than <b>4G LTE</b> (Long Term Evolution). Uses spectrum bands including <b>millimeter wave (mmWave)</b>: carries huge data over short distances but is blocked by walls, trees and even weather. The area is divided into small <b>cells</b>. Supports up to <b>a million devices per square kilometre</b>.</p>
<p><b>Features:</b> ultra HD video · high-speed data transfer · reduced website load time · reduced app load time · IoT-based applications. <b>Applications:</b> online 5G games · automated vehicles · virtual classrooms.</p>`,
anim:[{type:'sort', title:'Which AI subfield is at work?', buckets:['Machine learning','Computer vision','Natural language processing'], items:[['App learns which videos you like',0],['Bank spots unusual spending in data',0],['Face unlock on a phone',1],['Camera reads car number plates',1],['Siri understands your question',2],['Chatbot replies to customers',2],['Translating Marathi to English',2]]},
 {type:'cards', title:'5G in one tap', cards:[['5G','Fifth generation cellular network'],['Faster than','4G LTE (Long Term Evolution)'],['mmWave','Huge data, short distance; blocked by walls, trees, weather'],['Devices','Up to a million per square kilometre'],['Applications','Online games, automated vehicles, virtual classrooms']]}],
try:{oral:['Give a brief idea about AI. (Q4.4)','Explain the concept of 5G. (Q4.5)','Name four subfields of AI with one example each.','Give two advantages and two disadvantages of AI.','Why do 5G networks need many small cells?']},
quiz:[
 {q:'AI is the area of computer science that emphasises creating intelligent machines that work and react like:', o:['robots','humans','computers','animals'], a:1},
 {q:'Which AI subfield understands pictures and videos?', o:['NLP','Computer vision','Cognitive computing','Machine learning'], a:1},
 {q:'Siri, Cortana and OK Google are examples of:', o:['Daily AI applications','IoT sensors','Cloud types','5G bands'], a:0},
 {q:'A disadvantage of AI is:', o:['Faster decisions','Unemployment','Digital assistance','Fewer errors'], a:1},
 {q:'5G is faster than 4G LTE.', tf:true},
 {q:'mmWave signals are easily blocked by walls and trees.', tf:true},
 {q:'Applications of 5G:', o:['Online games','Automated vehicles','Typewriters','Virtual classrooms','Floppy disks'], a:[0,1,3]}],
hw:'Solve the whole <b>Chapter 4 exercise</b> (p. 58). Do it yourself: find technologies used in smart cities.'},

/* ================= DAY 28 ================= */
{day:28, ch:6, short:'E-commerce', title:'E-commerce: meaning, types and the trade cycle',
goal:'Define e-commerce, compare it with traditional commerce, and explain its types and the 4-phase trade cycle.',
learn:`<h3>Definition</h3>
<p><b>E-commerce</b> is the process of buying and selling goods or services using an electronic medium such as the Internet. It is also a paperless exchange of business information using EDI, e-mail and electronic fund transfer. It became possible in 1991 when the Internet opened for commercial use.</p>
<div class="tbl"><table><tr><th>Traditional commerce</th><th>E-commerce</th></tr><tr><td>Manual, personal interaction</td><td>Online, automatic</td></tr><tr><td>Business hours only</td><td>24 × 7</td></tr><tr><td>Face to face</td><td>Screen to face</td></tr><tr><td>Limited to one location; scope local</td><td>No physical limits; scope global</td></tr><tr><td>Cash, cheque, credit card</td><td>Bank transfer, card, e-wallet, mobile payment</td></tr><tr><td>Instant delivery</td><td>Delivery takes time</td></tr></table></div>
<p><b>Advantages:</b> global scope · electronic transactions (less paper, lower cost) · cost saving (compare and choose cheaper) · anytime shopping · no intermediaries · public services. <b>Disadvantages:</b> setup cost · no physical presence (bad for jewellery, interior design) · security (card and identity theft) · goods delivery problems.</p>
<h3>Types</h3>
<ul><li><b>B2C</b> Business to Consumer: online retailers, Amazon, Flipkart.</li><li><b>B2B</b> Business to Business: sells to an intermediate buyer (wholesaler) who sells to the final customer. Tata Communications.</li><li><b>C2C</b> Consumer to Consumer: sell property, cars, bikes, rent rooms. OLX, Quikr, online auctions.</li><li><b>C2B</b> Consumer to Business: consumers offer value to businesses, e.g. comparing loan rates, a blogger writing for a business, eBay.</li></ul>
<h3>Trade cycle</h3>
<p><b>Pre-sales</b> (search, negotiate) → <b>Execution</b> (order, delivery) → <b>Settlement</b> (invoice, payment) → <b>After-sales</b> (warranty, after-sale service).</p>`,
anim:[{type:'flow', title:'The e-commerce trade cycle', nodes:[{id:'c', label:'Customer', icon:'person'},{id:'s', label:'Supplier website', icon:'shop'}], steps:[
 {f:'c', t:'s', m:'Pre-sales: Search', n:'<b>Pre-sales</b>: the customer searches websites for the product.'},
 {f:'s', t:'c', m:'Pre-sales: Negotiate', n:'They find a supplier with good quality at a cheaper price and agree to the terms.'},
 {f:'c', t:'s', m:'Execution: Order', n:'<b>Execution</b>: the customer places the order.'},
 {f:'s', t:'c', m:'Execution: Delivery', n:'The supplier processes the order and delivers the product.'},
 {f:'s', t:'c', m:'Settlement: Invoice', n:'<b>Settlement</b>: the customer receives a bill (invoice)...'},
 {f:'c', t:'s', m:'Settlement: Payment', n:'...and pays after confirming the product is received.'},
 {f:'c', t:'s', m:'After-sales: complaint', n:'<b>After-sales</b>: warranty and after-sale service for any complaint.'},
 {f:'s', t:'c', m:'After-sales: service', n:'Free or low-cost maintenance in the warranty period. One trade cycle complete!'}]},
 {type:'sort', title:'Which type of e-commerce?', buckets:['B2C','B2B','C2C','C2B'], items:[['Amazon',0],['Flipkart',0],['Wholesaler orders from a company website',1],['Tata Communications',1],['OLX',2],['Quikr',2],['Comparing bank loan rates online',3],['Blogger writes for a business',3]]}],
try:{oral:['Explain the phases of the trade cycle. (Q6.1)','List the advantages of e-commerce. (Q6.5)','Give 4 differences between traditional commerce and e-commerce.','Explain B2B with an example.','Give two disadvantages of e-commerce.']},
quiz:[
 {q:'E-Commerce\'s scope is ______.', fill:['global'], why:'Textbook Q1(1).'},
 {q:'Search and Negotiate are part of ______ phase of the trade cycle.', fill:['pre-sales','presales','pre sales','presale'], why:'Textbook Q1(2).'},
 {q:'The ______ phase consists of Order and Delivery.', fill:['execution'], why:'Textbook Q1(3).'},
 {q:'Invoice and payment are included in ______ phase of the trade cycle.', o:['Presale','execution','settlement','After sale'], a:2, why:'Textbook Q3(1).'},
 {q:'C2C type of e-commerce deals with Business and Customer.', tf:false, why:'Consumer to Consumer. Textbook Q2(1).'},
 {q:'The lack of a personal touch can be a disadvantage for many types of services and products in e-commerce.', tf:true, why:'Textbook Q2(2).'},
 {q:'E-commerce provides more options to compare and select the cheaper and better option.', tf:true, why:'Textbook Q2(4).'},
 {q:'Wholesaler-to-retailer is matched with:', o:['B2C','B2B','C2C','G2G'], a:1}],
hw:'Learn the traditional vs e-commerce table. Write the trade cycle with a neat diagram.'},

/* ================= DAY 29 ================= */
{day:29, ch:6, short:'E-gov & safety', title:'Payments, EDI, e-governance and security',
goal:'Know payment modes, M-commerce, social commerce, EDI, the 4 types of e-governance and how encryption, digital signatures and certificates protect us.',
learn:`<h3>Modes of payment</h3>
<ol><li><b>Credit cards</b>: most common; merchants use a payment gateway.</li><li><b>Mobile payments</b>: scan a code in an app. BHIM, UPI, Paytm, Google Pay, PayPal.</li><li><b>Bank transfers</b>: account to account, authenticated. NEFT, IMPS.</li><li><b>E-wallets</b>: a <b>pre-paid</b> account protected by a password. SBI Buddy, Paytm Wallet.</li></ol>
<h3>Forms of e-commerce</h3>
<p><b>M-commerce</b>: buying and selling through wireless handheld devices (smartphones, tablets) without a desktop. Mobile banking, ticket booking, e-bill payment, online auctions, stock trading. <b>Social commerce</b>: selling through social media (Facebook, Instagram, Twitter), measured by likes, shares and retweets.</p>
<p><b>EDI (Electronic Data Interchange)</b>: computer-to-computer exchange of business documents in a standard format instead of paper. Business partners are "trading partners"; most common documents: purchase orders and invoices.</p>
<h3>E-governance</h3>
<p>Using IT in government processes for <b>SMART</b> government: Simple, Moral, Accountable (or Accessible), Responsive, Transparent. <b>Advantages:</b> reduced corruption, high transparency, convenience, direct participation, lower cost, expanded reach.</p>
<ul><li><b>G2C</b> Government to Citizen: licence renewal, paying tax.</li><li><b>G2B</b> Government to Business: forms, less paperwork for businesses.</li><li><b>G2G</b> Government to Government: departments share the same database.</li><li><b>G2E</b> Government to Employee: leave, salary records, holiday balance.</li></ul>
<p>Examples: e-Mitra (Rajasthan), e-Seva (Andhra Pradesh), CET. <b>Digital India</b> launched 1 July 2015. <b>UMANG</b> app: over 1,200 services (Aadhaar, DigiLocker, PAN, EPFO...).</p>
<h3>Security measures</h3>
<ul><li><b>Encryption</b>: plain text (readable) → cipher text (coded). <b>Decryption</b> is the reverse. Types: <b>symmetric</b> (private key) and <b>asymmetric</b> (public key).</li><li><b>Digital signature</b>: proves a document is authentic and unchanged (uses asymmetric cryptography).</li><li><b>Digital certificate</b>: an electronic "password" using public key infrastructure (PKI), issued by an authority.</li></ul>`,
anim:[{type:'cipher', title:'Encryption in action'},
 {type:'sort', title:'Which type of e-governance?', buckets:['G2C','G2B','G2G','G2E'], items:[['Licence renewal',0],['Paying tax online',0],['Business gets compliance forms',1],['Departments share one database',2],['Domestic & foreign govt link',2],['Apply for leave online',3],['Check holiday balance',3]]}],
try:{oral:['Explain M-commerce. (Q6.2)','Describe the process of encryption. (Q6.3)','What is e-governance? (Q6.4)','Which are the different types of e-governance? (Q6.6)','State two examples of G2E services. (Q6.7)','Write any four advantages of e-governance. (Q6.8)']},
quiz:[
 {q:'E-wallet is a type of ______ account in which a user can store money for future online transactions.', fill:['pre-paid','prepaid'], why:'Textbook Q1(4).'},
 {q:'EDI is ______ exchange of information.', fill:['paperless','electronic'], why:'Textbook Q1(5).'},
 {q:'The ______ type of e-governance refers to government services that give citizens access to public services.', fill:['G2C'], why:'Textbook Q1(6).'},
 {q:'License renewal is an example of ______ e-governance.', o:['G2C','G2B','G2G','G2E'], a:0, why:'Textbook Q3(2).'},
 {q:'Checking the balance of holiday is an example of G2C.', tf:false, why:'It is G2E. Textbook Q2(3).'},
 {q:'M-commerce can be used through a desktop computer.', tf:false, why:'Textbook Q2(5).'},
 {q:'Encryption consists of two processes:', o:['encryption','signature','decryption','digitization','security'], a:[0,2], why:'Textbook Q4(1).'},
 {q:'Social commerce involves social media like:', o:['Facebook','Instagram','gmail','hardware','software'], a:[0,1], why:'Textbook Q4(2).'},
 {q:'Cipher text is:', o:['readable form of data','coded form of data','a password','a certificate'], a:1}],
hw:'Solve the whole <b>Chapter 6 exercise</b> (p. 88 to 89), including the 7-pair match. Visit the Maharashtra government website and see digital signatures on GRs.'},

/* ================= DAY 30 ================= */
{day:30, ch:6, short:'Revision', title:'Full revision and mock test',
goal:'Rapid revision of all 6 chapters, exam strategy, and a mixed board-style mock quiz.',
learn:`<h3>How to write the paper</h3>
<ul><li><b>Multi-correct MCQs are all or nothing</b>: tick exactly the number asked.</li><li><b>Programs</b>: write the full skeleton (<code>&lt;!DOCTYPE html&gt;</code>, html, head, script, body). Indent. Examiners give step marks.</li><li><b>Short answers</b>: definition + 3 to 4 points + example. "Difference between" = a table.</li><li><b>Spellings that lose marks</b>: getElementById, innerHTML, charAt, toUpperCase, $_POST, str_word_count, datetime-local, srcdoc, usemap.</li></ul>
<h3>One line per chapter</h3>
<ol><li><b>Web design</b>: 14 input types, restrictions, meta, CSS (3 types, selectors, position, float, display), lists, audio/video, image map, iframe, hosting.</li><li><b>SEO</b>: on/off page, white/black hat, title 60, description 70 to 160, alt, keywords, backlinks, robots.txt, audit.</li><li><b>JavaScript</b>: features, client vs server, switch, loops, DOM, window, events, String/Math/Date/Number/Array.</li><li><b>Emerging tech</b>: IoT, IaaS/PaaS/SaaS, public/private/hybrid, AI subfields, 5G.</li><li><b>PHP</b>: features, $ variables, scope, 6 types, strings, 3 arrays, functions, GET/POST, PDO, cookies/session.</li><li><b>E-commerce</b>: types, trade cycle, payments, M-commerce, EDI, G2C/G2B/G2G/G2E, encryption.</li></ol>
<p>In the final two weeks: re-solve every textbook exercise and at least 3 previous-year board papers, timed.</p>`,
anim:{type:'cards', title:'Rapid-fire flashcards: say the answer, then flip', cards:[['Image as submit button','<input type="image">'],['3 types of CSS','Inline, internal (embedded), external'],['Default CSS position','static'],['Title length for SEO','Up to 60 characters'],['File to stop indexing','robots.txt'],['Statement to exit a loop','break'],['getDay() range','0 to 6'],['Window method with OK + Cancel','confirm()'],['PHP variable starts with','$'],['3 PHP variable scopes','local, global, static'],['Data visible in URL','GET'],['PHP connects to DB using','PDO'],['IaaS example','AWS EC2, Azure VM'],['Trade cycle phases','Pre-sales, execution, settlement, after-sales'],['Holiday balance check','G2E'],['Plain text → cipher text','Encryption']]},
try:{oral:['Explain inline, internal and external CSS with an example of each.','Write a JavaScript program to check whether a number is prime.','Explain GET and POST with 3 differences.','Explain the trade cycle.','What is white hat SEO? Give 4 strategies.','Write a PHP program to find the total and percentage of 5 subjects.']},
quiz:[
 {q:'Match: &lt;Input type=image&gt; →', o:['Client side image map','CSS property','Image as a submit button','inserts an image'], a:2, why:'Chapter 1 Q6.'},
 {q:'Match: usemap →', o:['Client side image map','bulleted list','CSS property','inserts an image'], a:0},
 {q:'Description about author is matched with:', o:['meta tag','alt attribute','SEO technique','Social media'], a:0, why:'Chapter 2 match.'},
 {q:'Match: Smart city →', o:['SaaS','PaaS','Cloud computing','IOT'], a:3, why:'Chapter 4 Q2.'},
 {q:'Which property of window object returns a Boolean for whether it is closed?', o:['closed','status','open','name'], a:0},
 {q:'A variable declared outside a function has ______ scope.', fill:['global']},
 {q:'Match: Government agencies share same database →', o:['G2C','G2E','G2G','G2B'], a:2},
 {q:'Match: Cipher Text →', o:['Coded form of data','B2B','E-bill payment','Paperless exchange'], a:0},
 {q:'An unordered list is created using:', o:['&lt;ol&gt;','&lt;ul&gt;','&lt;li&gt;','&lt;dl&gt;'], a:1},
 {q:'PHP is an interpreted language.', tf:true}],
hw:'Full mock paper under exam timing. Check the practical journal: 5 web, 4 JavaScript and 3 PHP SOPs written and signed. All the best!'}
);
})();
