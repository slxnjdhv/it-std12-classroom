/* Question bank: Chapter 5 (Server Side Scripting, PHP) and Chapter 6 (E-Commerce and E-Governance) */
window.QB = window.QB || [];
window.QB.push(

/* ===================== CHAPTER 5: FILL IN THE BLANKS (19) ===================== */
{ch:5, day:19, type:'fill', q:'PHP code is written between the start tag ______ and the end tag ?&gt;.', fill:['<?php','?php'], why:'PHP code is enclosed in &lt;?php and ?&gt; to move into and out of PHP mode.'},
{ch:5, day:19, type:'fill', q:'In PHP, the ______ statement is used to display text on a web page.', fill:['echo'], why:'The book uses echo "Hello World!"; to display text.'},
{ch:5, day:19, type:'fill', q:'PHP is free and can be downloaded from its official resource ______.', fill:['www.php.net','php.net','https://www.php.net','http://www.php.net','https://php.net'], why:'The book names www.php.net as the official PHP resource.'},
{ch:5, day:19, type:'fill', q:'On Linux, the PHP program folder is created in the server root directory ______.', fill:['/var/www/html','var/www/html'], why:'The Linux web root is /var/www/html; on Windows it is C:/XAMPP/htdocs.'},
{ch:5, day:19, type:'fill', q:'As per the textbook, the PHP framework ______ is used to build robust web applications with MVC support and simplifies caching, security and authentication.', fill:['Laravel'], why:'Laravel supports MVC and simplifies caching, security and authentication.'},
{ch:5, day:19, type:'fill', q:'PHP is a ______ typed language, so the data type of a variable need not be declared.', fill:['loosely','loose'], why:'Being loosely typed, PHP decides the type at the time of execution.'},
{ch:5, day:20, type:'fill', q:'A PHP variable name must start with a letter or the ______ character.', fill:['underscore','_'], why:'A variable name starts with a letter or underscore, never a number.'},
{ch:5, day:20, type:'fill', q:'The ______ keyword is written inside a function to access a variable declared outside the function.', fill:['global'], why:'global $c; lets the function use the global variable $c.'},
{ch:5, day:20, type:'fill', q:'To stop a local variable from being deleted when the function ends, it is declared with the ______ keyword.', fill:['static'], why:'A static local variable keeps its value between function calls.'},
{ch:5, day:20, type:'fill', q:'PHP stores all global variables in an array called ______.', fill:['$GLOBALS','GLOBALS','$GLOBALS[]','$GLOBALS[index]'], why:'$GLOBALS[index] holds every global variable, with the variable name as the index.'},
{ch:5, day:20, type:'fill', q:'The ______ function displays both the data type and the value of a variable, e.g. int(25).', fill:['var_dump()','var_dump'], why:'var_dump(25) shows int(25): the type and the value.'},
{ch:5, day:20, type:'fill', q:'A multi-line comment in PHP starts with ______ and ends with */.', fill:['/*'], why:'Multi-line comments are written between /* and */.'},
{ch:5, day:21, type:'fill', q:'The ______ function converts a string to lowercase.', fill:['strtolower()','strtolower'], why:'strtolower("HELLO") gives hello.'},
{ch:5, day:21, type:'fill', q:'The ______ function removes whitespace and other predefined characters from both sides of a string.', fill:['trim()','trim'], why:'trim("  IT  ") gives IT.'},
{ch:5, day:22, type:'fill', q:'Arrays that use named keys instead of a numeric index are called ______ arrays.', fill:['associative'], why:'Associative arrays use keys such as "English" =&gt; "75".'},
{ch:5, day:22, type:'fill', q:'An array containing one or more arrays is called a ______ array.', fill:['multidimensional','multi-dimensional','multi dimensional'], why:'A multidimensional array holds other arrays inside it.'},
{ch:5, day:23, type:'fill', q:'The PHP superglobal ______ is an array of variables passed via the HTTP POST method and is invisible to others.', fill:['$_POST','_POST','$_POST[]'], why:'$_POST["name"] reads the field named name from a POST form.'},
{ch:5, day:23, type:'fill', q:'A user-defined function declaration in PHP starts with the word ______.', fill:['function'], why:'Syntax: function functionName() { code to be executed; }'},
{ch:5, day:24, type:'fill', q:'A ______ is a small text file that the server sends to the user\'s computer to identify the user and track activities.', fill:['cookie'], why:'Cookies are stored on the user\'s computer and sent with each page request.'},

/* ===================== CHAPTER 5: TRUE / FALSE (19) ===================== */
{ch:5, day:19, type:'tf', q:'In server-side scripting, the script runs on the web server and the generated HTML page is sent to the client browser.', tf:true, why:'The server runs the script and sends only the resulting HTML to the browser.'},
{ch:5, day:19, type:'tf', q:'A PHP program must be compiled before it can be run.', tf:false, why:'PHP is interpreted, so there is no need for compilation.'},
{ch:5, day:19, type:'tf', q:'Java (JSP) and Python can also be used for server-side programming.', tf:true, why:'The book lists PHP, Java and JSP, and Python as server-side languages.'},
{ch:5, day:19, type:'tf', q:'PHP is paid software that must be purchased before use.', tf:false, why:'PHP is open source and free to download and use.'},
{ch:5, day:19, type:'tf', q:'PHP is compatible with servers such as XAMPP, Apache and NGINX.', tf:true, why:'The book lists XAMPP, Apache, NGINX and lighttpd.'},
{ch:5, day:20, type:'tf', q:'$1name is a valid PHP variable name.', tf:false, why:'A variable name cannot start with a number.'},
{ch:5, day:20, type:'tf', q:'A variable declared inside a function has local scope and can be accessed only within that function.', tf:true, why:'Variables declared within a function have LOCAL SCOPE.'},
{ch:5, day:20, type:'tf', q:'PHP supports only three data types: String, Integer and Boolean.', tf:false, why:'PHP supports six: String, Integer, Float, Boolean, Array and NULL.'},
{ch:5, day:20, type:'tf', q:'Comments in PHP are ignored during execution and are not visible in the output.', tf:true, why:'Comments are only notes for the programmer.'},
{ch:5, day:23, type:'tf', q:'In PHP, the names of user-defined functions are not case-sensitive.', tf:true, why:'The book notes that function names are NOT case-sensitive.'},
{ch:5, day:21, type:'tf', q:'The strrev() function counts the number of words in a string.', tf:false, why:'strrev() reverses a string; str_word_count() counts words.'},
{ch:5, day:21, type:'tf', q:'The substr_count() function counts the number of times a substring occurs in a string.', tf:true, why:'substr_count("I like PHP. PHP is easy.", "PHP") gives 2.'},
{ch:5, day:21, type:'tf', q:'In an if-else statement, the else block is executed when the condition is true.', tf:false, why:'The else block runs only when the condition is false.'},
{ch:5, day:22, type:'tf', q:'The count() function returns the number of characters in a string.', tf:false, why:'count() returns the length of an array; strlen() counts characters.'},
{ch:5, day:23, type:'tf', q:'$_GET and $_POST are superglobals, so they are accessible from any function, class or file.', tf:true, why:'Superglobals are always accessible, regardless of scope.'},
{ch:5, day:23, type:'tf', q:'Data sent with the POST method is displayed in the URL, so the page can be bookmarked.', tf:false, why:'That describes GET; POST data is invisible and cannot be bookmarked.'},
{ch:5, day:23, type:'tf', q:'The GET method has a limit on the amount of information that can be sent.', tf:true, why:'GET has limits; POST has no limits on the amount of information.'},
{ch:5, day:24, type:'tf', q:'With PDO, PHP can connect to almost any database server, and one can often switch the database just by changing the connection string.', tf:true, why:'PDO provides a uniform method of access to multiple databases.'},
{ch:5, day:24, type:'tf', q:'The statement $conn-&gt;exec($sql); is used to close the database connection.', tf:false, why:'exec() executes the SQL statement; $conn = null closes the connection.'},

/* ===================== CHAPTER 5: MCQ ONE CORRECT (19) ===================== */
{ch:5, day:19, type:'one', q:'Which of the following is NOT one of the three things the book says are needed to run a PHP page?', o:['PHP parser','Web server','Compiler','Web browser'], a:2, why:'PHP needs a parser, a web server and a web browser; it is interpreted, so no compiler.'},
{ch:5, day:19, type:'one', q:'Which feature of PHP means that you need not pay for using it?', o:['Interpreted','Loosely typed','Error reporting','Open source'], a:3, why:'Open source means PHP can be freely downloaded and used.'},
{ch:5, day:19, type:'one', q:'Which feature of PHP provides access logging by creating a summary of recent accesses for the user?', o:['Real-time access monitoring','Error reporting','Platform independent','Case sensitive'], a:0, why:'Real-time access monitoring creates a summary of recent accesses.'},
{ch:5, day:19, type:'one', q:'first.php is saved in a folder named balbharati in the server root directory. What should be typed in the browser to run it?', o:['C:/balbharati/first.php','http://www.php.net/first.php','http://localhost/balbharati/first.php','file://first.php'], a:2, why:'PHP pages must be opened through the server, i.e. via http://localhost/.'},
{ch:5, day:20, type:'one', q:`What is the output of the following code?<pre class="code"><code>&lt;?php
var_dump("Pune");
?&gt;</code></pre>`, o:['int(4)','string(4) "Pune"','Pune','string("Pune")'], a:1, why:'For a string, var_dump() shows the type, the length and the value.'},
{ch:5, day:20, type:'one', q:`What is the output of the following code?<pre class="code"><code>&lt;?php
$x = 10;
function show() {
  global $x;
  $x = $x + 5;
}
show();
echo $x;
?&gt;</code></pre>`, o:['10','5','15','Error'], a:2, why:'global makes the function change the outside $x from 10 to 15.'},
{ch:5, day:20, type:'one', q:'Which of the following is a multi-line comment in PHP?', o:['// comment //','/* comment */','# comment #','&lt;!-- comment --&gt;'], a:1, why:'Multi-line comments use /* and */.'},
{ch:5, day:21, type:'one', q:`What is the output of <code>echo strlen("Balbharati");</code>?`, o:['9','11','1','10'], a:3, why:'Balbharati has 10 characters.'},
{ch:5, day:21, type:'one', q:`What is the output of <code>echo strpos("I love PHP", "PHP");</code>?`, o:['7','6','8','3'], a:0, why:'Positions start at 0: I=0, space=1, love=2 to 5, space=6, P=7.'},
{ch:5, day:21, type:'one', q:`What is the output of <code>echo substr("Maharashtra", 0, 4);</code>?`, o:['Mahar','ahar','Maha','htra'], a:2, why:'substr() starts at position 0 and returns 4 characters.'},
{ch:5, day:21, type:'one', q:`What is the output of the following code?<pre class="code"><code>&lt;?php
for ($i = 1; $i &lt;= 10; $i = $i + 3) {
  echo $i . " ";
}
?&gt;</code></pre>`, o:['1 4 7','1 3 6 9','3 6 9','1 4 7 10'], a:3, why:'$i takes 1, 4, 7, 10; the next value 13 fails the condition.'},
{ch:5, day:22, type:'one', q:`What is the output of the following code?<pre class="code"><code>&lt;?php
$c = array("Red", "Green", "Blue", "Pink");
echo $c[2];
?&gt;</code></pre>`, o:['Green','Blue','Red','Pink'], a:1, why:'The index starts at 0, so $c[2] is the third value, Blue.'},
{ch:5, day:22, type:'one', q:`What is the output of the following code?<pre class="code"><code>&lt;?php
$a = array(10, 20, 30);
$sum = 0;
foreach ($a as $v) {
  $sum = $sum + $v;
}
echo $sum;
?&gt;</code></pre>`, o:['30','3','60','102030'], a:2, why:'foreach adds each element: 10 + 20 + 30 = 60.'},
{ch:5, day:22, type:'one', q:'Which statement correctly creates an indexed array in PHP?', o:['$a = new Array("A", "B", "C");','$a = array("A", "B", "C");','array $a = ("A", "B", "C");','$a = list{"A", "B", "C"};'], a:1, why:'In PHP, the array() function is used to create an array.'},
{ch:5, day:23, type:'one', q:`What is the output of the following code?<pre class="code"><code>&lt;?php
function area($l, $b) {
  return $l * $b;
}
echo "Area = " . area(4, 5);
?&gt;</code></pre>`, o:['Area = 9','Area = 20','Area = 45','Area = l*b'], a:1, why:'The function returns 4 × 5 = 20, which is joined to the text.'},
{ch:5, day:23, type:'one', q:'Which statement correctly reads the form field named "email" sent with method="post"?', o:['$_GET("email")','POST.email','$_POST["email"]','$email.POST'], a:2, why:'$_POST["email"] gets the data of the form field whose name is email.'},
{ch:5, day:24, type:'one', q:'In <code>$conn = new PDO($servername, $username, $password);</code> the first parameter holds:', o:['the server host name and database name','the SQL query','the table name','the database password'], a:0, why:'The first parameter is like "pgsql:host=localhost;dbname=college".'},
{ch:5, day:24, type:'one', q:'Which PDO method does the book call the secure way to execute SQL queries?', o:['exec()','isset()','getMessage()','prepare()'], a:3, why:'prepare($sql) is described as the secure way to execute SQL queries.'},
{ch:5, day:25, type:'one', q:'In the electricity bill program (first 100 units at Rs 4, next 100 units at Rs 5, remaining units at Rs 6), what is the bill for 230 units?', o:['Rs 1080','Rs 1150','Rs 920','Rs 1380'], a:0, why:'100 × 4 + 100 × 5 + 30 × 6 = 400 + 500 + 180 = 1080.'},

/* ===================== CHAPTER 5: MCQ TWO CORRECT (19) ===================== */
{ch:5, day:19, type:'m2', q:'Select two servers with which PHP is compatible, as mentioned in the textbook.', o:['MS Excel','Apache','Notepad','Photoshop','NGINX'], a:[1,4], why:'The book lists XAMPP, Apache, NGINX and lighttpd.'},
{ch:5, day:19, type:'m2', q:'Select two features of PHP.', o:['Interpreted','Needs compilation','Strictly typed','Platform independent','Paid licence'], a:[0,3], why:'PHP is interpreted and runs on Linux, Unix, Mac OS X and Windows.'},
{ch:5, day:19, type:'m2', q:'Select two languages used for server-side programming, as listed in the textbook.', o:['HTML','CSS','PHP','XML','Python'], a:[2,4], why:'The book lists PHP, Java and JSP, and Python.'},
{ch:5, day:19, type:'m2', q:'Select two popular PHP frameworks.', o:['React','Laravel','Bootstrap','Symfony','Django'], a:[1,3], why:'Laravel and Symfony are PHP frameworks; Django is a Python framework.'},
{ch:5, day:20, type:'m2', q:'Select two valid PHP variable names.', o:['$2marks','$_total','$first-name','roll','$roll_no'], a:[1,4], why:'A name starts with $, then a letter or underscore, and has only letters, digits and _.'},
{ch:5, day:20, type:'m2', q:'Select two keywords related to the scope of variables in PHP.', o:['let','const','global','static','dim'], a:[2,3], why:'global accesses an outside variable and static keeps a local variable alive.'},
{ch:5, day:20, type:'m2', q:'Select two data types supported by PHP.', o:['Char','Float','Date','NULL','Varchar'], a:[1,3], why:'PHP supports String, Integer, Float, Boolean, Array and NULL.'},
{ch:5, day:20, type:'m2', q:'Select two correct statements about case sensitivity in PHP.', o:['$age and $AGE are the same variable','Function names are case-sensitive','$age and $AGE are two different variables','Keywords must be written only in lowercase','ECHO and echo both display output'], a:[2,4], why:'Variable names are case-sensitive; keywords like echo are not.'},
{ch:5, day:21, type:'m2', q:'Select two string functions that return a number.', o:['strrev()','strlen()','strtolower()','str_word_count()','ucwords()'], a:[1,3], why:'strlen() gives the length and str_word_count() gives the word count.'},
{ch:5, day:21, type:'m2', q:'Select two string functions that change the case of letters.', o:['trim()','strrev()','ucwords()','substr()','strtolower()'], a:[2,4], why:'ucwords() capitalises first letters; strtolower() makes everything lowercase.'},
{ch:5, day:21, type:'m2', q:'Select two control structures used for decision making in PHP.', o:['for','if','foreach','echo','if-else'], a:[1,4], why:'if and if-else execute code based on a condition; for and foreach are loops.'},
{ch:5, day:22, type:'m2', q:'Select two correct statements about indexed arrays in PHP.', o:['By default, the first index is 0','They use named keys','The => symbol is needed for every value','The index can be assigned automatically','They cannot hold strings'], a:[0,3], why:'Indexed arrays have a numeric index, assigned automatically from 0.'},
{ch:5, day:22, type:'m2', q:'Given <code>$subjects = array("English", "Hindi", "Marathi");</code> select two correct statements.', o:['$subjects[3] is "Marathi"','count($subjects) is 2','$subjects[0] is "English"','$subjects[1] is "English"','count($subjects) is 3'], a:[2,4], why:'The index starts at 0 and the array has 3 values.'},
{ch:5, day:23, type:'m2', q:'Select two correct statements about the GET method.', o:['It should be used for sending passwords','All variable names and values are displayed in the URL','It has no limit on data size','It supports uploading files to the server','The page can be bookmarked'], a:[1,4], why:'GET data appears in the URL, so it can be bookmarked; it has size limits.'},
{ch:5, day:23, type:'m2', q:'Select two correct statements about the POST method.', o:['Information sent is invisible to everyone','The variables are displayed in the URL','It has no limits on the amount of information','The page can be bookmarked','It should never be used for sensitive data'], a:[0,2], why:'POST data is in the HTTP request body and has no size limit.'},
{ch:5, day:23, type:'m2', q:'Select two PHP superglobals used to collect form data.', o:['$_FORM','$_GET','$_DATA','$_POST','$_INPUT'], a:[1,3], why:'The book uses $_GET and $_POST to collect form data.'},
{ch:5, day:24, type:'m2', q:'Select two PDO methods used along with execute() to read records from a table.', o:['readAll()','prepare()','connect()','fetchAll()','close()'], a:[1,3], why:'Program 5.18 uses prepare(), execute() and fetchAll().'},
{ch:5, day:24, type:'m2', q:'Select two correct statements about cookies and sessions.', o:['A cookie is stored on the server only','A session is stored in the URL','A cookie is a small text file on the user\'s computer','A cookie is a database table','A session stores user information on the server'], a:[2,4], why:'Cookies live on the user\'s computer; session data is kept on the server.'},
{ch:5, day:25, type:'m2', q:'In the electricity bill program (first 100 units at Rs 4, next 100 units at Rs 5, remaining units at Rs 6), select two correct bills.', o:['150 units → Rs 600','100 units → Rs 400','300 units → Rs 1600','200 units → Rs 900','50 units → Rs 250'], a:[1,3], why:'100 × 4 = 400 and 400 + 100 × 5 = 900.'},

/* ===================== CHAPTER 5: MCQ THREE CORRECT (6) ===================== */
{ch:5, day:19, type:'m3', q:'Select three features of PHP given in the textbook.', o:['Needs compilation','Simple','Open source','Platform dependent','Strictly typed','Loosely typed'], a:[1,2,5], why:'PHP is simple, open source and loosely typed (also interpreted and platform independent).'},
{ch:5, day:20, type:'m3', q:'Select three data types supported by PHP.', o:['Char','String','Varchar','Boolean','Date','Array'], a:[1,3,5], why:'The six PHP data types are String, Integer, Float, Boolean, Array and NULL.'},
{ch:5, day:21, type:'m3', q:'Select three predefined PHP string functions.', o:['strlen()','length()','ucwords()','toUpperCase()','substr_count()','charAt()'], a:[0,2,4], why:'length(), toUpperCase() and charAt() belong to JavaScript, not PHP.'},
{ch:5, day:22, type:'m3', q:'Select three correct statements about PHP arrays.', o:['An array holds only one value','The array() function creates an array','The index of an indexed array starts at 1','count() returns the length of an array','Associative arrays use a numeric index','foreach loops through each element of an array'], a:[1,3,5], why:'array() creates it, count() gives its length and foreach visits every element.'},
{ch:5, day:23, type:'m3', q:'Select three correct statements about PHP user-defined functions.', o:['A function runs immediately when the page loads','The declaration starts with the word function','A function name can start with a number','A function name can start with a letter or underscore','A function runs when it is called','Function names are case-sensitive'], a:[1,3,4], why:'A function starts with the word function, is named with a letter or _, and runs only when called.'},
{ch:5, day:24, type:'m3', q:'Select three items used in the textbook\'s PDO database programs.', o:['new PDO(...)','mysql_open()','connectDB()','prepare()','fetchAll()','new Database()'], a:[0,3,4], why:'Programs 5.17 and 5.18 use new PDO(), prepare(), execute() and fetchAll().'},

/* ===================== CHAPTER 5: MATCH (10) ===================== */
{ch:5, day:21, type:'match', l:'strlen()', r:'Returns the total number of characters in a string'},
{ch:5, day:21, type:'match', l:'strrev()', r:'Reverses a string'},
{ch:5, day:21, type:'match', l:'ucwords()', r:'Converts the first character of each word to uppercase'},
{ch:5, day:21, type:'match', l:'substr_count()', r:'Counts how many times a substring occurs in a string'},
{ch:5, day:21, type:'match', l:'trim()', r:'Removes whitespace from both sides of a string'},
{ch:5, day:22, type:'match', l:'count()', r:'Returns the number of elements in an array'},
{ch:5, day:24, type:'match', l:'isset()', r:'Checks whether a variable has a value (e.g. the button was clicked)'},
{ch:5, day:20, type:'match', l:'var_dump()', r:'Shows the data type and value of a variable'},
{ch:5, day:23, type:'match', l:'$_POST', r:'Array of variables passed via the HTTP POST method'},
{ch:5, day:19, type:'match', l:'Laravel', r:'PHP framework used to build web applications with MVC support'},

/* ===================== CHAPTER 5: SHORT ANSWERS (13) ===================== */
{ch:5, day:19, type:'short', q:'Explain any two features of PHP.', ans:'<ul><li><b>Interpreted:</b> PHP is an interpreted language, so there is no need for compilation.</li><li><b>Open source:</b> PHP is free; you need not pay for it and can download it from www.php.net.</li><li><b>Platform independent:</b> PHP code runs on Linux, Unix, Mac OS X and Windows.</li><li><b>Loosely typed:</b> a variable can be used without declaring its data type; the type is decided at execution.</li></ul><p>(Any two.)</p>'},
{ch:5, day:19, type:'short', q:'What is server-side scripting? Name any two server-side scripting languages.', ans:'<p>Server-side scripting means the script runs directly on the <b>web server</b> to fulfil a user\'s request and generate a dynamic HTML page, which is then sent to the client browser.</p><p>It is used to make interactive websites that interface with databases, collect form data and send/receive cookies.</p><p>Examples: <b>PHP</b>, <b>Java and JSP</b>, <b>Python</b>.</p>'},
{ch:5, day:20, type:'short', q:'State the rules for declaring a variable in PHP.', ans:'<ul><li>A variable starts with the <b>$</b> sign, followed by the name of the variable.</li><li>The name must start with a letter or the underscore (_) character.</li><li>The name cannot start with a number.</li><li>It can contain only alpha-numeric characters and underscores (A-z, 0-9 and _).</li><li>Variable names are case-sensitive: $age and $AGE are different.</li></ul>'},
{ch:5, day:20, type:'short', q:'List the data types supported by PHP. Which function is used to check the data type of a variable?', ans:'<p>PHP supports six data types: <b>String, Integer, Float, Boolean, Array</b> and <b>NULL</b>.</p><p>The <b>var_dump()</b> function checks the data type. For example <code>var_dump(25);</code> gives <code>int(25)</code> and <code>var_dump("IT");</code> gives <code>string(2) "IT"</code>.</p>'},
{ch:5, day:20, type:'short', q:`Write the output of the following code and explain it.<pre class="code"><code>&lt;?php
function counter() {
  static $n = 5;
  $n = $n + 5;
  echo $n . " ";
}
counter();
counter();
counter();
?&gt;</code></pre>`, ans:'<p>Output: <code>10 15 20</code></p><p>$n is declared <b>static</b>, so it is created (with 5) only on the first call and is <b>not deleted</b> when the function ends. Each call adds 5 to the previous value: 10, then 15, then 20. Without static the output would be 10 10 10.</p>'},
{ch:5, day:21, type:'short', q:'Explain any two string manipulation functions in PHP with examples.', ans:'<ul><li><b>strlen()</b> returns the length of a string (total number of characters). <code>strlen("India")</code> gives 5.</li><li><b>strrev()</b> reverses a string. <code>strrev("PHP is fun")</code> gives <code>nuf si PHP</code>.</li><li><b>str_word_count()</b> counts the number of words. <code>str_word_count("Learn PHP now")</code> gives 3.</li><li><b>str_replace()</b> replaces some characters with others. <code>str_replace("cat", "dog", "my cat")</code> gives <code>my dog</code>.</li></ul><p>(Any two.)</p>'},
{ch:5, day:22, type:'short', q:'Differentiate between indexed arrays and associative arrays in PHP with an example of each.', ans:'<ul><li><b>Indexed array:</b> values are identified by a numeric index, assigned automatically and starting at 0.<br><code>$sub = array("English", "Hindi");</code> → <code>$sub[0]</code> is English.</li><li><b>Associative array:</b> values are identified by named keys; <code>=&gt;</code> associates a key with its value.<br><code>$marks = array("English" =&gt; 75, "Hindi" =&gt; 64);</code> → <code>$marks["Hindi"]</code> is 64.</li></ul>'},
{ch:5, day:22, type:'short', q:`Write the output of the following code.<pre class="code"><code>&lt;?php
$marks = array(80, 70, 90, 60, 100);
$total = 0;
foreach ($marks as $m) {
  $total = $total + $m;
}
echo "Total = " . $total . "&lt;br&gt;";
echo "Percentage = " . ($total / 5);
?&gt;</code></pre>`, ans:'<p>Output:</p><pre>Total = 400\nPercentage = 80</pre><p>foreach takes each element of the array in turn and adds it to $total (80 + 70 + 90 + 60 + 100 = 400). 400 / 5 = 80. The &lt;br&gt; puts the second line on a new line.</p>'},
{ch:5, day:23, type:'short', q:'Differentiate between the GET and POST methods of form submission.', ans:'<ul><li><b>GET:</b> data ($_GET) is passed via URL parameters and is visible to everyone. <b>POST:</b> data ($_POST) is embedded in the body of the HTTP request and is invisible.</li><li>GET has a limit on the amount of data; POST has no limit.</li><li>A GET page can be bookmarked; a POST page cannot.</li><li>GET must never be used for passwords or sensitive data; POST also supports file upload (multi-part binary input).</li></ul>'},
{ch:5, day:23, type:'short', q:'Write the syntax of a user-defined function in PHP. Give an example of a function that returns a value.', ans:'<p>Syntax:</p><pre>function functionName($arg1, $arg2) {\n  code to be executed;\n  return value;\n}</pre><p>Example:</p><pre>function sum($x, $y) {\n  return $x + $y;\n}\necho sum(5, 10);   // prints 15</pre><p>The function runs only when it is called; return sends the value back.</p>'},
{ch:5, day:24, type:'short', q:'Differentiate between a cookie and a session in PHP.', ans:'<ul><li><b>Cookie:</b> a small text file that the server sends to the <b>user\'s computer</b>. It identifies the user or machine and tracks activities; cookies are sent along with each page request. Example: storing visited pages.</li><li><b>Session:</b> stores user information on the <b>server</b> to track user activities. It helps a web application maintain user information on all its pages. Example: staying logged in while moving between pages.</li></ul>'},
{ch:5, day:24, type:'short', q:'What is PDO? How is a database connection object created using PDO?', ans:'<p><b>PDO (PHP Data Object)</b> is a class that connects PHP code to almost any database server. It provides a uniform method of access to multiple databases, so the database can be switched by changing the connection string.</p><pre>$conn = new PDO($servername, $username, $password);</pre><p>The three parameters are: the server host name and database name (e.g. "pgsql:host=localhost;dbname=college"), the database username and the database password. <code>$conn = null;</code> closes the connection.</p>'},
{ch:5, day:25, type:'short', q:'Write a PHP function that checks whether a person is eligible to vote (age 18 or more) and call it for age 17.', ans:'<pre>&lt;?php\nfunction checkVote($age) {\n  if ($age &gt;= 18) {\n    echo "Eligible to vote";\n  } else {\n    echo "Not eligible to vote";\n  }\n}\ncheckVote(17);\n?&gt;</pre><p>Output: <code>Not eligible to vote</code>, because 17 is less than 18, so the else block runs.</p>'},

/* ===================== CHAPTER 6: FILL IN THE BLANKS (13) ===================== */
{ch:6, day:28, type:'fill', q:'E-commerce became possible in the year ______, when the Internet was opened to commercial use.', fill:['1991'], why:'The book dates the start of e-commerce to 1991.'},
{ch:6, day:28, type:'fill', q:'Traditional commerce provides face to face interaction, whereas e-commerce can be termed as ______ interaction.', fill:['screen to face','screen-to-face'], why:'In e-commerce the customer deals through a screen.'},
{ch:6, day:28, type:'fill', q:'In the ______ model of e-commerce, a business sells its products directly to the customer, e.g. Amazon and Flipkart.', fill:['B2C','business to consumer','business-to-consumer'], why:'B2C businesses are online retailers.'},
{ch:6, day:28, type:'fill', q:'OLX and Quikr are examples of ______ e-commerce.', fill:['C2C','consumer to consumer','consumer-to-consumer'], why:'In C2C, the website helps consumers sell their assets to other consumers.'},
{ch:6, day:28, type:'fill', q:'Warranty and after sale services are part of the ______ phase of the trade cycle.', fill:['after-sales','after sales','aftersales','after sale','after-sale','aftersale'], why:'The last phase of the trade cycle is After-Sales.'},
{ch:6, day:28, type:'fill', q:'The series of exchanges between a customer and a supplier that takes place when a commercial exchange is executed is called a ______.', fill:['trade cycle','e-commerce trade cycle'], why:'This is the textbook definition of a trade cycle.'},
{ch:6, day:29, type:'fill', q:'NEFT and IMPS are examples of the ______ mode of payment.', fill:['bank transfer','bank transfers'], why:'Bank transfers send money from one bank account to another.'},
{ch:6, day:29, type:'fill', q:'Merchants can reach an international market with credit cards by integrating a payment ______ into their business.', fill:['gateway'], why:'A payment gateway lets a website accept credit card payments.'},
{ch:6, day:29, type:'fill', q:'The buying and selling of goods and services through wireless handheld devices such as smartphones and tablets is called ______.', fill:['M-commerce','mobile commerce','mobile-commerce','mcommerce','m commerce'], why:'M-commerce does not need a desktop computer.'},
{ch:6, day:29, type:'fill', q:'Business entities that conduct business electronically using EDI are called ______ partners.', fill:['trading'], why:'The book calls them trading partners.'},
{ch:6, day:29, type:'fill', q:'The Digital India campaign was launched on 1 July ______.', fill:['2015'], why:'Digital India was launched by the Prime Minister on 1 July 2015.'},
{ch:6, day:29, type:'fill', q:'Encryption converts plain text into ______ text.', fill:['cipher'], why:'Cipher text is the coded, non-readable form of data.'},
{ch:6, day:29, type:'fill', q:'A digital certificate is also known as a public key certificate or an ______ certificate.', fill:['identity'], why:'The book names it a public key certificate or identity certificate.'},

/* ===================== CHAPTER 6: TRUE / FALSE (13) ===================== */
{ch:6, day:28, type:'tf', q:'Traditional commerce is limited to business hours, whereas e-commerce can be done 24×7.', tf:true, why:'E-commerce can be done anytime, day and night.'},
{ch:6, day:28, type:'tf', q:'In e-commerce, goods are delivered instantly, while in traditional commerce delivery takes some time.', tf:false, why:'It is the other way round: traditional delivery is instant and e-commerce delivery takes time.'},
{ch:6, day:28, type:'tf', q:'E-commerce allows the customer and the business to be in touch directly, without any intermediaries.', tf:true, why:'No intermediaries is listed as an advantage of e-commerce.'},
{ch:6, day:28, type:'tf', q:'The high cost of setting up hardware and software is an advantage of e-commerce.', tf:false, why:'Setup cost is a disadvantage of e-commerce.'},
{ch:6, day:28, type:'tf', q:'In the C2B model, consumers have products or services of value that can be consumed by businesses.', tf:true, why:'This is the book\'s description of Consumer-to-Business.'},
{ch:6, day:28, type:'tf', q:'In the Settlement phase of the trade cycle, the customer searches for a product and negotiates with suppliers.', tf:false, why:'Search and Negotiate belong to Pre-Sales; Settlement is Invoice and Payment.'},
{ch:6, day:29, type:'tf', q:'An e-wallet is protected with a password.', tf:true, why:'The book states that an e-wallet is password protected.'},
{ch:6, day:29, type:'tf', q:'In EDI, each company may send business documents in any free format it chooses.', tf:false, why:'EDI uses a standardized format for strictly formatted documents.'},
{ch:6, day:29, type:'tf', q:'Purchase orders and invoices are the two most common documents exchanged using EDI.', tf:true, why:'The book names purchase orders and invoices as the most common EDI documents.'},
{ch:6, day:29, type:'tf', q:'Decryption converts plain text into cipher text.', tf:false, why:'Decryption converts cipher text back into plain text.'},
{ch:6, day:29, type:'tf', q:'Symmetric encryption is also called private-key encryption.', tf:true, why:'Symmetric = private key; asymmetric = public key.'},
{ch:6, day:29, type:'tf', q:'G2E refers to the exchange of services between the government and business organizations.', tf:false, why:'That is G2B; G2E is Government-to-Employee.'},
{ch:6, day:29, type:'tf', q:'A digital signature uses asymmetric cryptography to prove that an electronic document is original and unmodified.', tf:true, why:'A digital signature guarantees the authenticity of an electronic document.'},

/* ===================== CHAPTER 6: MCQ ONE CORRECT (13) ===================== */
{ch:6, day:28, type:'one', q:'Amazon and Flipkart are examples of which type of e-commerce?', o:['B2B','B2C','C2C','C2B'], a:1, why:'They are online retailers selling directly to customers.'},
{ch:6, day:28, type:'one', q:'According to the textbook, Tata Communications (network provider) is an example of:', o:['B2B','C2C','B2C','C2B'], a:0, why:'The book gives Tata Communications as a B2B example.'},
{ch:6, day:28, type:'one', q:'Comparing the interest rates of personal loans offered by various banks through websites is an example of:', o:['C2C','B2C','C2B','G2C'], a:2, why:'The book uses loan-rate comparison as its C2B example.'},
{ch:6, day:28, type:'one', q:'Which of the following is a disadvantage of e-commerce?', o:['Global scope','Anytime shopping','No intermediaries','Lack of physical presence'], a:3, why:'The lack of a personal touch is a disadvantage for services like jewellery.'},
{ch:6, day:28, type:'one', q:'In the Negotiate step of the pre-sales phase, the customer:', o:['finds a supplier offering good quality at a cheaper price and agrees to the terms','pays for the product','receives delivery of the product','complains about the performance of the product'], a:0, why:'Negotiation is about finding the right supplier and agreeing terms.'},
{ch:6, day:28, type:'one', q:'Which phase of the trade cycle comes immediately after the Execution phase?', o:['Pre-Sales','Settlement','After-Sales','Search'], a:1, why:'The order is Pre-Sales, Execution, Settlement, After-Sales.'},
{ch:6, day:29, type:'one', q:'Paying for an online order by scanning a barcode with apps like BHIM or Google Pay is an example of:', o:['Bank transfer','Credit card','Mobile payment','EDI'], a:2, why:'Mobile payments let customers pay by scanning a barcode on a mobile app.'},
{ch:6, day:29, type:'one', q:'State Bank Buddy is an example of:', o:['Credit card','E-wallet','Bank transfer','Digital certificate'], a:1, why:'The book lists State Bank Buddy and Paytm Wallet as e-wallets.'},
{ch:6, day:29, type:'one', q:'UMANG stands for:', o:['Unified Mobile Access for National Governance','Universal Mobile App for New Government','United Mobile Application for National Growth','Unified Mobile Application for New-age Governance'], a:3, why:'UMANG is the government\'s all-in-one app for central and state services.'},
{ch:6, day:29, type:'one', q:'The e-Mitra e-governance project belongs to which state?', o:['Rajasthan','Andhra Pradesh','Maharashtra','Kerala'], a:0, why:'e-Mitra is in Rajasthan; e-Seva is in Andhra Pradesh.'},
{ch:6, day:29, type:'one', q:'A digital certificate allows data to be exchanged securely over the Internet using:', o:['EDI','UPI','public key infrastructure (PKI)','NEFT'], a:2, why:'A digital certificate works on the public key infrastructure.'},
{ch:6, day:29, type:'one', q:'A government employee applying for leave and checking salary payment records online is an example of:', o:['G2C','G2B','G2G','G2E'], a:3, why:'G2E provides online facilities to government employees.'},
{ch:6, day:29, type:'one', q:'In "SMART" government delivered by e-governance, the letter T stands for:', o:['Technical','Transparent','Timely','Trusted'], a:1, why:'SMART: Simple, Moral, Accountable/Accessible, Responsive, Transparent.'},

/* ===================== CHAPTER 6: MCQ TWO CORRECT (13) ===================== */
{ch:6, day:28, type:'m2', q:'Select two modes of payment used in traditional commerce, as given in the textbook.', o:['Cash','E-wallet','Cheque','Mobile payment','UPI'], a:[0,2], why:'Traditional commerce uses cash, cheques and credit cards.'},
{ch:6, day:28, type:'m2', q:'Select two advantages of e-commerce.', o:['Setup cost','Global scope','Goods delivery problems','Anytime shopping','Lack of personal touch'], a:[1,3], why:'E-commerce reaches the whole world and is open 24×7.'},
{ch:6, day:28, type:'m2', q:'Select two disadvantages of e-commerce.', o:['Cost saving','No intermediaries','Credit card and identity theft','Electronic transaction','Problems in goods delivery'], a:[2,4], why:'Security and goods delivery are listed as disadvantages.'},
{ch:6, day:28, type:'m2', q:'Select two examples of C2C e-commerce.', o:['Amazon','OLX','Tata Communications','Flipkart','Quikr'], a:[1,4], why:'OLX and Quikr let consumers sell to other consumers.'},
{ch:6, day:28, type:'m2', q:'Select the two steps of the Execution phase of the trade cycle.', o:['Search','Order','Invoice','Delivery','Warranty'], a:[1,3], why:'Execution consists of Order and Delivery.'},
{ch:6, day:28, type:'m2', q:'Select the two steps of the Settlement phase of the trade cycle.', o:['Negotiate','Order','Invoice','After sale service','Payment'], a:[2,4], why:'Settlement consists of Invoice and Payment.'},
{ch:6, day:29, type:'m2', q:'Select two apps used for mobile payments.', o:['NEFT','BHIM','IMPS','Google Pay','EDI'], a:[1,3], why:'NEFT and IMPS are bank transfers; EDI is not a payment app.'},
{ch:6, day:29, type:'m2', q:'Select two applications of M-commerce mentioned in the textbook.', o:['Mobile banking','Digital certificate','Ticket booking','Encryption','Purchase orders through EDI'], a:[0,2], why:'Applications include mobile banking, ticket booking, e-bill payment, auctions and stock trading.'},
{ch:6, day:29, type:'m2', q:'Select two websites used as vehicles for social commerce.', o:['DigiLocker','Twitter','BHIM','Instagram','NEFT'], a:[1,3], why:'Social commerce uses Facebook, Instagram and Twitter.'},
{ch:6, day:29, type:'m2', q:'Select the two types of encryption.', o:['Linear','Symmetric','Digital','Asymmetric','Parallel'], a:[1,3], why:'Encryption is symmetric (private key) or asymmetric (public key).'},
{ch:6, day:29, type:'m2', q:'Select two advantages of e-governance.', o:['Increased paperwork','Reduced corruption','Higher overall cost','High transparency','Limited reach of government'], a:[1,3], why:'E-governance reduces corruption and increases transparency.'},
{ch:6, day:29, type:'m2', q:'Select two successful e-governance projects named in the textbook.', o:['e-Mitra','Flipkart','e-Seva','OLX','Paytm'], a:[0,2], why:'e-Mitra (Rajasthan) and e-Seva (Andhra Pradesh) are e-governance projects.'},
{ch:6, day:29, type:'m2', q:'Select two facilities provided through the Digital India initiative.', o:['Quikr','Bharat Net','eBay','National scholarship portal','Instagram'], a:[1,3], why:'Digital India facilities include Bharat Net, digital locker, e-health and the scholarship portal.'},

/* ===================== CHAPTER 6: MCQ THREE CORRECT (4) ===================== */
{ch:6, day:28, type:'m3', q:'Select three types of e-commerce.', o:['G2E','B2C','C2C','G2G','E2E','C2B'], a:[1,2,5], why:'E-commerce types are B2C, B2B, C2C and C2B; G2E and G2G are e-governance.'},
{ch:6, day:28, type:'m3', q:'Select three phases of the e-commerce trade cycle.', o:['Marketing','Pre-Sales','Manufacturing','Settlement','Advertising','After-Sales'], a:[1,3,5], why:'The four phases are Pre-Sales, Execution, Settlement and After-Sales.'},
{ch:6, day:29, type:'m3', q:'Select three security measures used in e-commerce.', o:['Encryption','Social commerce','E-wallet','Digital signature','Digital certificate','M-commerce'], a:[0,3,4], why:'Confidential information is protected by encryption, digital signature and digital certificate.'},
{ch:6, day:29, type:'m3', q:'Select three types of e-governance.', o:['G2C','B2C','G2B','C2C','C2B','G2G'], a:[0,2,5], why:'The four types are G2C, G2B, G2G and G2E.'},

/* ===================== CHAPTER 6: MATCH (7) ===================== */
{ch:6, day:29, type:'match', l:'Cipher text', r:'Coded (non-readable) form of data'},
{ch:6, day:29, type:'match', l:'EDI', r:'Paperless computer-to-computer exchange of business documents in a standard format'},
{ch:6, day:28, type:'match', l:'Wholesaler-to-retailer', r:'B2B'},
{ch:6, day:29, type:'match', l:'License renewal and paying tax online', r:'G2C'},
{ch:6, day:29, type:'match', l:'Government agencies sharing the same database', r:'G2G'},
{ch:6, day:29, type:'match', l:'Online leave application by government employees', r:'G2E'},
{ch:6, day:29, type:'match', l:'Digital certificate', r:'Electronic "password" for exchanging data securely using PKI'},

/* ===================== CHAPTER 6: SHORT ANSWERS (9) ===================== */
{ch:6, day:28, type:'short', q:'Explain the phases of the e-commerce trade cycle.', ans:'<ul><li><b>Pre-Sales:</b> Search (customer looks for the product) and Negotiate (finds a supplier with good quality at a cheaper price and agrees the terms).</li><li><b>Execution:</b> Order (customer orders the product) and Delivery (customer receives the product).</li><li><b>Settlement:</b> Invoice (customer receives the bill) and Payment.</li><li><b>After-Sales:</b> Warranty (free or low-cost maintenance) and After Sale Services (complaints and maintenance).</li></ul>'},
{ch:6, day:28, type:'short', q:'Differentiate between traditional commerce and e-commerce (any four points).', ans:'<ul><li>Traditional commerce is manual with personal interaction; e-commerce is online and automatic.</li><li>Traditional commerce works in business hours; e-commerce works 24×7.</li><li>Traditional commerce is face to face; e-commerce is screen to face.</li><li>Traditional commerce is limited to a local area; e-commerce has a global scope.</li><li>Traditional delivery is instant; e-commerce delivery takes some time.</li></ul><p>(Any four.)</p>'},
{ch:6, day:28, type:'short', q:'Explain B2C and C2C types of e-commerce with examples.', ans:'<ul><li><b>B2C (Business-to-Consumer):</b> a business sells its products directly to customers. The customer views products on the website and orders; the organization dispatches the goods. Examples: Amazon, Flipkart.</li><li><b>C2C (Consumer-to-Consumer):</b> a website helps consumers sell their assets such as property, cars and motorcycles, or rent a room, by publishing their information. The website may or may not charge for this. Examples: OLX, Quikr, online auction.</li></ul>'},
{ch:6, day:28, type:'short', q:'List any four advantages of e-commerce.', ans:'<ul><li><b>Global scope:</b> sellers and buyers meet in the virtual world without the barrier of place.</li><li><b>Electronic transaction:</b> less paperwork and lower transaction cost.</li><li><b>Cost saving:</b> more options to compare and select the cheaper and better one.</li><li><b>Anytime shopping:</b> customers can shop 24×7.</li><li><b>No intermediaries</b> and delivery of <b>public services</b> at reduced cost.</li></ul><p>(Any four.)</p>'},
{ch:6, day:29, type:'short', q:'Explain M-commerce. Give any two of its applications.', ans:'<p><b>M-commerce (mobile commerce)</b> is the buying and selling of goods and services through wireless handheld devices such as smartphones and tablets. As a form of e-commerce, it lets users access online shopping platforms without needing a desktop computer.</p><p>Applications: mobile banking, ticket booking, e-bill payment, online auctions, stock market trading (any two).</p>'},
{ch:6, day:29, type:'short', q:'Describe the process of encryption.', ans:'<p>Encryption protects user information (passwords, payment details) sent between a browser and a server. It has two processes:</p><ul><li><b>Encryption:</b> converts plain text (readable form) into cipher text (coded, non-readable form).</li><li><b>Decryption:</b> converts cipher text back into plain text.</li></ul><p>Types: symmetric (private-key) and asymmetric (public-key) encryption.</p>'},
{ch:6, day:29, type:'short', q:'What is e-governance? State any four of its advantages.', ans:'<p><b>E-governance</b> is the implementation of information technology in government processes and functions to give simple, moral, accountable and transparent governance at national, state and local levels.</p><p>Advantages: reduced corruption, high transparency, increased convenience, direct participation of constituents, reduction in overall cost, expanded reach of government (any four).</p>'},
{ch:6, day:29, type:'short', q:'Explain G2C and G2E types of e-governance with examples.', ans:'<ul><li><b>G2C (Government-to-Citizen):</b> government services that give citizens access to a wide variety of public services anytime from anywhere, reducing time and cost. Examples: license renewal, paying tax.</li><li><b>G2E (Government-to-Employee):</b> the internal part of G2G that provides online facilities to government employees. Examples: applying for leave, reviewing salary payment records, checking the balance of holidays.</li></ul>'},
{ch:6, day:29, type:'short', q:'What is Electronic Data Interchange (EDI)?', ans:'<p><b>EDI</b> is the electronic interchange of business information using a <b>standardized format</b>, which allows one company to send information to another electronically rather than on paper.</p><p>It is a computer-to-computer interchange of strictly formatted documents. The companies are called <b>trading partners</b>, and the most common documents exchanged are <b>purchase orders</b> and <b>invoices</b>.</p>'}

);
