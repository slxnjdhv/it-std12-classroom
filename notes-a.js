/* Detailed study notes, diagrams, scenarios, mistakes and exam Q&A.
   Days 1-10: Chapter 1 Advanced Web Designing (days 1-8) and Chapter 2 SEO (days 9-10). */
window.NOTES = window.NOTES || {};
Object.assign(window.NOTES, {

/* ===================== DAY 1: HTML5 form input types ===================== */
1: {
notes: [
{h: 'Why HTML5 forms are smarter', html: `<p>A <b>form</b> is the part of a web page where the user types or chooses something, like the admission form at your college office. In Std XI you used the old <b>form controls</b> (a control is any box, button or list the user can use): <code>text</code>, <code>radio</code>, <code>checkbox</code>, <code>submit</code>, <code>reset</code>, <code>select</code> and <code>textarea</code>. They collect name, address, one choice or many choices, and they clear or submit the data.</p>
<p><b>HTML is an evolving language</b>: it keeps growing, and each new version adds new features. <b>HTML5</b> is the latest version of HTML. We use HTML5 mainly because it <b>supports mobile technology</b>, so the same page works on phones and tablets as well as computers. It added many new <b>values for the <code>type</code> attribute</b> of the <code>&lt;input&gt;</code> tag. With these, the browser itself draws the right tool (calendar, colour box, slider) and can also <b>check (validate)</b> what the user typed. All major browsers (Chrome, Firefox, Edge, Safari, Opera) support HTML5.</p>
<ul><li><code>&lt;input&gt;</code> is an <b>empty (singular) tag</b>: it has no closing tag.</li>
<li>Only the word after <code>type=</code> changes. Everything else is the same as Std XI.</li>
<li>If an old browser does not know a new type, it simply shows a normal text box. So the page never breaks.</li></ul>`},
{h: 'All 14 new input types (textbook table)', html: `<div class="tbl"><table><tr><th>Input type</th><th>What the browser gives</th><th>Everyday use</th></tr>
<tr><td><code>color</code></td><td>A colour picker</td><td>Choose your T-shirt colour</td></tr>
<tr><td><code>number</code></td><td>A field for entering a number (small up/down arrows)</td><td>Number of tickets</td></tr>
<tr><td><code>url</code></td><td>A field for a web address (URL)</td><td>Your blog link</td></tr>
<tr><td><code>image</code></td><td>An <b>image used as a submit button</b></td><td>A "Pay now" picture button</td></tr>
<tr><td><code>date</code></td><td>A date picker with year, month and day</td><td>Date of birth</td></tr>
<tr><td><code>email</code></td><td>A field for an e-mail address (checks for @)</td><td>Your Gmail ID</td></tr>
<tr><td><code>month</code></td><td>Month and year control, format <b>"YYYY-MM"</b></td><td>Month of passing SSC</td></tr>
<tr><td><code>range</code></td><td>A slider. <b>Default range 0 to 100</b></td><td>Volume, rating</td></tr>
<tr><td><code>datetime-local</code></td><td>Date picker that also has the time (year, month, day, time)</td><td>Railway journey date and time</td></tr>
<tr><td><code>time</code></td><td>A control for entering a time</td><td>Class start time</td></tr>
<tr><td><code>week</code></td><td>A week and year control</td><td>Week of the unit test</td></tr>
<tr><td><code>search</code></td><td>A text field for a search string (like Google search or site search)</td><td>Search box of a shopping site</td></tr>
<tr><td><code>file</code></td><td>A file-select field with a <b>"Browse"</b> button for uploads</td><td>Upload your photo or marksheet</td></tr>
<tr><td><code>tel</code></td><td>A field for a <b>telephone number</b></td><td>Mobile number</td></tr></table></div>
<div class="note"><b>Memory trick</b>Group them: <b>Date family</b> (date, month, week, time, datetime-local), <b>Checking family</b> (email, url, tel, number), <b>Tools family</b> (color, range, file, search, image). 5 + 4 + 5 = 14.</div>`},
{h: 'Two helper attributes: id and class', html: `<p>An <b>attribute</b> is extra information written inside the start tag, like <code>name="email"</code>.</p>
<ol><li><b>id</b>: identifies one HTML element <b>uniquely</b> through the DOM (Document Object Model, the tree of all elements that JavaScript uses). Two elements must not share the same id, just as two students do not share a roll number.</li>
<li><b>class</b>: used to apply a <b>CSS style</b> to the input element. Many elements can share one class.</li></ol>
<pre class="code"><code>&lt;input type="email" id="mail1" class="box" name="email"&gt;</code></pre>
<p>Also remember <b>name</b>: it is the label under which the value is sent to the server. Without a name, the value is not sent.</p>`},
{h: 'The textbook example, line by line', html: `<pre class="code"><code>&lt;form&gt;
 Name: &lt;input type="text" autocomplete="on"&gt;&lt;br&gt;&lt;br&gt;
 E-mail: &lt;input type="email" name="email"&gt;&lt;br&gt;&lt;br&gt;
 Date of Inception: &lt;input type="date" name="bday"&gt;&lt;br&gt;&lt;br&gt;
 Office time: &lt;input type="time" name="usr_time"&gt;&lt;br&gt;&lt;br&gt;
 Years completed (1 to 100): &lt;input type="number" min="1" max="100"&gt;&lt;br&gt;&lt;br&gt;
 Office phone: &lt;input type="tel" name="phone" pattern="[0-9]{2}-[0-9]{10}" required&gt;&lt;br&gt;&lt;br&gt;
 Add your homepage: &lt;input type="url" name="homepage"&gt;&lt;br&gt;&lt;br&gt;
 &lt;input type="image" src="submitbutton.png" alt="click here to submit"&gt;
&lt;/form&gt;</code></pre>
<ul><li><b>email</b> and <b>url</b>: on submit the browser complains if the text is not an e-mail / web address.</li>
<li><b>date</b> shows a calendar; <b>time</b> shows hours and minutes.</li>
<li><b>number</b> with <code>min</code>/<code>max</code> accepts only 1 to 100 (rules are covered on Day 2).</li>
<li><b>tel</b> by itself accepts any text. The <code>pattern</code> makes it accept only 2 digits, a hyphen, then 10 digits.</li>
<li><b>image</b> needs <code>src</code> (picture file) and <code>alt</code> (text shown if the picture does not load). Clicking it submits the form.</li></ul>
<div class="note"><b>Small book slip</b>The book writes <code>&lt;input type="text"autocomplete&gt;</code> with no space and no value. Always leave a space between attributes and write <code>autocomplete="on"</code> or <code>"off"</code>.</div>`},
{h: 'Exam points to remember', html: `<ul><li>"Defines an image as a submit button" = <code>&lt;input type="image"&gt;</code> (not the <code>&lt;img&gt;</code> tag).</li>
<li><code>month</code> gives <b>YYYY-MM</b>. <code>range</code> default is <b>0 to 100</b>.</li>
<li>Form controls in the MCQ "email, search, label, video, tel, audio" are <b>email, search, tel</b>. video and audio are media tags.</li>
<li>For "age between 18 and 50" the textbook answer is <b>range</b>.</li></ul>
<div class="note exam"><b>Exam point</b>Match the pair: <code>&lt;input type=image&gt;</code> → "image as a submit button"; <code>&lt;img&gt;</code> → "inserts an image".</div>`}
],
figs: [
{cap: 'The 14 new HTML5 input types, sorted into three easy families', svg: `<svg viewBox="0 0 680 320" role="img" aria-label="Three columns of input types: date and time types, checking types, and other new types">
<rect x="20" y="16" width="200" height="44" rx="10" class="c1"/><text x="120" y="44" text-anchor="middle" class="w b">Date and time</text>
<rect x="240" y="16" width="200" height="44" rx="10" class="c1"/><text x="340" y="44" text-anchor="middle" class="w b">Checking types</text>
<rect x="460" y="16" width="200" height="44" rx="10" class="c1"/><text x="560" y="44" text-anchor="middle" class="w b">Other new types</text>
<rect x="20" y="76" width="200" height="36" rx="10" class="bx"/><text x="120" y="99" text-anchor="middle">date · calendar</text>
<rect x="20" y="122" width="200" height="36" rx="10" class="bx"/><text x="120" y="145" text-anchor="middle">month · YYYY-MM</text>
<rect x="20" y="168" width="200" height="36" rx="10" class="bx"/><text x="120" y="191" text-anchor="middle">week · week + year</text>
<rect x="20" y="214" width="200" height="36" rx="10" class="bx"/><text x="120" y="237" text-anchor="middle">time · clock</text>
<rect x="20" y="260" width="200" height="36" rx="10" class="bx"/><text x="120" y="283" text-anchor="middle">datetime-local</text>
<rect x="240" y="76" width="200" height="36" rx="10" class="bx"/><text x="340" y="99" text-anchor="middle">email · needs @</text>
<rect x="240" y="122" width="200" height="36" rx="10" class="bx"/><text x="340" y="145" text-anchor="middle">url · web address</text>
<rect x="240" y="168" width="200" height="36" rx="10" class="bx"/><text x="340" y="191" text-anchor="middle">tel · phone number</text>
<rect x="240" y="214" width="200" height="36" rx="10" class="bx"/><text x="340" y="237" text-anchor="middle">number · digits</text>
<rect x="460" y="76" width="200" height="36" rx="10" class="bx"/><text x="560" y="99" text-anchor="middle">color · picker</text>
<rect x="460" y="122" width="200" height="36" rx="10" class="bx"/><text x="560" y="145" text-anchor="middle">range · 0 to 100</text>
<rect x="460" y="168" width="200" height="36" rx="10" class="bx"/><text x="560" y="191" text-anchor="middle">file · Browse</text>
<rect x="460" y="214" width="200" height="36" rx="10" class="bx"/><text x="560" y="237" text-anchor="middle">search · search box</text>
<rect x="460" y="260" width="200" height="36" rx="10" class="bx"/><text x="560" y="283" text-anchor="middle">image · submit button</text>
</svg>`},
{cap: 'What the browser draws for each type: one word in the code, a whole tool on the screen', svg: `<svg viewBox="0 0 680 350" role="img" aria-label="A mock-up of a registration form with email, date, colour, range, file and image submit controls, each labelled with its input type">
<defs><marker id="a1f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="20" width="380" height="320" rx="10" class="bx"/>
<rect x="20" y="20" width="380" height="36" rx="10" class="hl"/>
<text x="40" y="44" class="b">Student Registration</text>
<text x="40" y="94">E-mail</text><rect x="160" y="74" width="220" height="30" rx="6" class="bx"/><text x="170" y="94" class="sm">riya@gmail.com</text>
<text x="40" y="140">Birth date</text><rect x="160" y="120" width="220" height="30" rx="6" class="bx"/><text x="170" y="140" class="sm">15-08-2008</text><rect x="350" y="125" width="22" height="20" rx="3" class="c1"/>
<text x="40" y="186">Colour</text><rect x="160" y="166" width="50" height="30" rx="6" class="mg"/>
<text x="40" y="232">Marks</text><line x1="160" y1="227" x2="380" y2="227" class="ln"/><circle cx="270" cy="227" r="9" class="c1"/>
<text x="40" y="278">Photo</text><rect x="160" y="258" width="90" height="30" rx="6" class="bx"/><text x="205" y="278" text-anchor="middle" class="sm">Browse...</text><text x="262" y="278" class="sm">No file chosen</text>
<text x="40" y="320">Button</text><rect x="160" y="300" width="100" height="30" rx="10" class="c1"/><text x="210" y="320" text-anchor="middle" class="w b">Submit</text>
<line x1="425" y1="89" x2="388" y2="89" class="ln" marker-end="url(#a1f2)"/><text x="430" y="88" class="mono">type="email"</text><text x="430" y="106" class="sm">checks for @ on submit</text>
<line x1="425" y1="135" x2="388" y2="135" class="ln" marker-end="url(#a1f2)"/><text x="430" y="134" class="mono">type="date"</text><text x="430" y="152" class="sm">calendar to pick a day</text>
<line x1="425" y1="181" x2="218" y2="181" class="ln" marker-end="url(#a1f2)"/><text x="430" y="180" class="mono">type="color"</text><text x="430" y="198" class="sm">colour picker</text>
<line x1="425" y1="227" x2="388" y2="227" class="ln" marker-end="url(#a1f2)"/><text x="430" y="226" class="mono">type="range"</text><text x="430" y="244" class="sm">slider, 0 to 100</text>
<line x1="425" y1="273" x2="388" y2="273" class="ln" marker-end="url(#a1f2)"/><text x="430" y="272" class="mono">type="file"</text><text x="430" y="290" class="sm">Browse button</text>
<line x1="425" y1="315" x2="268" y2="315" class="ln" marker-end="url(#a1f2)"/><text x="430" y="314" class="mono">type="image"</text><text x="430" y="332" class="sm">picture = submit button</text>
</svg>`}
],
scen: [
{t: 'College admission form', q: `Riya's junior college in Pune wants an online admission form. It needs the student's date of birth, e-mail, mobile number and a scanned photo. Which input types should the developer use?`, a: `<code>type="date"</code> for date of birth (a calendar, so no wrong formats like 31/02), <code>type="email"</code> for e-mail (the browser checks the @), <code>type="tel"</code> for the mobile number (phones open a number keypad), and <code>type="file"</code> for the photo (gives a Browse button).`},
{t: 'Age between 18 and 50', q: `A programmer wants to accept age between 18 and 50 using a form control. Which control is most suitable? (Textbook Q3.3)`, a: `<b>range</b>. Write <code>&lt;input type="range" min="18" max="50"&gt;</code>. The user drags a slider and can never go below 18 or above 50. Without min and max the range would be 0 to 100.`},
{t: 'Picture as a button', q: `A cricket club website wants a picture of a cricket ball that submits the membership form when clicked. Which tag and attribute?`, a: `<code>&lt;input type="image" src="ball.png" alt="Join now"&gt;</code>. type="image" defines an image as a <b>submit button</b>. The plain <code>&lt;img&gt;</code> tag only shows a picture; it cannot submit a form.`},
{t: 'Month of passing', q: `A scholarship form asks "Month and year in which you passed SSC". What type should be used and what value will the browser send?`, a: `<code>type="month"</code>. It sends the value in the format <b>YYYY-MM</b>, for example 2024-03 for March 2024.`},
{t: 'Search box', q: `A kirana shop's online store wants a box at the top where customers type "Tata salt" to find products. Which input type?`, a: `<code>type="search"</code>. It defines a text field for entering a search string, like a site search or Google search. Many browsers add a small "x" to clear it.`},
{t: 'Which controls are form controls?', q: `From email, search, label, video, tel, audio choose the three form controls. (Textbook Q5.3)`, a: `<b>email, search, tel</b>. These are values of <code>type</code> in <code>&lt;input&gt;</code>. video and audio are HTML5 media tags (Day 7), and label is a caption tag, not an input type.`}
],
mist: [
`Writing <code>type="colour"</code> (British spelling) → HTML uses <code>type="color"</code>.`,
`Thinking <code>type="tel"</code> checks that only digits are typed → tel accepts any text. Add <code>pattern="[0-9]{10}"</code> to force 10 digits.`,
`Saying <code>month</code> gives DD-MM or MM-YYYY → it gives <b>YYYY-MM</b>.`,
`Using <code>&lt;img&gt;</code> for an image submit button → use <code>&lt;input type="image" src=".." alt=".."&gt;</code>.`,
`Giving two elements the same id → an id must be unique on the page; use a class for a group.`
],
qa: [
{q: 'List any six new input types introduced in HTML5 and state the use of each. (3 marks)', a: `<ol><li><b>color</b>: shows a colour picker.</li><li><b>date</b>: shows a date picker with year, month and day.</li><li><b>email</b>: field for an e-mail address; the browser checks the format.</li><li><b>range</b>: shows a slider; default range is 0 to 100.</li><li><b>file</b>: file-select field with a Browse button for uploads.</li><li><b>tel</b>: field for a telephone number.</li></ol>`},
{q: 'Differentiate between type="number" and type="range".', a: `<div class="tbl"><table><tr><th>number</th><th>range</th></tr><tr><td>Shows a box where the exact number is typed (with up/down arrows).</td><td>Shows a slider; the user drags it.</td></tr><tr><td>Used when the exact value matters (years completed, quantity).</td><td>Used when an approximate value is fine (volume, rating).</td></tr><tr><td>No default limits.</td><td>Default range is 0 to 100.</td></tr></table></div>Both can use <code>min</code> and <code>max</code>.`},
{q: 'What is the use of the id and class attributes of the input element?', a: `<b>id</b> identifies an HTML element uniquely through the document object model (DOM); no two elements may have the same id. <b>class</b> is used to apply a CSS style to the input element; many elements can share the same class.`},
{q: 'Write HTML5 code for a form that accepts name, date of birth, e-mail and favourite colour, with a submit button.', a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;Student form&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
&lt;form&gt;
 Name: &lt;input type="text" name="sname"&gt;&lt;br&gt;&lt;br&gt;
 Date of birth: &lt;input type="date" name="dob"&gt;&lt;br&gt;&lt;br&gt;
 E-mail: &lt;input type="email" name="mail"&gt;&lt;br&gt;&lt;br&gt;
 Favourite colour: &lt;input type="color" name="fav"&gt;&lt;br&gt;&lt;br&gt;
 &lt;input type="submit" value="Send"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`},
{q: 'State True or False: &lt;input type="image"&gt; defines an image as a submit button. Also give the format of type="month".', a: `<b>True.</b> type="image" makes a picture work as the submit button. type="month" gives a month and year control in the format <b>YYYY-MM</b>.`}
]
},

/* ===================== DAY 2: Validation rules and meta ===================== */
2: {
notes: [
{h: 'What is validation?', html: `<p><b>Validation</b> means checking that the data typed in a form is correct and complete <b>before</b> it is sent. Example: the railway reservation form will not accept a 9-digit mobile number.</p>
<p>In HTML5 we give the rules as <b>attributes</b> of <code>&lt;input&gt;</code>. When the user clicks Submit, the <b>browser</b> checks every rule. If a rule is broken, it shows a small message and <b>does not send</b> the form. This saves time because the page does not have to go to the server and come back with an error.</p>
<div class="note"><b>Remember</b>The textbook calls these attributes <b>"input restrictions"</b>. Some of them (required, pattern, min, max) are used for validation; others (placeholder, autofocus, readonly) just help the user.</div>`},
{h: 'The 10 input restrictions', html: `<div class="tbl"><table><tr><th>Attribute</th><th>Meaning</th><th>Example</th></tr>
<tr><td><code>disabled</code></td><td>Field is disabled: greyed out, cannot be used, and its value is <b>not sent</b>.</td><td><code>&lt;input type="text" disabled&gt;</code></td></tr>
<tr><td><code>max</code></td><td>Maximum value allowed</td><td><code>max="100"</code></td></tr>
<tr><td><code>min</code></td><td>Minimum value allowed</td><td><code>min="1"</code></td></tr>
<tr><td><code>pattern</code></td><td>A <b>regular expression</b> the value must match</td><td><code>pattern="[0-9]{6}"</code> (PIN code)</td></tr>
<tr><td><code>readonly</code></td><td>Read only: can be seen and is sent, but cannot be changed</td><td><code>value="Std XII" readonly</code></td></tr>
<tr><td><code>placeholder</code></td><td>A temporary grey hint showing the purpose of the field, without needing a label tag. Disappears when you type.</td><td><code>placeholder="10 digit mobile"</code></td></tr>
<tr><td><code>required</code></td><td>The field must be filled before submitting</td><td><code>required</code></td></tr>
<tr><td><code>autocomplete</code></td><td>Turns the browser's suggestions of old entries <b>on</b> or <b>off</b> (for a form or one field)</td><td><code>autocomplete="off"</code></td></tr>
<tr><td><code>autofocus</code></td><td>The cursor goes into this field automatically when the page loads</td><td><code>autofocus</code></td></tr>
<tr><td><code>height</code> and <code>width</code></td><td>Size of an <code>&lt;input type="image"&gt;</code> only</td><td><code>width="120" height="40"</code></td></tr>
<tr><td><code>multiple</code></td><td>User may enter more than one value. Works with <b>email</b> and <b>file</b>.</td><td><code>&lt;input type="file" multiple&gt;</code></td></tr></table></div>
<p>Attributes like <code>required</code>, <code>disabled</code>, <code>readonly</code>, <code>autofocus</code> and <code>multiple</code> need no value; just writing the word switches them on.</p>`},
{h: 'Reading a pattern (regular expression)', html: `<p>A <b>regular expression</b> is a short code that describes the shape of allowed text.</p>
<div class="tbl"><table><tr><th>Piece</th><th>Means</th></tr>
<tr><td><code>[0-9]</code></td><td>any one digit</td></tr>
<tr><td><code>[A-Z]</code> / <code>[a-z]</code></td><td>one capital / one small letter</td></tr>
<tr><td><code>{10}</code></td><td>exactly 10 of the piece before it</td></tr>
<tr><td><code>-</code> (outside brackets)</td><td>a real hyphen</td></tr></table></div>
<ul><li><code>[0-9]{10}</code>: a 10-digit mobile number.</li>
<li><code>[0-9]{2}-[0-9]{10}</code>: the book's office phone, like <code>02-1234567890</code>.</li>
<li><code>[A-Z]{5}[0-9]{4}[A-Z]</code>: the shape of a PAN card number (5 letters, 4 digits, 1 letter).</li></ul>`},
{h: 'The &lt;meta&gt; tag', html: `<p>The <b>&lt;meta&gt;</b> tag describes some aspects of the contents of a web page. <b>Metadata</b> means "data about data". Search engines read it to learn about the page.</p>
<ul><li>It is an <b>empty (singular) tag</b>; all its information is inside its attributes.</li>
<li>It is placed between <code>&lt;head&gt;</code> and <code>&lt;/head&gt;</code>.</li>
<li>Metadata is <b>not displayed</b> on the web page.</li></ul>
<div class="tbl"><table><tr><th>Attribute</th><th>Values</th><th>Description</th></tr>
<tr><td><code>name</code></td><td>author, description, keywords, copyright</td><td>Names the kind of metadata</td></tr>
<tr><td><code>content</code></td><td>Any text</td><td>The value for that name, e.g. <code>content="Balbharati"</code></td></tr>
<tr><td><code>charset</code></td><td>UTF-8, Big5</td><td>Character encoding of the page (a "character encoding declaration"). UTF-8 for Indian characters, Big5 for Chinese.</td></tr>
<tr><td><code>http-equiv</code></td><td>refresh, set-cookie, content-type, expires</td><td>Works like an HTTP response header sent by the server</td></tr></table></div>
<pre class="code"><code>&lt;head&gt;
 &lt;title&gt;meta tag examples&lt;/title&gt;
 &lt;meta charset="UTF-8"&gt;
 &lt;meta name="author" content="Balbharati"&gt;
 &lt;meta name="description" content="Advance web designing"&gt;
 &lt;meta name="keywords" content="html5, learn html5, list in html5"&gt;
 &lt;meta name="copyright" content="copyright Balbharati All rights reserved"&gt;
 &lt;meta http-equiv="refresh" content="5"&gt;
&lt;/head&gt;</code></pre>
<p>The last line reloads the page <b>every 5 seconds</b>.</p>`},
{h: 'http-equiv values explained', html: `<ul><li><b>refresh</b>: reload the page after the given seconds. <code>content="5"</code> = every 5 seconds.</li>
<li><b>set-cookie</b>: stores a cookie (a small piece of data) that the browser sends back to the server. The book spells it "set-cookies"; the correct value is <code>set-cookie</code>.</li>
<li><b>content-type</b>: states the type and character encoding of the document. Correct form: <code>&lt;meta http-equiv="content-type" content="text/html; charset=Big5"&gt;</code>.</li>
<li><b>expires</b>: the date and time after which the page (session) expires.</li></ul>
<div class="note exam"><b>Exam point</b>"Charset is used for character encoding declaration" is <b>True</b>. Fill in: "The ____ is a tag in HTML that describes some aspects of contents of a webpage" = <b>&lt;meta&gt;</b>.</div>`}
],
figs: [
{cap: 'How the browser validates a form when Submit is clicked', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="Flow: user fills the form, clicks submit, browser checks rules; if all rules pass the data is sent, if a rule is broken a message is shown and the user fixes it">
<defs><marker id="a2f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="30" width="180" height="50" rx="10" class="bx"/><text x="110" y="60" text-anchor="middle">User fills form</text>
<rect x="250" y="30" width="170" height="50" rx="10" class="bx"/><text x="335" y="60" text-anchor="middle">Clicks Submit</text>
<rect x="460" y="20" width="200" height="70" rx="10" class="hl"/><text x="560" y="45" text-anchor="middle" class="b">Browser checks</text><text x="560" y="64" text-anchor="middle" class="sm">required · pattern</text><text x="560" y="81" text-anchor="middle" class="sm">min · max · type</text>
<line x1="200" y1="55" x2="248" y2="55" class="ln" marker-end="url(#a2f1)"/>
<line x1="420" y1="55" x2="458" y2="55" class="ln" marker-end="url(#a2f1)"/>
<line x1="600" y1="90" x2="600" y2="198" class="ln" marker-end="url(#a2f1)"/><text x="610" y="150" class="sm">all OK</text>
<line x1="500" y1="90" x2="330" y2="198" class="ln" marker-end="url(#a2f1)"/><text x="320" y="140" text-anchor="end" class="sm">a rule broken</text>
<rect x="490" y="200" width="170" height="60" rx="10" class="bx"/><circle cx="512" cy="230" r="9" class="ok"/><text x="530" y="226" class="sm">Data is sent</text><text x="530" y="244" class="sm">to the server</text>
<rect x="150" y="200" width="270" height="60" rx="10" class="bx"/><circle cx="172" cy="230" r="9" class="bad"/><text x="190" y="226" class="sm">Message shown, e.g.</text><text x="190" y="244" class="sm">"Please fill in this field"</text>
<path d="M150 230 H110 V82" class="ln dash" fill="none" marker-end="url(#a2f1)"/><text x="118" y="150" class="sm">user fixes it</text>
</svg>`},
{cap: 'Meta tags live in the head: search engines read them, visitors never see them', svg: `<svg viewBox="0 0 680 320" role="img" aria-label="A web page structure: the head contains meta tags read by search engines; the body contains content seen by visitors">
<defs><marker id="a2f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="200" y="15" width="460" height="290" rx="10" class="bx"/><text x="215" y="40" class="mono b">&lt;html&gt;</text>
<rect x="220" y="52" width="420" height="120" rx="10" class="hl"/><text x="235" y="76" class="b">&lt;head&gt;  not shown on the page</text>
<text x="235" y="100" class="mono sm">&lt;meta charset="UTF-8"&gt;</text>
<text x="235" y="122" class="mono sm">&lt;meta name="author" content="..."&gt;</text>
<text x="235" y="144" class="mono sm">&lt;meta name="keywords" content="..."&gt;</text>
<rect x="220" y="186" width="420" height="104" rx="10" class="bx"/><text x="235" y="210" class="b">&lt;body&gt;  shown in the browser</text>
<text x="235" y="240">Welcome to HTML5</text><text x="235" y="266" class="sm">headings, paragraphs, images, forms</text>
<rect x="20" y="85" width="150" height="50" rx="10" class="c2"/><text x="95" y="115" text-anchor="middle" class="w b">Search engine</text>
<line x1="170" y1="110" x2="218" y2="110" class="ln" marker-end="url(#a2f2)"/><text x="95" y="158" text-anchor="middle" class="sm">reads the head</text>
<rect x="20" y="212" width="150" height="50" rx="10" class="c1"/><text x="95" y="242" text-anchor="middle" class="w b">Visitor</text>
<line x1="170" y1="237" x2="218" y2="237" class="ln" marker-end="url(#a2f2)"/><text x="95" y="285" text-anchor="middle" class="sm">sees the body</text>
</svg>`}
],
scen: [
{t: 'Mobile number on a ticket form', q: `A bus-ticket website keeps getting wrong mobile numbers like 98765. How can the form refuse anything except exactly 10 digits, and show a hint?`, a: `<pre class="code"><code>&lt;input type="tel" pattern="[0-9]{10}" required placeholder="10 digit mobile"&gt;</code></pre><b>pattern</b> forces exactly 10 digits, <b>required</b> stops an empty box, and <b>placeholder</b> shows the grey hint. The browser blocks the submit until the number is correct.`},
{t: 'College name that must not change', q: `In a feedback form for one college, the college name should be visible and sent with the form, but students must not edit it. readonly or disabled?`, a: `<b>readonly</b>: <code>&lt;input type="text" value="Fergusson College" readonly&gt;</code>. A readonly value is shown and <b>is sent</b>. A disabled field is greyed out and its value is <b>not sent</b>.`},
{t: 'Uploading many photos', q: `A school wants parents to upload all photos from Annual Day in one go. Which attribute?`, a: `<code>&lt;input type="file" multiple&gt;</code>. The <b>multiple</b> attribute lets the user pick more than one file. It also works with type="email" for several e-mail addresses separated by commas.`},
{t: 'Live cricket score page', q: `A cricket score page should reload by itself every 30 seconds so the score stays fresh. Which tag?`, a: `<code>&lt;meta http-equiv="refresh" content="30"&gt;</code> inside the head. http-equiv="refresh" reloads the page after the number of seconds in content.`},
{t: 'Marathi page shows boxes', q: `A student's Marathi poem page shows strange boxes instead of letters on some computers. What should be added?`, a: `<code>&lt;meta charset="UTF-8"&gt;</code> in the head. UTF-8 is the character encoding that supports Indian scripts (Big5 is for Chinese). It tells the browser how to read the characters.`},
{t: 'Cursor ready in the search box', q: `On a library site, the user should be able to start typing the book name immediately, without clicking. Which attribute?`, a: `<b>autofocus</b>: <code>&lt;input type="search" autofocus&gt;</code>. The field gets focus automatically when the page loads.`}
],
mist: [
`Putting <code>&lt;meta&gt;</code> inside the body → it belongs between <code>&lt;head&gt;</code> and <code>&lt;/head&gt;</code>.`,
`Writing a closing tag <code>&lt;/meta&gt;</code> → meta is an empty (singular) tag with no closing tag.`,
`Thinking placeholder is a value → placeholder is only a hint; if the user types nothing, nothing is sent.`,
`Mixing readonly and disabled → readonly: visible, not editable, sent. disabled: greyed out, not editable, NOT sent.`,
`Writing <code>pattern="0-9{10}"</code> → the digits need square brackets: <code>[0-9]{10}</code>.`
],
qa: [
{q: 'What is the meta tag? Explain any three of its attributes.', a: `The <b>&lt;meta&gt;</b> tag describes some aspects of the contents of a web page. It is used by search engines to get information about the page. It is an empty tag placed between &lt;head&gt; and &lt;/head&gt;, and metadata is not displayed on the page.<ol><li><b>name</b>: kind of metadata: author, description, keywords or copyright.</li><li><b>content</b>: the value for the name, e.g. <code>&lt;meta name="author" content="Balbharati"&gt;</code>.</li><li><b>charset</b>: character encoding, UTF-8 (Indian characters) or Big5 (Chinese).</li></ol>(The fourth is <b>http-equiv</b>: refresh, set-cookie, content-type, expires.)`},
{q: 'Explain any four input restrictions of HTML5 with examples.', a: `<ol><li><b>required</b>: field must be filled. <code>&lt;input type="text" required&gt;</code></li><li><b>placeholder</b>: temporary hint text. <code>placeholder="Your name"</code></li><li><b>pattern</b>: regular expression to check the value. <code>pattern="[0-9]{6}"</code></li><li><b>min / max</b>: smallest and largest value. <code>&lt;input type="number" min="1" max="100"&gt;</code></li></ol>`},
{q: 'Write the meta tag to refresh a page every 10 seconds, and the meta tags to give the author and keywords of a page.', a: `<pre class="code"><code>&lt;meta http-equiv="refresh" content="10"&gt;
&lt;meta name="author" content="Shekhar Sir"&gt;
&lt;meta name="keywords" content="HTML5, CSS, Std XII IT"&gt;</code></pre>All three go inside the head section.`},
{q: 'Write HTML5 code for an office form: phone in the format 2 digits, hyphen, 10 digits (compulsory), and years of service between 1 and 100.', a: `<pre class="code"><code>&lt;form&gt;
 Office phone: &lt;input type="tel" name="phone"
   pattern="[0-9]{2}-[0-9]{10}" placeholder="02-1234567890" required&gt;&lt;br&gt;&lt;br&gt;
 Years completed: &lt;input type="number" min="1" max="100"&gt;&lt;br&gt;&lt;br&gt;
 &lt;input type="submit"&gt;
&lt;/form&gt;</code></pre>`},
{q: 'With which input types does the multiple attribute work? What do height and width do for an input?', a: `<b>multiple</b> works with <b>email</b> and <b>file</b>: the user can enter more than one value. <b>height</b> and <b>width</b> set the size of an <code>&lt;input type="image"&gt;</code> (the image submit button).`}
]
},

/* ===================== DAY 3: CSS syntax and the 3 types ===================== */
3: {
notes: [
{h: 'What is CSS?', html: `<p><b>CSS</b> stands for <b>Cascading Style Sheets</b>. CSS describes <b>how HTML elements are to be displayed</b> on screen, on paper or in other media.</p>
<ul><li>HTML gives the <b>content and structure</b> (heading, paragraph, image).</li>
<li>CSS gives the <b>look</b> (colour, font, size, spacing, position).</li>
<li>CSS <b>saves a lot of work</b>: one style sheet can control the layout of <b>many pages at once</b>. Change a single source and the look of every page changes.</li></ul>
<p><b>Why "cascading"?</b> Cascade means a waterfall. Styles flow down from several places (external file, internal style, inline style). When two rules clash, the one <b>closest to the element</b> wins.</p>`},
{h: 'CSS syntax: the rule set', html: `<p>A CSS <b>rule set</b> contains <b>a selector</b> and <b>a declaration block</b>.</p>
<pre class="code"><code>Selector { Property1: value1; Property2: value2 }

h1 { color: yellow; font-size: 11px; }</code></pre>
<div class="tbl"><table><tr><th>Term</th><th>Meaning</th><th>In the example</th></tr>
<tr><td><b>Selector</b></td><td>The HTML element you want to style</td><td><code>h1</code></td></tr>
<tr><td><b>Declaration block</b></td><td>Everything inside <code>{ }</code>: one or more declarations separated by a <b>semicolon</b></td><td><code>{ color: yellow; font-size: 11px; }</code></td></tr>
<tr><td><b>Declaration</b></td><td>One property and its value, separated by a <b>colon</b></td><td><code>color: yellow;</code></td></tr>
<tr><td><b>Property</b></td><td>A type of attribute of the element (what to change)</td><td><code>color</code>, <code>font-size</code></td></tr>
<tr><td><b>Value</b></td><td>The setting given to the property</td><td><code>yellow</code>, <code>11px</code></td></tr></table></div>
<p>Colon <b>:</b> between property and value. Semicolon <b>;</b> between declarations. Curly brackets <b>{ }</b> around the block.</p>`},
{h: '1. Inline CSS', html: `<p>Uses the <b>style attribute</b> in the HTML <b>start tag</b>. It applies CSS to a <b>single line or element</b>.</p>
<pre class="code"><code>&lt;p style="color:blue"&gt;Hello CSS&lt;/p&gt;</code></pre>
<ul><li><b>Good for:</b> a quick one-time change.</li>
<li><b>Problem:</b> style is mixed with content; to change 50 paragraphs you must edit 50 tags.</li></ul>`},
{h: '2. Embedded (internal) CSS', html: `<p>Applies CSS to a <b>single document (page)</b>. It can affect all the elements of that page. It is written inside the <b>&lt;style&gt;</b> tag within the <b>head</b> section.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
  h1 { color: red; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;The internal style sheet is applied on this heading.&lt;/h1&gt;
  &lt;p&gt;This paragraph will not be affected.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>Output: the heading is red; the paragraph stays black because there is no rule for <code>p</code>.</p>`},
{h: '3. External CSS', html: `<p>Used when you want to change <b>many pages</b>. You can change the look of the <b>entire website by changing just one file</b>.</p>
<ul><li>Written in any text editor (Notepad) and saved with a <b>.css</b> extension, e.g. <code>style.css</code>.</li>
<li>The .css file must <b>not contain any HTML tags</b>, only CSS rules.</li>
<li>Every page links it with the <b>&lt;link&gt;</b> tag placed inside the <b>head</b>.</li></ul>
<pre class="code"><code>/* style.css */
h1 { color: navy; margin-left: 20px; }

&lt;!-- page.html --&gt;
&lt;head&gt;
  &lt;link rel="stylesheet" type="text/css" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;This is a heading&lt;/h1&gt;
&lt;/body&gt;</code></pre>
<p><code>rel="stylesheet"</code> says what the linked file is, <code>type="text/css"</code> gives its type, <code>href</code> gives its path.</p>`},
{h: 'Comparing the three types', html: `<div class="tbl"><table><tr><th></th><th>Inline</th><th>Internal / Embedded</th><th>External</th></tr>
<tr><td>Where written</td><td><code>style</code> attribute of the start tag</td><td><code>&lt;style&gt;</code> in the head</td><td>Separate <b>.css</b> file</td></tr>
<tr><td>Affects</td><td>One element</td><td>One page</td><td>Whole website</td></tr>
<tr><td>Linked by</td><td>Nothing needed</td><td>Nothing needed</td><td><code>&lt;link&gt;</code> in head</td></tr>
<tr><td>Priority in a clash</td><td>Highest</td><td>Middle</td><td>Lowest*</td></tr></table></div>
<p class="sm">*Strictly, between internal and external the rule that comes <b>later</b> in the head wins. Usually the <code>&lt;link&gt;</code> comes first, so internal wins.</p>
<div class="note exam"><b>Exam point</b>".cs is the extension of CSS file": <b>False</b> (it is .css). "CSS types are": <b>internal, external, inline</b>. "A CSS rule set contains": <b>selector, declaration block</b>.</div>`}
],
figs: [
{cap: 'Parts of a CSS rule: selector, property, value, declaration and declaration block', svg: `<svg viewBox="0 0 680 260" role="img" aria-label="The rule h1 { color: yellow; font-size: 11px; } with labels for selector, property, value, one declaration and the declaration block">
<text x="340" y="30" text-anchor="middle" class="mono sm">selector { property : value ; property : value }</text>
<text x="50" y="80" text-anchor="middle" class="sm b">selector</text><line x1="50" y1="86" x2="50" y2="103" class="ln"/>
<text x="155" y="80" text-anchor="middle" class="sm b">property</text><line x1="155" y1="86" x2="155" y2="103" class="ln"/>
<text x="260" y="80" text-anchor="middle" class="sm b">value</text><line x1="260" y1="86" x2="260" y2="103" class="ln"/>
<text x="385" y="80" text-anchor="middle" class="sm b">property</text><line x1="385" y1="86" x2="385" y2="103" class="ln"/>
<text x="495" y="80" text-anchor="middle" class="sm b">value</text><line x1="495" y1="86" x2="495" y2="103" class="ln"/>
<rect x="20" y="105" width="60" height="44" rx="10" class="c1"/><text x="50" y="133" text-anchor="middle" class="w mono b">h1</text>
<text x="96" y="134" class="lg">{</text>
<rect x="115" y="105" width="80" height="44" rx="10" class="hl"/><text x="155" y="133" text-anchor="middle" class="mono">color</text>
<text x="200" y="134" class="lg">:</text>
<rect x="215" y="105" width="90" height="44" rx="10" class="bx"/><text x="260" y="133" text-anchor="middle" class="mono">yellow</text>
<text x="310" y="134" class="lg">;</text>
<rect x="330" y="105" width="110" height="44" rx="10" class="hl"/><text x="385" y="133" text-anchor="middle" class="mono">font-size</text>
<text x="445" y="134" class="lg">:</text>
<rect x="460" y="105" width="70" height="44" rx="10" class="bx"/><text x="495" y="133" text-anchor="middle" class="mono">11px</text>
<text x="536" y="134" class="lg">;</text>
<text x="556" y="134" class="lg">}</text>
<path d="M115 160 v10 h203 v-10" class="ln" fill="none"/><text x="216" y="192" text-anchor="middle" class="sm">one declaration</text>
<path d="M92 205 v10 h478 v-10" class="ln" fill="none"/><text x="331" y="240" text-anchor="middle" class="sm">declaration block: declarations separated by ;</text>
</svg>`},
{cap: 'Three types of CSS: one element, one page, or the whole website', svg: `<svg viewBox="0 0 690 320" role="img" aria-label="Inline CSS styles one element using the style attribute, internal CSS styles one page using the style tag in head, external CSS in style.css styles many pages">
<defs><marker id="a3f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="15" y="15" width="210" height="40" rx="10" class="c1"/><text x="120" y="41" text-anchor="middle" class="w b">Inline</text>
<rect x="240" y="15" width="210" height="40" rx="10" class="c1"/><text x="345" y="41" text-anchor="middle" class="w b">Internal</text>
<rect x="465" y="15" width="210" height="40" rx="10" class="c1"/><text x="570" y="41" text-anchor="middle" class="w b">External</text>
<rect x="15" y="70" width="210" height="170" rx="10" class="bx"/>
<rect x="22" y="84" width="196" height="46" rx="6" class="hl"/>
<text x="28" y="102" class="mono sm">&lt;p style="color:blue"&gt;</text><text x="28" y="122" class="mono sm">Hello CSS&lt;/p&gt;</text>
<text x="28" y="160" class="mono sm">&lt;p&gt;Other text&lt;/p&gt;</text><text x="28" y="190" class="mono sm">&lt;p&gt;More text&lt;/p&gt;</text>
<rect x="240" y="70" width="210" height="170" rx="10" class="bx"/>
<text x="252" y="96" class="mono sm">&lt;head&gt;</text>
<rect x="258" y="104" width="180" height="66" rx="6" class="hl"/>
<text x="266" y="122" class="mono sm">&lt;style&gt;</text><text x="266" y="142" class="mono sm"> h1{color:red}</text><text x="266" y="162" class="mono sm">&lt;/style&gt;</text>
<text x="252" y="190" class="mono sm">&lt;/head&gt;</text><text x="252" y="218" class="mono sm">&lt;body&gt; ...</text>
<rect x="505" y="70" width="130" height="50" rx="10" class="hl"/><text x="570" y="100" text-anchor="middle" class="mono b">style.css</text>
<rect x="470" y="175" width="60" height="50" rx="8" class="bx"/><text x="500" y="205" text-anchor="middle" class="sm">page 1</text>
<rect x="540" y="175" width="60" height="50" rx="8" class="bx"/><text x="570" y="205" text-anchor="middle" class="sm">page 2</text>
<rect x="610" y="175" width="60" height="50" rx="8" class="bx"/><text x="640" y="205" text-anchor="middle" class="sm">page 3</text>
<line x1="555" y1="120" x2="505" y2="173" class="ln" marker-end="url(#a3f2)"/>
<line x1="570" y1="120" x2="570" y2="173" class="ln" marker-end="url(#a3f2)"/>
<line x1="585" y1="120" x2="635" y2="173" class="ln" marker-end="url(#a3f2)"/>
<text x="120" y="265" text-anchor="middle" class="b">affects ONE element</text>
<text x="345" y="265" text-anchor="middle" class="b">affects ONE page</text>
<text x="570" y="265" text-anchor="middle" class="b">affects ALL pages</text>
<text x="345" y="305" text-anchor="middle" class="sm">If rules clash, the closest wins: inline beats internal beats external</text>
</svg>`}
],
scen: [
{t: 'School website uniform look', q: `Your school website has 25 pages. The principal wants every heading changed from blue to maroon by tomorrow. Which type of CSS should the site have used, and why?`, a: `<b>External CSS.</b> All 25 pages link one <code>style.css</code>. Changing <code>h1{color:maroon}</code> once in that file changes every page. With inline CSS you would edit every heading on every page.`},
{t: 'One special notice', q: `On the notice page, only one line "Exam postponed" must be red. The rest of the page should not change. Which type is quickest?`, a: `<b>Inline CSS</b>: <code>&lt;p style="color:red"&gt;Exam postponed&lt;/p&gt;</code>. It affects only that single element.`},
{t: 'What is the output?', q: `<pre class="code"><code>&lt;head&gt;&lt;style&gt; p { color: green; } &lt;/style&gt;&lt;/head&gt;
&lt;body&gt;
 &lt;p&gt;Line A&lt;/p&gt;
 &lt;p style="color:orange"&gt;Line B&lt;/p&gt;
&lt;/body&gt;</code></pre>What colour are Line A and Line B?`, a: `Line A is <b>green</b> (internal rule). Line B is <b>orange</b>, because inline CSS is closest to the element and wins over the internal rule. This is the "cascading" idea.`},
{t: 'Broken external file', q: `A student saves this as <code>style.css</code>:<pre class="code"><code>&lt;style&gt;
h1 { color: navy; }
&lt;/style&gt;</code></pre>The style does not work properly. Why?`, a: `An external .css file must <b>not contain HTML tags</b>. Remove <code>&lt;style&gt;</code> and <code>&lt;/style&gt;</code>; the file should contain only <code>h1 { color: navy; }</code>. The &lt;style&gt; tag is used only for internal CSS inside the HTML head.`},
{t: 'Find the parts', q: `In <code>body { background-color: yellow; }</code> name the selector, property and value.`, a: `Selector = <b>body</b>, property = <b>background-color</b>, value = <b>yellow</b>. <code>background-color: yellow;</code> is one declaration and <code>{ ... }</code> is the declaration block.`}
],
mist: [
`Writing <code>h1 { color = red }</code> → use a colon: <code>h1 { color: red; }</code>.`,
`Saving the external file as <code>style.cs</code> or <code>style.txt</code> → the extension must be <b>.css</b>.`,
`Putting <code>&lt;link&gt;</code> or <code>&lt;style&gt;</code> in the body → both belong in the <b>head</b>.`,
`Writing HTML tags inside style.css → an external CSS file has only CSS rules.`,
`Forgetting the semicolon between two declarations (<code>color:red font-size:20px</code>) → <code>color:red; font-size:20px;</code>`
],
qa: [
{q: 'What is CSS? Explain its syntax with an example.', a: `CSS (Cascading Style Sheets) describes how HTML elements are displayed on screen, paper or other media. It saves work because it can control the layout of many pages at once.<br>A CSS rule set has a <b>selector</b> and a <b>declaration block</b>: <code>Selector{Property1: value1; Property2: value2}</code>.<br>Example: <code>h1{color: yellow; font-size: 11px}</code>. Here h1 is the selector; <code>color: yellow</code> and <code>font-size: 11px</code> are two declarations, each a property and a value separated by a colon; declarations are separated by a semicolon.`},
{q: 'Explain the three types of CSS with one example each.', a: `<ol><li><b>Inline CSS</b>: uses the style attribute in the start tag; applies to one element. <code>&lt;p style="color:blue"&gt;Hello CSS&lt;/p&gt;</code></li><li><b>Embedded / internal CSS</b>: written inside &lt;style&gt; in the head; applies to one page. <code>&lt;style&gt; h1{color:red} &lt;/style&gt;</code></li><li><b>External CSS</b>: rules saved in a .css file (no HTML tags) and linked to every page with <code>&lt;link rel="stylesheet" type="text/css" href="style.css"&gt;</code> in the head; used to change the look of the whole website by changing one file.</li></ol>`},
{q: 'Differentiate between internal and external CSS.', a: `<div class="tbl"><table><tr><th>Internal CSS</th><th>External CSS</th></tr><tr><td>Written in &lt;style&gt; inside the head of the same page</td><td>Written in a separate file with .css extension</td></tr><tr><td>Affects only that page</td><td>Affects every page that links it</td></tr><tr><td>No link needed</td><td>Linked with &lt;link&gt; in the head</td></tr><tr><td>To change the site, edit every page</td><td>Change one file to change the whole site</td></tr></table></div>`},
{q: 'Write code to link an external style sheet "college.css" that makes all h2 headings green with left margin 20px.', a: `<b>college.css</b><pre class="code"><code>h2 { color: green; margin-left: 20px; }</code></pre><b>index.html</b><pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
 &lt;link rel="stylesheet" type="text/css" href="college.css"&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h2&gt;Our College&lt;/h2&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`},
{q: 'State True or False: (a) .cs is the extension of a CSS file. (b) An external CSS file should not contain HTML tags.', a: `(a) <b>False</b>: the extension is .css. (b) <b>True</b>.`}
]
},

/* ===================== DAY 4: CSS properties and selectors ===================== */
4: {
notes: [
{h: 'Text and colour properties', html: `<div class="tbl"><table><tr><th>Property</th><th>Use</th><th>Values</th><th>Example</th></tr>
<tr><td>color</td><td>Colour of the text</td><td>Colour name</td><td><code>h1{color: maroon}</code></td></tr>
<tr><td>background-color</td><td>Background colour</td><td>Colour name</td><td><code>body{background-color: yellow}</code></td></tr>
<tr><td>font-weight</td><td>Make text bold</td><td>bold, or 100, 200 ... 900</td><td><code>p{font-weight: 300}</code></td></tr>
<tr><td>font-style</td><td>Make text italic</td><td>italic, oblique, normal</td><td><code>p{font-style: italic}</code></td></tr>
<tr><td>text-decoration</td><td>Strike-through, underline, overstrike, or remove link underline</td><td>line-through, underline, overline, none</td><td><code>a{text-decoration: none}</code></td></tr>
<tr><td>text-align</td><td>Horizontal alignment of block text (paragraphs, tables)</td><td>left, right, center, justify</td><td><code>h1{text-align: center}</code></td></tr>
<tr><td>font-family</td><td>Which font</td><td>Font name</td><td><code>p{font-family: arial}</code></td></tr>
<tr><td>font-size</td><td>Size of the font</td><td>px, in, mm, cm, pt</td><td><code>p{font-size: 10px}</code></td></tr>
<tr><td>letter-spacing</td><td>Horizontal space between characters</td><td>px, in, mm, cm, pt</td><td><code>h1{letter-spacing: 5pt}</code></td></tr></table></div>
<p>In font-weight, 400 is normal and 700 is bold. "center" is spelt the American way in CSS.</p>`},
{h: 'Box, border and background properties', html: `<div class="tbl"><table><tr><th>Property</th><th>Use</th><th>Values</th><th>Example</th></tr>
<tr><td>padding</td><td>Blank space <b>inside</b> the element, around its content</td><td>pixels</td><td><code>h1{padding: 30px}</code></td></tr>
<tr><td>border</td><td>Adds a border to the element</td><td>solid, double, groove, ridge, inset, outset, dotted, dashed</td><td><code>h1{border: double}</code></td></tr>
<tr><td>background-image</td><td>Sets an image as the background</td><td><code>url('X')</code>, X = path of the image</td><td><code>body{background-image: url('background.jpg')}</code></td></tr>
<tr><td>background-repeat</td><td>Repeat the background image or not</td><td>repeat, no-repeat</td><td><code>background-repeat: no-repeat</code></td></tr>
<tr><td>margin-left</td><td>Space <b>outside</b> the element on its left</td><td>px, pt, cm etc.</td><td><code>h1{margin-left: 10px}</code></td></tr></table></div>
<div class="note"><b>Textbook error</b>The book prints <code>h1{margin-left;10px}</code> with a semicolon. That will not work. Property and value are always separated by a <b>colon</b>: <code>margin-left:10px</code>.</div>`},
{h: 'id selector (#)', html: `<p>Selects <b>one specific element</b> by its id attribute. An id is <b>unique</b> within the page. Written with a <b>hash (#)</b> followed by the id name.</p>
<pre class="code"><code>&lt;style&gt;
 #para1 { text-align: center; color: blue; }
&lt;/style&gt;
&lt;p id="para1"&gt;Hello Students&lt;/p&gt;
&lt;p&gt;This paragraph will not be affected.&lt;/p&gt;</code></pre>`},
{h: 'class selector (.) and element.class', html: `<p>Selects all elements with a given <b>class</b> attribute. Written with a <b>period (full stop)</b> followed by the class name. Used to change a <b>group</b> of elements. The class name <b>should not start with a number</b>.</p>
<pre class="code"><code>.intro { text-align: center; color: blue; }
&lt;h1 class="intro"&gt;This heading is blue and centred.&lt;/h1&gt;
&lt;p class="intro"&gt;This paragraph is blue and centred.&lt;/p&gt;</code></pre>
<p><b>Class selector for a specific element:</b> put the element name before the dot. Only that element type with that class is affected.</p>
<pre class="code"><code>p.intro { text-align: center; color: blue; }
&lt;h1 class="intro"&gt;This heading is not affected&lt;/h1&gt;
&lt;p class="intro"&gt;This paragraph is blue and centred.&lt;/p&gt;</code></pre>`},
{h: 'Universal (*) and group (,) selectors', html: `<p><b>Universal selector</b> <code>*</code> works as a wildcard: it selects <b>all elements</b> on the page.</p>
<pre class="code"><code>* { color: green; font-size: 20px; }</code></pre>
<p><b>Group selector</b>: selects all the elements that need the same style, to <b>minimise code</b>. Selectors are separated by <b>commas</b>.</p>
<pre class="code"><code>/* without grouping: 3 rules */
h1 { text-align: center; color: blue; }
h2 { text-align: center; color: blue; }
p  { text-align: center; color: blue; }

/* with grouping: 1 rule */
h1, h2, p { text-align: center; color: blue; }</code></pre>`},
{h: 'id vs class at a glance', html: `<div class="tbl"><table><tr><th>id selector</th><th>class selector</th></tr>
<tr><td>Symbol <b>#</b></td><td>Symbol <b>.</b> (full stop)</td></tr>
<tr><td>Unique: one element per page</td><td>Shared: many elements</td></tr>
<tr><td>Like a roll number</td><td>Like a division (XII-A)</td></tr>
<tr><td><code>#para1{...}</code> + <code>id="para1"</code></td><td><code>.intro{...}</code> + <code>class="intro"</code></td></tr></table></div>
<div class="note exam"><b>Exam point</b>"______ character is used to create id in CSS": <b>#</b>. In match the pair, <b>color</b> is a "CSS property".</div>`}
],
figs: [
{cap: 'Which selector styles which element? A dot means "this selector picks this element"', svg: `<svg viewBox="0 0 680 330" role="img" aria-label="A grid of five elements against five selectors showing which selector matches which element">
<text x="270" y="40" text-anchor="middle" class="mono b">#para1</text>
<text x="360" y="40" text-anchor="middle" class="mono b">.intro</text>
<text x="450" y="40" text-anchor="middle" class="mono b">p.intro</text>
<text x="540" y="40" text-anchor="middle" class="mono b">*</text>
<text x="625" y="40" text-anchor="middle" class="mono b">h1,h2,p</text>
<line x1="20" y1="58" x2="670" y2="58" class="ln"/>
<text x="20" y="90" class="mono sm">&lt;h1 class="intro"&gt;</text>
<text x="20" y="135" class="mono sm">&lt;h2&gt;</text>
<text x="20" y="180" class="mono sm">&lt;p id="para1"&gt;</text>
<text x="20" y="225" class="mono sm">&lt;p class="intro"&gt;</text>
<text x="20" y="270" class="mono sm">&lt;p&gt;</text>
<line x1="20" y1="108" x2="670" y2="108" class="ln dash"/><line x1="20" y1="153" x2="670" y2="153" class="ln dash"/><line x1="20" y1="198" x2="670" y2="198" class="ln dash"/><line x1="20" y1="243" x2="670" y2="243" class="ln dash"/>
<circle cx="270" cy="85" r="5" class="bx"/><circle cx="360" cy="85" r="11" class="c1"/><circle cx="450" cy="85" r="5" class="bx"/><circle cx="540" cy="85" r="11" class="c1"/><circle cx="625" cy="85" r="11" class="c1"/>
<circle cx="270" cy="130" r="5" class="bx"/><circle cx="360" cy="130" r="5" class="bx"/><circle cx="450" cy="130" r="5" class="bx"/><circle cx="540" cy="130" r="11" class="c1"/><circle cx="625" cy="130" r="11" class="c1"/>
<circle cx="270" cy="175" r="11" class="c1"/><circle cx="360" cy="175" r="5" class="bx"/><circle cx="450" cy="175" r="5" class="bx"/><circle cx="540" cy="175" r="11" class="c1"/><circle cx="625" cy="175" r="11" class="c1"/>
<circle cx="270" cy="220" r="5" class="bx"/><circle cx="360" cy="220" r="11" class="c1"/><circle cx="450" cy="220" r="11" class="c1"/><circle cx="540" cy="220" r="11" class="c1"/><circle cx="625" cy="220" r="11" class="c1"/>
<circle cx="270" cy="265" r="5" class="bx"/><circle cx="360" cy="265" r="5" class="bx"/><circle cx="450" cy="265" r="5" class="bx"/><circle cx="540" cy="265" r="11" class="c1"/><circle cx="625" cy="265" r="11" class="c1"/>
<text x="340" y="315" text-anchor="middle" class="sm">big dot = styled · small dot = not styled · note p.intro skips the h1</text>
</svg>`},
{cap: 'Padding is inside the border, margin is outside it', svg: `<svg viewBox="0 0 680 320" role="img" aria-label="Nested boxes: margin outside, then border, then padding, then content in the middle, with labels on the right">
<rect x="40" y="20" width="400" height="280" rx="10" class="ln dash" fill="none"/><text x="52" y="42" class="sm b">margin</text>
<rect x="80" y="55" width="320" height="210" rx="10" class="bx" stroke-width="4"/><text x="94" y="80" class="sm b">border</text>
<rect x="110" y="92" width="260" height="146" rx="8" class="hl"/><text x="122" y="112" class="sm b">padding</text>
<rect x="160" y="130" width="160" height="70" rx="8" class="bx"/><text x="240" y="170" text-anchor="middle" class="b">content</text>
<text x="465" y="50" class="mono sm">margin-left: 10px</text><text x="465" y="68" class="sm">space outside the border</text>
<text x="465" y="120" class="mono sm">border: double</text><text x="465" y="138" class="sm">line around the element</text>
<text x="465" y="190" class="mono sm">padding: 30px</text><text x="465" y="208" class="sm">space inside the border</text>
<text x="465" y="260" class="mono sm">content</text><text x="465" y="278" class="sm">the text or image itself</text>
</svg>`}
],
scen: [
{t: 'Remove link underlines', q: `A shop's menu bar has links Home, Offers, Contact. The owner does not like the underline under links. What CSS?`, a: `<code>a { text-decoration: none; }</code>. text-decoration with value none removes underlines from links.`},
{t: 'Highlight only toppers', q: `A result page lists 60 students. The 5 toppers' rows should be bold and green. Should you use id or class?`, a: `<b>class</b>, because many elements share the style: <code>.topper { font-weight: bold; color: green; }</code> and <code>&lt;tr class="topper"&gt;</code> on each topper row. An id must be unique, so it cannot be used for 5 rows.`},
{t: 'One heading, one paragraph, same style', q: `A programmer wants h1, h2 and p all centred and blue with the least code. Which selector?`, a: `The <b>group selector</b>: <code>h1, h2, p { text-align: center; color: blue; }</code>. Commas separate the selectors, so one rule replaces three.`},
{t: 'What is the output?', q: `<pre class="code"><code>&lt;style&gt; p.intro { color: blue; } &lt;/style&gt;
&lt;h1 class="intro"&gt;Heading&lt;/h1&gt;
&lt;p class="intro"&gt;Para one&lt;/p&gt;
&lt;p&gt;Para two&lt;/p&gt;</code></pre>Which text is blue?`, a: `Only <b>"Para one"</b>. <code>p.intro</code> picks only &lt;p&gt; elements that have class intro. The h1 has the class but is not a p; "Para two" is a p without the class.`},
{t: 'Company page (Exercise Q7.1)', q: `Write CSS so that the company name has a green background and red text, the heading uses "comic sans ms", and the description paragraph is blue.`, a: `<pre class="code"><code>&lt;style&gt;
 h1 { background-color: green; color: red;
      font-family: "comic sans ms"; font-size: 40px; }
 p  { color: blue; }
&lt;/style&gt;
&lt;h1&gt;Sai Infotech&lt;/h1&gt;
&lt;p&gt;We make websites for schools and shops.&lt;/p&gt;</code></pre>A font name with spaces is put in quotes.`}
],
mist: [
`Writing <code>.para1</code> for an id → an id uses <b>#</b>: <code>#para1</code>; the dot is for a class.`,
`Starting a class name with a number (<code>class="1st"</code>) → start with a letter: <code>class="first"</code>.`,
`Using <code>font-style: bold</code> → bold is <b>font-weight</b>; font-style is for italic.`,
`Separating group selectors with spaces (<code>h1 h2 p</code>) → use commas: <code>h1, h2, p</code>. A space means something else (an element inside another).`,
`Copying <code>margin-left;10px</code> from the book → it must be <code>margin-left:10px</code>.`
],
qa: [
{q: 'Explain id selector and class selector with examples.', a: `<b>id selector</b>: selects the one element whose id matches. An id is unique in the page. It is written with # followed by the id name: <code>#para1{text-align:center; color:blue}</code> styles <code>&lt;p id="para1"&gt;</code>.<br><b>class selector</b>: selects all elements with a given class. It is written with a period (.) followed by the class name and is used to change a group of elements: <code>.intro{text-align:center; color:blue}</code> styles every element with <code>class="intro"</code>. The class name should not start with a number.`},
{q: 'What is a universal selector? What is a group selector? Give one example of each.', a: `The <b>universal selector</b> (*) is a wildcard that selects all elements on the page: <code>*{color:green; font-size:20px}</code>.<br>The <b>group selector</b> selects many elements that share the same style, to minimise code; selectors are separated by commas: <code>h1,h2,p{text-align:center; color:blue}</code>.`},
{q: 'Explain any four CSS properties with their values.', a: `<ol><li><b>font-weight</b>: makes text bold; values bold or 100 to 900. <code>p{font-weight:300}</code></li><li><b>text-decoration</b>: line-through, underline, overline, none. <code>a{text-decoration:none}</code></li><li><b>text-align</b>: left, right, center, justify. <code>h1{text-align:center}</code></li><li><b>border</b>: solid, double, groove, ridge, inset, outset, dotted, dashed. <code>h1{border:double}</code></li></ol>`},
{q: 'Write a web page whose body has a background image "bg.jpg" that does not repeat, and whose paragraphs are in Arial, 14px, with 2px letter spacing.', a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
 body { background-image: url('bg.jpg'); background-repeat: no-repeat; }
 p { font-family: arial; font-size: 14px; letter-spacing: 2px; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;p&gt;Welcome to our college.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`},
{q: 'Choose the correct option: ______ character is used to create id in CSS. (a) % (b) $ (c) @ (d) #', a: `<b>(d) #</b>. The id selector is written with a hash followed by the id name.`}
]
},

/* ===================== DAY 5: Positioning, float and display ===================== */
5: {
notes: [
{h: 'The position property', html: `<p>CSS can position HTML elements. The <b>position property</b> sets the position type of an element. The element is then moved with the <b>top, bottom, left and right</b> properties (values usually in pixels).</p>
<pre class="code"><code>selector { position: value; top: value; left: value; bottom: value; right: value; }</code></pre>
<ul><li><code>top: 50px</code> = 50 px <b>away from the top</b> (moves it down).</li>
<li><code>left: 100px</code> = 100 px <b>away from the left</b> (moves it right).</li>
<li>Negative values move the other way: <code>top: -10px</code> moves it 10 px up.</li></ul>
<p class="sm">(The book writes <code>left:value:bottom</code> with a colon by mistake; each pair must end with a semicolon.)</p>`},
{h: 'The 4 types of positioning', html: `<ol><li><b>Static</b>: the <b>default</b> position of every HTML element. It is <b>not affected</b> by top, bottom, left and right.</li>
<li><b>Fixed</b>: forces the element into a fixed position <b>relative to the browser window</b>. It does <b>not move even when the page is scrolled</b>. Example: a "Chat with us" button that stays in the corner.</li>
<li><b>Relative</b>: places the element <b>relative to its normal position</b>. Its original space stays reserved; other elements do not move into it.</li>
<li><b>Absolute</b>: puts the element at a specific location and it is <b>not affected by the flow of the page</b>; other elements behave as if it were not there. The book says it is placed at coordinates relative to the screen's top-left corner. (More exactly, it is measured from the nearest positioned parent; if there is none, from the top-left of the page. For the exam, write the book line.)</li></ol>`},
{h: 'Textbook examples explained', html: `<pre class="code"><code>p.fixed { position: fixed; top: 50px; right: 5px; color: blue; }
&lt;p class="fixed"&gt;This is the fix positioned text.&lt;/p&gt;</code></pre>
<p>The blue text stays 50 px from the top and 5 px from the right edge of the window, even while scrolling.</p>
<pre class="code"><code>.first { position: relative; top: -10px; right: -10px; }
h2 { position: absolute; left: 100px; top: 150px; }</code></pre>
<ul><li>The h1 with class "first" moves <b>10 px up</b> (top: -10px) and <b>10 px to the right</b> (right: -10px) from its original place.</li>
<li>Every h2 is placed <b>100 px from the left</b> and <b>150 px from the top</b> of the browser window.</li></ul>`},
{h: 'The float property', html: `<p>Float can be written in a CSS file or directly in the style of an element. The float property <b>defines the flow of content</b>: the floated element moves to one side and the other content wraps (flows) around it, like text around a photo in a newspaper.</p>
<div class="tbl"><table><tr><th>Value</th><th>Effect</th></tr>
<tr><td><code>float: left</code></td><td>Element floats on the <b>left</b> side of its container; text flows on its right</td></tr>
<tr><td><code>float: right</code></td><td>Element floats on the <b>right</b> side; text flows on its left</td></tr>
<tr><td><code>float: none</code></td><td><b>Default</b>: shows the element as it is</td></tr></table></div>
<pre class="code"><code>.float-left { float: left; font-size: 20px; background-color: gold; }
&lt;h2 class="float-left"&gt;Balbharati&lt;/h2&gt;
&lt;p&gt;This text rearranges itself to flow around the element that is floated left.&lt;/p&gt;</code></pre>
<p><b>Extra tip:</b> to stop the flow, the next element can use <code>clear: both;</code> (used for the footer in a layout).</p>`},
{h: 'The display property', html: `<p>Display defines <b>how components</b> (div, hyperlink, heading etc.) are placed on the page. Syntax: <code>display: value;</code></p>
<div class="tbl"><table><tr><th>Value</th><th>Meaning</th></tr>
<tr><td><b>inline</b></td><td>Displays the element as an inline element: it sits in the same line, like a word in a sentence</td></tr>
<tr><td><b>block</b></td><td>Starts on a <b>new line</b> and takes up the <b>whole width</b></td></tr>
<tr><td><b>inline-block</b></td><td>Like inline, but you <b>can set width and height</b></td></tr>
<tr><td><b>none</b></td><td>The element is <b>completely removed</b></td></tr></table></div>
<p>By default <code>p</code>, <code>h1</code>–<code>h6</code>, <code>div</code>, <code>ul</code> are block; <code>a</code>, <code>b</code>, <code>i</code>, <code>img</code> are inline.</p>
<ul><li>Book Example 1: <code>p{display:inline}</code> puts "welcome to balbharti", "Javascript", "HTML5", "CSS" in <b>one line</b>.</li>
<li>Book Example 2: <code>a{display:block; background-color:orange}</code> makes the link a full-width orange bar.</li></ul>`},
{h: 'z-index (from the exercise)', html: `<p>Exercise Q1.10 asks: "______ is used with elements that overlap with each other." The answer is <b>z-index</b>. It is not explained in the chapter. When positioned elements overlap, the one with the <b>bigger z-index</b> is drawn on top.</p>
<pre class="code"><code>.box1 { position: absolute; top: 20px; left: 20px; z-index: 1; }
.box2 { position: absolute; top: 40px; left: 40px; z-index: 2; }  /* on top */</code></pre>
<div class="note exam"><b>Exam point</b>Positioning types (choose three): <b>static, fixed, absolute</b>. Floating types: <b>left, right, none</b>. "The ____ property is used to set position" = <b>position</b>; "float defines the ____ of content" = <b>flow</b>.</div>`}
],
figs: [
{cap: 'The four position values. The pink box has top and left set', svg: `<svg viewBox="0 0 700 330" role="img" aria-label="Four panels: static keeps the box in normal flow; relative shifts it from its normal place leaving a gap; absolute places it at coordinates and others close the gap; fixed keeps it in the window while scrolling">
<text x="91" y="35" text-anchor="middle" class="b mono">static</text>
<text x="263" y="35" text-anchor="middle" class="b mono">relative</text>
<text x="435" y="35" text-anchor="middle" class="b mono">absolute</text>
<text x="607" y="35" text-anchor="middle" class="b mono">fixed</text>
<rect x="10" y="50" width="162" height="230" rx="10" class="bx"/>
<rect x="22" y="70" width="138" height="26" rx="5" class="hl"/><text x="30" y="88" class="sm">Line before</text>
<rect x="22" y="106" width="100" height="36" rx="8" class="c1"/><text x="72" y="129" text-anchor="middle" class="w sm b">box</text>
<rect x="22" y="152" width="138" height="26" rx="5" class="hl"/><text x="30" y="170" class="sm">Line after</text>
<rect x="182" y="50" width="162" height="230" rx="10" class="bx"/>
<rect x="194" y="70" width="138" height="26" rx="5" class="hl"/><text x="202" y="88" class="sm">Line before</text>
<rect x="194" y="106" width="100" height="36" rx="8" class="ln dash" fill="none"/>
<rect x="194" y="152" width="138" height="26" rx="5" class="hl"/><text x="202" y="170" class="sm">Line after</text>
<rect x="232" y="196" width="100" height="36" rx="8" class="c1"/><text x="282" y="219" text-anchor="middle" class="w sm b">box</text>
<line x1="244" y1="142" x2="270" y2="194" class="ln dash"/>
<rect x="354" y="50" width="162" height="230" rx="10" class="bx"/>
<rect x="366" y="70" width="138" height="26" rx="5" class="hl"/><text x="374" y="88" class="sm">Line before</text>
<rect x="366" y="106" width="138" height="26" rx="5" class="hl"/><text x="374" y="124" class="sm">Line after</text>
<line x1="354" y1="214" x2="394" y2="214" class="ln dash"/><line x1="414" y1="50" x2="414" y2="196" class="ln dash"/>
<rect x="394" y="196" width="100" height="36" rx="8" class="c1"/><text x="444" y="219" text-anchor="middle" class="w sm b">box</text>
<rect x="526" y="50" width="162" height="230" rx="10" class="bx"/>
<rect x="674" y="56" width="10" height="218" rx="4" class="hl"/><rect x="674" y="150" width="10" height="50" rx="4" class="c2"/>
<rect x="536" y="70" width="128" height="26" rx="5" class="hl"/><text x="544" y="88" class="sm">scrolled text</text>
<rect x="536" y="106" width="128" height="26" rx="5" class="hl"/><text x="544" y="124" class="sm">scrolled text</text>
<rect x="536" y="142" width="128" height="26" rx="5" class="hl"/><text x="544" y="160" class="sm">scrolled text</text>
<rect x="560" y="230" width="104" height="36" rx="8" class="c1"/><text x="612" y="253" text-anchor="middle" class="w sm b">stays put</text>
<text x="91" y="300" text-anchor="middle" class="sm">default, normal flow;</text><text x="91" y="316" text-anchor="middle" class="sm">top/left ignored</text>
<text x="263" y="300" text-anchor="middle" class="sm">moves from normal</text><text x="263" y="316" text-anchor="middle" class="sm">place; old gap stays</text>
<text x="435" y="300" text-anchor="middle" class="sm">placed by top/left;</text><text x="435" y="316" text-anchor="middle" class="sm">others close the gap</text>
<text x="607" y="300" text-anchor="middle" class="sm">fixed to the window,</text><text x="607" y="316" text-anchor="middle" class="sm">even when scrolling</text>
</svg>`},
{cap: 'float decides the flow: text wraps around a floated box', svg: `<svg viewBox="0 0 680 250" role="img" aria-label="Three panels showing float left with text on the right, float right with text on the left, and float none with text below">
<text x="115" y="28" text-anchor="middle" class="b mono">float: left</text>
<text x="340" y="28" text-anchor="middle" class="b mono">float: right</text>
<text x="565" y="28" text-anchor="middle" class="b mono">float: none</text>
<rect x="10" y="40" width="210" height="190" rx="10" class="bx"/>
<rect x="22" y="55" width="70" height="60" rx="6" class="c1"/><text x="57" y="90" text-anchor="middle" class="w b">h2</text>
<line x1="102" y1="62" x2="208" y2="62" class="ln"/><line x1="102" y1="78" x2="208" y2="78" class="ln"/><line x1="102" y1="94" x2="208" y2="94" class="ln"/><line x1="102" y1="110" x2="208" y2="110" class="ln"/>
<line x1="22" y1="130" x2="208" y2="130" class="ln"/><line x1="22" y1="146" x2="208" y2="146" class="ln"/><line x1="22" y1="162" x2="208" y2="162" class="ln"/><line x1="22" y1="178" x2="160" y2="178" class="ln"/>
<rect x="235" y="40" width="210" height="190" rx="10" class="bx"/>
<rect x="363" y="55" width="70" height="60" rx="6" class="c1"/><text x="398" y="90" text-anchor="middle" class="w b">h2</text>
<line x1="247" y1="62" x2="353" y2="62" class="ln"/><line x1="247" y1="78" x2="353" y2="78" class="ln"/><line x1="247" y1="94" x2="353" y2="94" class="ln"/><line x1="247" y1="110" x2="353" y2="110" class="ln"/>
<line x1="247" y1="130" x2="433" y2="130" class="ln"/><line x1="247" y1="146" x2="433" y2="146" class="ln"/><line x1="247" y1="162" x2="433" y2="162" class="ln"/><line x1="247" y1="178" x2="385" y2="178" class="ln"/>
<rect x="460" y="40" width="210" height="190" rx="10" class="bx"/>
<rect x="472" y="55" width="70" height="60" rx="6" class="c1"/><text x="507" y="90" text-anchor="middle" class="w b">h2</text>
<line x1="472" y1="130" x2="658" y2="130" class="ln"/><line x1="472" y1="146" x2="658" y2="146" class="ln"/><line x1="472" y1="162" x2="658" y2="162" class="ln"/><line x1="472" y1="178" x2="610" y2="178" class="ln"/>
<text x="115" y="215" text-anchor="middle" class="sm">text flows on the right</text>
<text x="340" y="215" text-anchor="middle" class="sm">text flows on the left</text>
<text x="565" y="215" text-anchor="middle" class="sm">default: as it is</text>
</svg>`},
{cap: 'display: block, inline, inline-block and none', svg: `<svg viewBox="0 0 680 290" role="img" aria-label="Four panels showing block elements stacked full width, inline elements side by side, inline-block boxes side by side with set size, and none with nothing shown">
<text x="90" y="28" text-anchor="middle" class="b mono">block</text>
<text x="260" y="28" text-anchor="middle" class="b mono">inline</text>
<text x="430" y="28" text-anchor="middle" class="b mono">inline-block</text>
<text x="600" y="28" text-anchor="middle" class="b mono">none</text>
<rect x="10" y="40" width="160" height="200" rx="10" class="bx"/>
<rect x="20" y="55" width="140" height="30" rx="6" class="c1"/><text x="90" y="75" text-anchor="middle" class="w sm">p</text>
<rect x="20" y="95" width="140" height="30" rx="6" class="c1"/><text x="90" y="115" text-anchor="middle" class="w sm">p</text>
<rect x="20" y="135" width="140" height="30" rx="6" class="c1"/><text x="90" y="155" text-anchor="middle" class="w sm">p</text>
<rect x="180" y="40" width="160" height="200" rx="10" class="bx"/>
<rect x="190" y="55" width="40" height="26" rx="6" class="c1"/><text x="210" y="73" text-anchor="middle" class="w sm">p</text>
<rect x="234" y="55" width="50" height="26" rx="6" class="c1"/><text x="259" y="73" text-anchor="middle" class="w sm">p</text>
<rect x="288" y="55" width="40" height="26" rx="6" class="c1"/><text x="308" y="73" text-anchor="middle" class="w sm">p</text>
<rect x="350" y="40" width="160" height="200" rx="10" class="bx"/>
<rect x="360" y="55" width="65" height="55" rx="6" class="c1"/><text x="392" y="88" text-anchor="middle" class="w sm">65×55</text>
<rect x="435" y="55" width="65" height="55" rx="6" class="c1"/><text x="467" y="88" text-anchor="middle" class="w sm">65×55</text>
<rect x="360" y="120" width="65" height="55" rx="6" class="c1"/><text x="392" y="153" text-anchor="middle" class="w sm">65×55</text>
<rect x="520" y="40" width="160" height="200" rx="10" class="bx"/>
<rect x="535" y="60" width="130" height="80" rx="6" class="ln dash" fill="none"/><text x="600" y="105" text-anchor="middle" class="sm">removed</text>
<text x="90" y="265" text-anchor="middle" class="sm">new line, full width</text>
<text x="260" y="265" text-anchor="middle" class="sm">side by side</text>
<text x="430" y="265" text-anchor="middle" class="sm">side by side + size</text>
<text x="600" y="265" text-anchor="middle" class="sm">gone from the page</text>
</svg>`}
],
scen: [
{t: 'WhatsApp button that never moves', q: `A coaching class website wants a "Chat on WhatsApp" button in the bottom-right corner that stays there even when the visitor scrolls. Which position?`, a: `<b>fixed</b>: <code>.chat { position: fixed; bottom: 20px; right: 20px; }</code>. A fixed element is placed relative to the browser window and does not move when the page is scrolled.`},
{t: 'Photo with text around it', q: `A school magazine page has the principal's photo on the left, and the message should wrap around it like a newspaper. Which property?`, a: `<code>img { float: left; }</code>. float defines the flow of content: the photo goes to the left side of its container and the paragraph text flows around it on the right.`},
{t: 'Menu links side by side', q: `A navigation bar has links written as block elements, so each is on a new line. The designer wants them in one row, each 120 px wide. Which display value?`, a: `<b>inline-block</b>: <code>nav a { display: inline-block; width: 120px; }</code>. inline would put them in one row but width would be ignored; inline-block keeps them in a row <b>and</b> allows width and height.`},
{t: 'Hide a section', q: `On a sale page, the "Diwali offer" section must disappear completely after Diwali without deleting the HTML. What CSS?`, a: `<code>.diwali { display: none; }</code>. display: none removes the element completely from the page; it takes no space. (Remove that rule to bring it back.)`},
{t: 'What is the output?', q: `<pre class="code"><code>h2 { position: static; top: 100px; left: 50px; }</code></pre>Where does the h2 appear?`, a: `In its <b>normal place</b>. static is the default position and is <b>not affected</b> by top, bottom, left and right, so top and left are ignored. Change it to relative or absolute to make them work.`},
{t: 'Two lists, left and right (Exercise Q7.3)', q: `Show an ordered list of tourist cities on the left half and an unordered list of their places on the right half.`, a: `<pre class="code"><code>&lt;style&gt;
 .left  { float: left;  width: 50%; }
 .right { float: right; width: 50%; }
&lt;/style&gt;
&lt;div class="left"&gt;
 &lt;ol&gt;&lt;li&gt;Mumbai&lt;/li&gt;&lt;li&gt;Aurangabad&lt;/li&gt;&lt;/ol&gt;
&lt;/div&gt;
&lt;div class="right"&gt;
 &lt;ul&gt;&lt;li&gt;Gateway of India&lt;/li&gt;&lt;li&gt;Ajanta Caves&lt;/li&gt;&lt;/ul&gt;
&lt;/div&gt;</code></pre>Each div takes half the width; float places them side by side.`}
],
mist: [
`Expecting <code>top</code>/<code>left</code> to work with static → static ignores them; use relative, absolute or fixed.`,
`Mixing absolute and fixed → absolute scrolls with the page; fixed stays in the window while scrolling.`,
`Thinking relative frees its old space → the original space stays empty; with absolute, other elements move into it.`,
`Setting width on a <code>display:inline</code> element → width and height do not work on inline; use inline-block.`,
`Choosing "position" or "dynamic" as a position type in the MCQ → the types are static, fixed, relative, absolute.`
],
qa: [
{q: 'Explain the four types of positioning in CSS.', a: `<ol><li><b>Static</b>: default position of HTML elements; not affected by top, bottom, left and right.</li><li><b>Fixed</b>: fixes the element relative to the browser window; it does not move even when the page is scrolled.</li><li><b>Relative</b>: sets the element relative to its normal position, e.g. <code>top:-10px</code> moves it 10 px up.</li><li><b>Absolute</b>: sets the element at a specific location, not affected by the flow of the page; it is placed at the given coordinates (relative to the top-left corner).</li></ol>Syntax: <code>selector{position:value; top:value; left:value}</code>.`},
{q: 'What is the float property? Explain its types with an example.', a: `The float property defines the flow of content. Types: <b>float:left</b> keeps the element on the left side of the container; <b>float:right</b> keeps it on the right side; <b>float:none</b> is the default and shows the element as it is.<pre class="code"><code>.float-left{float:left; font-size:20px; background-color:gold}
&lt;h2 class="float-left"&gt;Balbharati&lt;/h2&gt;
&lt;p&gt;This text flows around the floated heading.&lt;/p&gt;</code></pre>`},
{q: 'Explain the display property and its values.', a: `The display property defines how components (div, hyperlink, heading etc.) are placed on the page. Syntax <code>display: value;</code><ul><li><b>inline</b>: displays the element as an inline element (same line).</li><li><b>block</b>: starts on a new line and takes the whole width.</li><li><b>inline-block</b>: like inline, but width and height can be set.</li><li><b>none</b>: the element is completely removed.</li></ul>`},
{q: 'Differentiate between relative and absolute positioning.', a: `<div class="tbl"><table><tr><th>Relative</th><th>Absolute</th></tr><tr><td>Moved from its own normal position</td><td>Placed at given coordinates</td></tr><tr><td>Stays in the flow; its original space is kept</td><td>Taken out of the flow; other elements fill its space</td></tr><tr><td><code>.first{position:relative; top:-10px}</code></td><td><code>h2{position:absolute; left:100px; top:150px}</code></td></tr></table></div>`},
{q: 'Fill in the blanks: (a) The ____ property is used to set position for an element. (b) The float property defines the ____ of content. (c) ____ is used with elements that overlap each other.', a: `(a) <b>position</b> (b) <b>flow</b> (c) <b>z-index</b>`}
]
}
});

Object.assign(window.NOTES, {

/* ===================== DAY 6: Semantic layout and lists ===================== */
6: {
notes: [
{h: 'Semantic tags: names that tell the meaning', html: `<p><b>Semantic</b> means "having meaning". A semantic tag's name tells what kind of content is inside. You met them in Std XI; now we style them with CSS to build a page layout.</p>
<div class="tbl"><table><tr><th>Tag</th><th>What it holds (book's meaning)</th></tr>
<tr><td><code>&lt;header&gt;</code></td><td>Top part: title, logo, introduction</td></tr>
<tr><td><code>&lt;nav&gt;</code></td><td>A section of <b>navigation links</b>; for site navigation or a table of contents</td></tr>
<tr><td><code>&lt;section&gt;</code></td><td>A section (part) of the page with its own heading</td></tr>
<tr><td><code>&lt;article&gt;</code></td><td>An <b>independent</b> section: news or blog articles, forum posts, individual comments</td></tr>
<tr><td><code>&lt;aside&gt;</code></td><td>Content <b>tangentially related</b> (loosely related) to the content around it; used for <b>sidebars</b></td></tr>
<tr><td><code>&lt;footer&gt;</code></td><td>Bottom part: copyright, contact</td></tr></table></div>
<p>Why use them instead of plain <code>&lt;div&gt;</code>? Browsers, search engines and screen readers (software that reads pages aloud for blind users) understand the page better.</p>`},
{h: 'Building the layout with CSS (book Example 1)', html: `<pre class="code"><code>&lt;style&gt;
 header  { background-color: pink;  width: 100%; height: 20%; }
 nav     { background-color: skyblue; width: 100%; height: 20%; }
 aside   { background-color: grey;  width: 40%; height: 42%; float: right; }
 section { background-color: lightyellow; width: 60%; height: 10%; float: left; }
 article { background-color: violet; width: 60%; height: 40%; }
 footer  { background-color: orange; width: 100%; height: 10%; }
&lt;/style&gt;</code></pre>
<ul><li>Widths in <b>%</b> are a share of the screen width, so the layout fits any screen.</li>
<li><code>aside</code> floats <b>right</b> (40%) and <code>section</code> floats <b>left</b> (60%): 40 + 60 = 100%.</li>
<li>In your own practical (Web SOP 4), add <code>clear: both;</code> to the footer so it always comes below the floated boxes.</li></ul>`},
{h: 'Ordered list &lt;ol&gt;', html: `<p>The <code>&lt;ol&gt;</code> tag defines an <b>ordered list</b>. It can be <b>numerical or alphabetical</b>. Each item is in <code>&lt;li&gt;</code>.</p>
<div class="tbl"><table><tr><th>Attribute</th><th>Values</th><th>Description</th></tr>
<tr><td><code>type</code></td><td>"1" / "a" / "A" / "I" / "i"</td><td>"1" is the default; others give a, b, c / A, B, C / I, II, III / i, ii, iii</td></tr>
<tr><td><code>reversed</code></td><td>reversed</td><td>Items are numbered in <b>reverse</b> order (3, 2, 1)</td></tr>
<tr><td><code>start</code></td><td>number</td><td>Starting number of the first item, e.g. <code>start="50"</code> gives 50, 51, 52</td></tr></table></div>
<pre class="code"><code>&lt;ol start="50"&gt;
 &lt;li&gt;Basics of IT&lt;/li&gt;
 &lt;li&gt;HTML 5&lt;/li&gt;
 &lt;li&gt;PostgreSQL&lt;/li&gt;
&lt;/ol&gt;</code></pre>`},
{h: 'Unordered list &lt;ul&gt;', html: `<p>Created with <code>&lt;ul&gt;</code>; each item starts with <code>&lt;li&gt;</code>. Items are marked with <b>bullets (small black circles)</b> by default.</p>
<p>The old <code>type</code> attribute of ul is <b>not supported in HTML5</b>. Use the CSS property <code>list-style-type</code> in a style attribute instead.</p>
<div class="tbl"><table><tr><th>Style</th><th>Marker</th></tr>
<tr><td><code>&lt;ul style="list-style-type:disc"&gt;</code></td><td>Bullet (filled circle), the <b>default</b></td></tr>
<tr><td><code>&lt;ul style="list-style-type:circle"&gt;</code></td><td>Hollow circle</td></tr>
<tr><td><code>&lt;ul style="list-style-type:square"&gt;</code></td><td>Square</td></tr>
<tr><td><code>&lt;ul style="list-style-type:none"&gt;</code></td><td>No marker</td></tr></table></div>`},
{h: 'Definition list &lt;dl&gt;', html: `<p>A <b>definition list</b> is a list of terms and their meanings, like a glossary.</p>
<ul><li><code>&lt;dl&gt;</code>: the whole list.</li><li><code>&lt;dt&gt;</code>: the <b>term</b>.</li><li><code>&lt;dd&gt;</code>: the term's <b>definition</b> (shown indented).</li></ul>
<pre class="code"><code>&lt;dl&gt;
 &lt;dt&gt;&lt;b&gt;Web&lt;/b&gt;&lt;/dt&gt;
 &lt;dd&gt;The part of the Internet that contains websites and web pages&lt;/dd&gt;
 &lt;dt&gt;&lt;b&gt;HTML&lt;/b&gt;&lt;/dt&gt;
 &lt;dd&gt;A markup language for creating web pages&lt;/dd&gt;
 &lt;dt&gt;&lt;b&gt;CSS&lt;/b&gt;&lt;/dt&gt;
 &lt;dd&gt;A technology to make HTML look better&lt;/dd&gt;
&lt;/dl&gt;</code></pre>`},
{h: 'Nested and multi-level lists', html: `<p>A list within another list (ordered or unordered) is called a <b>nested list</b>. When lists go two or more levels deep, it is a <b>multi-level list</b>.</p>
<pre class="code"><code>&lt;ol&gt;
 &lt;li&gt;Introduction to IT&lt;/li&gt;
 &lt;li&gt;Introduction to DBMS
   &lt;ul style="list-style-type:circle"&gt;
     &lt;li&gt;Definition of DBMS&lt;/li&gt;
     &lt;li&gt;Applications of DBMS&lt;/li&gt;
     &lt;li&gt;Advantages of DBMS&lt;/li&gt;
   &lt;/ul&gt;
 &lt;/li&gt;
 &lt;li&gt;PostgreSQL&lt;/li&gt;
&lt;/ol&gt;</code></pre>
<div class="note"><b>Textbook slip</b>The book closes <code>&lt;/li&gt;</code> first and then puts the inner list directly inside <code>&lt;ol&gt;</code>. Browsers still show it, but correct HTML puts the inner list <b>inside the &lt;li&gt;</b>, before <code>&lt;/li&gt;</code>, as above.</div>
<div class="note exam"><b>Exam point</b>"List within another list either ____ list or ____ list is called nested list": <b>order, unordered</b>. "An unordered list can be numerical or alphabetical": <b>False</b> (that is the ordered list). "Multilevel list can be created in HTML5": <b>True</b>.</div>`},
{h: 'Web SOP 2: Tourist places page (full program)', html: `<p><b>Aim:</b> make a page with the heading "Tourist places" at the top, a list of cities on the left and the tourist places of one city (Pune) on the right. The book asks for <b>inline CSS</b> for the top heading and <b>internal CSS</b> (inside <code>&lt;style&gt;</code>) for the left and right sections, with background colour and font styles.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;meta charset="UTF-8"&gt;
&lt;title&gt;Tourist places&lt;/title&gt;
&lt;style&gt;
 .left  { float: left;  width: 40%; height: 220px;
          background-color: lightblue;
          font-family: arial; font-size: 18px; }
 .right { float: right; width: 60%; height: 220px;
          background-color: lightyellow;
          font-family: "comic sans ms"; font-style: italic; font-size: 18px; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h1 style="background-color: orange; text-align: center;"&gt;Tourist places&lt;/h1&gt;

 &lt;div class="left"&gt;
  &lt;h3&gt;City&lt;/h3&gt;
  &lt;ol&gt;
   &lt;li&gt;Pune&lt;/li&gt;
   &lt;li&gt;Bangalore&lt;/li&gt;
   &lt;li&gt;Hyderabad&lt;/li&gt;
   &lt;li&gt;Delhi&lt;/li&gt;
  &lt;/ol&gt;
 &lt;/div&gt;

 &lt;div class="right"&gt;
  &lt;h3&gt;Tourist places in Pune&lt;/h3&gt;
  &lt;ul&gt;
   &lt;li&gt;Shanivarwada&lt;/li&gt;
   &lt;li&gt;Kelkar Museum&lt;/li&gt;
   &lt;li&gt;Sinhgad fort&lt;/li&gt;
  &lt;/ul&gt;
 &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul><li><b>Inline CSS</b>: the <code>style</code> attribute on <code>&lt;h1&gt;</code> gives the heading its background colour.</li>
<li><b>Internal CSS</b>: the classes <code>.left</code> and <code>.right</code> are written in <code>&lt;style&gt;</code> in the head. 40% + 60% = 100%, so the two boxes sit side by side.</li>
<li>Cities use an <b>ordered list</b> (1, 2, 3, 4); places use an <b>unordered list</b> (bullets), as in the book's picture.</li></ul>
<div class="note"><b>Same idea, exercise Q7(3)</b>The Chapter 1 exercise asks for the same layout: an ordered list of tourist cities and an unordered list of places, divided into left and right sections with CSS. This program answers it.</div>`}
],
figs: [
{cap: 'A page layout built from HTML5 semantic tags', svg: `<svg viewBox="0 0 680 340" role="img" aria-label="Layout with header on top, nav below it, section and article on the left, aside on the right, and footer at the bottom">
<rect x="20" y="20" width="640" height="50" rx="10" class="c1"/><text x="340" y="51" text-anchor="middle" class="w b">&lt;header&gt;  title and logo</text>
<rect x="20" y="80" width="640" height="40" rx="10" class="hl"/><text x="340" y="106" text-anchor="middle">&lt;nav&gt;  Home | News | About</text>
<rect x="20" y="130" width="410" height="70" rx="10" class="bx"/><text x="225" y="160" text-anchor="middle" class="b">&lt;section&gt;</text><text x="225" y="182" text-anchor="middle" class="sm">a part of the page, float: left</text>
<rect x="20" y="210" width="410" height="70" rx="10" class="bx"/><text x="225" y="240" text-anchor="middle" class="b">&lt;article&gt;</text><text x="225" y="262" text-anchor="middle" class="sm">independent content: a news story</text>
<rect x="440" y="130" width="220" height="150" rx="10" class="hl"/><text x="550" y="196" text-anchor="middle" class="b">&lt;aside&gt;</text><text x="550" y="218" text-anchor="middle" class="sm">sidebar, float: right</text>
<rect x="20" y="290" width="640" height="40" rx="10" class="c2"/><text x="340" y="316" text-anchor="middle" class="w b">&lt;footer&gt;  copyright, contact</text>
</svg>`},
{cap: 'Four kinds of lists: ordered, unordered, definition and nested', svg: `<svg viewBox="0 0 690 250" role="img" aria-label="Four columns: ordered list with numbers, unordered list with bullets, definition list with terms and definitions, and a nested list">
<rect x="10" y="15" width="160" height="36" rx="10" class="c1"/><text x="90" y="39" text-anchor="middle" class="w b mono">&lt;ol&gt;</text>
<rect x="185" y="15" width="160" height="36" rx="10" class="c1"/><text x="265" y="39" text-anchor="middle" class="w b mono">&lt;ul&gt;</text>
<rect x="360" y="15" width="160" height="36" rx="10" class="c1"/><text x="440" y="39" text-anchor="middle" class="w b mono">&lt;dl&gt;</text>
<rect x="535" y="15" width="150" height="36" rx="10" class="c1"/><text x="610" y="39" text-anchor="middle" class="w b">nested</text>
<text x="20" y="80" class="sm">1. Basics of IT</text><text x="20" y="105" class="sm">2. HTML 5</text><text x="20" y="130" class="sm">3. PostgreSQL</text>
<text x="20" y="185" class="sm mono">type: 1 a A I i</text><text x="20" y="205" class="sm mono">start="50"</text><text x="20" y="225" class="sm mono">reversed</text>
<circle cx="200" cy="76" r="4" class="c1"/><text x="212" y="80" class="sm">Basics of IT</text>
<circle cx="200" cy="101" r="4" class="c1"/><text x="212" y="105" class="sm">HTML 5</text>
<circle cx="200" cy="126" r="4" class="c1"/><text x="212" y="130" class="sm">PostgreSQL</text>
<text x="195" y="185" class="sm mono">list-style-type:</text><text x="195" y="205" class="sm">disc, circle,</text><text x="195" y="225" class="sm">square, none</text>
<text x="370" y="80" class="sm b">Web</text><text x="390" y="100" class="sm">websites, pages</text>
<text x="370" y="125" class="sm b">HTML</text><text x="390" y="145" class="sm">markup language</text>
<text x="370" y="185" class="sm mono">&lt;dt&gt; term</text><text x="370" y="205" class="sm mono">&lt;dd&gt; definition</text>
<text x="545" y="80" class="sm">1. Intro to IT</text><text x="545" y="102" class="sm">2. DBMS</text>
<circle cx="568" cy="120" r="4" class="ln" fill="none"/><text x="580" y="124" class="sm">Definition</text>
<circle cx="568" cy="142" r="4" class="ln" fill="none"/><text x="580" y="146" class="sm">Uses</text>
<text x="545" y="170" class="sm">3. PostgreSQL</text>
<text x="545" y="205" class="sm">a list placed</text><text x="545" y="225" class="sm">inside an &lt;li&gt;</text>
</svg>`}
],
scen: [
{t: 'News website layout', q: `A local Marathi news website wants a logo bar at the top, menu links, the main news story, a sidebar "Be a news reporter" and copyright at the bottom. Which semantic tags?`, a: `<code>&lt;header&gt;</code> for the logo bar, <code>&lt;nav&gt;</code> for menu links, <code>&lt;article&gt;</code> for the news story (independent content), <code>&lt;aside&gt;</code> for the sidebar (tangentially related content), and <code>&lt;footer&gt;</code> for copyright.`},
{t: 'Countdown of top 3 rankers', q: `A school wants to announce the top 3 rankers as 3, 2, 1 (third first, first last). Which list and attribute?`, a: `An ordered list with <b>reversed</b>: <code>&lt;ol reversed&gt;&lt;li&gt;Third&lt;/li&gt;&lt;li&gt;Second&lt;/li&gt;&lt;li&gt;First&lt;/li&gt;&lt;/ol&gt;</code>. The numbers count down 3, 2, 1.`},
{t: 'Question paper numbering', q: `Questions in a test paper are numbered I, II, III. Section B starts from question 11. Which attributes?`, a: `<code>&lt;ol type="I"&gt;</code> for Roman numerals, and for Section B <code>&lt;ol start="11"&gt;</code> so numbering begins at 11.`},
{t: 'IT glossary', q: `A teacher wants a glossary page: term in bold, its meaning indented below. Which list?`, a: `A <b>definition list</b>: <code>&lt;dl&gt;</code> with <code>&lt;dt&gt;</code> for each term and <code>&lt;dd&gt;</code> for its definition. The browser indents dd automatically.`},
{t: 'Square bullets', q: `A programmer writes <code>&lt;ul type="square"&gt;</code>. Is this the HTML5 way? What should be written?`, a: `No. HTML5 does not support the type attribute on ul. Use CSS: <code>&lt;ul style="list-style-type:square"&gt;</code>.`}
],
mist: [
`Writing <code>&lt;ol type="disc"&gt;</code> → disc/circle/square are for ul through CSS; ol type is 1, a, A, I, i.`,
`Putting the inner list after <code>&lt;/li&gt;</code> (as the book does) → put it inside the &lt;li&gt; before &lt;/li&gt;.`,
`Mixing up dt and dd → dt = term, dd = definition (d-d = "definition description").`,
`Using <code>start="L"</code> for letters → start always takes a number; <code>&lt;ol type="a" start="3"&gt;</code> begins at c.`
],
qa: [
{q: 'Explain the attributes of the &lt;ol&gt; tag with an example.', a: `<ol><li><b>type</b>: numbering type. "1" is default; "a", "A", "I", "i" give letters or Roman numerals.</li><li><b>reversed</b>: items are numbered in reverse order.</li><li><b>start</b>: starting number of the first item.</li></ol><pre class="code"><code>&lt;ol type="A" start="3"&gt;
 &lt;li&gt;HTML 5&lt;/li&gt;   &lt;!-- C --&gt;
 &lt;li&gt;CSS&lt;/li&gt;      &lt;!-- D --&gt;
&lt;/ol&gt;</code></pre>`},
{q: 'What is a definition list? Write an example.', a: `A definition list is created with <code>&lt;dl&gt;</code>. Items are made with <code>&lt;dt&gt;</code> (the term) and <code>&lt;dd&gt;</code> (the term's definition).<pre class="code"><code>&lt;dl&gt;
 &lt;dt&gt;Web&lt;/dt&gt;&lt;dd&gt;The part of the Internet that contains websites&lt;/dd&gt;
 &lt;dt&gt;CSS&lt;/dt&gt;&lt;dd&gt;A technology to make HTML look better&lt;/dd&gt;
&lt;/dl&gt;</code></pre>`},
{q: 'Write HTML code for a nested list: an ordered list of subjects, with an unordered (square) list of topics under "Web design".', a: `<pre class="code"><code>&lt;ol&gt;
 &lt;li&gt;Daily computing&lt;/li&gt;
 &lt;li&gt;Web design
   &lt;ul style="list-style-type:square"&gt;
     &lt;li&gt;HTML 5&lt;/li&gt;
     &lt;li&gt;Hyperlink&lt;/li&gt;
     &lt;li&gt;Inserting images&lt;/li&gt;
   &lt;/ul&gt;
 &lt;/li&gt;
 &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ol&gt;</code></pre>`},
{q: 'How are bullet styles of an unordered list set in HTML5? List the values.', a: `HTML5 does not support the type attribute of ul; the CSS property <b>list-style-type</b> is used in a style attribute: <b>disc</b> (bullet, default), <b>circle</b>, <b>square</b>, <b>none</b> (no marker). Example: <code>&lt;ul style="list-style-type:circle"&gt;</code>.`},
{q: 'Name any four HTML5 semantic tags and state their use.', a: `<b>&lt;header&gt;</b>: top part with title/introduction. <b>&lt;nav&gt;</b>: section of navigation links. <b>&lt;article&gt;</b>: independent content like a news or blog article, forum post or comment. <b>&lt;aside&gt;</b>: content loosely related to the main content, used for sidebars. (Also &lt;section&gt; and &lt;footer&gt;.)`}
]
},

/* ===================== DAY 7: Audio, video and image maps ===================== */
7: {
notes: [
{h: 'Media in HTML5', html: `<p>HTML5 gives <b>native</b> (built-in) audio and video support <b>without Flash</b> or any plug-in. It has special tags to include audio and video and to show controls.</p>
<div class="tbl"><table><tr><th>Audio formats</th><th>Video formats</th></tr>
<tr><td><b>mp3</b>: from MPEG (Moving Pictures Experts Group)<br><b>aac</b>: Advanced Audio Coding, standard on iPhone, YouTube<br><b>ogg</b>: open container, free format</td><td><b>.mp4</b><br><b>.Ogg</b><br><b>.WebM</b><br>(the three commonly supported by browsers)</td></tr></table></div>`},
{h: 'The &lt;audio&gt; tag', html: `<p>The <code>&lt;audio&gt;</code> element embeds (adds) an audio file on a web page.</p>
<pre class="code"><code>&lt;audio src="sample.mp3" controls&gt;&lt;/audio&gt;</code></pre>
<div class="tbl"><table><tr><th>Attribute</th><th>Value</th><th>Description</th></tr>
<tr><td>autoplay</td><td>none</td><td>Starts playing as soon as it is ready</td></tr>
<tr><td>controls</td><td>none</td><td>Shows controls: play/pause button, volume etc.</td></tr>
<tr><td>loop</td><td>none</td><td>Starts over again every time it finishes</td></tr>
<tr><td>muted</td><td>none</td><td>Audio output is muted</td></tr>
<tr><td>src</td><td>URL</td><td>URL (address) of the audio file</td></tr></table></div>
<p>autoplay, controls, loop and muted are written <b>without any value</b>. Browsers have their own <b>autoplay policies</b>: most block sound that starts by itself until the user interacts, or allow it only if set in the browser's privacy settings (the book mentions the "Allow Audio Autoplay" setting). So autoplay may seem not to work; that is the browser, not your code.</p>`},
{h: 'The &lt;source&gt; tag and multiple sources', html: `<p>The <code>&lt;source&gt;</code> tag specifies <b>multiple media resources</b> for media elements. It is used with both <code>&lt;audio&gt;</code> and <code>&lt;video&gt;</code>. If the browser cannot play the first source, it <b>automatically jumps to the next</b>.</p>
<pre class="code"><code>&lt;audio controls autoplay&gt;
  &lt;source src="test.mp3" type="audio/mpeg"&gt;
  &lt;source src="test.ogg" type="audio/ogg"&gt;
  Your browser does not support the audio tag.
&lt;/audio&gt;</code></pre>
<p>The <code>type</code> gives the file's media type so the browser can skip formats it cannot play without downloading them. The book writes <code>audio/mp3</code>; the standard name is <code>audio/mpeg</code>, though browsers accept both. Text written before <code>&lt;/audio&gt;</code> appears only in very old browsers.</p>
<p>The book's own example gives <b>three</b> sources: <code>test.mp3</code>, <code>test.ogg</code> and <code>test.opus</code> (<b>Opus</b> is another free audio format; an .opus file is usually stored inside an Ogg container, so the book gives it <code>type="audio/ogg"</code>). The browser goes down the list and plays the first one it can.</p>`},
{h: 'The &lt;video&gt; tag', html: `<pre class="code"><code>&lt;video width="320" height="240" controls&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>
<div class="tbl"><table><tr><th>Attribute</th><th>Value</th><th>Description</th></tr>
<tr><td>src</td><td>URL</td><td>Link to the video file</td></tr>
<tr><td>autoplay</td><td>none</td><td>Starts playing as soon as it is ready</td></tr>
<tr><td>controls</td><td>none</td><td>Shows play/pause button etc.</td></tr>
<tr><td>height / width</td><td>pixels</td><td>Height / width of the video player</td></tr>
<tr><td>loop</td><td>none</td><td>Starts over again every time it finishes</td></tr>
<tr><td>muted</td><td>none</td><td>Audio of the video is muted</td></tr>
<tr><td>poster</td><td>URL</td><td>Image shown while the video downloads or until the user presses play</td></tr>
<tr><td>preload</td><td>auto / metadata / none</td><td>How the author thinks the video should load when the page loads: whole video, only details like length, or nothing</td></tr></table></div>
<p class="sm">The book lists loop's value as "Value"; like controls, it needs no value.</p>`},
{h: 'Image map: one picture, many links', html: `<p>An <b>image with multiple hyperlinks</b> is called an <b>image map</b>. Certain regions of the image are made clickable; these clickable regions are called <b>hotspots</b>. Image maps are of two types: <b>client side</b> and <b>server side</b>. We study only client side.</p>
<ol><li><b>&lt;img&gt;</b>: inserts the image. Its <b>usemap</b> attribute, with a value starting with <b>#</b>, acts as a pointer saying "this image is a client side image map".</li>
<li><b>&lt;map&gt;</b>: has only one attribute, <b>name</b>. Its value is the same as the usemap value (without #). &lt;map&gt; is a <b>paired</b> tag.</li>
<li><b>&lt;area&gt;</b>: defines one clickable region. A map can contain many areas. &lt;area&gt; is a <b>singular</b> (empty) tag.</li></ol>
<div class="tbl"><table><tr><th>&lt;area&gt; attribute</th><th>Description</th></tr>
<tr><td>href</td><td>URL the clickable region goes to</td></tr>
<tr><td>shape</td><td>rect, circle, poly (or default)</td></tr>
<tr><td>coords</td><td>Coordinates of the region. <b>rect</b>: four (x1,y1 top-left, x2,y2 bottom-right). <b>circle</b>: three (centre x, y and radius). <b>poly</b>: an x,y pair for <b>each corner</b>. <b>default</b>: whole image, no coordinates.</td></tr>
<tr><td>alt</td><td>Alternative text for the clickable region</td></tr></table></div>
<div class="note"><b>Textbook error</b>The book says poly "requires four co-ordinates". That is wrong: poly needs one x,y pair for <b>every corner</b> (a triangle needs 6 numbers). The book's own example gives 7 numbers, which is also not a complete set of pairs. Coordinates are in pixels, measured from the image's top-left corner (0,0).</div>`},
{h: 'Textbook image map example', html: `<pre class="code"><code>&lt;img src="Tulips.jpg" usemap="#imagemap" alt="Image of Tulip"&gt;
&lt;map name="imagemap"&gt;
 &lt;area href="http://www.google.com" shape="rect" coords="0,0,93,65" alt="google site"&gt;
 &lt;area href="great_wall_china.html" shape="circle" coords="118,140,40" alt="great wall of china"&gt;
 &lt;area href="http://mahahsscboard.in" shape="poly" coords="145,187,198,215,245,280" alt="state board site"&gt;
&lt;/map&gt;</code></pre>
<p>(Poly coordinates corrected here to three complete x,y pairs.)</p>
<div class="note exam"><b>Exam point</b>Element used to create a linking image: <b>&lt;map&gt;</b>. Client-side image map uses <b>&lt;area&gt;</b> and <b>&lt;map&gt;</b>. Attributes of area: <b>href, coords, alt</b>. usemap → <b>client side image map</b>. Audio attributes: <b>autoplay, controls, loop</b>.</div>`},
{h: 'Web SOP 5 and 6: audio and video pages (full programs)', html: `<p><b>SOP 5, page 1 (audio.html):</b> an audio file with controls that plays as soon as the page loads (<code>autoplay</code>) and starts again every time it finishes (<code>loop</code>).</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;audio&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
 &lt;h2&gt;Our college song&lt;/h2&gt;
 &lt;audio src="song.mp3" controls autoplay loop&gt;
  Your browser does not support the audio tag.
 &lt;/audio&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>SOP 5, page 2 (audio1.html):</b> the same sound in several formats (wav, mp3, ogg) with controls.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;audio1&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
 &lt;h2&gt;One song, many formats&lt;/h2&gt;
 &lt;audio controls&gt;
  &lt;source src="song.wav" type="audio/wav"&gt;
  &lt;source src="song.mp3" type="audio/mpeg"&gt;
  &lt;source src="song.ogg" type="audio/ogg"&gt;
  Your browser does not support the audio tag.
 &lt;/audio&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>SOP 6, page 1 (video.html):</b> a video that plays automatically in a 150 × 150 pixel area.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;video&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
 &lt;h2&gt;College tour&lt;/h2&gt;
 &lt;video src="movie.mp4" width="150" height="150" autoplay muted&gt;
  Your browser does not support the video tag.
 &lt;/video&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>SOP 6, page 2 (video1.html):</b> the same video in several formats (WebM, MP4, Ogg) with controls, in a 300 × 300 pixel area.</p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;video1&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
 &lt;h2&gt;College tour (many formats)&lt;/h2&gt;
 &lt;video width="300" height="300" controls&gt;
  &lt;source src="movie.webm" type="video/webm"&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
 &lt;/video&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul><li>Keep the media files (song.mp3, movie.mp4 and the others) in the <b>same folder</b> as the HTML file, or write the correct path in <code>src</code>.</li>
<li>When you use <code>&lt;source&gt;</code>, do not also put <code>src</code> on the <code>&lt;audio&gt;</code> or <code>&lt;video&gt;</code> tag.</li></ul>
<div class="note"><b>Why "muted" in video.html?</b>Browsers block autoplay with sound until the user clicks on the page. They allow a <b>muted</b> video to autoplay, so <code>autoplay muted</code> makes SOP 6 work every time. For audio.html there is no such trick: if the song does not start by itself, click play once; the code is still correct.</div>`}
],
figs: [
{cap: 'How &lt;source&gt; works: the browser plays the first file it can', svg: `<svg viewBox="0 0 680 320" role="img" aria-label="The audio tag tries source one; if it cannot play it tries source two; if neither works it shows the fallback message; the first playable source is played">
<defs><marker id="a7f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="20" width="200" height="46" rx="10" class="c1"/><text x="120" y="48" text-anchor="middle" class="w mono b">&lt;audio controls&gt;</text>
<rect x="20" y="100" width="200" height="46" rx="10" class="bx"/><text x="120" y="128" text-anchor="middle" class="mono sm">&lt;source&gt; song.mp3</text>
<rect x="20" y="180" width="200" height="46" rx="10" class="bx"/><text x="120" y="208" text-anchor="middle" class="mono sm">&lt;source&gt; song.ogg</text>
<rect x="20" y="260" width="200" height="46" rx="10" class="bx"/><text x="120" y="288" text-anchor="middle" class="sm">fallback message text</text>
<line x1="120" y1="66" x2="120" y2="98" class="ln" marker-end="url(#a7f1)"/>
<line x1="120" y1="146" x2="120" y2="178" class="ln" marker-end="url(#a7f1)"/><text x="130" y="168" class="sm">cannot play</text>
<line x1="120" y1="226" x2="120" y2="258" class="ln" marker-end="url(#a7f1)"/><text x="130" y="248" class="sm">cannot play</text>
<rect x="470" y="140" width="190" height="64" rx="10" class="hl"/><text x="565" y="168" text-anchor="middle" class="b">Browser plays</text><text x="565" y="190" text-anchor="middle" class="sm">the first file it can</text>
<line x1="220" y1="123" x2="468" y2="162" class="ln" marker-end="url(#a7f1)"/><text x="330" y="128" class="sm">can play</text>
<line x1="220" y1="203" x2="468" y2="182" class="ln" marker-end="url(#a7f1)"/><text x="330" y="212" class="sm">can play</text>
</svg>`},
{cap: 'Hotspots on an image and the coordinates each shape needs', svg: `<svg viewBox="0 0 680 340" role="img" aria-label="An image with a rectangle hotspot, a circle hotspot and a triangle polygon hotspot, with coordinate rules for rect, circle, poly and default on the right">
<rect x="20" y="20" width="400" height="300" rx="4" class="bx"/>
<text x="26" y="38" class="sm">0,0</text><text x="370" y="38" class="sm">x →</text><text x="26" y="312" class="sm">y ↓</text>
<rect x="50" y="140" width="130" height="150" rx="2" class="hl"/><rect x="50" y="140" width="130" height="150" rx="2" class="ln dash" fill="none"/>
<text x="115" y="205" text-anchor="middle" class="b">rect</text><text x="115" y="228" text-anchor="middle" class="sm">30,120,160,270</text>
<circle cx="340" cy="80" r="40" class="mg"/><text x="340" y="78" text-anchor="middle" class="w sm b">circle</text><text x="340" y="96" text-anchor="middle" class="w sm">320,60,40</text>
<polygon points="230,290 330,290 280,190" class="c2"/><text x="280" y="276" text-anchor="middle" class="w sm b">poly</text>
<text x="440" y="50" class="b">Hotspots and coords</text>
<text x="440" y="85" class="mono sm">rect: x1,y1,x2,y2</text><text x="440" y="105" class="sm">top-left, bottom-right</text>
<text x="440" y="145" class="mono sm">circle: x,y,r</text><text x="440" y="165" class="sm">centre and radius</text>
<text x="440" y="205" class="mono sm">poly: x1,y1,x2,y2,...</text><text x="440" y="225" class="sm">one x,y pair per corner</text>
<text x="440" y="265" class="mono sm">default</text><text x="440" y="285" class="sm">the whole image</text>
</svg>`},
{cap: 'usemap on the image points to the map by name; each area is one hotspot', svg: `<svg viewBox="0 0 680 230" role="img" aria-label="The img tag with usemap hash imagemap points to the map tag named imagemap, which contains three area tags for rect, circle and poly">
<defs><marker id="a7f3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="40" width="250" height="60" rx="10" class="bx"/><text x="35" y="65" class="mono sm">&lt;img src="city.jpg"</text><text x="35" y="87" class="mono sm"> usemap="#imagemap"&gt;</text>
<line x1="270" y1="70" x2="378" y2="70" class="ln" marker-end="url(#a7f3)"/><text x="324" y="60" text-anchor="middle" class="sm">points to</text>
<rect x="380" y="40" width="280" height="60" rx="10" class="hl"/><text x="520" y="75" text-anchor="middle" class="mono sm">&lt;map name="imagemap"&gt;</text>
<line x1="395" y1="100" x2="395" y2="200" class="ln"/>
<line x1="395" y1="130" x2="410" y2="130" class="ln"/><rect x="410" y="115" width="250" height="30" rx="8" class="bx"/><text x="420" y="135" class="mono sm">&lt;area shape="rect" ...&gt;</text>
<line x1="395" y1="165" x2="410" y2="165" class="ln"/><rect x="410" y="150" width="250" height="30" rx="8" class="bx"/><text x="420" y="170" class="mono sm">&lt;area shape="circle" ...&gt;</text>
<line x1="395" y1="200" x2="410" y2="200" class="ln"/><rect x="410" y="185" width="250" height="30" rx="8" class="bx"/><text x="420" y="205" class="mono sm">&lt;area shape="poly" ...&gt;</text>
<text x="20" y="150" class="sm b"># in usemap, no # in name</text>
<text x="20" y="175" class="sm">&lt;map&gt; is a paired tag</text>
<text x="20" y="200" class="sm">&lt;area&gt; is a singular tag</text>
</svg>`}
],
scen: [
{t: 'School anthem on the home page', q: `A school wants its anthem to play with play/pause buttons and to start again when it ends. Which tag and attributes?`, a: `<code>&lt;audio controls loop&gt;&lt;source src="anthem.mp3" type="audio/mpeg"&gt;&lt;/audio&gt;</code>. <b>controls</b> shows play/pause/volume; <b>loop</b> restarts it after it finishes. Avoid autoplay: browsers usually block sound that starts by itself.`},
{t: 'Video thumbnail', q: `A cooking channel's page shows a recipe video. Before the user presses play, a photo of the finished dish should be shown. Which attribute?`, a: `<b>poster</b>: <code>&lt;video controls poster="dish.jpg"&gt;</code>. The poster image is shown while the video downloads or until the user presses play.`},
{t: 'Works on every browser', q: `The video plays in Chrome but not in one old browser that cannot play mp4. How can the developer support both?`, a: `Give multiple <code>&lt;source&gt;</code> tags: <code>&lt;source src="v.mp4" type="video/mp4"&gt;</code> and <code>&lt;source src="v.webm" type="video/webm"&gt;</code>. If the browser cannot play the first source it jumps to the next.`},
{t: 'Clickable map of Maharashtra', q: `A tourism site has one map picture of Maharashtra. Clicking Mumbai should open mumbai.html and clicking Pune should open pune.html. What should be used?`, a: `A <b>client side image map</b>: <code>&lt;img src="maha.jpg" usemap="#maha"&gt;</code>, <code>&lt;map name="maha"&gt;</code> and one <code>&lt;area&gt;</code> for each city, e.g. <code>&lt;area shape="circle" coords="60,210,15" href="mumbai.html" alt="Mumbai"&gt;</code>. Each area is a hotspot.`},
{t: 'Which shape?', q: `A hotspot must cover a triangle-shaped part of a picture with corners at (10,10), (90,10) and (50,80). Write the area tag.`, a: `<code>&lt;area shape="poly" coords="10,10,90,10,50,80" href="part.html" alt="triangle part"&gt;</code>. poly takes one x,y pair for <b>each corner</b>: 3 corners = 6 numbers.`}
],
mist: [
`Writing <code>usemap="imagemap"</code> without # → usemap needs <b>#</b>: <code>usemap="#imagemap"</code>; map's name has no #.`,
`Giving a circle four coords → circle needs three: centre x, centre y, radius.`,
`Writing <code>&lt;/area&gt;</code> → area is a singular tag; map is paired.`,
`Using <code>&lt;sound&gt;</code> or <code>&lt;embeded&gt;</code> for audio → the HTML5 tag is <code>&lt;audio&gt;</code>.`,
`Thinking <code>controls</code> is not needed to show play/pause → without controls (and without autoplay) the media is invisible and silent.`
],
qa: [
{q: 'Explain the &lt;audio&gt; tag and any four of its attributes.', a: `The &lt;audio&gt; element embeds audio files on a web page without any plug-in. Syntax: <code>&lt;audio src="sample.mp3" controls&gt;&lt;/audio&gt;</code>.<ol><li><b>autoplay</b>: audio starts as soon as it is ready.</li><li><b>controls</b>: shows play/pause button, volume etc.</li><li><b>loop</b>: starts over again every time it finishes.</li><li><b>muted</b>: audio output is muted.</li></ol>(<b>src</b> gives the URL of the file.)`},
{q: 'What is an image map? Explain the tags used to create a client side image map.', a: `An image with multiple hyperlinks is called an image map. Clickable regions are called hotspots. Image maps are of two types: client side and server side.<ol><li><b>&lt;img&gt;</b> inserts the image; its <b>usemap</b> attribute (value preceded by #) shows it is a client side image map.</li><li><b>&lt;map&gt;</b> has one attribute <b>name</b>, equal to the usemap value. It is paired.</li><li><b>&lt;area&gt;</b> defines each clickable region with <b>href, shape, coords, alt</b>. It is singular.</li></ol>`},
{q: 'Write HTML code to display a video "college.mp4" of size 300×300 with controls, a poster image, and an ogg file as a second source.', a: `<pre class="code"><code>&lt;video width="300" height="300" controls poster="poster.jpg"&gt;
  &lt;source src="college.mp4" type="video/mp4"&gt;
  &lt;source src="college.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>`},
{q: 'What is the use of the &lt;source&gt; tag?', a: `The &lt;source&gt; tag specifies multiple media resources for media elements. It is used with both &lt;audio&gt; and &lt;video&gt;. If the browser cannot play the first source, it automatically jumps to the next source.`},
{q: 'Explain the shape and coords attributes of &lt;area&gt;.', a: `<b>shape</b> can be rect, circle or poly (default means the whole image). <b>coords</b> gives the coordinates of the region in pixels: rect needs four (top-left x,y and bottom-right x,y); circle needs three (centre x, y and radius); poly needs an x,y pair for every corner of the polygon; default needs none.`}
]
},

/* ===================== DAY 8: iframe, web hosting, Chapter 1 test ===================== */
8: {
notes: [
{h: 'The &lt;iframe&gt; tag', html: `<p>The <code>&lt;iframe&gt;</code> element creates an <b>inline frame</b>: a window inside your page that shows another document. Inline frames are often used in <b>online advertising</b>, where the iframe holds an advertisement from an external party. They are also used to show maps and videos from other sites.</p>
<div class="tbl"><table><tr><th>Attribute</th><th>Value</th><th>Description</th></tr>
<tr><td>src</td><td>URL</td><td>Address of the document to embed</td></tr>
<tr><td>height</td><td>pixels</td><td>Height of the iframe</td></tr>
<tr><td>width</td><td>pixels</td><td>Width of the iframe</td></tr>
<tr><td>name</td><td>text</td><td>Name of the iframe (a link can open a page inside it using <code>target="name"</code>)</td></tr>
<tr><td>srcdoc</td><td>HTML code</td><td>The HTML content to show directly inside the iframe</td></tr></table></div>
<pre class="code"><code>&lt;iframe src="abc.html" height="200" width="300"&gt;&lt;/iframe&gt;
&lt;iframe srcdoc="&lt;h3&gt;Hello from inside&lt;/h3&gt;" height="100" width="300"&gt;&lt;/iframe&gt;</code></pre>
<p>If both src and srcdoc are given, <b>srcdoc wins</b>. The book says HTML5 makes the frame "seamless" (no scrollbars, borders); a <code>seamless</code> attribute was planned but browsers never supported it. Use CSS like <code>border:none</code> instead.</p>`},
{h: 'What is web hosting?', html: `<p>Creating a website on your computer is not enough. It must be made <b>available on the Internet</b>. For that, the pages are stored on <b>web servers</b> that are connected to the Internet all the time.</p>
<ul><li><b>Web hosting</b>: the service of providing <b>storage space</b> on a server, so that the website is available on the Internet.</li>
<li><b>Web host</b>: a <b>company</b> that provides web hosting services. Web hosts own and manage web servers, which offer <b>uninterrupted Internet connectivity</b>.</li>
<li><b>Domain name</b>: the website's name/address, like <code>ebalbharati.in</code>. The DNS (Domain Name System) turns the name into the server's address.</li></ul>
<div class="note"><b>Like renting a shop</b>Your goods (web pages) are ready at home. You rent a shop in a market that is open 24 hours (web server) from a landlord (web host), and put a signboard with the shop's name (domain name) so customers can find it.</div>`},
{h: 'Types of web hosting', html: `<div class="tbl"><table><tr><th>Type</th><th>Meaning</th><th>Good for</th></tr>
<tr><td><b>Shared hosting</b></td><td><b>Cost effective</b>: many websites share one server. Gives a domain name to your website.</td><td>Small business, school site</td></tr>
<tr><td><b>Free hosting</b></td><td>Some hosting websites host your site <b>free for a limited period</b> of time.</td><td>Practice, student projects</td></tr>
<tr><td><b>Dedicated hosting</b></td><td><b>Paid</b> hosting servers for <b>large websites</b>: a whole server for one site.</td><td>Big online shops, banks</td></tr></table></div>
<p><b>Note from the book:</b> you can also buy your <b>own web server</b>. It is the <b>most expensive</b> way to publish a website, but it gives you a lot of <b>control</b> over it.</p>`},
{h: 'Steps to host a site for free (as in the book)', html: `<p><b>Prerequisites:</b> a 3 to 4 page website whose home page is named <b>index.html</b>; a computer with Internet; a Gmail id; free web space from 000webhost.com; a free domain name from my.freenom.com.</p>
<ol><li><b>Get free web space</b>: sign up on 000webhost, verify the e-mail, click "Create New site", give a site name and password.</li>
<li><b>Upload</b> all pages (with images, audio) through the <b>File Manager</b>. The home page must be <b>index.html</b>. The site now works on a sub-domain like <code>it-xi-textbook.000webhostapp.com</code>.</li>
<li><b>Acquire a domain name</b> on Freenom: Services → Register a New Domain → check availability → choose a free ending (.tk, .ml ...) → checkout only if Total Due is $0.00.</li>
<li><b>Park the domain</b> on 000webhost: Tools → Set Web Address → Add domain → Park domain → type the name (no http or /). Status changes from "pending" to "parked".</li>
<li><b>Redirect the domain</b> on Freenom: My Domains → Manage Domain → Management Tools → Nameservers → use custom nameservers <code>NS01.000WEBHOST.COM</code> and <code>NS02.000WEBHOST.COM</code> → Change Nameservers.</li>
<li>Type the address in a browser (also on mobile). Hosting is done.</li></ol>
<div class="note"><b>Out of date</b>Freenom stopped giving free domains in 2023 and 000webhost closed in 2024. Learn these steps for theory answers. For a real demo, free services like GitHub Pages or Netlify work the same way: upload index.html and get a web address.</div>`},
{h: 'Chapter 1 quick revision', html: `<ul><li>14 new input types; month = YYYY-MM; range = 0 to 100; image = submit button.</li>
<li>Input restrictions: disabled, max, min, pattern, readonly, placeholder, required, autocomplete, autofocus, height/width, multiple.</li>
<li>meta: empty tag in head; name, content, charset, http-equiv.</li>
<li>CSS rule = selector + declaration block; inline, internal, external (.css, no HTML).</li>
<li>Selectors: #id, .class, p.class, *, h1,h2,p.</li>
<li>position: static, fixed, relative, absolute. float: left, right, none. display: inline, block, inline-block, none.</li>
<li>ol: type, start, reversed. ul: list-style-type. dl: dt, dd. Nested list.</li>
<li>audio (mp3, aac, ogg), video (mp4, Ogg, WebM), source; image map: img usemap, map name, area.</li>
<li>iframe: src, height, width, name, srcdoc. Hosting: shared, free, dedicated.</li></ul>
<div class="note exam"><b>Tricky answers in the exercise</b>Q1.1 the starting element = <b>&lt;!DOCTYPE&gt;</b>. Q2.1 "HTML is an Object Oriented Programming Language" = <b>False</b> (it is a markup language). Q2.5 "Srccode specifies the HTML content of the iframe" = <b>False</b> (it is srcdoc). Q2.6 "controls is not used to add play, pause, volume" = <b>False</b>. Q1.7 description of an image = <b>alt</b>.</div>`},
{h: 'Web SOP 1: two-page college website (full program)', html: `<p><b>Aim:</b> a website of 2 pages, <b>index.html</b> and <b>page2.html</b>, on one theme (here: a college profile). Each page has proper <b>meta</b> information and uses at least <b>4 CSS properties</b>. Page 1: a centred main heading (the biggest text), a paragraph about the college with at least <b>3 physical style tags</b>, one image with alternate text, and a link to page 2. Page 2: an HTML5 <b>feedback / enrolment form</b> with a text box, an e-mail box and a submit button.</p>
<p><b>Physical style tags</b> change only the look of text: <code>&lt;b&gt;</code> bold, <code>&lt;i&gt;</code> italic, <code>&lt;u&gt;</code> underline (also <code>&lt;sup&gt;</code>, <code>&lt;sub&gt;</code>).</p>
<p><b>index.html</b></p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
 &lt;meta charset="UTF-8"&gt;
 &lt;meta name="author" content="Riya Patil"&gt;
 &lt;meta name="description" content="Profile of Sunrise Junior College, Pune"&gt;
 &lt;meta name="keywords" content="junior college, Pune, science, admission"&gt;
 &lt;title&gt;Sunrise Junior College&lt;/title&gt;
 &lt;style&gt;
  body { background-color: lightyellow; font-family: arial; }
  h1   { text-align: center; color: maroon; }
  p    { font-size: 18px; color: navy; }
  a    { text-decoration: none; font-weight: bold; }
 &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h1&gt;Sunrise Junior College&lt;/h1&gt;
 &lt;p&gt;Sunrise Junior College in Pune teaches &lt;b&gt;Science&lt;/b&gt;,
 &lt;i&gt;Commerce&lt;/i&gt; and &lt;u&gt;Arts&lt;/u&gt;. It has a library,
 a computer lab and a big playground.&lt;/p&gt;
 &lt;img src="college.jpg" alt="Front view of Sunrise Junior College" width="300"&gt;
 &lt;p&gt;&lt;a href="page2.html"&gt;Go to the feedback form&lt;/a&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>page2.html</b></p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
 &lt;meta charset="UTF-8"&gt;
 &lt;meta name="author" content="Riya Patil"&gt;
 &lt;meta name="description" content="Feedback form of Sunrise Junior College"&gt;
 &lt;meta name="keywords" content="feedback, college, form"&gt;
 &lt;title&gt;Feedback&lt;/title&gt;
 &lt;style&gt;
  body { background-color: lightyellow; font-family: arial; }
  h2   { text-align: center; color: maroon; }
  form { border: double; padding: 20px; }
 &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h2&gt;Feedback form&lt;/h2&gt;
 &lt;form&gt;
  Name: &lt;input type="text" name="sname" placeholder="Your name" required&gt;&lt;br&gt;&lt;br&gt;
  E-mail: &lt;input type="email" name="mail" required&gt;&lt;br&gt;&lt;br&gt;
  Date of visit: &lt;input type="date" name="vdate"&gt;&lt;br&gt;&lt;br&gt;
  Rating (1 to 10): &lt;input type="range" name="rate" min="1" max="10"&gt;&lt;br&gt;&lt;br&gt;
  Comments: &lt;textarea name="msg" rows="3" cols="30"&gt;&lt;/textarea&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="submit" value="Send feedback"&gt;
 &lt;/form&gt;
 &lt;p&gt;&lt;a href="index.html"&gt;Back to home page&lt;/a&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul><li>CSS properties used: background-color, font-family, text-align, color, font-size, text-decoration, font-weight, border, padding (more than the 4 asked).</li>
<li>HTML5 features in the form: type="email", type="date", type="range", placeholder, required.</li>
<li>Keep college.jpg in the same folder as index.html.</li></ul>`},
{h: 'Web SOP 3: traveller form and ticket page with external CSS (full program)', html: `<p><b>Aim:</b> page 1 accepts the traveller's name, date of travel and telephone number, with an <b>image as the submit button</b>. Page 2 shows the transporter, time, seat number and destination one below the other as an <b>unordered list</b>. Both pages are interlinked and use one <b>external stylesheet</b>. So we make 3 files in the same folder.</p>
<p><b>style.css</b> (only CSS, no HTML tags)</p>
<pre class="code"><code>body { background-color: lavender; font-family: verdana; }
h1   { color: darkblue; text-align: center; }
form { padding: 15px; border: dashed; }
ul   { list-style-type: square; font-size: 20px; color: maroon; }
a    { color: green; font-weight: bold; }</code></pre>
<p><b>travel.html</b></p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
 &lt;title&gt;Traveller details&lt;/title&gt;
 &lt;link rel="stylesheet" type="text/css" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h1&gt;Traveller details&lt;/h1&gt;
 &lt;form action="ticket.html"&gt;
  Name of traveller: &lt;input type="text" name="tname" required&gt;&lt;br&gt;&lt;br&gt;
  Date of travel: &lt;input type="date" name="tdate"&gt;&lt;br&gt;&lt;br&gt;
  Telephone no: &lt;input type="tel" name="phone" pattern="[0-9]{10}"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="image" src="submit.png" alt="Submit" width="100" height="40"&gt;
 &lt;/form&gt;
 &lt;p&gt;&lt;a href="ticket.html"&gt;See ticket details&lt;/a&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><b>ticket.html</b></p>
<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
 &lt;title&gt;Ticket details&lt;/title&gt;
 &lt;link rel="stylesheet" type="text/css" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h1&gt;Ticket details&lt;/h1&gt;
 &lt;ul&gt;
  &lt;li&gt;Name of transporter – Air Asia&lt;/li&gt;
  &lt;li&gt;Time – 09:30 am&lt;/li&gt;
  &lt;li&gt;Seat no – B39&lt;/li&gt;
  &lt;li&gt;Destination – Delhi&lt;/li&gt;
 &lt;/ul&gt;
 &lt;p&gt;&lt;a href="travel.html"&gt;Back to traveller details&lt;/a&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul><li><code>type="image"</code> shows submit.png and works as the submit button. Because of <code>action="ticket.html"</code>, clicking it opens page 2.</li>
<li>The two <code>&lt;a&gt;</code> links connect the pages both ways (interlinked).</li>
<li>Both pages use the <b>same</b> style.css through <code>&lt;link&gt;</code>, so one change in the CSS file changes both pages.</li></ul>`}
],
figs: [
{cap: 'An iframe is a window inside a page that shows another page', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="An outer web page containing an inline frame that shows another page, with labels for src, height and width, name and srcdoc">
<defs><marker id="a8f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="20" width="420" height="260" rx="10" class="bx"/>
<text x="40" y="48" class="b">My page (index.html)</text>
<line x1="40" y1="70" x2="420" y2="70" class="ln"/><line x1="40" y1="86" x2="360" y2="86" class="ln"/>
<rect x="60" y="110" width="300" height="150" rx="6" class="hl"/>
<text x="210" y="178" text-anchor="middle" class="b">abc.html</text><text x="210" y="200" text-anchor="middle" class="sm">another page shown here</text>
<line x1="455" y1="118" x2="364" y2="140" class="ln" marker-end="url(#a8f1)"/>
<text x="460" y="114" class="mono sm">src="abc.html"</text><text x="460" y="132" class="sm">address of the page</text>
<text x="460" y="166" class="mono sm">height, width</text><text x="460" y="184" class="sm">size in pixels</text>
<text x="460" y="218" class="mono sm">name</text><text x="460" y="236" class="sm">name of the iframe</text>
<text x="460" y="266" class="mono sm">srcdoc</text><text x="460" y="284" class="sm">HTML shown directly</text>
</svg>`},
{cap: 'How a website goes live (steps from the textbook)', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="Six steps: make pages with index.html, get web space, upload files, get a domain name, park the domain, set nameservers and the site is live">
<defs><marker id="a8f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="30" width="190" height="70" rx="10" class="bx"/><text x="115" y="60" text-anchor="middle" class="b">1. Make 3-4 pages</text><text x="115" y="82" text-anchor="middle" class="sm">home = index.html</text>
<rect x="245" y="30" width="190" height="70" rx="10" class="bx"/><text x="340" y="60" text-anchor="middle" class="b">2. Get web space</text><text x="340" y="82" text-anchor="middle" class="sm">from a web host</text>
<rect x="470" y="30" width="190" height="70" rx="10" class="bx"/><text x="565" y="60" text-anchor="middle" class="b">3. Upload files</text><text x="565" y="82" text-anchor="middle" class="sm">with File Manager</text>
<rect x="470" y="180" width="190" height="70" rx="10" class="bx"/><text x="565" y="210" text-anchor="middle" class="b">4. Get domain name</text><text x="565" y="232" text-anchor="middle" class="sm">register a name</text>
<rect x="245" y="180" width="190" height="70" rx="10" class="bx"/><text x="340" y="210" text-anchor="middle" class="b">5. Park the domain</text><text x="340" y="232" text-anchor="middle" class="sm">add it at the host</text>
<rect x="20" y="180" width="190" height="70" rx="10" class="c1"/><text x="115" y="210" text-anchor="middle" class="w b">6. Set nameservers</text><text x="115" y="232" text-anchor="middle" class="w sm">site is live!</text>
<line x1="210" y1="65" x2="243" y2="65" class="ln" marker-end="url(#a8f2)"/>
<line x1="435" y1="65" x2="468" y2="65" class="ln" marker-end="url(#a8f2)"/>
<line x1="565" y1="100" x2="565" y2="178" class="ln" marker-end="url(#a8f2)"/>
<line x1="470" y1="215" x2="437" y2="215" class="ln" marker-end="url(#a8f2)"/>
<line x1="245" y1="215" x2="212" y2="215" class="ln" marker-end="url(#a8f2)"/>
<text x="340" y="285" text-anchor="middle" class="sm">The services named in the book (000webhost, Freenom) have closed; the steps are the same elsewhere.</text>
</svg>`},
{cap: 'Three types of web hosting', svg: `<svg viewBox="0 0 680 260" role="img" aria-label="Shared hosting puts many sites on one server, free hosting gives limited-time space, dedicated hosting gives a whole server to one large site">
<rect x="20" y="20" width="200" height="225" rx="10" class="bx"/>
<rect x="80" y="40" width="80" height="110" rx="6" class="bx"/>
<rect x="88" y="50" width="30" height="40" rx="3" class="c1"/><rect x="122" y="50" width="30" height="40" rx="3" class="c2"/><rect x="88" y="98" width="30" height="40" rx="3" class="c3"/><rect x="122" y="98" width="30" height="40" rx="3" class="c4"/>
<text x="120" y="180" text-anchor="middle" class="b">Shared</text><text x="120" y="202" text-anchor="middle" class="sm">many sites, one server</text><text x="120" y="222" text-anchor="middle" class="sm">cost effective</text>
<rect x="240" y="20" width="200" height="225" rx="10" class="bx"/>
<rect x="300" y="40" width="80" height="110" rx="6" class="bx"/>
<rect x="308" y="50" width="30" height="40" rx="3" class="c1"/><rect x="342" y="98" width="30" height="40" rx="3" class="ln dash" fill="none"/>
<text x="340" y="180" text-anchor="middle" class="b">Free</text><text x="340" y="202" text-anchor="middle" class="sm">free for a limited time</text><text x="340" y="222" text-anchor="middle" class="sm">good for practice</text>
<rect x="460" y="20" width="200" height="225" rx="10" class="bx"/>
<rect x="520" y="40" width="80" height="110" rx="6" class="bx"/>
<rect x="528" y="50" width="64" height="88" rx="3" class="c1"/>
<text x="560" y="180" text-anchor="middle" class="b">Dedicated</text><text x="560" y="202" text-anchor="middle" class="sm">whole server, one site</text><text x="560" y="222" text-anchor="middle" class="sm">paid, for large sites</text>
</svg>`}
],
scen: [
{t: 'Google Map on the contact page', q: `A coaching class wants its location map (from Google Maps) to appear inside its Contact page. Which tag?`, a: `<code>&lt;iframe&gt;</code>. Google Maps gives an embed link; it is put in <code>&lt;iframe src="..." width="400" height="300"&gt;&lt;/iframe&gt;</code>. An iframe shows another document inside the page.`},
{t: 'Show HTML without a separate file', q: `A programmer wants an iframe to show a small "Admissions Open" message written directly in the tag, without making another file. Which attribute?`, a: `<b>srcdoc</b>: <code>&lt;iframe srcdoc="&lt;h3&gt;Admissions Open&lt;/h3&gt;"&gt;&lt;/iframe&gt;</code>. srcdoc specifies the HTML content of the page to show in the iframe. (Not "srccode", which does not exist.)`},
{t: 'Which hosting?', q: `(a) A student practising for Web SOP 1. (b) A small sweet shop in Nagpur. (c) A huge online shopping company. Suggest a hosting type for each.`, a: `(a) <b>Free hosting</b>: free for a limited time, fine for practice. (b) <b>Shared hosting</b>: cost effective and gives a domain name. (c) <b>Dedicated hosting</b>: paid server only for that large website (or its own server for full control).`},
{t: 'Site shows a file list, not the home page', q: `After uploading, Arjun's site shows a list of files instead of his home page. His home page file is home.html. What is wrong?`, a: `The home page must be named <b>index.html</b>. A web server opens index.html automatically when someone visits the site address. Rename home.html to index.html.`},
{t: 'Advertisement box', q: `A news website shows an advertisement from an outside company in a 300×250 box. Which tag do such sites often use and why?`, a: `<code>&lt;iframe src="ad-page-url" width="300" height="250"&gt;</code>. The book notes inline frames are often used in online advertising, where the iframe's content comes from an external party; the ad stays separate from the news page.`}
],
mist: [
`Writing "srccode" or "src" for HTML content → the attribute is <b>srcdoc</b>.`,
`Naming the home page home.html → it must be <b>index.html</b>.`,
`Calling the web host a "server program" → a web host is a <b>company</b> that owns and manages web servers.`,
`Saying free hosting is permanent → the book says it is free for a <b>limited period</b>.`
],
qa: [
{q: 'What is an iframe? Explain its attributes.', a: `The &lt;iframe&gt; element creates an inline frame, used to show another document inside the current page (often for online advertisements).<ul><li><b>src</b>: address (URL) of the document to embed.</li><li><b>height</b>, <b>width</b>: size in pixels.</li><li><b>name</b>: name of the iframe.</li><li><b>srcdoc</b>: HTML content of the page to show in the iframe.</li></ul>Example: <code>&lt;iframe src="abc.html" height="200" width="300"&gt;&lt;/iframe&gt;</code>`},
{q: 'What is web hosting? What is a web host? Explain the types of web hosting.', a: `<b>Web hosting</b> is the service of providing storage space so that a website is available on the Internet. <b>Web hosts</b> are companies that provide web hosting; they own and manage web servers with uninterrupted Internet connectivity.<br>Types: (1) <b>Shared hosting</b>: cost effective; gives a domain name. (2) <b>Free hosting</b>: free hosting for a limited period. (3) <b>Dedicated hosting</b>: paid servers for large websites. One can also buy one's own server: most expensive but gives full control.`},
{q: 'List the prerequisites for free web hosting.', a: `<ol><li>A 3 to 4 page website with the home page named index.html.</li><li>A computer with an Internet connection.</li><li>A Gmail id with password.</li><li>Free web space from a web host (000webhost.com in the book).</li><li>A domain name (my.freenom.com in the book).</li><li>Park the domain with the host and point (redirect) its nameservers to the host.</li></ol>`},
{q: 'Choose three correct: Attributes used with iframe are (a) srcdoc (b) name (c) att (d) src (e) href (f) loop', a: `<b>(a) srcdoc, (b) name, (d) src</b>.`},
{q: 'Match the pair: 1) &lt;ul&gt; 2) usemap 3) color 4) &lt;img&gt; 5) &lt;input type=image&gt; with a) client side image map b) CSS property c) bulleted list d) image as a submit button e) inserts an image', a: `1 → c, 2 → a, 3 → b, 4 → e, 5 → d.`}
]
},

/* ===================== DAY 9: What is SEO? ===================== */
9: {
notes: [
{h: 'Search engines and SEO', html: `<p>A <b>search engine</b> is an online program or software that helps users search for information on the World Wide Web. Examples: <b>Google, Yahoo, Bing</b>.</p>
<p><b>SEO</b> stands for <b>Search Engine Optimization</b>. To <b>optimise</b> means to make something work as well as possible.</p>
<div class="note exam"><b>Definition (learn by heart)</b>SEO is a technique used for designing and developing a website to rank high in search engine results. It is a subset of search engine marketing. Thus SEO is useful in increasing the number of visitors to a website.</div>
<ul><li><b>Rank high</b>: appear near the top of the results page. Most people click only the first few results.</li>
<li><b>Search engine marketing (SEM)</b>: all ways of getting visitors from search engines, including <b>paid ads</b>. SEO is the free, earned part of it, so SEO is a <b>subset</b> of SEM.</li></ul>`},
{h: 'How a search engine finds pages', html: `<ul><li><b>Crawling</b>: search engine <b>crawlers</b> (also called <b>spiders</b> or <b>bots</b>) scan a website and collect details about each page: titles, images, keywords, other linked pages etc.</li>
<li>The details are stored in the search engine's <b>index</b> (a huge catalogue, like the index at the back of a book).</li>
<li>When someone searches, the engine picks matching pages from the index and <b>ranks</b> them.</li>
<li><b>Organic search results</b> are the listings on a search engine results page (<b>SERP</b>) that appear because of relevance to the search term and valid SEO efforts, <b>not</b> because of paid search engine marketing or trickery.</li></ul>`},
{h: 'Types of SEO: on-page and off-page', html: `<div class="tbl"><table><tr><th>On-page SEO</th><th>Off-page SEO</th></tr>
<tr><td>Concerned with information <b>displayed to the end user</b>: text, images and website navigation</td><td>Concerned with the <b>website-to-website relationship</b></td></tr>
<tr><td>Good content, good keyword selection, keywords in the correct places, an appropriate title for every page</td><td>Link building, increasing link popularity by submitting to open directories and search engines, link exchange</td></tr>
<tr><td>Done <b>on your own pages</b></td><td>Done <b>outside</b> your pages: "Do other websites refer to you? Do you refer to others? How good is your network?"</td></tr></table></div>
<p><b>Cricket example:</b> on-page SEO is your own practice and fitness; off-page SEO is your reputation: how many experts recommend you to the selectors.</p>`},
{h: 'Techniques: white hat and black hat', html: `<p>SEO techniques are classified into two broad categories:</p>
<ul><li><b>White Hat SEO</b>: techniques that search engines <b>recommend</b> as a part of good design.</li>
<li><b>Black Hat SEO</b>: techniques that search engines <b>do not approve</b>. They are <b>manipulative</b> (they try to trick the search engine).</li></ul>
<div class="tbl"><table><tr><th>White hat strategies</th><th>Black hat strategies</th></tr>
<tr><td>Relevant content</td><td>Duplicate content</td></tr>
<tr><td>Well-labelled images</td><td>Invisible text and stuffed keywords</td></tr>
<tr><td>Relevant links and references</td><td>Cloaking, or re-directing the user to another site or page</td></tr>
<tr><td>Complete sentences with good spelling and grammar</td><td>Links from sites with non-relevant content</td></tr>
<tr><td>Standard-compliant HTML</td><td></td></tr>
<tr><td>Unique and relevant page titles</td><td></td></tr></table></div>`},
{h: 'Black hat tricks explained simply', html: `<ul><li><b>Duplicate content</b>: copying text from other websites, or repeating the same page many times.</li>
<li><b>Invisible text</b>: writing keywords in the same colour as the background (white on white), so users cannot see them but crawlers can.</li>
<li><b>Keyword stuffing</b>: repeating a keyword again and again ("cheap mobile cheap mobile cheap mobile") to fool the ranking.</li>
<li><b>Cloaking</b>: showing one page to the search engine and a different page to the user, or redirecting the user to another site.</li>
<li><b>Irrelevant links</b>: getting links from sites that have nothing to do with your topic.</li></ul>
<p>Search engines can detect these tricks. A site caught using them can be pushed down in the results or removed from them. White hat takes longer but lasts.</p>`}
],
figs: [
{cap: 'The two types of SEO (based on textbook Fig 2.1)', svg: `<svg viewBox="0 0 680 290" role="img" aria-label="SEO in the centre linked to on-page SEO on the left, covering content, keywords, titles, images and navigation, and off-page SEO on the right, covering link building, backlinks, directories and social media">
<rect x="20" y="55" width="230" height="190" rx="10" class="bx"/><text x="135" y="85" text-anchor="middle" class="b">On-page SEO</text>
<text x="135" y="115" text-anchor="middle" class="sm">good content</text><text x="135" y="137" text-anchor="middle" class="sm">keywords in right places</text><text x="135" y="159" text-anchor="middle" class="sm">a title for every page</text><text x="135" y="181" text-anchor="middle" class="sm">text, images, navigation</text><text x="135" y="215" text-anchor="middle" class="sm b">what the user sees</text>
<circle cx="340" cy="150" r="50" class="c2"/><text x="340" y="157" text-anchor="middle" class="w lg">SEO</text>
<rect x="430" y="55" width="230" height="190" rx="10" class="bx"/><text x="545" y="85" text-anchor="middle" class="b">Off-page SEO</text>
<text x="545" y="115" text-anchor="middle" class="sm">link building</text><text x="545" y="137" text-anchor="middle" class="sm">backlinks, link popularity</text><text x="545" y="159" text-anchor="middle" class="sm">directories, link exchange</text><text x="545" y="181" text-anchor="middle" class="sm">social media</text><text x="545" y="215" text-anchor="middle" class="sm b">website-to-website</text>
<line x1="290" y1="150" x2="250" y2="150" class="ln"/><line x1="390" y1="150" x2="430" y2="150" class="ln"/>
</svg>`},
{cap: 'White hat (approved) versus black hat (manipulative) strategies', svg: `<svg viewBox="0 0 680 320" role="img" aria-label="Two columns: white hat strategies with green marks and black hat strategies with red marks">
<rect x="20" y="15" width="310" height="44" rx="10" class="bx"/><circle cx="44" cy="37" r="9" class="ok"/><text x="62" y="43" class="b">White hat: approved</text>
<rect x="350" y="15" width="310" height="44" rx="10" class="bx"/><circle cx="374" cy="37" r="9" class="bad"/><text x="392" y="43" class="b">Black hat: manipulative</text>
<circle cx="40" cy="86" r="6" class="ok"/><text x="56" y="91">Relevant content</text>
<circle cx="40" cy="122" r="6" class="ok"/><text x="56" y="127">Well-labelled images</text>
<circle cx="40" cy="158" r="6" class="ok"/><text x="56" y="163">Relevant links, references</text>
<circle cx="40" cy="194" r="6" class="ok"/><text x="56" y="199">Good spelling and grammar</text>
<circle cx="40" cy="230" r="6" class="ok"/><text x="56" y="235">Standard-compliant HTML</text>
<circle cx="40" cy="266" r="6" class="ok"/><text x="56" y="271">Unique, relevant titles</text>
<circle cx="370" cy="86" r="6" class="bad"/><text x="386" y="91">Duplicate content</text>
<circle cx="370" cy="122" r="6" class="bad"/><text x="386" y="127">Invisible text</text>
<circle cx="370" cy="158" r="6" class="bad"/><text x="386" y="163">Stuffed keywords</text>
<circle cx="370" cy="194" r="6" class="bad"/><text x="386" y="199">Cloaking / redirecting user</text>
<circle cx="370" cy="230" r="6" class="bad"/><text x="386" y="235">Links from unrelated sites</text>
<text x="340" y="305" text-anchor="middle" class="sm">White hat ranks slowly but lasts. Black hat can get a site pushed down or removed.</text>
</svg>`},
{cap: 'Crawling, indexing and organic results', svg: `<svg viewBox="0 0 680 280" role="img" aria-label="A crawler scans your website, details are stored in the search index, a person searches, and the results page shows paid ads and organic results">
<defs><marker id="a9f3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="30" width="170" height="56" rx="10" class="c2"/><text x="105" y="63" text-anchor="middle" class="w b">Crawler (bot)</text>
<rect x="255" y="30" width="170" height="56" rx="10" class="bx"/><text x="340" y="63" text-anchor="middle" class="b">Your website</text>
<rect x="490" y="30" width="170" height="56" rx="10" class="hl"/><text x="575" y="63" text-anchor="middle" class="b">Search index</text>
<line x1="190" y1="58" x2="253" y2="58" class="ln" marker-end="url(#a9f3)"/><text x="222" y="108" text-anchor="middle" class="sm">scans</text>
<line x1="425" y1="58" x2="488" y2="58" class="ln" marker-end="url(#a9f3)"/><text x="457" y="108" text-anchor="middle" class="sm">stores details</text>
<rect x="20" y="180" width="170" height="56" rx="10" class="c1"/><text x="105" y="213" text-anchor="middle" class="w b">Person searches</text>
<rect x="255" y="170" width="405" height="80" rx="10" class="bx"/><text x="270" y="192" class="sm b">Results page (SERP)</text>
<rect x="270" y="203" width="14" height="14" rx="3" class="mg"/><text x="292" y="215" class="sm">Ad: paid (search engine marketing)</text>
<rect x="270" y="225" width="14" height="14" rx="3" class="ok"/><text x="292" y="237" class="sm">Organic: earned by relevance and SEO</text>
<line x1="190" y1="208" x2="253" y2="208" class="ln" marker-end="url(#a9f3)"/>
<line x1="575" y1="86" x2="575" y2="168" class="ln" marker-end="url(#a9f3)"/><text x="585" y="132" class="sm">ranked</text>
</svg>`}
],
scen: [
{t: 'New tuition class not found', q: `Mr. Patil started a tuition class in Thane and made a website. When parents search "IT tuition Thane", his site does not appear on the first page. What does he need and what is it?`, a: `He needs <b>SEO (Search Engine Optimization)</b>: designing and developing the website so it ranks high in search results. For example: a clear title "IT Tuition in Thane | Patil Classes", useful content, keywords like "Std XII IT tuition Thane", and links from local directories.`},
{t: 'On-page or off-page?', q: `Classify: (a) giving every page a proper title, (b) getting the school website to link to the class website, (c) choosing good keywords, (d) submitting the site to an online directory.`, a: `(a) <b>on-page</b>, (b) <b>off-page</b> (link building), (c) <b>on-page</b>, (d) <b>off-page</b> (submitting to open directories). On-page is what is on your pages; off-page is the website-to-website relationship.`},
{t: 'The white-text trick', q: `A shop owner writes "best mobile shop Mumbai" 100 times in white colour on a white background at the bottom of his page. What is this and is it wise?`, a: `It is <b>black hat SEO</b>: invisible text and keyword stuffing. Search engines do not approve such manipulative techniques; the site can be pushed down or removed from results. He should write genuine, relevant content instead (white hat).`},
{t: 'Copied content', q: `A student copies articles from Wikipedia onto her blog to get more visitors quickly. Which technique is this?`, a: `<b>Duplicate content</b>, a black hat strategy. Search engines prefer relevant, original content (white hat). Copied pages usually rank lower than the original.`},
{t: 'Paid or organic?', q: `On a results page, the first result has a small "Sponsored" label, and the third result is a college website without any label. Which is organic?`, a: `The third (college website) is an <b>organic result</b>: it appears because of relevance and valid SEO. The "Sponsored" one is a paid ad, part of search engine marketing (SEM), not organic.`}
],
mist: [
`Saying SEO is paid advertising → SEO earns <b>organic</b> (unpaid) results; paid ads are SEM. SEO is a subset of SEM.`,
`Putting link building under on-page → link building, link popularity and directories are <b>off-page</b>.`,
`Calling cloaking a white hat method → cloaking (redirecting users / showing a different page) is <b>black hat</b>.`,
`Writing "Search Engine Organisation" → SEO = <b>Search Engine Optimization</b>.`
],
qa: [
{q: 'Define SEO. State the types of SEO. (Textbook Q3.1)', a: `SEO (Search Engine Optimization) is a technique used for designing and developing a website to rank high in search engine results. It is a subset of search engine marketing and helps increase the number of visitors.<br>Types: <b>(1) On-page SEO</b>: good content, good keyword selection, keywords in correct places, an appropriate title for every page; it deals with information shown to the user (text, images, navigation). <b>(2) Off-page SEO</b>: link building, increasing link popularity by submitting to open directories and search engines, link exchange; it deals with the website-to-website relationship.`},
{q: 'Which are the different SEO techniques? (Q3.2)', a: `SEO techniques are of two broad categories: <b>White Hat SEO</b>, techniques that search engines recommend as part of good design; and <b>Black Hat SEO</b>, techniques that search engines do not approve because they are manipulative.`},
{q: 'Explain in short the White Hat technique. (Q3.3)', a: `White hat SEO uses techniques that search engines recommend as part of good design. Strategies: relevant content; well-labelled images; relevant links and references; complete sentences with good spelling and grammar; standard-compliant HTML; unique and relevant page titles.`},
{q: 'Explain in short the Black Hat technique. (Q3.4)', a: `Black hat SEO uses techniques that search engines do not approve; they are manipulative. Strategies: duplicate content; invisible text and stuffed keywords; cloaking or redirecting the user to another site or page; links from sites with non-relevant content.`},
{q: 'Differentiate between on-page and off-page SEO.', a: `<div class="tbl"><table><tr><th>On-page SEO</th><th>Off-page SEO</th></tr><tr><td>Information displayed to the end user</td><td>Website-to-website relationship</td></tr><tr><td>Content, keywords, page titles, images, navigation</td><td>Link building, link popularity, directories, link exchange</td></tr><tr><td>Done on your own web pages</td><td>Done outside your pages, through other sites</td></tr></table></div>`},
{q: 'What is crawling? What are organic search results?', a: `<b>Crawling</b> is the process by which search engine crawlers / spiders / bots scan a website and collect details about each page: titles, images, keywords, other linked pages etc. <b>Organic search results</b> are listings on a search engine results page (SERP) that appear because of relevance to the search term and valid SEO, rather than because of search engine marketing (SEM) or trickery.`}
]
},

/* ===================== DAY 10: Optimising a website and SEO audit ===================== */
10: {
notes: [
{h: '1. Page structure optimisation', html: `<ul><li>HTML programs should start with <code>&lt;!doctype html&gt;</code>.</li>
<li>A singular tag like <code>&lt;img&gt;</code> should be self-closed: <code>&lt;img /&gt;</code> (the book's rule; in HTML5 both forms are valid).</li>
<li>The <b>order of tags</b> should be proper: the most recently opened tag is closed first (innermost ends first).</li></ul>
<pre class="code"><code>&lt;p&gt;Webpage optimization helps for higher ranking.
 &lt;b&gt;There are number of ways to optimize.
   &lt;i&gt;Even social media plays an important role!&lt;/i&gt;
 &lt;/b&gt;
&lt;/p&gt;</code></pre>
<p>Opened p → b → i, so closed i → b → p.</p>
<div class="tbl"><table><tr><th>Item</th><th>Rule</th></tr>
<tr><td><b>&lt;title&gt;</b></td><td>The first thing a user notices in the search result list. Up to <b>60 characters</b> (spaces included).</td></tr>
<tr><td><b>Meta description</b></td><td>Boosts on-page SEO. Between <b>70 and 160 characters</b> (spaces included).</td></tr>
<tr><td><b>Heading tags</b></td><td>Proper headings from <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> wherever required.</td></tr>
<tr><td><b>Image with alt</b></td><td>alt gives information about the image, so even if the image does not download, viewers understand it.</td></tr></table></div>`},
{h: 'Textbook Example 2: optimising meta and image', html: `<pre class="code"><code>&lt;!doctype html&gt;
&lt;html&gt;
&lt;head&gt;
 &lt;title&gt;Meta tag and Image tag&lt;/title&gt;
 &lt;meta name="description" content="statue of liberty"&gt;
 &lt;meta name="keywords" content="alt, optimization of image"&gt;
&lt;/head&gt;
&lt;body&gt;
 &lt;h1&gt;Let us understand Meta and Image for optimization&lt;/h1&gt;
 &lt;p&gt;&lt;img src="statue_of_liberty.jpg" alt="Statue of liberty image" /&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>The meta tags carry important, valid keywords related to the image, and the img tag has a meaningful alt.</p>
<p class="sm">(The book also writes <code>&lt;meta name="image"&gt;</code>; that is not a standard meta name, and it misses a "&lt;" in <code>/head&gt;</code>. Also avoid spaces in file names.)</p>`},
{h: '2. Keywords', html: `<p><b>SEO keywords</b> are the important words and phrases related to the website's content. The list must be chosen carefully. <b>Keyword research and analysis</b> is an important part of SEO and of Search Engine Marketing.</p>
<ul><li>For search engine marketing, one can <b>pay</b> for certain keywords (paid ads).</li>
<li>Online <b>Keyword Planner</b> tools (such as Google AdWords Keyword Planner, now called Google Ads Keyword Planner) help shortlist keywords and compare the <b>cost</b> of keywords for paid search engine marketing.</li>
<li>Use keywords in <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code> and headings.</li></ul>
<p class="sm">Fact for interest: Google has said it does not use the meta <i>keywords</i> tag for ranking; the title, description and real content matter more. For the exam, follow the book.</p>`},
{h: '3–5. Social bookmarking, SMO and backlinks (off-page)', html: `<ul><li><b>Bookmarks</b> are website links stored for future reference, useful for long URLs (in Chrome, the star icon next to the address). A <b>social bookmarking</b> service lets you save, organise and <b>share</b> bookmarks with other users. It is a powerful tool for promoting a site and very useful for <b>off-page SEO</b>: you can quickly create high-quality backlinks.</li>
<li><b>SMO (Social Media Optimization)</b>: improving the website's ranking using interactive communities like Facebook, Twitter (now X), blogs and forums. When these communities link to your site, it builds familiarity and trust.</li>
<li><b>Backlinks</b>: links on one website that, when clicked, take the user to another site. They add to the strength and value of the content and are a <b>"vote of confidence"</b> from one site to another: a signal that others are interested in your content.</li></ul>`},
{h: '6. Other factors: speed, mobile, robots.txt', html: `<p>The book's summary says the <b>content of the website is the king of optimization</b>: good, useful content matters most. But apart from content, there are many other factors that improve ranking:</p>
<ul><li><b>Speed of the website</b>: too many heavy pictures and effects slow a site down and hurt usability. Keep images small.</li>
<li><b>Mobile friendly</b>: mobile friendliness is a ranking factor for Google. To test in Chrome: right-click → <b>Inspect</b> → click the <b>Toggle device toolbar</b> icon (left of "Elements") to see the page in mobile mode.</li>
<li><b>robots.txt</b>: a file that tells search engines which pages you want to <b>exclude from indexing</b>, e.g. a page or image you do not want indexed. It is placed in the main folder of the site.</li></ul>
<pre class="code"><code># robots.txt
User-agent: *
Disallow: /admin/
Disallow: /images/private.jpg</code></pre>
<p class="sm">Strictly, robots.txt stops crawlers from <i>visiting</i> those pages. For the exam write the book line: it tells search engines which pages to exclude from indexing.</p>`},
{h: 'SEO audit', html: `<p>An <b>SEO audit</b> helps find out what could be done to <b>improve ranking</b> on search engines, so that consumers can find the website with greater ease. It <b>analyses the website's health</b>, like a medical check-up for a website.</p>
<p>Free audit tools: <b>SEOptimer</b> (seoptimer.com) and <b>Seomator</b> (seomator.com/free-seo-audit-tool). You type the website address in the search bar and get a report with clear, actionable recommendations.</p>
<div class="tbl"><table><tr><th>Report section</th><th>What it checks</th></tr>
<tr><td>Overall ranking + recommendations</td><td>A grade and a to-do list</td></tr>
<tr><td>Search Engine Optimization</td><td>Title and meta description, body content, header tags, keyword consistency, amount of content</td></tr>
<tr><td>Links</td><td>Number of backlinks, broken links, friendly links, on-page links</td></tr>
<tr><td>Usability, Performance</td><td>Ease of use, speed</td></tr>
<tr><td>Social</td><td>Connected social accounts</td></tr>
<tr><td>Security</td><td>SSL enabled, HTTPS redirect, e-mail privacy</td></tr>
<tr><td>Technology list</td><td>Technologies used to build the site</td></tr></table></div>
<div class="note exam"><b>Exam point</b>Fill in: <b>Backlinks</b> are links on one website that take the user to another site; images are optimised with the <b>alt</b> attribute; an <b>SEO audit</b> helps find what to improve; the <b>robots.txt</b> file tells search engines which pages to exclude. Page content optimisation uses keywords in <b>&lt;title&gt;</b> and <b>&lt;meta&gt;</b>. Other factors: <b>speed of the website</b> and <b>creating robots.txt</b>.</div>`},
{h: 'Web SOP 8: using SEO methodology (journal write-up)', html: `<p>SOP 8 has no program. You use an SEO tool on a real website and write the result in the journal. Write it under these four headings, as the book asks.</p>
<ol><li><b>Select a website.</b> Choose any site, for example your college's website. Write its address.</li>
<li><b>Use an appropriate SEO software and list the page optimization requirements.</b> Open a free audit tool such as <b>SEOptimer</b> (seoptimer.com) or <b>Seomator</b>. Type the website address in the search bar and run the audit. From the report, list what the page needs. Check these points:
<div class="tbl"><table><tr><th>Requirement</th><th>What to check</th></tr>
<tr><td>Title tag</td><td>Present, unique, up to 60 characters</td></tr>
<tr><td>Meta description</td><td>Present, 70 to 160 characters</td></tr>
<tr><td>Heading tags</td><td>One main &lt;h1&gt;, then &lt;h2&gt; to &lt;h6&gt; in order</td></tr>
<tr><td>Images</td><td>Every &lt;img&gt; has an alt attribute</td></tr>
<tr><td>Keywords</td><td>Important keywords used in title, meta and headings (keyword consistency)</td></tr>
<tr><td>Amount of content</td><td>Enough useful text on the page</td></tr>
<tr><td>Links</td><td>Backlinks, no broken links, friendly links</td></tr>
<tr><td>Speed and mobile</td><td>Page loads fast; page is mobile friendly</td></tr>
<tr><td>Security</td><td>SSL enabled, HTTPS redirect</td></tr>
<tr><td>Social</td><td>Links to social media accounts</td></tr>
<tr><td>robots.txt</td><td>File present to exclude private pages from indexing</td></tr></table></div></li>
<li><b>Write at least 4 suggestions to optimise the web pages.</b> Copy them from what <i>your</i> report says is missing. Examples of how to write them:
<ul><li>Shorten the page title to 60 characters or less, with the main keyword first.</li>
<li>Add a meta description of 70 to 160 characters.</li>
<li>Add alt text to all images.</li>
<li>Use only one &lt;h1&gt; heading and arrange the other headings in order.</li>
<li>Make the images smaller so the page loads faster.</li>
<li>Fix the broken links and add links to the college's social media pages.</li></ul></li>
<li><b>Write the importance of SEO.</b>
<ul><li>SEO helps a website rank high in search engine results.</li>
<li>A higher rank brings more visitors to the website.</li>
<li>It gives organic (free) traffic, without paying for ads.</li>
<li>A well-optimised site is easier to use, faster and works on mobiles, so users trust it more.</li></ul></li></ol>
<div class="note"><b>Tip</b>Do not invent the report. Run the tool on the day of the practical and write the real score and suggestions that it shows for your chosen site.</div>`}
],
figs: [
{cap: 'How the title and meta description appear in search results', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="A search result card showing the site address, the title from the title tag and the description from the meta description tag, with length limits, and boxes for h1, image alt and tag order">
<defs><marker id="a10f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="25" width="460" height="155" rx="10" class="bx"/>
<text x="40" y="55" class="sm">www.example.com › it-class</text>
<text x="40" y="88" class="lg">IT Std XII Notes | Web Design</text>
<text x="40" y="118" class="sm">Simple notes on HTML5 forms, CSS and SEO</text>
<text x="40" y="138" class="sm">for Maharashtra Board Std XII students,</text>
<text x="40" y="158" class="sm">with diagrams and exam questions.</text>
<line x1="495" y1="83" x2="345" y2="83" class="ln" marker-end="url(#a10f1)"/>
<text x="500" y="80" class="mono b">&lt;title&gt;</text><text x="500" y="98" class="sm">up to 60 characters</text>
<line x1="495" y1="135" x2="370" y2="135" class="ln" marker-end="url(#a10f1)"/>
<text x="500" y="132" class="mono b">description</text><text x="500" y="150" class="sm">70 to 160 characters</text>
<rect x="20" y="205" width="200" height="46" rx="10" class="hl"/><text x="120" y="233" text-anchor="middle" class="sm">&lt;h1&gt; to &lt;h6&gt; headings</text>
<rect x="240" y="205" width="200" height="46" rx="10" class="hl"/><text x="340" y="233" text-anchor="middle" class="sm">&lt;img alt="..." /&gt;</text>
<rect x="460" y="205" width="200" height="46" rx="10" class="hl"/><text x="560" y="233" text-anchor="middle" class="sm">tags closed in order</text>
<text x="340" y="284" text-anchor="middle" class="sm">All of these are on-page SEO points</text>
</svg>`},
{cap: 'What an SEO audit report looks like (a simplified SEOptimer-style screen)', svg: `<svg viewBox="0 0 680 320" role="img" aria-label="An SEO audit tool screen with a website address box, an overall grade circle and bars for on-page SEO, links, usability, performance, social and security">
<rect x="20" y="20" width="640" height="285" rx="10" class="bx"/>
<rect x="40" y="36" width="440" height="36" rx="8" class="bx"/><text x="52" y="59" class="sm">https://www.example.com</text>
<rect x="490" y="36" width="150" height="36" rx="8" class="c1"/><text x="565" y="59" text-anchor="middle" class="w b">Audit</text>
<circle cx="110" cy="175" r="55" class="hl"/><text x="110" y="178" text-anchor="middle" class="lg">Grade</text><text x="110" y="200" text-anchor="middle" class="sm">overall</text>
<text x="210" y="105" class="sm">On-page SEO</text><rect x="400" y="94" width="220" height="14" rx="7" class="bx"/><rect x="400" y="94" width="170" height="14" rx="7" class="c1"/>
<text x="210" y="135" class="sm">Links</text><rect x="400" y="124" width="220" height="14" rx="7" class="bx"/><rect x="400" y="124" width="120" height="14" rx="7" class="c1"/>
<text x="210" y="165" class="sm">Usability</text><rect x="400" y="154" width="220" height="14" rx="7" class="bx"/><rect x="400" y="154" width="190" height="14" rx="7" class="c1"/>
<text x="210" y="195" class="sm">Performance</text><rect x="400" y="184" width="220" height="14" rx="7" class="bx"/><rect x="400" y="184" width="100" height="14" rx="7" class="c1"/>
<text x="210" y="225" class="sm">Social</text><rect x="400" y="214" width="220" height="14" rx="7" class="bx"/><rect x="400" y="214" width="140" height="14" rx="7" class="c1"/>
<text x="210" y="255" class="sm">Security (SSL, HTTPS)</text><rect x="400" y="244" width="220" height="14" rx="7" class="bx"/><rect x="400" y="244" width="160" height="14" rx="7" class="c1"/>
<text x="340" y="290" text-anchor="middle" class="sm">Below this: a list of recommendations to fix (bars here are only an illustration)</text>
</svg>`},
{cap: 'Ways to optimise a website, grouped', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="Three groups: on-page items like title, meta description, headings, alt, keywords and tag order; off-page items like backlinks, social bookmarking, SMO and directories; technical items like speed, mobile friendly, robots.txt and HTTPS">
<rect x="20" y="20" width="200" height="40" rx="10" class="c2"/><text x="120" y="46" text-anchor="middle" class="w b">On-page</text>
<rect x="240" y="20" width="200" height="40" rx="10" class="c2"/><text x="340" y="46" text-anchor="middle" class="w b">Off-page</text>
<rect x="460" y="20" width="200" height="40" rx="10" class="c2"/><text x="560" y="46" text-anchor="middle" class="w b">Other factors</text>
<rect x="20" y="70" width="200" height="215" rx="10" class="bx"/><rect x="240" y="70" width="200" height="215" rx="10" class="bx"/><rect x="460" y="70" width="200" height="215" rx="10" class="bx"/>
<text x="36" y="100" class="sm">title up to 60 chars</text><text x="36" y="132" class="sm">description 70-160</text><text x="36" y="164" class="sm">h1 to h6 headings</text><text x="36" y="196" class="sm">alt on every image</text><text x="36" y="228" class="sm">good keywords</text><text x="36" y="260" class="sm">tags in proper order</text>
<text x="256" y="100" class="sm">backlinks</text><text x="256" y="132" class="sm">social bookmarking</text><text x="256" y="164" class="sm">SMO: Facebook, blogs</text><text x="256" y="196" class="sm">open directories</text><text x="256" y="228" class="sm">link exchange</text>
<text x="476" y="100" class="sm">speed of the website</text><text x="476" y="132" class="sm">mobile friendly</text><text x="476" y="164" class="sm">robots.txt</text><text x="476" y="196" class="sm">SSL / HTTPS</text><text x="476" y="228" class="sm">SEO audit to check</text>
</svg>`}
],
scen: [
{t: 'Too-long title', q: `A college's home page title is "Welcome to the Official Website of Shri Ganesh Junior College of Arts, Commerce and Science, Kolhapur". What is the problem and the fix?`, a: `It is much longer than <b>60 characters</b>, so the search result will cut it off. Shorten it, with the key words first: "Shri Ganesh Junior College, Kolhapur | Admissions" (under 60 characters).`},
{t: 'Image does not load', q: `On slow mobile data, the photos on a hotel website do not load and visitors see empty boxes. How does SEO advice help here?`, a: `Add an <b>alt</b> attribute: <code>&lt;img src="room.jpg" alt="Deluxe room with sea view" /&gt;</code>. alt gives information about the image even if it does not download, and search engines also read it (image optimisation).`},
{t: 'Hide the admin page', q: `A shop owner does not want the /admin/ pages of his website to appear in Google. What file?`, a: `<b>robots.txt</b> in the main folder:<pre class="code"><code>User-agent: *
Disallow: /admin/</code></pre>It tells search engines which pages to exclude from indexing.`},
{t: 'Getting a vote of confidence', q: `A small bakery in Nashik wants other websites to point to it. A food blogger writes a review with a link to the bakery's site. What is this link called and why does it help?`, a: `A <b>backlink</b>. Backlinks are a "vote of confidence" from one site to another; they tell search engines that others are interested in your content, which helps ranking (off-page SEO).`},
{t: 'Web SOP 8: SEO audit', q: `Your practical asks you to audit a website and write four suggestions. What do you do?`, a: `Open <b>seoptimer.com</b> (or Seomator), type the website address and run the audit. Read the report sections (SEO, links, usability, performance, social, security) and write four recommendations, e.g. shorten the title to 60 characters, add a meta description of 70 to 160 characters, add alt text to images, enable HTTPS. Then write why SEO matters: higher ranking and more visitors.`},
{t: 'Fix the tag order', q: `What is wrong here and how is it corrected?<pre class="code"><code>&lt;p&gt;&lt;b&gt;Social media &lt;i&gt;plays a role&lt;/b&gt;&lt;/i&gt;&lt;/p&gt;</code></pre>`, a: `Tags are closed in the wrong order. The most recently opened tag must close first: <code>&lt;p&gt;&lt;b&gt;Social media &lt;i&gt;plays a role&lt;/i&gt;&lt;/b&gt;&lt;/p&gt;</code>. Proper tag order is part of page structure optimisation.`}
],
mist: [
`Writing "title up to 160 characters" → title is up to <b>60</b>; meta description is <b>70 to 160</b>.`,
`Thinking robots.txt improves ranking → it only tells search engines which pages to exclude.`,
`Saying backlinks are links from your page to others → backlinks are links on <b>other</b> sites that point to <b>your</b> site.`,
`Choosing "Desktop friendly" or "No backlinks" as ranking factors → the correct factors are <b>speed of the website</b> and <b>creating robots.txt</b> (Q2.2).`,
`Leaving alt empty on important images → write a short, meaningful description.`
],
qa: [
{q: 'Explain in short SEO keyword search. (Q3.5)', a: `SEO keywords are important words and phrases related to the website's content. The list must be chosen carefully to optimise the search. Keyword research and analysis is an important part of SEO and Search Engine Marketing. For SEM one can pay for certain keywords. Online keyword planner tools (such as Google AdWords Keyword Planner) help shortlist keywords and compare the cost of keywords for paid search engine marketing.`},
{q: 'Explain any two page content optimisation points. (Q3.6)', a: `<ol><li><b>&lt;title&gt;</b>: the title is the first thing the user notices in the search result list; it should be up to 60 characters (spaces included).</li><li><b>Meta description</b>: should be used to boost on-page SEO; it should be between 70 and 160 characters (spaces included).</li></ol>(Others: proper heading tags h1 to h6; images with alt; start with &lt;!doctype html&gt;; proper tag order.)`},
{q: 'Explain how you could optimise images. (Q3.7)', a: `Images are optimised using the <b>alt</b> attribute of &lt;img&gt;. alt gives information about the image, so even if the image does not download, viewers understand it, and search engines can read it. Meta tags can also carry valid keywords related to the image. Example: <code>&lt;img src="statue.jpg" alt="Statue of liberty image" /&gt;</code>`},
{q: 'What is an SEO audit? What details does an SEOptimer report give?', a: `An SEO audit helps find what could be done to improve ranking on search engines so consumers can find the website more easily; it analyses the website's health. Free tools: SEOptimer, Seomator.<br>Report: overall ranking; recommendations; search engine optimization (title and meta description, header tags, keyword consistency, amount of content); usability; performance; social links; security (SSL enabled, HTTPS redirect, email privacy); links (backlinks, broken links, friendly links, on-page links); technology list.`},
{q: 'Write short notes on (a) Social Media Optimization (b) Backlinks (c) robots.txt.', a: `(a) <b>SMO</b> enhances the website's ranking using interactive communities like Facebook, Twitter, blogs and forums; links from them build familiarity and trust.<br>(b) <b>Backlinks</b> are links on one website that take the user to another site; they are a "vote of confidence" and show search engines that others are interested in your content.<br>(c) <b>robots.txt</b> is a file that tells search engines which pages you want to exclude from indexing.`},
{q: 'Match: 1) Image optimization 2) Links to Twitter, Facebook 3) Description about author 4) White hat strategy — with a) meta tag b) SEO technique c) alt attribute d) social media optimization', a: `1 → c (alt attribute), 2 → d (social media optimization), 3 → a (meta tag), 4 → b (SEO technique).`}
]
}
});
