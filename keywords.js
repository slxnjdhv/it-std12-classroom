/* Word meanings: every technical word of the day in one simple line.
   window.KEYS[day] = [[term, meaning], ...]  Keep each meaning under ~18 words. */
window.KEYS = window.KEYS || {};
Object.assign(window.KEYS, {
1: [
  ['tag', 'A word in angle brackets that tells the browser what to show, like <code>&lt;p&gt;</code> for a paragraph.'],
  ['element', 'A full tag with its content, from the opening tag to the closing tag.'],
  ['attribute', 'Extra information written inside the opening tag, like <code>type="email"</code>.'],
  ['form', 'The part of a page where the visitor types something and sends it.'],
  ['form control', 'One box, button or list in a form where the visitor gives an answer.'],
  ['input type', 'The word after <code>type=</code>. It decides what kind of box the browser draws.'],
  ['browser', 'The program that opens web pages: Chrome, Edge, Firefox.'],
  ['picker', 'A small window the browser opens for you to choose, like a calendar or a colour wheel.'],
  ['slider', 'A bar you drag left and right to choose a number. That is <code>type="range"</code>.'],
  ['submit', 'To send the filled form to the computer that stores the answers.'],
  ['id', 'A name given to one element only. No two elements may share the same id.'],
  ['class', 'A name that many elements can share, so one style rule can colour all of them.'],
  ['CSS', 'The language that decides how the page looks: colour, size, position.'],
  ['DOM', 'The browser’s inside picture of the page, which JavaScript uses to change things.']
],
2: [
  ['validation', 'Checking that what the visitor typed is correct and complete before the form is sent.'],
  ['attribute', 'A rule or setting written inside the opening tag, like <code>required</code>.'],
  ['required', 'The box must be filled. The browser refuses to send an empty one.'],
  ['placeholder', 'Faint grey hint text inside the box that disappears as soon as you type.'],
  ['pattern', 'A rule for the <i>shape</i> of the answer, such as exactly 10 digits.'],
  ['regular expression', 'The short code used to write that shape: <code>[0-9]{10}</code> means ten digits.'],
  ['min / max', 'The smallest and the largest number the box will accept.'],
  ['disabled', 'The box is greyed out. It cannot be used, and its value is not sent.'],
  ['readonly', 'The value can be seen and is sent, but the visitor cannot change it.'],
  ['autocomplete', 'Turns the browser’s suggestions of your old answers on or off.'],
  ['autofocus', 'The cursor jumps into this box by itself when the page opens.'],
  ['multiple', 'The visitor may give more than one value, such as several files.'],
  ['meta tag', 'A hidden note in the head of the page that describes the page.'],
  ['metadata', 'Data about data. Here: information about the page, not the page content itself.'],
  ['empty (singular) tag', 'A tag with no closing tag. All its information sits in its attributes.'],
  ['head', 'The top part of the page, between <code>&lt;head&gt;</code> and <code>&lt;/head&gt;</code>. Nothing here is shown on screen.'],
  ['charset', 'Says which character encoding the page uses.'],
  ['character encoding', 'The system that turns letters into numbers the computer stores. UTF-8 covers Indian languages.'],
  ['http-equiv', 'Makes the meta tag act like an instruction from the server, such as reload this page.'],
  ['cookie', 'A small piece of data the browser stores and sends back to the server next time.'],
  ['search engine', 'A website like Google that reads pages and shows them in its results.']
]
});
