window.CHAPTERS = [
  {n:1, name:'Advanced Web Designing', info:'HTML5 forms, meta, CSS, lists, media, image maps, iframe, hosting · 8 classes'},
  {n:2, name:'Introduction to SEO', info:'Search engine optimisation · 2 classes'},
  {n:3, name:'Advanced JavaScript', info:'switch, loops, DOM, window, events, built-in objects · 8 classes'},
  {n:5, name:'Server-Side Scripting (PHP)', info:'Variables, arrays, functions, forms, database · 7 classes'},
  {n:4, name:'Emerging Technologies', info:'IoT, cloud computing, AI, 5G · 2 classes'},
  {n:6, name:'E-Commerce and E-Governance', info:'Types, trade cycle, payments, e-governance, security · 3 classes'}
];
window.LESSONS = [];
window.LESSONS.push(
/* ================= DAY 1 ================= */
{day:1, ch:1, short:'Form inputs', title:'HTML5 form input types',
goal:'Know the 14 new <code>&lt;input&gt;</code> types that HTML5 added, and see each one working in a real browser.',
learn:`<h3>A form is a paper form on the screen</h3>
<p>In Std XI you met the old form controls: text, radio, checkbox, submit, reset, select and textarea. HTML5 added <b>smart input types</b>. The browser itself now draws a calendar, a colour picker or a slider, and checks emails for you.</p>
<p>You only change one word, the <code>type</code>:</p>
<pre class="code"><code>&lt;input type="email" name="mail"&gt;</code></pre>
<h3>The 14 new types, in 3 families</h3>
<div class="tbl"><table><tr><th>Family</th><th>Types</th><th>What the browser gives</th></tr>
<tr><td>Date &amp; time</td><td>date, month, week, time, datetime-local</td><td>Calendar / clock pickers. <code>month</code> gives <b>YYYY-MM</b>.</td></tr>
<tr><td>Checking</td><td>email, url, tel, number</td><td>Checks the format (email needs @). <code>tel</code> is for phone numbers.</td></tr>
<tr><td>Fun</td><td>color, range, file, search, image</td><td>Colour picker, slider (default <b>0 to 100</b>), Browse button, search box, picture as submit button.</td></tr></table></div>
<div class="note"><b>Two helper attributes</b><code>id</code> names one element uniquely (used by JavaScript and the DOM). <code>class</code> is used to apply a CSS style.</div>
<div class="note exam"><b>Exam point</b>"Defines an image as a submit button" = <code>type="image"</code>. A programmer wanting age between 18 and 50 can use <code>type="range"</code> (or number) with min and max.</div>`,
anim:{type:'build', title:'Watch a form get built', sub:'Each step adds one new input type. Try the controls in the browser on the right.', code:`
<!DOCTYPE html>
<html><body>
<h3>Student Registration</h3>
<form>
Name: <input type="text"><br><br>
E-mail: <input type="email"><br><br>
Birth date: <input type="date"><br><br>
Class time: <input type="time"><br><br>
Favourite colour: <input type="color"><br><br>
Marks (0-100): <input type="range"><br><br>
Phone: <input type="tel"><br><br>
Photo: <input type="file"><br><br>
<input type="submit">
</form>
</body></html>`, steps:[
 {upto:5, note:'A form starts with <code>&lt;form&gt;</code>. Here is a normal text box from Std XI.'},
 {upto:6, note:'<code>type="email"</code>: the browser will refuse text without an @ when you submit.'},
 {upto:7, note:'<code>type="date"</code>: a calendar appears. No typing mistakes in dates!'},
 {upto:8, note:'<code>type="time"</code>: a clock picker for hours and minutes.'},
 {upto:9, note:'<code>type="color"</code>: a colour picker. Click the coloured box in the preview.'},
 {upto:10, note:'<code>type="range"</code>: a slider. The default range is 0 to 100.'},
 {upto:11, note:'<code>type="tel"</code>: a field for a telephone number (phones show a number keypad).'},
 {upto:16, note:'<code>type="file"</code> gives a Browse button. Then the submit button closes the form.'}]},
try:{task:'<p><b>Task:</b> Add three more inputs: <code>type="month"</code>, <code>type="week"</code> and <code>type="url"</code>. Run it and see what each one looks like. Then change <code>type="range"</code> to <code>type="number"</code> and compare.</p>', code:`
<!DOCTYPE html>
<html>
<head><title>Forms in HTML5</title></head>
<body>
<form>
  Name: <input type="text"><br><br>
  E-mail: <input type="email" name="email"><br><br>
  Date of inception: <input type="date" name="bday"><br><br>
  Office time: <input type="time" name="usr_time"><br><br>
  Years completed: <input type="range" name="yrs"><br><br>
  Homepage: <input type="search" name="q"><br><br>
  <input type="submit">
</form>
</body>
</html>`},
quiz:[
 {q:'Which input type shows a colour picker?', o:['color','paint','picker','rgb'], a:0},
 {q:'In which format does <code>type="month"</code> give its value?', o:['YYYY-MM','DD-MM','MM-YYYY','YYYY'], a:0},
 {q:'What is the default range of <code>&lt;input type="range"&gt;</code>?', o:['0 to 10','0 to 100','1 to 1000','No default'], a:1},
 {q:'The following are form controls:', o:['email','search','label','video','tel','audio'], a:[0,1,4], why:'email, search and tel are input types. video and audio are media tags.'},
 {q:'<code>&lt;input type="image"&gt;</code> defines an image as a submit button.', tf:true},
 {q:'The ______ input type is used for a telephone number.', fill:['tel'], why:'type="tel"'},
 {q:'A programmer wants to accept age between 18 and 50 using a slider. Which control?', o:['number','compare','range','textboxes'], a:2, why:'Textbook Exercise Q3(3): range.'}],
hw:'<ol><li>Write all 14 new input types from memory with a one-line meaning each.</li><li>Plan your <b>Web SOP 1</b> theme (college or company profile). Page 2 will be a feedback form using these new inputs.</li></ol>'},

/* ================= DAY 2 ================= */
{day:2, ch:1, short:'Rules & meta', title:'Input rules (validation) and the meta tag',
goal:'Make the browser check the form for us using attributes like <code>required</code> and <code>pattern</code>, and learn what <code>&lt;meta&gt;</code> tells search engines.',
learn:`<h3>Rules on the form</h3>
<p>Think of the browser as a strict teacher who checks the form <b>before</b> it is submitted. We give the rules as attributes:</p>
<div class="tbl"><table><tr><th>Attribute</th><th>Meaning</th></tr>
<tr><td>required</td><td>Must be filled</td></tr><tr><td>placeholder</td><td>Grey hint text that disappears when you type</td></tr>
<tr><td>pattern</td><td>A regular expression the value must match, e.g. <code>pattern="[0-9]{10}"</code> = exactly 10 digits</td></tr>
<tr><td>min / max</td><td>Smallest / largest value</td></tr><tr><td>disabled</td><td>Field is greyed out, can't be used</td></tr>
<tr><td>readonly</td><td>Can be seen but not changed</td></tr><tr><td>autocomplete</td><td>on / off: browser suggests old entries</td></tr>
<tr><td>autofocus</td><td>Cursor goes there when the page loads</td></tr><tr><td>multiple</td><td>More than one value (with email and file)</td></tr>
<tr><td>height, width</td><td>Size of an <code>&lt;input type="image"&gt;</code></td></tr></table></div>
<h3>The &lt;meta&gt; tag: information about the page</h3>
<p><code>&lt;meta&gt;</code> is an <b>empty (singular) tag</b> placed between <code>&lt;head&gt;</code> and <code>&lt;/head&gt;</code>. It is <b>not shown</b> on the page; search engines read it.</p>
<pre class="code"><code>&lt;meta name="author" content="Balbharati"&gt;
&lt;meta name="description" content="Advance web designing"&gt;
&lt;meta name="keywords" content="html5, learn html5"&gt;
&lt;meta name="copyright" content="Balbharati"&gt;
&lt;meta charset="UTF-8"&gt;
&lt;meta http-equiv="refresh" content="5"&gt;</code></pre>
<ul><li><b>name</b>: author, description, keywords, copyright. <b>content</b>: its value.</li>
<li><b>charset</b>: character encoding. UTF-8 for Indian characters, Big5 for Chinese.</li>
<li><b>http-equiv</b>: refresh (reload every 5 s), set-cookie, content-type, expires.</li></ul>`,
anim:{type:'build', title:'Watch the rules switch on', sub:'After it finishes, press Submit in the preview with empty boxes. The browser stops you.', code:`
<!DOCTYPE html>
<html><head>
<meta charset="UTF-8">
<meta name="author" content="Shekhar Sir">
</head><body>
<form>
Name: <input type="text" required placeholder="Full name"><br><br>
Phone: <input type="tel" pattern="[0-9]{10}" required placeholder="10 digits"><br><br>
Age: <input type="number" min="18" max="50"><br><br>
College: <input type="text" value="Fergusson" readonly><br><br>
Roll no: <input type="text" disabled><br><br>
<input type="submit">
</form></body></html>`, steps:[
 {upto:5, note:'Two <code>&lt;meta&gt;</code> tags go in the head. Notice: nothing appears on the page.'},
 {upto:7, note:'<code>required</code> + <code>placeholder</code>: must fill it, and a grey hint shows.'},
 {upto:8, note:'<code>pattern="[0-9]{10}"</code>: only exactly 10 digits are accepted.'},
 {upto:9, note:'<code>min</code> and <code>max</code>: the number must be between 18 and 50.'},
 {upto:10, note:'<code>readonly</code>: you can see "Fergusson" but cannot change it.'},
 {upto:13, note:'<code>disabled</code>: greyed out. Now press Submit in the preview and watch the browser complain.'}]},
try:{task:'<p><b>Task:</b> (1) Submit the empty form and read the message. (2) Add <code>autofocus</code> to the Name box. (3) Add <code>multiple</code> to the email box and try typing two emails separated by a comma. (4) Add a <code>&lt;meta name="keywords"&gt;</code> line.</p>', code:`
<!DOCTYPE html>
<html>
<head>
  <title>Meta and validation</title>
  <meta name="description" content="Admission form">
</head>
<body>
<form>
  Name: <input type="text" required placeholder="Your name"><br><br>
  E-mail: <input type="email" required><br><br>
  Office phone: <input type="tel" pattern="[0-9]{2}-[0-9]{10}" placeholder="02-1234567890" required><br><br>
  Years (1-100): <input type="number" min="1" max="100"><br><br>
  <input type="submit">
</form>
</body>
</html>`},
quiz:[
 {q:'Which attribute makes a field compulsory?', o:['required','compulsory','must','validate'], a:0},
 {q:'Which attribute shows a hint that disappears when the user types?', o:['hint','placeholder','value','title'], a:1},
 {q:'The <code>&lt;meta&gt;</code> tag is placed inside:', o:['&lt;body&gt;','&lt;head&gt;','&lt;footer&gt;','&lt;form&gt;'], a:1},
 {q:'Charset is used for character encoding declaration.', tf:true, why:'Textbook Q2(2): True.'},
 {q:'<code>&lt;meta http-equiv="refresh" content="5"&gt;</code> will:', o:['Refresh the page every 5 seconds','Show 5 lines','Expire after 5 days','Set 5 cookies'], a:0},
 {q:'Select the values of the meta <code>name</code> attribute:', o:['author','keywords','colour','size'], a:[0,1]},
 {q:'The ______ is a tag in HTML that describes some aspects of contents of a webpage.', fill:['meta','<meta>'], why:'Textbook Q1(2).'}],
hw:'<ol><li>Write 4 meta tags for your SOP 1 college website (author, description, keywords, copyright).</li><li>Learn the 10 input restrictions table by heart.</li></ol>'},

/* ================= DAY 3 ================= */
{day:3, ch:1, short:'CSS basics', title:'CSS: syntax and the 3 types',
goal:'Understand a CSS rule and the 3 ways to add CSS (inline, internal, external), and when to use each.',
learn:`<h3>CSS is the clothes, HTML is the body</h3>
<p><b>CSS = Cascading Style Sheets.</b> HTML says <i>what</i> is on the page; CSS says <i>how it looks</i>: colours, fonts, spacing, layout. One CSS file can control many pages at once.</p>
<h3>A CSS rule</h3>
<pre class="code"><code>h1 { color: yellow; font-size: 11px; }
│        └──── declaration block ────┘
selector</code></pre>
<ul><li><b>Selector</b>: which element to style (h1, body, p...).</li><li><b>Declaration block</b>: one or more declarations, separated by <b>;</b></li><li>Each declaration = <b>property : value</b>.</li></ul>
<h3>3 types of CSS</h3>
<div class="tbl"><table><tr><th>Type</th><th>Where</th><th>Affects</th><th>Like</th></tr>
<tr><td><b>Inline</b></td><td><code>style</code> attribute in the start tag: <code>&lt;p style="color:blue"&gt;</code></td><td>One element</td><td>A badge on one shirt</td></tr>
<tr><td><b>Internal / Embedded</b></td><td><code>&lt;style&gt;</code> tag inside <code>&lt;head&gt;</code></td><td>One page</td><td>Uniform of one class</td></tr>
<tr><td><b>External</b></td><td>Separate <b>.css</b> file, linked with <code>&lt;link rel="stylesheet" type="text/css" href="style.css"&gt;</code> in head</td><td>Whole website</td><td>School dress code</td></tr></table></div>
<div class="note exam"><b>Exam point</b>The external .css file must <b>not</b> contain any HTML tags. Its extension is <b>.css</b> (not .cs). When rules clash, the closest one wins: inline beats internal beats external. That is the "cascading" idea.</div>`,
anim:{type:'switch', title:'Same page, three ways to style it', sub:'Tap each type and compare the code with the result.', html:'<h1>This is a heading</h1><p>First paragraph</p><p>Second paragraph</p>', options:[
 {label:'No CSS', css:'', show:'<h1>This is a heading</h1>\n<p>First paragraph</p>\n<p>Second paragraph</p>', note:'Plain HTML: the browser default look.'},
 {label:'Inline', html:'<h1>This is a heading</h1><p style="color:blue">First paragraph</p><p>Second paragraph</p>', show:'<p style="color:blue">First paragraph</p>', note:'Inline CSS changes only the one element that has the <code>style</code> attribute.'},
 {label:'Internal', css:'h1{color:red}p{background:#ffe8a3}', show:'<head>\n<style>\n  h1 { color: red; }\n  p  { background: #ffe8a3; }\n</style>\n</head>', note:'Internal CSS in <code>&lt;style&gt;</code> affects every h1 and p on this page.'},
 {label:'External', css:'h1{color:navy;margin-left:20px}body{background:#e8f6fb}', show:'/* style.css (no HTML tags!) */\nh1 { color: navy; margin-left: 20px; }\nbody { background: #e8f6fb; }\n\n<!-- in every page: -->\n<link rel="stylesheet" type="text/css" href="style.css">', note:'External CSS lives in style.css. Every page that links it gets this look. Change one file, the whole website changes.'}]},
try:{task:'<p><b>Task:</b> (1) Change the h1 colour to <code>maroon</code>. (2) Add an inline style to the second paragraph: <code>style="color:green"</code>. (3) Inside &lt;style&gt; add <code>p{color:orange}</code>. Which colour does the second paragraph get, and why? (Inline wins.)</p>', code:`
<!DOCTYPE html>
<html>
<head>
<style>
  h1 { color: red; }
  body { background-color: lightyellow; }
</style>
</head>
<body>
  <h1>The internal style sheet is applied on this heading.</h1>
  <p>This paragraph will not be affected.</p>
  <p>Second paragraph.</p>
</body>
</html>`},
quiz:[
 {q:'A CSS rule set contains ______ and ______.', o:['Set','selector','post','declaration block','&lt; &gt;'], a:[1,3], why:'Textbook Q4(3).'},
 {q:'What is the extension of an external CSS file?', o:['.cs','.css','.html','.style'], a:1},
 {q:'.cs is the extension of CSS file.', tf:false, why:'It is .css. Textbook Q2(7): False.'},
 {q:'CSS types are:', o:['internal','external','control','inline','loop','style'], a:[0,1,3], why:'Textbook Q5(5).'},
 {q:'Which tag connects an external stylesheet to a page?', o:['&lt;style&gt;','&lt;css&gt;','&lt;link&gt;','&lt;a&gt;'], a:2},
 {q:'An external CSS file may contain HTML tags.', tf:false},
 {q:'Inline CSS uses the ______ attribute.', fill:['style']}],
hw:'<ol><li>Write the 3-row difference table of inline / internal / external CSS from memory.</li><li>Make a file style.css with 2 rules and link it to a page (on the lab computer).</li></ol>'},

/* ================= DAY 4 ================= */
{day:4, ch:1, short:'Selectors', title:'CSS properties and selectors',
goal:'Use the common CSS properties, and pick exactly the elements you want with id, class, universal and group selectors.',
learn:`<h3>Properties you must know</h3>
<div class="tbl"><table><tr><th>Property</th><th>Example</th></tr>
<tr><td>color / background-color</td><td><code>h1{color:maroon}</code> <code>body{background-color:yellow}</code></td></tr>
<tr><td>font-weight</td><td>bold, or 100 to 900: <code>p{font-weight:300}</code></td></tr>
<tr><td>font-style</td><td>italic, oblique, normal</td></tr>
<tr><td>text-decoration</td><td>line-through, underline, overline, none (<code>a{text-decoration:none}</code> removes link underline)</td></tr>
<tr><td>text-align</td><td>left, right, center, justify</td></tr>
<tr><td>font-family / font-size</td><td><code>p{font-family:arial; font-size:10px}</code></td></tr>
<tr><td>letter-spacing / padding</td><td><code>h1{letter-spacing:5pt; padding:30px}</code></td></tr>
<tr><td>border</td><td>solid, double, groove, ridge, inset, outset, dotted, dashed</td></tr>
<tr><td>background-image / repeat</td><td><code>url('bg.jpg')</code>, <code>no-repeat</code></td></tr>
<tr><td>margin-left</td><td><code>h1{margin-left:10px}</code></td></tr></table></div>
<h3>Selectors: who gets the style?</h3>
<ul><li><b>id selector</b> <code>#para1{...}</code> with <code>&lt;p id="para1"&gt;</code>. An id is unique, like a roll number.</li>
<li><b>class selector</b> <code>.intro{...}</code> with <code>class="intro"</code>. A group, like a division of students. The class name must not start with a number.</li>
<li><b>element + class</b> <code>p.intro{...}</code>: only &lt;p&gt; elements with class intro.</li>
<li><b>universal</b> <code>*{...}</code>: every element on the page.</li>
<li><b>group</b> <code>h1,h2,p{...}</code>: same style for many, separated by <b>commas</b>. Saves code.</li></ul>`,
anim:{type:'switch', title:'Who gets styled?', sub:'Tap a selector. Highlighted elements are the ones it picks.', html:'<h1 class="intro">Heading 1 (class intro)</h1><h2>Heading 2</h2><p id="para1">Paragraph with id para1</p><p class="intro">Paragraph with class intro</p><p>Plain paragraph</p>', options:[
 {label:'#para1', css:'#para1{background:#d6127e;color:#fff}', note:'<b>id selector</b>: only the one element with id="para1".'},
 {label:'.intro', css:'.intro{background:#d6127e;color:#fff}', note:'<b>class selector</b>: every element with class="intro", here the h1 and one p.'},
 {label:'p.intro', css:'p.intro{background:#d6127e;color:#fff}', note:'<b>element + class</b>: only &lt;p&gt; tags with class intro. The h1 is not affected.'},
 {label:'*', css:'*{background:#d6127e;color:#fff}', note:'<b>universal selector</b>: everything, even body.'},
 {label:'h1, h2, p', css:'h1,h2,p{text-align:center;color:#1868a8}', note:'<b>group selector</b>: one rule for h1, h2 and p, separated by commas.'}]},
try:{task:'<p><b>Task:</b> (1) Give the first paragraph <code>id="para1"</code> and style it with <code>#para1</code>. (2) Add <code>text-decoration:underline</code> and <code>letter-spacing:3px</code> to .intro. (3) Write one group selector for h1 and h2.</p>', code:`
<!DOCTYPE html>
<html>
<head>
<style>
  .intro { text-align: center; color: blue; }
  p.note { font-style: italic; border: dashed; padding: 10px; }
  * { font-family: arial; }
</style>
</head>
<body>
  <h1 class="intro">This heading is blue and centred.</h1>
  <h2>Second heading</h2>
  <p>Hello Students</p>
  <p class="intro">This paragraph is blue and centred.</p>
  <p class="note">This is a note.</p>
</body>
</html>`},
quiz:[
 {q:'______ character is used to create an id in CSS.', o:['%','$','@','#'], a:3, why:'Textbook Q3(4).'},
 {q:'A class selector is written with:', o:['# (hash)','. (full stop)','* (star)',', (comma)'], a:1},
 {q:'Which selector selects all elements on the page?', o:['group','universal (*)','id','class'], a:1},
 {q:'A class name can start with a number.', tf:false},
 {q:'Which property makes text bold?', o:['font-style','font-weight','text-decoration','bold'], a:1},
 {q:'To remove underlines from links you write <code>a{text-decoration: ______}</code>', fill:['none']},
 {q:'In a group selector, selectors are separated by ______.', fill:['comma','commas',',']}],
hw:'<ol><li>Write the CSS properties table (14 properties) with one example each.</li><li>Exercise Q7(1): page with company name (green background, red text), large heading in "comic sans ms", blue description paragraph.</li></ol>'},

/* ================= DAY 5 ================= */
{day:5, ch:1, short:'Position', title:'Positioning, float and display',
goal:'Place elements exactly where you want using position, float and display.',
learn:`<h3>position: 4 types</h3>
<pre class="code"><code>selector { position: value; top: 10px; left: 20px; }</code></pre>
<ol><li><b>static</b>: the default. top/left/bottom/right have <b>no effect</b>.</li>
<li><b>fixed</b>: fixed to the browser window. It does <b>not move when the page is scrolled</b> (like a "chat with us" button).</li>
<li><b>relative</b>: moved <b>relative to its normal position</b>. <code>top:-10px</code> moves it 10 px up.</li>
<li><b>absolute</b>: placed at exact coordinates; not affected by the flow of the page (the book says relative to the screen's top-left corner).</li></ol>
<h3>float: let text flow around</h3>
<p><code>float:left</code> pushes the element to the left of its container and text wraps around it. Also <code>right</code> and <code>none</code> (default, shows it as it is). Remember: float defines the <b>flow</b> of content.</p>
<h3>display: how a box sits</h3>
<ul><li><b>inline</b>: sits in the line, like a word (paragraphs side by side).</li><li><b>block</b>: starts on a new line and takes the full width.</li><li><b>inline-block</b>: like inline, but you <b>can set width and height</b>.</li><li><b>none</b>: completely removed from the page.</li></ul>`,
anim:[{type:'switch', title:'position, live', sub:'The pink box has <code>top:30px; left:60px</code>. Scroll the preview for fixed.', css:'.box{background:#d6127e;color:#fff;padding:10px;width:150px;top:30px;left:60px}.wrap{border:2px dashed #999;padding:10px;height:150px}p{margin:6px 0}', html:'<div class="wrap"><p>Line before</p><div class="box">I am the box</div><p>Line after</p></div><p style="height:400px">Scroll down in this preview...</p>', options:[
 {label:'static', css:'.box{position:static}', note:'Default. top and left are ignored. The box stays in normal flow.'},
 {label:'relative', css:'.box{position:relative}', note:'Moves 30 px down and 60 px right <b>from where it would normally be</b>. Its old space stays empty.'},
 {label:'absolute', css:'.box{position:absolute}', note:'Taken out of the flow and placed at 30, 60 from the top-left. "Line after" moves up into its space.'},
 {label:'fixed', css:'.box{position:fixed}', note:'Fixed to the window. Scroll the preview: the box does not move.'}]},
 {type:'switch', title:'float and display, live', css:'.f{background:gold;font-size:20px;padding:6px;margin:4px}p{margin:4px}', html:'<h2 class="f">Balbharati</h2><p>This text rearranges itself to flow around the element that is floated. Lorem text text text text text text text text text text.</p><p class="d">welcome</p><p class="d">Javascript</p><p class="d">HTML5</p>', options:[
 {label:'float:left', css:'.f{float:left}', note:'Heading floats left; text flows around it on the right.'},
 {label:'float:right', css:'.f{float:right}', note:'Heading floats right; text flows on its left.'},
 {label:'float:none', css:'.f{float:none}', note:'Default: shows the element as it is.'},
 {label:'display:inline', css:'.d{display:inline;background:#bfe3ee}', note:'The three paragraphs now sit in one line like words.'},
 {label:'display:inline-block', css:'.d{display:inline-block;width:110px;height:50px;background:#bfe3ee}', note:'Side by side, and width/height work.'},
 {label:'display:none', css:'.d{display:none}', note:'The three paragraphs are completely removed.'}]}],
try:{task:'<p><b>Task:</b> (1) Scroll the preview: the blue text stays. Change <code>fixed</code> to <code>absolute</code> and scroll again. (2) Make heading 1 <code>position:relative; top:-10px; right:-10px</code> like the textbook.</p>', code:`
<!DOCTYPE html>
<html><head><style>
  p.fixed { position: fixed; top: 50px; right: 5px; color: blue; }
  h2 { position: absolute; left: 100px; top: 150px; }
  body { height: 900px; }
</style></head>
<body>
  <h1 class="first">This is heading 1</h1>
  <h2>This is heading 2</h2>
  <p>This is paragraph 1</p>
  <p>This is paragraph 2</p>
  <p class="fixed">This is the fix positioned text.</p>
</body>
</html>`},
quiz:[
 {q:'Which is the default position of HTML elements?', o:['fixed','static','relative','absolute'], a:1},
 {q:'Which position keeps an element in place even when the page is scrolled?', o:['static','relative','fixed','float'], a:2},
 {q:'Positioning types in CSS are:', o:['Static','fixed','absolute','position','dynamic','nested'], a:[0,1,2], why:'Textbook Q5(6).'},
 {q:'Types of floating properties are:', o:['left','zero','right','all','none','dock'], a:[0,2,4], why:'Textbook Q5(7).'},
 {q:'Which display value completely removes the element?', o:['inline','hidden','none','block'], a:2},
 {q:'With display: inline-block you can set width and height.', tf:true},
 {q:'The float property defines the ______ of content.', fill:['flow'], why:'Textbook Q1(9).'},
 {q:'The ______ property is used to set position for an element.', fill:['position'], why:'Textbook Q1(8).'}],
hw:'<ol><li>Write the 4 position types with one line each, and draw a small diagram for relative vs absolute.</li><li>Exercise Q7(3): ordered list of tourist cities and unordered list of their places, divided left and right using float.</li></ol>'},

/* ================= DAY 6 ================= */
{day:6, ch:1, short:'Lists', title:'Semantic layout and lists',
goal:'Build a page layout with HTML5 semantic tags and master ordered, unordered, definition and nested lists.',
learn:`<h3>Semantic tags: names that mean something</h3>
<p><code>&lt;header&gt;</code> top, <code>&lt;nav&gt;</code> navigation links, <code>&lt;section&gt;</code> a section, <code>&lt;article&gt;</code> independent content (news, blog post), <code>&lt;aside&gt;</code> side content, <code>&lt;footer&gt;</code> bottom. Style them with width %, height and float to make a layout (this is <b>Web SOP 4</b>).</p>
<h3>Ordered list &lt;ol&gt;</h3>
<ul><li><b>type</b>: "1" (default), "a", "A", "I", "i"</li><li><b>start</b>: starting number, e.g. <code>&lt;ol start="50"&gt;</code></li><li><b>reversed</b>: counts down</li></ul>
<h3>Unordered list &lt;ul&gt;</h3>
<p>Bullets (small black circles) by default. In HTML5 use CSS, not the type attribute: <code>style="list-style-type:disc | circle | square | none"</code>.</p>
<h3>Definition list &lt;dl&gt;</h3>
<p><code>&lt;dt&gt;</code> = the <b>term</b>, <code>&lt;dd&gt;</code> = its <b>definition</b>.</p>
<h3>Nested list</h3>
<p>A list inside another list (ordered or unordered). Many levels = multi-level list.</p>`,
anim:[{type:'switch', title:'List styles, live', html:'', options:[
 {label:'ol', html:'<ol><li>Basics of IT</li><li>HTML 5</li><li>PostgreSQL</li></ol>', show:'<ol>\n  <li>Basics of IT</li> ...\n</ol>', note:'Ordered list, type "1" by default.'},
 {label:'type="a"', html:'<ol type="a"><li>Basics of IT</li><li>HTML 5</li><li>PostgreSQL</li></ol>', show:'<ol type="a">', note:'Lowercase letters.'},
 {label:'type="I"', html:'<ol type="I"><li>Basics of IT</li><li>HTML 5</li><li>PostgreSQL</li></ol>', show:'<ol type="I">', note:'Capital Roman numerals.'},
 {label:'start="50"', html:'<ol start="50"><li>Basics of IT</li><li>HTML 5</li><li>PostgreSQL</li></ol>', show:'<ol start="50">', note:'Numbering starts from 50.'},
 {label:'reversed', html:'<ol reversed><li>Basics of IT</li><li>HTML 5</li><li>PostgreSQL</li></ol>', show:'<ol reversed>', note:'Counts down: 3, 2, 1.'},
 {label:'ul circle', html:'<ul style="list-style-type:circle"><li>Basics of IT</li><li>HTML 5</li><li>PostgreSQL</li></ul>', show:'<ul style="list-style-type:circle">', note:'Unordered list with circles (disc is default, square, none).'},
 {label:'dl', html:'<dl><dt><b>Web</b></dt><dd>Part of the Internet with websites</dd><dt><b>HTML</b></dt><dd>Markup language for web pages</dd></dl>', show:'<dl>\n  <dt>Web</dt>\n  <dd>Part of the Internet...</dd>\n</dl>', note:'Definition list: dt = term, dd = definition.'},
 {label:'nested', html:'<ol><li>Introduction to IT</li><li>Introduction to DBMS<ul style="list-style-type:circle"><li>Definition of DBMS</li><li>Applications</li></ul></li><li>PostgreSQL</li></ol>', show:'<ol>\n  <li>Introduction to DBMS\n    <ul style="list-style-type:circle">\n      <li>Definition</li>\n    </ul>\n  </li>\n</ol>', note:'A list inside a list = nested list.'}]},
 {type:'build', title:'Build the semantic layout (SOP 4 style)', code:`
<!DOCTYPE html><html><head><style>
header{background:pink;height:60px}
nav{background:skyblue;height:40px}
aside{background:lightgrey;width:35%;height:160px;float:right}
section{background:lightyellow;width:65%;height:80px;float:left}
article{background:violet;width:65%;height:80px;float:left}
footer{background:orange;clear:both;height:40px}
</style></head><body>
<header><h2>News</h2></header>
<nav>Home | Archives | About</nav>
<aside>Be a news reporter</aside>
<section>Local News</section>
<article>Fire fighters rescue man</article>
<footer>Footer information</footer>
</body></html>`, steps:[{upto:9, note:'First the CSS: colours, widths in % and floats for each semantic tag.'},{upto:10, note:'&lt;header&gt; at the top.'},{upto:11, note:'&lt;nav&gt; holds navigation links.'},{upto:12, note:'&lt;aside&gt; floats right: side content.'},{upto:14, note:'&lt;section&gt; and &lt;article&gt; float left: main content.'},{upto:16, note:'&lt;footer&gt; at the bottom. Layout done!'}]}],
try:{task:'<p><b>Task:</b> Change the inner list to <code>square</code> bullets, make the outer list start at 10 with Roman numerals, and add a third level list under "If else".</p>', code:`
<!DOCTYPE html>
<html><head><title>nested list</title></head>
<body>
<h3>Multi-level Nested List</h3>
<ul>
  <li>Daily computing</li>
  <li>Web design
    <ol>
      <li>html 5</li>
      <li>hyperlink</li>
    </ol>
  </li>
  <li>Javascript
    <ul style="list-style-type:circle">
      <li>If statement</li>
      <li>If else statement</li>
    </ul>
  </li>
</ul>
</body></html>`},
quiz:[
 {q:'The &lt;ol&gt; tag defines an ______.', fill:['ordered list'], why:'Textbook Q1(3).'},
 {q:'An unordered list is created using the ______ tag.', fill:['ul','<ul>'], why:'Textbook Q1(4).'},
 {q:'An unordered list can be numerical or alphabetical.', tf:false, why:'That is an ordered list. Textbook Q2(3): False.'},
 {q:'List within another list either ____ list or ____ list is called nested list.', o:['multilevel','order','unordered','general','cascading'], a:[1,2], why:'Textbook Q4(1).'},
 {q:'Which attribute makes an ordered list start from 50?', o:['begin','start','value','from'], a:1},
 {q:'The &lt;dd&gt; tag defines:', o:['the term','the term’s definition','a division','data'], a:1},
 {q:'Multilevel list can be created in HTML 5.', tf:true, why:'Textbook Q2(4).'}],
hw:'<ol><li><b>Web SOP 2</b>: Tourist places page (inline CSS for header, internal CSS for left and right sections).</li><li><b>Web SOP 4</b>: News layout with header, nav, aside, article, footer.</li></ol>'},

/* ================= DAY 7 ================= */
{day:7, ch:1, short:'Media & map', title:'Audio, video and image maps',
goal:'Put sound and video on a page with HTML5 tags, and make one picture with many clickable areas.',
learn:`<h3>&lt;audio&gt;</h3>
<p>HTML5 plays media natively (no Flash). Formats: <b>mp3</b> (MPEG), <b>aac</b> (iPhone, YouTube), <b>ogg</b> (free, open).</p>
<pre class="code"><code>&lt;audio controls autoplay loop&gt;
  &lt;source src="test.mp3" type="audio/mp3"&gt;
  &lt;source src="test.ogg" type="audio/ogg"&gt;
&lt;/audio&gt;</code></pre>
<p>Attributes: <b>autoplay</b> (plays when ready), <b>controls</b> (play/pause/volume), <b>loop</b> (starts again), <b>muted</b>, <b>src</b>. <b>&lt;source&gt;</b> gives several formats: if the browser can't play the first, it tries the next.</p>
<h3>&lt;video&gt;</h3>
<p>Formats: <b>mp4, Ogg, WebM</b>. Same attributes plus <b>poster</b> (image shown while downloading), <b>preload</b> (auto / metadata / none), <b>width</b>, <b>height</b>.</p>
<h3>Image map: one picture, many links</h3>
<p>Clickable regions are called <b>hotspots</b>. Two types: client side and server side (we study client side).</p>
<ol><li><code>&lt;img usemap="#name"&gt;</code>: usemap points to the map (note the #).</li>
<li><code>&lt;map name="name"&gt;</code>: paired tag, one attribute: name.</li>
<li><code>&lt;area shape coords href alt&gt;</code>: singular tag, one per hotspot. shape = <b>rect</b> (4 numbers), <b>circle</b> (3: x, y, radius), <b>poly</b> (x,y for every corner), <b>default</b> (whole image).</li></ol>`,
anim:{type:'imap', title:'Image map: tap the hotspots'},
try:{task:'<p><b>Task:</b> Press play on the audio (a sample tune is used in place of song.mp3). Add <code>loop</code> and <code>muted</code>. In the video, change the size to 150 × 150 and add <code>autoplay muted</code>. Click the sun and house in the image map.</p>', code:`
<!DOCTYPE html>
<html><body>
<p>Audio sample</p>
<audio controls>
  <source src="song.mp3" type="audio/mp3">
  <source src="song.ogg" type="audio/ogg">
</audio>

<p>Video sample</p>
<video width="300" height="200" controls>
  <source src="movie.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

<p>Image map</p>
<img src="tulips.jpg" usemap="#imagemap" alt="City scene" width="400" height="300">
<map name="imagemap">
  <area shape="rect" coords="30,100,160,260" href="#house" alt="house" onclick="alert('House clicked')">
  <area shape="circle" coords="320,60,40" href="#sun" alt="sun" onclick="alert('Sun clicked')">
</map>
</body></html>`},
quiz:[
 {q:'The ______ tag is used to embed audio files on webpages.', o:['&lt;sound&gt;','&lt;audio&gt;','&lt;video&gt;','&lt;embeded&gt;'], a:1, why:'Textbook Q3(2).'},
 {q:'Attributes used with the &lt;audio&gt; tag:', o:['autoplay','href','controls','cntrl','loop','bgsound'], a:[0,2,4], why:'Textbook Q5(4).'},
 {q:'Attributes of the &lt;area&gt; tag:', o:['href','src','coords','data','alt','usemap'], a:[0,2,4], why:'Textbook Q5(1).'},
 {q:'Image maps are of two types:', o:['Network side','Client Side','Computer side','Server Side','n-computing'], a:[1,3], why:'Textbook Q4(2).'},
 {q:'Client-side image map can be created using two elements:', o:['&lt;area&gt;','&lt;image&gt;','&lt;usemap&gt;','&lt;map&gt;','&lt;server&gt;'], a:[0,3], why:'Textbook Q4(4).'},
 {q:'How many coordinates does shape="circle" need?', o:['2','3','4','6'], a:1, why:'x, y of the centre and the radius.'},
 {q:'The "controls" attribute is not used to add play, pause and volume.', tf:false, why:'It is used for exactly that. Textbook Q2(6): False.'},
 {q:'Which video attribute shows an image while the video is downloading?', o:['preload','poster','thumb','cover'], a:1},
 {q:'______ tag is used to specify video on an HTML document.', fill:['video','<video>'], why:'Textbook Q1(6).'}],
hw:'<ol><li><b>Web SOP 5</b> (audio.html with autoplay + loop, audio1.html with multiple sources).</li><li><b>Web SOP 6</b> (video 150×150 autoplay; 300×300 with multiple sources).</li><li><b>Web SOP 7</b> image map.</li></ol>'},

/* ================= DAY 8 ================= */
{day:8, ch:1, short:'iframe & host', title:'iframe, web hosting and Chapter 1 test',
goal:'Show one page inside another with <code>&lt;iframe&gt;</code>, understand how a website goes live, then test all of Chapter 1.',
learn:`<h3>&lt;iframe&gt;: a window inside the page</h3>
<p>Creates an <b>inline frame</b>. Often used for online advertisements, maps and videos from other sites.</p>
<div class="tbl"><table><tr><th>Attribute</th><th>Meaning</th></tr><tr><td>src</td><td>address (URL) of the page to show</td></tr><tr><td>height, width</td><td>size in pixels</td></tr><tr><td>name</td><td>name of the iframe</td></tr><tr><td><b>srcdoc</b></td><td>HTML code to show directly inside the iframe</td></tr></table></div>
<h3>Web hosting: renting a home for your website</h3>
<p>Your pages must sit on a <b>web server</b> that is connected to the Internet all the time. <b>Web hosting</b> = the service of providing that storage space. <b>Web host</b> = the company that owns and manages the web servers.</p>
<ul><li><b>Shared</b>: cost effective, many sites share a server; gives a domain name.</li><li><b>Free</b>: free for a limited period.</li><li><b>Dedicated</b>: paid, a whole server for large websites. Buying your own server is the most expensive but gives full control.</li></ul>
<p><b>Steps in the book:</b> make 3 to 4 pages with the home page named <b>index.html</b> → get free web space (000webhost) → upload files → get a free domain name (Freenom) → park the domain → set nameservers.</p>
<div class="note"><b>Note for the teacher</b>Learn these steps for the theory paper. Both 000webhost and Freenom's free domains have since shut down, so for a live demo use GitHub Pages or Netlify instead.</div>`,
anim:{type:'flow', title:'How your website goes live', nodes:[{id:'pc', label:'Your computer', icon:'browser'},{id:'host', label:'Web host server', icon:'server'},{id:'dns', label:'Domain name (DNS)', icon:'cloud'},{id:'user', label:'Visitor anywhere', icon:'person'}], steps:[
 {f:'pc', t:'host', m:'upload index.html', n:'You upload all pages (home page must be <b>index.html</b>) to the web space using the File Manager.'},
 {f:'dns', t:'host', m:'it-xii.tk → server', n:'You register a domain name and point its <b>nameservers</b> to the host. This is "parking" the domain.'},
 {f:'user', t:'dns', m:'it-xii.tk ?', n:'A visitor types your web address. DNS finds which server has your site.'},
 {f:'user', t:'host', m:'GET /index.html', n:'The browser asks the web server for the page.'},
 {f:'host', t:'user', m:'index.html', n:'The server sends the page back. Your website is live, even on mobile!'}]},
try:{task:'<p><b>Task:</b> The first iframe uses <code>srcdoc</code> to show HTML directly. Change its text, then make it 400 wide and 120 high. Add a second iframe with <code>name="ad"</code>.</p>', code:`
<!DOCTYPE html>
<html>
<body>
<h2>HTML Iframes</h2>
<p>This is the example of iframes.</p>
<iframe srcdoc="<h3 style='color:green'>Hello from inside the iframe!</h3><p>This could be an advertisement.</p>" height="200" width="300"></iframe>
</body>
</html>`},
quiz:[
 {q:'The ______ element creates an inline frame.', fill:['iframe','<iframe>'], why:'Textbook Q1(5).'},
 {q:'Attributes used with iframe are:', o:['srcdoc','name','att','src','href','loop'], a:[0,1,3], why:'Textbook Q5(2).'},
 {q:'Srccode specifies the HTML content of the page to show in the &lt;iframe&gt;.', tf:false, why:'It is srcdoc. Textbook Q2(5): False.'},
 {q:'The home page of a website must be named:', o:['home.html','index.html','main.html','first.html'], a:1},
 {q:'Which type of hosting is paid and meant for large websites?', o:['Shared','Free','Dedicated','Local'], a:2},
 {q:'The ______ element is a starting element in HTML; it indicates the document type definition.', fill:['<!DOCTYPE>','!DOCTYPE','DOCTYPE','<!DOCTYPE html>'], why:'Textbook Q1(1).'},
 {q:'HTML is an Object Oriented Programming Language.', tf:false, why:'HTML is a markup language. Textbook Q2(1).'},
 {q:'______ element is used to create a linking image (image map).', o:['&lt;img&gt;','&lt;td&gt;','&lt;map&gt;','&lt;usemap&gt;'], a:2, why:'Textbook Q3(1).'}],
hw:'<ol><li>Solve the whole <b>Chapter 1 exercise</b> (p. 24 to 26) in the notebook, including the match the pair.</li><li>Finish <b>Web SOP 1 and 3</b>.</li></ol>'},

/* ================= DAY 9 ================= */
{day:9, ch:2, short:'SEO basics', title:'What is SEO? Types and techniques',
goal:'Explain SEO, on-page vs off-page SEO, and white hat vs black hat techniques.',
learn:`<h3>Search engine and SEO</h3>
<p>A <b>search engine</b> is an online program that helps users search the World Wide Web (Google, Yahoo, Bing).</p>
<p><b>SEO = Search Engine Optimization</b>: designing and developing a website so that it <b>ranks high in search results</b>. It is a <b>subset of search engine marketing</b> and increases the number of visitors.</p>
<h3>Two types</h3>
<div class="tbl"><table><tr><th>On-page SEO</th><th>Off-page SEO</th></tr><tr><td>Information shown to the user: good content, good keywords in the right places, a proper title on every page, text, images, navigation</td><td>Website-to-website relationship: link building, link popularity, submitting to directories and search engines, link exchange. "Do other websites refer to you?"</td></tr></table></div>
<h3>Two techniques</h3>
<div class="tbl"><table><tr><th>White hat (approved)</th><th>Black hat (manipulative)</th></tr><tr><td>Relevant content<br>Well-labelled images<br>Relevant links and references<br>Good spelling and grammar<br>Standard-compliant HTML<br>Unique, relevant page titles</td><td>Duplicate content<br>Invisible text and stuffed keywords<br>Cloaking: redirecting the user to another site<br>Links from sites with non-relevant content</td></tr></table></div>
<div class="note"><b>Remember it like this</b>White hat = studying honestly to top the class. Black hat = copying in the exam: it may work for a day, then you get caught and banned.</div>`,
anim:[{type:'sort', title:'Sort the strategies', buckets:['White hat','Black hat'], items:[['Relevant content',0],['Well-labelled images',0],['Unique page titles',0],['Good spelling and grammar',0],['Standard-compliant HTML',0],['Duplicate content',1,'Copying content is punished.'],['Invisible text',1],['Keyword stuffing',1],['Cloaking (redirecting users)',1],['Links from unrelated sites',1]]},
 {type:'flow', title:'How a search engine finds your page', nodes:[{id:'bot', label:'Crawler (spider)', icon:'spider'},{id:'site', label:'Your website', icon:'browser'},{id:'idx', label:'Search engine index', icon:'db'},{id:'user', label:'Person searching', icon:'person'}], steps:[
 {f:'bot', t:'site', m:'crawl', n:'<b>Crawling</b>: bots scan your site and collect titles, images, keywords and links.'},
 {f:'site', t:'idx', m:'title + meta + keywords', n:'Details are stored in the search engine index.'},
 {f:'user', t:'idx', m:'"IT college Pune"', n:'Someone searches.'},
 {f:'idx', t:'user', m:'ranked results', n:'Pages with better SEO appear higher. These are <b>organic results</b>: earned by relevance, not paid ads.'}]}],
try:{oral:['Define SEO. State its types. (Textbook Q3.1)','Which are the different SEO techniques? (Q3.2)','Explain in short the White Hat technique. (Q3.3)','Explain in short the Black Hat technique. (Q3.4)','Is SEO paid advertising? Explain "organic results".']},
quiz:[
 {q:'The full form of SEO is ______.', fill:['Search Engine Optimization','Search Engine Optimisation'], why:'Textbook Q1(1).'},
 {q:'Techniques that search engines recommend as part of good design are called:', o:['Black hat','White hat','Grey hat','Red hat'], a:1},
 {q:'Cloaking (redirecting the user to another site) is:', o:['White hat','Black hat','On-page SEO','Social bookmarking'], a:1},
 {q:'Link building and link exchange are part of:', o:['On-page SEO','Off-page SEO','Page structure','Keywords'], a:1},
 {q:'SEO is a subset of search engine marketing.', tf:true},
 {q:'Examples of search engines:', o:['Google','Bing','Chrome','Windows'], a:[0,1], why:'Chrome is a browser.'},
 {q:'White hat strategy is matched with:', o:['meta tag','SEO technique','alt attribute','Social media optimization'], a:1, why:'Textbook match Q2.'}],
hw:'Write answers to Q3.1 to Q3.4 of the SEO exercise in the notebook.'},

/* ================= DAY 10 ================= */
{day:10, ch:2, short:'Optimise', title:'Optimising a website and SEO audit',
goal:'Know exactly how to optimise a page (title, meta, headings, alt, keywords, backlinks, speed, mobile, robots.txt) and how an SEO audit tool reports.',
learn:`<h3>1. Page structure</h3>
<ul><li>Start with <code>&lt;!doctype html&gt;</code>. Self-close singular tags: <code>&lt;img /&gt;</code>.</li><li>Close tags in proper order: the innermost tag ends first (<code>&lt;p&gt;&lt;b&gt;&lt;i&gt;..&lt;/i&gt;&lt;/b&gt;&lt;/p&gt;</code>).</li>
<li><b>&lt;title&gt;</b>: the first thing users notice in results. <b>Up to 60 characters</b>.</li><li><b>Meta description</b>: <b>70 to 160 characters</b>.</li><li><b>Headings</b> h1 to h6 where needed. <b>Images with alt</b> so the image is understood even if it doesn't load.</li></ul>
<h3>2 to 6. Other ways</h3>
<ul><li><b>Keywords</b>: important words related to your content. Tools like Google AdWords Keyword Planner compare keyword cost for paid marketing.</li>
<li><b>Social bookmarking</b>: saving and sharing links. Quickly builds high-quality backlinks (off-page).</li>
<li><b>SMO (Social Media Optimization)</b>: using Facebook, Twitter, blogs, forums to build trust and ranking.</li>
<li><b>Backlinks</b>: links on other sites to yours; a "vote of confidence".</li>
<li><b>Speed</b> of the website, <b>mobile friendly</b> (Chrome: Inspect → Toggle device toolbar).</li>
<li><b>robots.txt</b>: tells the search engine which pages to <b>exclude from indexing</b>.</li></ul>
<h3>SEO audit</h3>
<p>Finds what to improve; analyses the website's health. Free tools: <b>SEOptimer, Seomator</b>. Report includes: overall ranking, recommendations, SEO (title, meta, headers, keyword consistency, content amount), links (backlinks, broken links), usability, performance, social links, security (SSL, HTTPS redirect, email privacy), technology list.</p>`,
anim:{type:'seo', title:'SEO title & description checker', sub:'Type in the boxes. Green = good length. See how Google would show it.'},
try:{task:'<p><b>Task:</b> This page breaks SEO rules. Fix it: (1) add a title under 60 characters, (2) a meta description of 70 to 160 characters, (3) an h1, (4) an alt on the image, (5) close &lt;b&gt; and &lt;i&gt; in the correct order.</p>', code:`
<!doctype html>
<html>
<head>
</head>
<body>
<p>Webpage optimization helps for higher ranking.
<b>There are number of ways to optimize. <i>Social media plays a role!</b></i>
</p>
<img src="statue.jpg" width="200">
</body>
</html>`},
quiz:[
 {q:'______ are links on one website that, when clicked, take the user to another site.', fill:['Backlinks','Backlink'], why:'Textbook Q1(2).'},
 {q:'One of the optimization factors to improve images is using the ______ attribute.', fill:['alt'], why:'Textbook Q1(3).'},
 {q:'The ______ file tells search engines which pages to exclude from indexing.', fill:['robots.txt','robots'], why:'Textbook Q1(5).'},
 {q:'An ______ helps to find out what can be done to improve ranking on search engines.', fill:['SEO Audit','SEO audit tool'], why:'Textbook Q1(4).'},
 {q:'Page content optimization can be done by using keywords in:', o:['&lt;font&gt;','&lt;title&gt;','&lt;hr&gt;','&lt;meta&gt;','&lt;input&gt;'], a:[1,3], why:'Textbook Q2(1).'},
 {q:'Other factors to rank the website higher are:', o:['Desktop friendly','Speed of the website','Creating robots.txt','No backlinks','No external links'], a:[1,2], why:'Textbook Q2(2).'},
 {q:'A meta description should ideally be:', o:['up to 60 characters','70 to 160 characters','over 300 characters','one word'], a:1},
 {q:'Image optimization is matched with:', o:['meta tag','SEO technique','alt attribute','Social media'], a:2}],
hw:'<ol><li><b>Web SOP 8</b>: select a website, run it on seoptimer.com, list 4 suggestions and write the importance of SEO.</li><li>SEO exercise Q3.5 to Q3.7.</li></ol>'}
);
