/* Detailed notes for days 26-30 (Chapter 4 Emerging Technologies, Chapter 6 E-Commerce and E-Governance, full revision) */
window.NOTES = window.NOTES || {};
Object.assign(window.NOTES, {

/* ======================= DAY 26: IoT and cloud computing ======================= */
26: {
  notes: [
    { h: 'What is an "emerging technology"?', html: `<p>An <b>emerging technology</b> is a new technology that is growing fast and is starting to change how we live and work. Chapter 4 of the textbook covers <b>four</b> of them:</p>
<ol><li><b>IoT</b> (Internet of Things)</li><li><b>Cloud computing</b></li><li><b>AI</b> (Artificial Intelligence)</li><li><b>5G</b></li></ol>
<p>Today we study the first two. Day 27 covers AI and 5G.</p>
<div class="note"><b>Remember</b>The textbook chapter covers only these four technologies. Blockchain, quantum computing and similar topics are <b>not</b> in your syllabus, so do not write about them in the exam.</div>` },

    { h: 'IoT: the full textbook definition, word by word', html: `<p>The textbook says: IoT is the <b>network of physical devices, vehicles, home appliances and other items embedded with electronics, software, sensors, actuators and connectivity</b>. It enables these things to <b>connect, collect and exchange data</b>.</p>
<p>Let us understand each hard word:</p>
<div class="tbl"><table><tr><th>Word</th><th>Simple meaning</th><th>Example</th></tr>
<tr><td><b>Embedded</b></td><td>Fixed inside the object</td><td>A small chip inside a smart bulb</td></tr>
<tr><td><b>Sensor</b></td><td>A part that <b>senses</b> (measures) something around it</td><td>Light sensor, temperature sensor, smoke sensor</td></tr>
<tr><td><b>Actuator</b></td><td>A part that <b>does</b> a physical action</td><td>A motor that opens a gate, a switch that turns on a fan</td></tr>
<tr><td><b>Connectivity</b></td><td>The ability to join a network</td><td>Wi-Fi, mobile data, Bluetooth</td></tr></table></div>
<p>IoT extends the Internet <b>beyond normal devices</b> (desktops, laptops, smartphones, tablets) to "<b>dumb</b>" objects. A "dumb" object is one that was never connected to the Internet before, like a bulb, a door lock or a water tank. With IoT these objects can <b>communicate</b>, be <b>remotely monitored</b> (watched from far away) and <b>remotely controlled</b>.</p>
<p>The book also says IoT brings the physical world into computer-based systems. This gives <b>efficiency improvements</b>, <b>economic benefits</b> and <b>reduces human effort</b>.</p>` },

    { h: 'IoT: advantages, disadvantages and applications', html: `<p><b>Advantages (5)</b></p>
<ol><li><b>Efficient resource utilization</b>: when we know how each device works, we use resources (electricity, water) better and can monitor natural resources. <i>Example:</i> a smart water meter warns about a leak.</li>
<li><b>Minimize human effort</b>: devices talk to each other and do many tasks for us.</li>
<li><b>Time saving</b>: less human effort means time is saved. Time is the main thing automation saves.</li>
<li><b>Enhance data collection</b>: devices collect data about weather, sound, pollution and so on. This data helps us take decisions.</li>
<li><b>Improve security</b>: IoT security systems make a home or office safer.</li></ol>
<p><b>Disadvantages (2)</b></p>
<ol><li><b>Privacy</b>: even when the user is not doing anything, IoT devices collect a lot of <b>personal data in great detail</b> (when you sleep, when you leave home).</li>
<li><b>Complexity</b>: designing, developing, maintaining and running a big IoT system is quite complicated.</li></ol>
<p><b>Applications (5, from the book)</b></p>
<div class="tbl"><table><tr><th>Application</th><th>What it does</th></tr>
<tr><td>Smart lighting</td><td>Light is controlled on the basis of daylight</td></tr>
<tr><td>Smart thermostats</td><td>Users schedule, monitor and remotely control home temperature</td></tr>
<tr><td>Smart locks and garage-door openers</td><td>Doors and locks that open by password or facial recognition</td></tr>
<tr><td>Smart security cameras</td><td>Identify known and unknown persons and raise an alarm in case of a threat</td></tr>
<tr><td>Smart traffic signals</td><td>Adjust their timing for office-time and holiday traffic to keep cars moving</td></tr></table></div>
<p>The chapter summary adds: IoT can help solve social problems like <b>traffic</b>, <b>air pollution</b> and <b>water pollution</b>. A <b>smart home</b> and a <b>smart city</b> are both applications of IoT.</p>` },

    { h: 'Cloud computing: meaning', html: `<p>The textbook definition: cloud computing is <b>a model for enabling convenient, on-demand network access to a shared pool of computing resources</b> like network, servers, storage, applications and services.</p>
<ul><li><b>On-demand</b>: you get it when you ask for it, and you pay for what you use. Like an Ola/Uber cab instead of buying a car.</li>
<li><b>Network access</b>: you use it through the Internet.</li>
<li><b>Shared pool</b>: one big set of computers in a data centre is shared by many customers.</li></ul>
<p>In simple words: <b>cloud computing means storing and using data and programs over the Internet instead of on your own computer's hard disk</b> (textbook Q3(2), answer True). Google Drive, Gmail and DigiLocker all use the cloud.</p>
<p><b>Benefits of cloud computing (3)</b></p>
<ol><li><b>Cost saving</b>: cheaper than setting up your own full IT infrastructure.</li>
<li><b>Reliable</b>: more reliable than in-house (own office) IT infrastructure.</li>
<li><b>Mobility</b>: you can use your data anytime, anywhere.</li></ol>` },

    { h: 'Service models: IaaS, PaaS and SaaS in full', html: `<p>There are <b>three primary service models</b>. They differ in <b>how much the provider manages for you</b>.</p>
<p><b>1. IaaS: Infrastructure as a Service</b>. Gives access to storage, networking, servers and other computing resources via the cloud. The user still manages their own applications, data and middleware (the software that sits between the OS and your app). It gives a high degree of control and flexibility.</p>
<ul><li>Users pay on demand instead of buying hardware.</li><li>Infrastructure is scalable (can grow or shrink) depending on processing and storage needs.</li><li>Enterprises save the cost of buying and maintaining their own hardware.</li><li><b>Examples:</b> Amazon Web Services (AWS) EC2, Microsoft Azure VM, Google Compute Engine (GCE).</li></ul>
<p><b>2. PaaS: Platform as a Service</b>. Gives a ready cloud environment to develop, manage and deliver applications, with a suite of prebuilt tools to develop, customise and test them.</p>
<ul><li>Tools to test, develop and host apps in the <b>same environment</b>.</li><li>Organisations focus on development without worrying about the underlying infrastructure.</li><li>Providers manage security, operating systems, server software and backups.</li><li>Helps collaborative work even when teams work remotely.</li><li><b>Examples</b> (book says "find it yourself"): Google App Engine, Heroku, AWS Elastic Beanstalk.</li></ul>
<p><b>3. SaaS: Software as a Service</b>. The provider delivers ready software through the Internet. Users install nothing. The application lives on a remote cloud and is used through the web or an API.</p>
<ul><li>Given by <b>subscription</b> (monthly or yearly plan).</li><li>Users do not install or upgrade anything; the provider does it.</li><li>Data is safe in the cloud: if your laptop breaks, data is not lost.</li><li>Can be scaled to the need.</li><li>Works on almost any Internet device, from anywhere.</li><li><b>Examples:</b> Google G Suite, GitHub, SAP, Slack, Dropbox.</li></ul>
<div class="note exam"><b>Exam point</b>Textbook match: Amazon web server → cloud computing; PaaS → Platform as a Service; SaaS → Software as a Service; Smart city → IoT. Fill in: "Amazon is the <b>cloud</b> service provider."</div>` },

    { h: 'Types (deployment) of cloud: public, private, hybrid', html: `<div class="tbl"><table><tr><th></th><th>Public cloud</th><th>Private cloud</th><th>Hybrid cloud</th></tr>
<tr><td><b>Who uses it</b></td><td>Shared by many users over the Internet</td><td>Only selected users (one organisation)</td><td>Mix of public and private</td></tr>
<tr><td><b>Where managed</b></td><td>Off-site, by the provider</td><td>Through the Internet or a private network, behind a <b>firewall</b></td><td>The two parts talk over an <b>encrypted</b> connection</td></tr>
<tr><td><b>Best point</b></td><td>Most efficient and cheapest</td><td>Best security and privacy</td><td>Most flexible; data and apps can move between them</td></tr>
<tr><td><b>Example</b></td><td>Amazon AWS, Microsoft Azure, Google Cloud Platform</td><td>A bank's own cloud</td><td>A railway keeps passenger data private but runs its website on a public cloud</td></tr></table></div>
<p>A <b>firewall</b> is a security wall (hardware or software) that blocks unwanted traffic from outside.</p>
<div class="note"><b>Do not mix up</b><b>Models</b> = IaaS, PaaS, SaaS (what service you get). <b>Types</b> = public, private, hybrid (who shares it).</div>` }
  ],
  figs: [
    { cap: 'How an IoT device works: it senses, sends data, a program decides, and an actuator acts. You can watch and control it from your phone.', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="IoT flow: sensor to internet to cloud app to actuator, with a phone that monitors and controls the cloud app"><defs><marker id="a26f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<text x="340" y="32" text-anchor="middle" class="lg">How an IoT thing works</text>
<rect x="20" y="60" width="140" height="70" rx="10" class="c4"/><text x="90" y="90" text-anchor="middle" class="b w">1. Sensor</text><text x="90" y="113" text-anchor="middle" class="sm w">senses daylight</text>
<rect x="190" y="60" width="140" height="70" rx="10" class="bx"/><text x="260" y="90" text-anchor="middle" class="b">2. Internet</text><text x="260" y="113" text-anchor="middle" class="sm">sends the data</text>
<rect x="360" y="60" width="140" height="70" rx="10" class="hl"/><text x="430" y="90" text-anchor="middle" class="b">3. Cloud / App</text><text x="430" y="113" text-anchor="middle" class="sm">decides</text>
<rect x="530" y="60" width="140" height="70" rx="10" class="c4"/><text x="600" y="90" text-anchor="middle" class="b w">4. Actuator</text><text x="600" y="113" text-anchor="middle" class="sm w">turns lamp on</text>
<line x1="160" y1="95" x2="188" y2="95" class="ln" marker-end="url(#a26f1)"/><line x1="330" y1="95" x2="358" y2="95" class="ln" marker-end="url(#a26f1)"/><line x1="500" y1="95" x2="528" y2="95" class="ln" marker-end="url(#a26f1)"/>
<rect x="360" y="190" width="140" height="60" rx="10" class="bx"/><text x="430" y="216" text-anchor="middle" class="b">Your phone</text><text x="430" y="237" text-anchor="middle" class="sm">monitor + control</text>
<line x1="430" y1="188" x2="430" y2="132" class="dash" marker-end="url(#a26f1)" marker-start="url(#a26f1)"/>
<text x="180" y="215" text-anchor="middle" class="sm">Example: a smart street light</text><text x="180" y="237" text-anchor="middle" class="sm">switches on when it gets dark</text>
<text x="340" y="285" text-anchor="middle" class="sm">Sensor = senses.  Actuator = acts.  Connectivity = joins the network.</text></svg>` },
    { cap: 'Who manages what in each cloud service model. Gold = the provider manages it; white = you manage it. The further right, the less work for you.', svg: `<svg viewBox="0 0 700 380" role="img" aria-label="Table diagram showing that in IaaS you manage application, data, middleware and operating system; in PaaS you manage only application and data; in SaaS the provider manages everything">
<rect x="210" y="30" width="150" height="50" rx="10" class="c4"/><text x="285" y="52" text-anchor="middle" class="b w">IaaS</text><text x="285" y="71" text-anchor="middle" class="sm w">e.g. AWS EC2</text>
<rect x="370" y="30" width="150" height="50" rx="10" class="c4"/><text x="445" y="52" text-anchor="middle" class="b w">PaaS</text><text x="445" y="71" text-anchor="middle" class="sm w">e.g. App Engine</text>
<rect x="530" y="30" width="150" height="50" rx="10" class="c4"/><text x="605" y="52" text-anchor="middle" class="b w">SaaS</text><text x="605" y="71" text-anchor="middle" class="sm w">e.g. Dropbox</text>
<text x="20" y="117" class="b">Application</text><text x="20" y="167" class="b">Data</text><text x="20" y="217" class="b">Middleware</text><text x="20" y="267" class="b">Operating system</text><text x="20" y="317" class="b">Servers, storage</text>
<rect x="210" y="90" width="150" height="44" rx="10" class="bx"/><text x="285" y="117" text-anchor="middle">You</text>
<rect x="210" y="140" width="150" height="44" rx="10" class="bx"/><text x="285" y="167" text-anchor="middle">You</text>
<rect x="210" y="190" width="150" height="44" rx="10" class="bx"/><text x="285" y="217" text-anchor="middle">You</text>
<rect x="210" y="240" width="150" height="44" rx="10" class="bx"/><text x="285" y="267" text-anchor="middle">You</text>
<rect x="210" y="290" width="150" height="44" rx="10" class="c4"/><text x="285" y="317" text-anchor="middle" class="w">Provider</text>
<rect x="370" y="90" width="150" height="44" rx="10" class="bx"/><text x="445" y="117" text-anchor="middle">You</text>
<rect x="370" y="140" width="150" height="44" rx="10" class="bx"/><text x="445" y="167" text-anchor="middle">You</text>
<rect x="370" y="190" width="150" height="44" rx="10" class="c4"/><text x="445" y="217" text-anchor="middle" class="w">Provider</text>
<rect x="370" y="240" width="150" height="44" rx="10" class="c4"/><text x="445" y="267" text-anchor="middle" class="w">Provider</text>
<rect x="370" y="290" width="150" height="44" rx="10" class="c4"/><text x="445" y="317" text-anchor="middle" class="w">Provider</text>
<rect x="530" y="90" width="150" height="44" rx="10" class="c4"/><text x="605" y="117" text-anchor="middle" class="w">Provider</text>
<rect x="530" y="140" width="150" height="44" rx="10" class="c4"/><text x="605" y="167" text-anchor="middle" class="w">Provider</text>
<rect x="530" y="190" width="150" height="44" rx="10" class="c4"/><text x="605" y="217" text-anchor="middle" class="w">Provider</text>
<rect x="530" y="240" width="150" height="44" rx="10" class="c4"/><text x="605" y="267" text-anchor="middle" class="w">Provider</text>
<rect x="530" y="290" width="150" height="44" rx="10" class="c4"/><text x="605" y="317" text-anchor="middle" class="w">Provider</text>
<text x="350" y="365" text-anchor="middle" class="sm">IaaS = rent the kitchen.  PaaS = ready pizza base.  SaaS = pizza delivered.</text></svg>` },
    { cap: 'The three types (deployment) of cloud computing.', svg: `<svg viewBox="0 0 690 290" role="img" aria-label="Three boxes: public cloud shared by many users, private cloud behind a firewall for selected users, hybrid cloud joining public and private with an encrypted link">
<rect x="15" y="20" width="210" height="250" rx="10" class="bx"/><text x="120" y="50" text-anchor="middle" class="lg">Public cloud</text>
<text x="120" y="80" text-anchor="middle" class="sm">Shared by many users</text><text x="120" y="102" text-anchor="middle" class="sm">Cheapest, most efficient</text><text x="120" y="124" text-anchor="middle" class="sm">AWS, Azure, Google Cloud</text>
<circle cx="55" cy="200" r="16" class="hl"/><circle cx="95" cy="200" r="16" class="hl"/><circle cx="135" cy="200" r="16" class="hl"/><circle cx="175" cy="200" r="16" class="hl"/>
<text x="120" y="250" text-anchor="middle" class="sm">anyone can sign up</text>
<rect x="240" y="20" width="210" height="250" rx="10" class="bx"/><text x="345" y="50" text-anchor="middle" class="lg">Private cloud</text>
<text x="345" y="80" text-anchor="middle" class="sm">Selected users only</text><text x="345" y="102" text-anchor="middle" class="sm">Behind a firewall</text><text x="345" y="124" text-anchor="middle" class="sm">Best security, privacy</text>
<rect x="335" y="160" width="20" height="80" rx="4" class="mg"/><text x="345" y="155" text-anchor="middle" class="sm">firewall</text>
<circle cx="390" cy="200" r="16" class="hl"/><circle cx="420" cy="200" r="16" class="hl"/><circle cx="290" cy="200" r="16" class="bad"/>
<text x="345" y="258" text-anchor="middle" class="sm">outsider blocked</text>
<rect x="465" y="20" width="210" height="250" rx="10" class="bx"/><text x="570" y="50" text-anchor="middle" class="lg">Hybrid cloud</text>
<text x="570" y="80" text-anchor="middle" class="sm">Public + private</text><text x="570" y="102" text-anchor="middle" class="sm">Encrypted connection</text><text x="570" y="124" text-anchor="middle" class="sm">Most flexible</text>
<rect x="485" y="175" width="70" height="50" rx="10" class="c4"/><text x="520" y="205" text-anchor="middle" class="sm w">public</text>
<rect x="585" y="175" width="70" height="50" rx="10" class="hl"/><text x="620" y="205" text-anchor="middle" class="sm">private</text>
<line x1="555" y1="200" x2="585" y2="200" class="dash"/><text x="570" y="250" text-anchor="middle" class="sm">data can move</text></svg>` }
  ],
  scen: [
    { t: 'Smart street lights in Pune', q: 'Pune Municipal Corporation wants street lights that switch on by themselves when it becomes dark and send an alert when a bulb fails. Which technology is this, and which parts are needed?', a: `This is <b>IoT</b> (the "smart lighting" application). Each pole needs a <b>light sensor</b> (senses daylight), <b>connectivity</b> (to send data over the Internet) and an <b>actuator</b> (the switch that turns the lamp on). The corporation can <b>remotely monitor</b> every pole from one office. Benefits: efficient resource utilization (no electricity wasted in daytime) and less human effort (no one walks around switching lights).` },
    { t: 'Startup with no servers', q: 'Ravi starts a small app company in Nashik. He does not want to buy expensive server machines, but he wants full control to install his own operating system and software. Which cloud service model should he choose?', a: `<b>IaaS</b>. He rents servers, storage and networking (for example AWS EC2 or Google Compute Engine) and pays <b>on demand</b>. He still manages his own apps, data and middleware, which gives him the control he wants. He saves the cost of buying and maintaining hardware.` },
    { t: 'College students building a project', q: 'A team of four engineering students live in different cities. They want to write, test and host a web app together without worrying about the OS, server software or backups. Which model?', a: `<b>PaaS</b>. It gives tools to develop, test and host apps <b>in the same environment</b>. The provider manages security, OS, server software and backups. PaaS also helps <b>collaborative work even when teams work remotely</b>, which fits a team spread across cities.` },
    { t: 'School office files', q: 'A school clerk keeps all files on one office computer. The hard disk crashes and everything is lost. What should the school use, and why?', a: `<b>SaaS</b> such as Google G Suite (Google Docs/Drive) or Dropbox. The data stays in the cloud, so <b>equipment failure does not result in loss of data</b>. Nothing has to be installed, the provider handles upgrades, and the clerk can open files from any device (<b>mobility</b>).` },
    { t: 'Which cloud for a bank?', q: 'A cooperative bank must keep customer account data very safe, but wants its public website to handle heavy traffic on result day. Which cloud type?', a: `<b>Hybrid cloud</b>. Account data goes in a <b>private cloud</b> behind a firewall (security and privacy). The public website can run on a <b>public cloud</b> (cheap and efficient). The two talk over an <b>encrypted connection</b>. If the bank only cared about security, a private cloud would be the answer.` }
  ],
  mist: [
    'Writing "Amazon is an IoT company" or "AWS is SaaS" → In the book, Amazon Web Services is a <b>cloud</b> provider, and AWS EC2 is an <b>IaaS</b> example.',
    'Mixing up models and types → <b>Models</b> are IaaS, PaaS, SaaS. <b>Types</b> are public, private, hybrid.',
    'Saying a sensor "does the action" → A <b>sensor senses</b> (measures). An <b>actuator acts</b> (moves, switches).',
    'Giving "security" as a disadvantage of IoT → The book lists improved security as an <b>advantage</b>. The two disadvantages are <b>privacy</b> and <b>complexity</b>.',
    'Writing that a private cloud is "offline" → A private cloud still works through the Internet or a private network, but only for <b>selected users</b>, behind a firewall.'
  ],
  qa: [
    { q: 'Give some applications of IoT. (Textbook Q4.1)', a: `IoT is the network of physical devices with sensors, software and connectivity that collect and exchange data. Applications:<ol><li><b>Smart lighting</b>: light controlled on the basis of daylight.</li><li><b>Smart thermostats</b>: schedule, monitor and remotely control home temperature.</li><li><b>Smart locks and garage-door openers</b>: open by password or facial recognition.</li><li><b>Smart security cameras</b>: identify known and unknown persons and raise an alarm.</li><li><b>Smart traffic signals</b>: adjust timing for commute and holiday traffic.</li></ol>IoT also helps solve problems like traffic, air pollution and water pollution.` },
    { q: 'Explain in detail about cloud computing. (Textbook Q4.2)', a: `<b>Cloud computing</b> is a model for enabling convenient, on-demand network access to a shared pool of computing resources like network, servers, storage, applications and services. Users store and access data and programs over the Internet instead of their own computer.<br><b>Service models:</b> IaaS, PaaS, SaaS. <b>Types:</b> public, private, hybrid.<br><b>Benefits:</b> (1) Cost saving: cheaper than building full IT infrastructure. (2) Reliable: more reliable than in-house IT. (3) Mobility: data available anytime, anywhere.<br>Examples: Amazon AWS, Microsoft Azure, Google Cloud Platform.` },
    { q: 'Explain the models of cloud computing. (Textbook Q4.3)', a: `<div class="tbl"><table><tr><th>Model</th><th>Meaning and key features</th><th>Examples</th></tr><tr><td>IaaS</td><td>Storage, networking, servers on demand; scalable; user manages apps, data, middleware; saves hardware cost</td><td>AWS EC2, Azure VM, Google Compute Engine</td></tr><tr><td>PaaS</td><td>Ready platform and tools to develop, test and host apps in one environment; provider manages OS, security, backups; supports remote teamwork</td><td>Google App Engine</td></tr><tr><td>SaaS</td><td>Ready software over the Internet by subscription; no install or upgrade; data safe in cloud; usable from any device</td><td>G Suite, GitHub, SAP, Slack, Dropbox</td></tr></table></div>` },
    { q: 'State the advantages and disadvantages of IoT.', a: `<b>Advantages:</b> (1) efficient resource utilization, (2) minimizes human effort, (3) saves time, (4) enhances data collection (weather, sound, pollution), (5) improves security of home and office.<br><b>Disadvantages:</b> (1) <b>Privacy</b>: IoT collects detailed personal data even without the user's active participation. (2) <b>Complexity</b>: designing, developing and maintaining a large IoT system is complicated.` },
    { q: 'Differentiate between public, private and hybrid cloud.', a: `<div class="tbl"><table><tr><th>Public</th><th>Private</th><th>Hybrid</th></tr><tr><td>Services managed off-site and shared by many users</td><td>Services only for selected users, not the general public</td><td>Combines public and private elements</td></tr><tr><td>Most efficient and inexpensive</td><td>Data protected behind a firewall; enhanced security and privacy</td><td>Parts communicate over an encrypted connection; greatest flexibility</td></tr><tr><td>AWS, Azure, Google Cloud Platform</td><td>An organisation's own cloud</td><td>Data and apps can move between both</td></tr></table></div>` },
    { q: 'Fill in the blanks: (1) IoT is referred as ____. (2) Smart Home is the application of ____ technology. (3) Amazon is the ____ service provider.', a: `(1) <b>Internet of Things</b> (2) <b>IoT</b> (3) <b>cloud</b> (cloud computing).` }
  ]
},

/* ======================= DAY 27: AI and 5G ======================= */
27: {
  notes: [
    { h: 'Artificial Intelligence: meaning', html: `<p>The textbook definition: <b>Artificial intelligence (AI) is an area of computer science that emphasizes the creation of intelligent machines that work and react like humans.</b></p>
<p>"Artificial" means man-made. "Intelligence" means the power to think, learn and decide. So AI = a man-made brain inside a computer.</p>
<p><b>AI vs robotics:</b> AI is <b>different from robotics but related to it</b>. In robotics, machines sense their environment, do calculations and do <b>physical tasks</b>, either by themselves or under human direction. A robot is the "body"; AI can be the "brain" inside it. Siri has AI but no body. A simple factory arm that repeats one movement is a robot with almost no AI.</p>` },

    { h: 'The six subfields of AI', html: `<div class="tbl"><table><tr><th>Subfield</th><th>Textbook meaning (simplified)</th><th>Everyday example</th></tr>
<tr><td><b>Machine learning</b></td><td>Automatically builds analytical models to find hidden insights in data, without being programmed to look for something particular</td><td>YouTube learns which videos you like</td></tr>
<tr><td><b>Neural networks</b></td><td>Imitate the brain's interconnected neurons; pass information between units to find connections and meaning in data</td><td>Reading handwritten PIN codes on letters</td></tr>
<tr><td><b>Deep learning</b></td><td>Uses really big neural networks and a lot of computing power to find complex patterns</td><td>Image and speech recognition</td></tr>
<tr><td><b>Cognitive computing</b></td><td>Creates a natural, human-like interaction, including understanding speech and responding</td><td>Talking to a voice assistant like a person</td></tr>
<tr><td><b>Computer vision</b></td><td>Uses pattern recognition and deep learning to understand pictures and videos, and to make sense of real-time images</td><td>Face unlock, number-plate cameras on the Mumbai-Pune Expressway</td></tr>
<tr><td><b>Natural language processing (NLP)</b></td><td>Analyses and understands human language and responds to it</td><td>Google Translate (Marathi to English), chatbots</td></tr></table></div>
<p>Note the family link: <b>deep learning</b> is built from <b>neural networks</b>, which are a method of <b>machine learning</b>.</p>` },

    { h: 'Advantages and disadvantages of AI', html: `<p><b>Advantages (4)</b></p>
<ol><li><b>Reduction in human error</b>: a computer properly programmed with AI gives very high accuracy, while humans can always make mistakes. (The book says "100% accuracy". Write the book's point in the exam, but know that in real life AI can also make mistakes if its data or program is wrong.)</li>
<li><b>Digital assistance</b>: organisations use digital assistants to talk to users, which saves human resources. Example: a <b>chatbot</b> on a bank or railway website.</li>
<li><b>Faster decisions</b>: with AI and other technologies, machines decide and act faster than humans.</li>
<li><b>Daily applications</b>: Apple's Siri, Windows Cortana, Google's "OK Google" help us search a location, take a selfie, make a call, reply to a mail and more.</li></ol>
<p><b>Disadvantages (2)</b></p>
<ol><li><b>High cost of creation</b>: AI machines are very complex and costly, so the overall set-up cost is high.</li>
<li><b>Unemployment</b>: AI and robots replace many repetitive tasks, which reduces human work and causes employment problems.</li></ol>` },

    { h: '5G: concept', html: `<p><b>5G is the fifth generation of cellular network technology</b> (the "G" means generation). It is the next generation of wireless communication.</p>
<ul><li>It gives Internet speeds <b>multiple times faster than 4G LTE</b>. LTE stands for <b>Long Term Evolution</b>, the name of the 4G standard.</li>
<li>5G may use many <b>spectrum bands</b> (ranges of radio frequencies), including <b>millimeter wave (mmWave)</b>.</li>
<li><b>mmWave</b> carries very large amounts of data, but only over a <b>short distance</b>.</li>
<li><b>Drawback</b> of these high frequencies: they are easily blocked by <b>walls of buildings, trees and other foliage (leaves), and even changes in the weather</b>.</li>
<li>5G networks are <b>digital cellular networks</b>: the service area is divided into small geographical areas called <b>cells</b>. Each cell has its own small antenna.</li>
<li>5G can support <b>up to a million devices per square kilometre</b>, far more than 4G. This is why 5G suits IoT.</li></ul>
<div class="note"><b>Why many small cells?</b>Because mmWave travels only a short distance and is easily blocked, one tall tower cannot cover a big area. So the area is split into many small cells, each with its own antenna.</div>` },

    { h: '5G features and applications', html: `<p><b>Features of 5G (textbook Fig. 4.2)</b></p>
<ul><li>Ultra HD videos</li><li>High-speed data transfer</li><li>Reduced website load time</li><li>Reduced app load time</li><li>IoT-based applications</li><li>Multiple times faster than 4G</li></ul>
<p><b>Applications (3, from the book)</b></p>
<ol><li><b>Online 5G games</b>: no lag, many players in real time.</li>
<li><b>Automated vehicles</b>: self-driving cars must send and receive data instantly to avoid accidents.</li>
<li><b>Virtual classrooms</b>: smooth live HD video lessons, even for students in villages once 5G reaches there.</li></ol>
<p>The chapter summary calls 5G "<b>the fastest method of data transfer</b>".</p>` },

    { h: 'Putting it together: technologies in a smart city', html: `<p>The textbook asks you to "find out various technologies used in smart cities". A smart city uses all four technologies of this chapter together:</p>
<div class="tbl"><table><tr><th>Technology</th><th>Job in a smart city</th></tr>
<tr><td>IoT</td><td>Sensors in traffic signals, street lights, water pipes, dustbins and pollution monitors</td></tr>
<tr><td>Cloud computing</td><td>Stores and processes the huge data from all sensors</td></tr>
<tr><td>AI</td><td>Studies the data and decides: change signal timing, find faces on CCTV, predict water demand</td></tr>
<tr><td>5G</td><td>Connects up to a million devices per km² with very fast data transfer</td></tr></table></div>
<div class="note exam"><b>Exam point</b>Chapter 4 asks only for these four: IoT, cloud computing, AI and 5G. Long answers to expect: "Give brief idea about AI" (Q4.4) and "Explain the concept of 5G" (Q4.5).</div>` },
    { h: 'Chapter 4 summary (textbook p. 58)', html: `<p>The textbook ends Chapter 4 with these summary points. Learn them as one-line answers:</p>
<ul>
<li><b>IoT</b> stands for <b>Internet of Things</b>.</li>
<li>With the help of applications based on IoT, many <b>social and critical problems</b> can be solved, for example <b>traffic problems, air pollution and water pollution</b>.</li>
<li><b>AI</b> stands for <b>Artificial Intelligence</b>.</li>
<li>With the help of AI we can approach <b>higher accuracy and privacy</b>.</li>
<li><b>5G</b> is the <b>fastest method of data transfer</b>.</li>
</ul>
<p><b>Higher accuracy</b> links to the advantage "reduction in human error": a properly programmed AI machine makes fewer mistakes than a tired person. <b>Privacy</b> here means AI can help protect data, for example face unlock on a phone lets only the owner open it.</p>
<div class="note"><b>Do not mix up</b>In the summary, privacy is something AI helps with. In the IoT topic, privacy is a <b>disadvantage of IoT</b> (IoT devices collect a lot of personal data). Write each point in its own topic.</div>` }
  ],
  figs: [
    { cap: 'The AI family. Machine learning contains neural networks, and deep learning is built from very big neural networks. Computer vision, NLP and cognitive computing are other subfields.', svg: `<svg viewBox="0 0 700 360" role="img" aria-label="Nested boxes: AI contains machine learning, which contains neural networks, which contains deep learning; beside them are computer vision, natural language processing and cognitive computing">
<rect x="10" y="10" width="680" height="340" rx="10" class="hl"/><text x="350" y="40" text-anchor="middle" class="lg">Artificial Intelligence</text>
<rect x="30" y="60" width="330" height="275" rx="10" class="bx"/><text x="195" y="88" text-anchor="middle" class="b">Machine learning</text><text x="195" y="108" text-anchor="middle" class="sm">learns from data</text>
<rect x="55" y="122" width="280" height="198" rx="10" class="bx"/><text x="195" y="148" text-anchor="middle" class="b">Neural networks</text><text x="195" y="168" text-anchor="middle" class="sm">copy the brain's neurons</text>
<rect x="85" y="185" width="220" height="115" rx="10" class="c4"/><text x="195" y="220" text-anchor="middle" class="b w">Deep learning</text><text x="195" y="245" text-anchor="middle" class="sm w">very big networks</text><text x="195" y="267" text-anchor="middle" class="sm w">image and speech</text>
<rect x="390" y="60" width="280" height="80" rx="10" class="bx"/><text x="530" y="93" text-anchor="middle" class="b">Computer vision</text><text x="530" y="118" text-anchor="middle" class="sm">sees pictures: face unlock</text>
<rect x="390" y="157" width="280" height="80" rx="10" class="bx"/><text x="530" y="190" text-anchor="middle" class="b">NLP</text><text x="530" y="215" text-anchor="middle" class="sm">understands language: Siri</text>
<rect x="390" y="255" width="280" height="80" rx="10" class="bx"/><text x="530" y="288" text-anchor="middle" class="b">Cognitive computing</text><text x="530" y="313" text-anchor="middle" class="sm">natural, human-like talk</text></svg>` },
    { cap: 'Features of 5G (based on textbook Fig. 4.2).', svg: `<svg viewBox="0 0 680 330" role="img" aria-label="5G in the centre connected to six features: ultra HD videos, high-speed data transfer, reduced website load time, reduced app load time, IoT based applications, many times faster than 4G">
<line x1="340" y1="165" x2="240" y2="63" class="ln"/><line x1="340" y1="165" x2="440" y2="63" class="ln"/><line x1="340" y1="165" x2="220" y2="165" class="ln"/><line x1="340" y1="165" x2="460" y2="165" class="ln"/><line x1="340" y1="165" x2="240" y2="267" class="ln"/><line x1="340" y1="165" x2="440" y2="267" class="ln"/>
<circle cx="340" cy="165" r="55" class="c4"/><text x="340" y="174" text-anchor="middle" class="lg w">5G</text>
<rect x="40" y="40" width="200" height="46" rx="10" class="bx"/><text x="140" y="68" text-anchor="middle" class="sm">Ultra HD videos</text>
<rect x="440" y="40" width="200" height="46" rx="10" class="bx"/><text x="540" y="68" text-anchor="middle" class="sm">High-speed data transfer</text>
<rect x="20" y="142" width="200" height="46" rx="10" class="bx"/><text x="120" y="170" text-anchor="middle" class="sm">Less website load time</text>
<rect x="460" y="142" width="200" height="46" rx="10" class="bx"/><text x="560" y="170" text-anchor="middle" class="sm">Less app load time</text>
<rect x="40" y="244" width="200" height="46" rx="10" class="bx"/><text x="140" y="272" text-anchor="middle" class="sm">IoT-based applications</text>
<rect x="440" y="244" width="200" height="46" rx="10" class="bx"/><text x="540" y="272" text-anchor="middle" class="sm">Many times faster than 4G</text>
<text x="340" y="318" text-anchor="middle" class="sm">Up to a million devices per square kilometre</text></svg>` },
    { cap: 'Why 5G needs many small cells: mmWave carries huge data but only over a short distance, and walls, trees and weather block it.', svg: `<svg viewBox="0 0 680 300" role="img" aria-label="Left: a tower sends mmWave to a nearby phone successfully but the signal is blocked by a wall. Right: an area divided into six small cells, each with its own antenna"><defs><marker id="a27f3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<text x="170" y="30" text-anchor="middle" class="b">mmWave signal</text>
<path d="M60 230 L80 150 L100 230 Z" class="c4"/><text x="80" y="255" text-anchor="middle" class="sm">antenna</text>
<line x1="95" y1="160" x2="230" y2="100" class="ln" marker-end="url(#a27f3)"/>
<rect x="235" y="70" width="60" height="60" rx="10" class="ok"/><text x="265" y="105" text-anchor="middle" class="sm w">phone</text>
<text x="265" y="150" text-anchor="middle" class="sm">near: fast</text>
<line x1="100" y1="200" x2="225" y2="215" class="ln" marker-end="url(#a27f3)"/>
<rect x="230" y="175" width="22" height="80" rx="4" class="bad"/><text x="270" y="280" text-anchor="middle" class="sm">blocked by wall, trees, rain</text>
<line x1="340" y1="40" x2="340" y2="270" class="dash"/>
<text x="520" y="30" text-anchor="middle" class="b">Area split into small cells</text>
<rect x="400" y="55" width="80" height="80" rx="10" class="bx"/><rect x="480" y="55" width="80" height="80" rx="10" class="bx"/><rect x="560" y="55" width="80" height="80" rx="10" class="bx"/>
<rect x="400" y="135" width="80" height="80" rx="10" class="bx"/><rect x="480" y="135" width="80" height="80" rx="10" class="bx"/><rect x="560" y="135" width="80" height="80" rx="10" class="bx"/>
<circle cx="440" cy="95" r="8" class="c4"/><circle cx="520" cy="95" r="8" class="c4"/><circle cx="600" cy="95" r="8" class="c4"/><circle cx="440" cy="175" r="8" class="c4"/><circle cx="520" cy="175" r="8" class="c4"/><circle cx="600" cy="175" r="8" class="c4"/>
<text x="520" y="245" text-anchor="middle" class="sm">each cell has its own antenna</text><text x="520" y="268" text-anchor="middle" class="sm">up to 1 million devices per km²</text></svg>` }
  ],
  scen: [
    { t: 'Railway enquiry chatbot', q: 'IRCTC wants its website to answer passengers\' questions about PNR status at 2 a.m. without any staff. Which AI idea is this, and which advantage of AI does it show?', a: `A <b>chatbot</b>, which is a <b>digital assistant</b>. It uses <b>natural language processing</b> to understand the typed question and reply. The advantage is <b>digital assistance</b>: it saves the need for human resources and works 24 hours. It also shows <b>faster decisions</b>.` },
    { t: 'Face unlock on a phone', q: 'Sneha\'s phone unlocks when it sees her face, but not her brother\'s. Which subfield of AI is at work?', a: `<b>Computer vision</b>. It uses pattern recognition and deep learning to understand pictures and real-time images. The phone compares the live camera image with Sneha's saved face pattern.` },
    { t: 'Netflix-style suggestions', q: 'After Aditya watches three cricket highlight videos, the app starts showing more cricket videos, even though no programmer wrote a rule "show cricket to Aditya". Which subfield?', a: `<b>Machine learning</b>. It builds models automatically and finds <b>hidden insights in data</b> without being programmed to look for something particular.` },
    { t: 'Toll plaza automation', q: 'A toll company replaces 40 toll-booth workers with cameras that read number plates and deduct FASTag money automatically. Name one advantage and one disadvantage of AI shown here.', a: `Advantage: <b>reduction in human error</b> and <b>faster decisions</b> (cars do not wait). Disadvantage: <b>unemployment</b>, because the repetitive work of 40 people is replaced. Also <b>high cost of creation</b> for cameras and software.` },
    { t: 'Signal drops indoors', q: 'Kunal gets very fast 5G on the road, but the speed drops when he goes deep inside a concrete building. Explain why.', a: `5G uses high-frequency <b>millimeter wave (mmWave)</b> bands. They carry very large data but over a <b>short distance</b>, and are <b>easily blocked by walls of buildings</b>, trees and even weather. That is why 5G needs many small <b>cells</b>.` },
    { t: 'Village virtual classroom', q: 'A school in Gadchiroli wants live HD video lessons from a Mumbai teacher with no buffering. Which technology from Chapter 4 helps most?', a: `<b>5G</b>. Its features are high-speed data transfer, ultra HD video and reduced load time. <b>Virtual classrooms</b> are one of the three applications of 5G given in the textbook.` }
  ],
  mist: [
    'Writing "AI and robotics are the same" → AI is <b>different from robotics but related</b>. A robot does physical tasks; AI is the thinking part.',
    'Thinking mmWave travels far → mmWave carries <b>huge data over a short distance</b> and is blocked by walls, trees and weather.',
    'Writing "LTE = Long Time Evolution" or "Latest Technology" → LTE = <b>Long Term Evolution</b> (4G).',
    'Listing "privacy" or "security" as a disadvantage of AI → The book gives exactly two disadvantages of AI: <b>high cost of creation</b> and <b>unemployment</b>. (Privacy is a disadvantage of <b>IoT</b>.)',
    'Adding blockchain or quantum computing to a Chapter 4 answer → The chapter covers only <b>IoT, cloud computing, AI and 5G</b>.'
  ],
  qa: [
    { q: 'Give brief idea about AI. (Textbook Q4.4)', a: `<b>AI</b> is an area of computer science that emphasizes the creation of intelligent machines that work and react like humans. It is different from robotics but related to it.<br><b>Subfields:</b> machine learning, neural networks, deep learning, cognitive computing, computer vision and natural language processing.<br><b>Advantages:</b> reduction in human error, digital assistance (chatbots), faster decisions, daily applications (Siri, Cortana, OK Google).<br><b>Disadvantages:</b> high cost of creation, unemployment.` },
    { q: 'Explain the concept of 5G. (Textbook Q4.5)', a: `<b>5G</b> is the fifth generation of cellular network technology. It provides Internet connections multiple times faster than 4G LTE (Long Term Evolution). It may use spectrum bands including <b>millimeter wave (mmWave)</b>, which carries very large data over short distances; its drawback is that it is easily blocked by buildings, trees and weather. 5G networks are digital cellular networks: the area is divided into small <b>cells</b>. 5G supports up to <b>a million devices per square kilometre</b>.<br><b>Features:</b> ultra HD video, high-speed data transfer, reduced website and app load time, IoT-based applications.<br><b>Applications:</b> online 5G games, automated vehicles, virtual classrooms.` },
    { q: 'Explain any four subfields of AI.', a: `<ol><li><b>Machine learning</b>: automates analytical model building to find hidden insights in data without being programmed for it.</li><li><b>Neural networks</b>: imitate the brain's interconnected neurons and relay information between units to find meaning in data.</li><li><b>Computer vision</b>: uses pattern recognition and deep learning to understand pictures and videos.</li><li><b>Natural language processing</b>: analyses and understands human language and responds to it.</li></ol>(Others: deep learning, cognitive computing.)` },
    { q: 'Write two advantages and two disadvantages of AI.', a: `<b>Advantages:</b> (1) <b>Reduction in human error</b>: properly programmed AI gives very high accuracy. (2) <b>Digital assistance</b>: chatbots interact with users and save human resources.<br><b>Disadvantages:</b> (1) <b>High cost of creation</b>: AI machines are complex and expensive. (2) <b>Unemployment</b>: AI replaces repetitive work done by people.` },
    { q: 'Differentiate between machine learning and deep learning.', a: `<div class="tbl"><table><tr><th>Machine learning</th><th>Deep learning</th></tr><tr><td>Automates analytical model building to find hidden insights in data</td><td>Uses really big neural networks to find complex patterns</td></tr><tr><td>The wider subfield</td><td>A part of machine learning, built on neural networks</td></tr><tr><td>Needs less computing power</td><td>Needs a lot of computing power</td></tr><tr><td>Example: video suggestions</td><td>Example: image and speech recognition</td></tr></table></div>` },
    { q: 'State True or False: (1) 5G supports up to a million devices per square kilometre. (2) Siri and Cortana are examples of IoT.', a: `(1) <b>True</b>. (2) <b>False</b>. They are daily applications of <b>AI</b> (digital assistants).` }
  ]
},

/* ======================= DAY 28: E-commerce meaning, types, trade cycle ======================= */
28: {
  notes: [
    { h: 'From commerce to e-commerce', html: `<p><b>Commerce</b> is simply <b>buying and selling of goods</b> (or services). When you buy a pen at a kirana shop, that is commerce.</p>
<p><b>E-commerce</b> stands for <b>Electronic Commerce</b>. Textbook definition: <b>"E-Commerce can be broadly defined as the process of buying and selling of goods or services using an electronic medium such as Internet."</b></p>
<p>It is also called a <b>paperless exchange of business information</b> using EDI (Electronic Data Interchange), e-mail, electronic fund transfer and so on.</p>
<ul><li>Shopping is one of the most popular activities on the Web.</li>
<li>E-commerce became possible in <b>1991</b>, when the Internet was opened to commercial use.</li>
<li>Since then, thousands of businesses have set up websites. The history of e-commerce is the history of a new "virtual" world that keeps changing to suit the customer.</li></ul>` },

    { h: 'Traditional commerce vs e-commerce (all 7 points)', html: `<div class="tbl"><table><tr><th>Point</th><th>Traditional commerce</th><th>E-commerce</th></tr>
<tr><td>1. Method</td><td>Exchange through personal interaction, so it is <b>manual</b></td><td>Trading is online through the Internet, so it is <b>automatic</b></td></tr>
<tr><td>2. Timing</td><td>Limited to <b>business hours</b>, mostly daytime</td><td><b>24 × 7</b>, any time day and night</td></tr>
<tr><td>3. Interaction</td><td><b>Face to face</b></td><td><b>Screen to face</b></td></tr>
<tr><td>4. Location</td><td>Limited to a particular geographical location</td><td>Global, no physical limitation</td></tr>
<tr><td>5. Payment</td><td>Cash, cheques, credit cards</td><td>Bank transfer, credit card, e-wallet, mobile payment and more</td></tr>
<tr><td>6. Delivery</td><td>Goods and services delivered <b>instantly</b></td><td>Delivery <b>takes some time</b></td></tr>
<tr><td>7. Scope</td><td><b>Local</b></td><td><b>Global</b></td></tr></table></div>
<div class="note exam"><b>Exam point</b>This table is a very likely question. Write at least 4 rows for a 3-mark answer, as a two-column table. Fill in: "E-Commerce's scope is <b>global</b>."</div>` },

    { h: 'Advantages and disadvantages of e-commerce', html: `<p><b>Advantages (6)</b></p>
<ol><li><b>Global scope</b>: sellers reach the whole world; buyers and sellers meet in the virtual world with no barrier of place.</li>
<li><b>Electronic transaction</b>: less paperwork and lower transaction cost. Payment by credit card, debit card, smart card, electronic fund transfer through the bank's website, and other electronic modes.</li>
<li><b>Cost saving</b>: users get more options to compare and choose the cheaper and better one. It reduces the cost of searching for a product. Rural areas can now get products and services that were not available to them.</li>
<li><b>Anytime shopping</b>: a website works 24 × 7. It has no working hours like a shop.</li>
<li><b>No intermediaries</b>: the customer and business deal directly, with no middlemen, so communication and transactions are quick.</li>
<li><b>Public services</b>: helps the government deliver healthcare, education and social services at lower cost and in a better way.</li></ol>
<p><b>Disadvantages (4)</b></p>
<ol><li><b>Setup cost</b>: hardware, software, staff training and constant maintenance are expensive.</li>
<li><b>Physical presence</b>: no personal touch. This hurts businesses like <b>interior designing</b> or <b>jewellery</b>, where the customer wants to see and feel the item.</li>
<li><b>Security</b>: credit card theft and identity theft are big worries.</li>
<li><b>Goods delivery</b>: problems in shipping, late delivery or mix-ups leave customers unhappy.</li></ol>` },

    { h: 'Types of e-commerce: B2C, B2B, C2C, C2B', html: `<p>The most common participants in e-commerce are <b>business, administration, government and consumer</b>. A <b>consumer</b> is the final user who buys for personal use. The type name is "<b>who sells</b> 2 (to) <b>who buys</b>".</p>
<div class="tbl"><table><tr><th>Type</th><th>How it works</th><th>Examples</th></tr>
<tr><td><b>B2C</b><br>Business to Consumer</td><td>Business sells directly to the customer. The customer views products on the website, chooses and orders. The website notifies the business by e-mail, and the business dispatches the goods. These are <b>online retailers</b>.</td><td>Amazon, Flipkart</td></tr>
<tr><td><b>B2B</b><br>Business to Business</td><td>Business sells to an <b>intermediate buyer</b> who then sells to the final customer. Example: a wholesaler orders from a company's website, receives the consignment, and sells to customers at its retail outlet.</td><td>Tata Communications (network provider)</td></tr>
<tr><td><b>C2C</b><br>Consumer to Consumer</td><td>The website helps one consumer sell assets like flats, cars, motorcycles, or rent a room, to another consumer. The website may or may not charge a fee.</td><td>OLX, Quikr, online auctions</td></tr>
<tr><td><b>C2B</b><br>Consumer to Business</td><td>Consumers have products or services of value that businesses use. Example: a person compares loan interest rates of banks on a website; the bank that meets the need within budget approaches the customer. A blogger writing for a business to improve its sales.</td><td>Loan-comparison sites, a blog written for a company, eBay</td></tr></table></div>` },

    { h: 'The e-commerce trade cycle', html: `<p>A <b>trade cycle</b> is the series of exchanges between a <b>customer</b> and a <b>supplier</b> that take place when a commercial exchange is carried out. It has <b>4 phases</b>, each with <b>2 steps</b>:</p>
<div class="tbl"><table><tr><th>Phase</th><th>Steps</th><th>What happens</th></tr>
<tr><td><b>1. Pre-sales</b></td><td>Search, Negotiate</td><td>Customer searches websites for the product. Then finds a supplier who offers good quality at a cheaper price, and agrees to the supplier's terms.</td></tr>
<tr><td><b>2. Execution</b></td><td>Order, Delivery</td><td>Customer sends the order. After processing it, the customer receives delivery.</td></tr>
<tr><td><b>3. Settlement</b></td><td>Invoice (if any), Payment</td><td>Customer receives a bill (invoice). After confirming the product is received, the customer pays.</td></tr>
<tr><td><b>4. After-sales</b></td><td>Warranty, After-sale service</td><td>During warranty, maintenance is free or at minimum cost. Customer can complain about performance and get service.</td></tr></table></div>
<p><b>Memory trick: "SN-OD-IP-WS"</b>: <b>S</b>earch, <b>N</b>egotiate, <b>O</b>rder, <b>D</b>elivery, <b>I</b>nvoice, <b>P</b>ayment, <b>W</b>arranty, <b>S</b>ervice.</p>
<div class="note"><b>Cash on delivery?</b>In the textbook order, payment (settlement) comes after delivery (execution): the customer pays after confirming the product is received. When you prepay on a website, real life changes the order, but in the exam write the book's order.</div>` }
  ],
  figs: [
    { cap: 'The four phases of the trade cycle. Each phase has two steps.', svg: `<svg viewBox="0 0 680 400" role="img" aria-label="Cycle of four phases: pre-sales (search and negotiate), execution (order and delivery), settlement (invoice and payment), after-sales (warranty and service)"><defs><marker id="a28f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="240" y="20" width="200" height="70" rx="10" class="c6"/><text x="340" y="50" text-anchor="middle" class="b w">1. Pre-sales</text><text x="340" y="73" text-anchor="middle" class="sm w">Search + Negotiate</text>
<rect x="460" y="165" width="200" height="70" rx="10" class="c6"/><text x="560" y="195" text-anchor="middle" class="b w">2. Execution</text><text x="560" y="218" text-anchor="middle" class="sm w">Order + Delivery</text>
<rect x="240" y="310" width="200" height="70" rx="10" class="c6"/><text x="340" y="340" text-anchor="middle" class="b w">3. Settlement</text><text x="340" y="363" text-anchor="middle" class="sm w">Invoice + Payment</text>
<rect x="20" y="165" width="200" height="70" rx="10" class="c6"/><text x="120" y="195" text-anchor="middle" class="b w">4. After-sales</text><text x="120" y="218" text-anchor="middle" class="sm w">Warranty + Service</text>
<line x1="440" y1="60" x2="555" y2="160" class="ln" marker-end="url(#a28f1)"/><line x1="555" y1="240" x2="440" y2="340" class="ln" marker-end="url(#a28f1)"/><line x1="240" y1="340" x2="125" y2="240" class="ln" marker-end="url(#a28f1)"/><line x1="125" y1="160" x2="240" y2="60" class="dash" marker-end="url(#a28f1)"/>
<text x="340" y="195" text-anchor="middle" class="lg">Trade cycle</text><text x="340" y="220" text-anchor="middle" class="sm">customer and supplier</text></svg>` },
    { cap: 'The four types of e-commerce: read the name as "seller to buyer".', svg: `<svg viewBox="0 0 680 330" role="img" aria-label="Two by two grid. Seller business and buyer business is B2B; seller business and buyer consumer is B2C; seller consumer and buyer business is C2B; seller consumer and buyer consumer is C2C">
<text x="300" y="38" text-anchor="middle" class="b">Buyer: Business</text><text x="550" y="38" text-anchor="middle" class="b">Buyer: Consumer</text>
<text x="90" y="110" text-anchor="middle" class="b">Seller:</text><text x="90" y="132" text-anchor="middle" class="b">Business</text>
<text x="90" y="240" text-anchor="middle" class="b">Seller:</text><text x="90" y="262" text-anchor="middle" class="b">Consumer</text>
<rect x="180" y="60" width="240" height="120" rx="10" class="c6"/><text x="300" y="98" text-anchor="middle" class="lg w">B2B</text><text x="300" y="125" text-anchor="middle" class="sm w">company sells to wholesaler</text><text x="300" y="148" text-anchor="middle" class="sm w">Tata Communications</text>
<rect x="430" y="60" width="240" height="120" rx="10" class="hl"/><text x="550" y="98" text-anchor="middle" class="lg">B2C</text><text x="550" y="125" text-anchor="middle" class="sm">online retailers</text><text x="550" y="148" text-anchor="middle" class="sm">Amazon, Flipkart</text>
<rect x="180" y="190" width="240" height="120" rx="10" class="hl"/><text x="300" y="228" text-anchor="middle" class="lg">C2B</text><text x="300" y="255" text-anchor="middle" class="sm">blogger writes for a firm</text><text x="300" y="278" text-anchor="middle" class="sm">loan-rate comparison</text>
<rect x="430" y="190" width="240" height="120" rx="10" class="c6"/><text x="550" y="228" text-anchor="middle" class="lg w">C2C</text><text x="550" y="255" text-anchor="middle" class="sm w">sell old bike, rent a room</text><text x="550" y="278" text-anchor="middle" class="sm w">OLX, Quikr, auctions</text></svg>` }
  ],
  scen: [
    { t: 'Selling an old bicycle', q: 'Omkar wants to sell his old bicycle to someone in his city. He posts a photo and price on OLX. Which type of e-commerce is this?', a: `<b>C2C</b> (Consumer to Consumer). One consumer sells an asset to another consumer through a website. The website (OLX, Quikr) may or may not charge for its service.` },
    { t: 'Kirana shop restocking', q: 'Mr. Patil, who owns a kirana shop in Satara, orders 50 cartons of biscuits from the company\'s website and sells them to customers in his shop. Which type?', a: `<b>B2B</b> (Business to Business). The company sells to an <b>intermediate buyer</b> (Mr. Patil's shop), who then sells to the final customer. This matches the textbook pair "Wholesaler-to-retailer → B2B".` },
    { t: 'Ordering a phone online', q: 'Priya buys a phone on Flipkart. Put these steps in trade-cycle order and name the phase of each: she pays; she compares prices on 3 sites; she gets the phone; she gets the screen repaired free in month 4; she places the order; she gets the bill; she chooses the seller with the best offer; she complains about the screen.', a: `<b>Pre-sales:</b> compares prices on 3 sites (search) → chooses the best seller and offer (negotiate).<br><b>Execution:</b> places the order → gets the phone (delivery).<br><b>Settlement:</b> gets the bill (invoice) → pays (payment).<br><b>After-sales:</b> complains about the screen → gets it repaired free (warranty and after-sale service).` },
    { t: 'Jewellery shop going online', q: 'A Pune jeweller wonders why online sales of heavy gold necklaces are low even though the website is good. Which disadvantage of e-commerce explains this?', a: `<b>Physical presence</b> (lack of personal touch). Customers want to see, touch and try costly jewellery before buying. The textbook gives jewellery and interior designing as examples. <b>Security</b> worries about high-value payments may also play a part.` },
    { t: 'Comparing loan rates', q: 'Sameer enters his budget on a website that compares car-loan interest rates. A bank that can meet his budget contacts him with an offer. Which type of e-commerce?', a: `<b>C2B</b> (Consumer to Business). The consumer states his need and budget, and the business that fulfils it approaches him. The textbook gives exactly this example.` },
    { t: 'Midnight shopping', q: 'Ananya remembers at 11:45 p.m. that she needs a book for tomorrow\'s project and orders it online. Which advantage of e-commerce, and which difference from traditional commerce, does this show?', a: `Advantage: <b>anytime shopping</b>, because a website works 24 × 7 without working hours. Difference: traditional commerce is limited to <b>business hours</b>, while e-commerce is <b>24 × 7</b>.` }
  ],
  mist: [
    'Writing that C2C deals with "Business and Customer" → C2C is <b>Consumer to Consumer</b> (textbook Q2(1) is False).',
    'Putting Search and Negotiate in "execution" → They are the <b>pre-sales</b> phase. Order and Delivery are <b>execution</b>; Invoice and Payment are <b>settlement</b>.',
    'Writing "delivery is instant in e-commerce" → It is the opposite: delivery is instant in <b>traditional</b> commerce and <b>takes time</b> in e-commerce.',
    'Writing B2C example as "Tata Communications" → Tata Communications is the book\'s <b>B2B</b> example. B2C examples are <b>Amazon, Flipkart</b>.',
    'Writing only 3 phases of the trade cycle → There are <b>4</b>: pre-sales, execution, settlement, after-sales.'
  ],
  qa: [
    { q: 'Define e-commerce. Write any four differences between traditional commerce and e-commerce.', a: `<b>E-commerce</b> is the process of buying and selling of goods or services using an electronic medium such as the Internet.<div class="tbl"><table><tr><th>Traditional commerce</th><th>E-commerce</th></tr><tr><td>Manual, through personal interaction</td><td>Online, automatic</td></tr><tr><td>Limited to business hours</td><td>24 × 7</td></tr><tr><td>Face to face interaction</td><td>Screen to face interaction</td></tr><tr><td>Scope is local</td><td>Scope is global</td></tr></table></div>` },
    { q: 'Explain phases of trade cycle. (Textbook Q6.1)', a: `A trade cycle is the series of exchanges between a customer and a supplier when a commercial exchange is executed.<ol><li><b>Pre-sales</b>: Search and Negotiate. The customer searches for the product and agrees to the terms of the supplier offering good quality at a cheaper price.</li><li><b>Execution</b>: Order and Delivery. The customer orders and receives the product.</li><li><b>Settlement</b>: Invoice and Payment. The customer gets the bill and pays after confirming receipt.</li><li><b>After-sales</b>: Warranty and after-sale service. Free or low-cost maintenance, and service on complaints.</li></ol>` },
    { q: 'List out advantages of e-commerce. (Textbook Q6.5)', a: `<ol><li><b>Global scope</b>: sellers reach a global market without barriers of place.</li><li><b>Electronic transaction</b>: less paperwork, lower transaction cost.</li><li><b>Cost saving</b>: compare and choose the cheaper and better option.</li><li><b>Anytime shopping</b>: 24 × 7.</li><li><b>No intermediaries</b>: direct contact between customer and business.</li><li><b>Public services</b>: government delivers healthcare, education and social services at lower cost.</li></ol>` },
    { q: 'Explain the types of e-commerce with examples.', a: `<ol><li><b>B2C (Business to Consumer)</b>: a business sells directly to customers through its website. Amazon, Flipkart.</li><li><b>B2B (Business to Business)</b>: a business sells to an intermediate buyer (wholesaler/retailer) who sells to the final customer. Tata Communications.</li><li><b>C2C (Consumer to Consumer)</b>: a website helps consumers sell assets like cars or property, or rent rooms, to other consumers. OLX, Quikr, online auctions.</li><li><b>C2B (Consumer to Business)</b>: consumers offer value to businesses, e.g. comparing loan rates so banks approach them, or a blogger writing for a business. eBay.</li></ol>` },
    { q: 'Write any two disadvantages of e-commerce.', a: `(1) <b>Setup cost</b>: hardware, software, staff training and maintenance are expensive. (2) <b>Security</b>: credit card theft and identity theft are big concerns. (Also: lack of physical presence; goods delivery problems.)` },
    { q: 'Fill in the blanks: (1) Search and Negotiate are part of ____ phase. (2) The ____ phase consists of Order and Delivery. (3) Invoice and payment are included in ____ phase.', a: `(1) <b>pre-sales</b> (2) <b>execution</b> (3) <b>settlement</b>.` }
  ]
},

/* ======================= DAY 29: Payments, EDI, e-governance, security ======================= */
29: {
  notes: [
    { h: 'Modes of payment in e-commerce', html: `<ol><li><b>Credit cards</b>: the most common way to pay online. A merchant (seller) adds a <b>payment gateway</b> to its website and can then reach an international market. A payment gateway is the secure "middle service" that checks your card details with the bank and approves the payment.</li>
<li><b>Mobile payments</b>: a quick way to pay on e-commerce websites, donation portals, browser games and social media. The customer scans a code (QR code/barcode) in a mobile app. Examples: <b>BHIM, UPI, Paytm, Google Pay, PayPal</b>.</li>
<li><b>Bank transfers</b>: money goes from one bank account to another. It is fast, and safer than cash, because every transaction is <b>authenticated</b> (checked) using the customer's banking credentials. Examples: <b>NEFT</b> (National Electronic Funds Transfer), <b>IMPS</b> (Immediate Payment Service).</li>
<li><b>E-wallets</b>: a type of electronic card used for online payments through a computer or smartphone. It is a <b>pre-paid account</b>: you load money first and spend it later. It is protected by a password. Examples: State Bank Buddy, Paytm Wallet.</li></ol>
<p><b>"Find more payment modes" (Do it yourself):</b> debit card, net banking, cash on delivery (COD), RTGS (Real Time Gross Settlement, for large bank transfers).</p>
<div class="note exam"><b>Exam point</b>"E-wallet is a type of <b>pre-paid</b> account in which a user can store money for any future online transaction."</div>` },

    { h: 'Forms of e-commerce: M-commerce and social commerce', html: `<p><b>M-commerce (Mobile commerce)</b>: buying and selling of goods and services through <b>wireless handheld devices</b> such as smartphones and tablets. Users reach online shopping platforms <b>without needing a desktop computer</b>.</p>
<p>Applications: <b>mobile banking, ticket booking</b> (railway, movie), <b>e-bill payment</b> (electricity, phone), <b>online auctions, stock market trading</b>.</p>
<p><b>Social commerce</b>: a form of e-commerce that uses <b>social media</b> (online media that supports social interaction).</p>
<ul><li>Shoppers get advice from trusted people, find goods and services, and then buy them.</li>
<li>Advice spread on social networks increases the customer's trust in one seller over another.</li>
<li>It uses websites like <b>Facebook, Instagram and Twitter</b> to promote and sell products.</li>
<li>Success is measured by how much people interact with the company's posts: <b>retweets, likes and shares</b>.</li></ul>` },

    { h: 'E-commerce technology and EDI', html: `<p>E-commerce uses many technologies: mobile commerce, electronic funds transfer, supply chain management, Internet marketing, online transaction processing, <b>electronic data interchange (EDI)</b>, inventory management systems and automated data collection systems.</p>
<p><b>EDI (Electronic Data Interchange)</b> is the electronic interchange of business information using a <b>standardized format</b>. One company sends information to another company <b>electronically rather than on paper</b>.</p>
<ul><li>Companies doing business electronically with each other are called <b>trading partners</b>.</li>
<li>Many business documents can be exchanged. The <b>two most common</b> are <b>purchase orders</b> and <b>invoices</b>.</li>
<li>It is a <b>computer-to-computer</b> interchange of <b>strictly formatted</b> documents, sent through telecommunications or carried on electronic storage media.</li>
<li>Why it helps: no printing, no posting, no retyping, so it is faster, cheaper and has fewer typing errors.</li></ul>
<div class="note exam"><b>Exam point</b>"EDI is <b>paperless</b> exchange of information." Match: EDI → paperless exchange of information.</div>` },

    { h: 'E-governance: meaning, SMART and advantages', html: `<p><b>E-governance</b> means using <b>information technology in government processes and functions</b> to make governance simple, moral, accountable and transparent. Its basic purpose is to <b>simplify processes for everyone</b>: government, citizens and businesses, at national, state and local levels.</p>
<p>E-governance delivers <b>SMART</b> government:</p>
<div class="tbl"><table><tr><th>Letter</th><th>Word</th></tr><tr><td>S</td><td>Simple</td></tr><tr><td>M</td><td>Moral</td></tr><tr><td>A</td><td>Accountable (the book also prints Accessible; either is accepted)</td></tr><tr><td>R</td><td>Responsive</td></tr><tr><td>T</td><td>Transparent</td></tr></table></div>
<p><b>Advantages (6):</b> reduced corruption · high transparency · increased convenience · direct participation of constituents (citizens) · reduction in overall cost · expanded reach of government.</p>
<p><b>Successful projects:</b> e-Mitra (Rajasthan), e-Seva (Andhra Pradesh), CET (Common Entrance Test).</p>
<p><b>Digital India</b>: launched by Prime Minister Narendra Modi on <b>1 July 2015</b> to give government services electronically, connect rural areas with high-speed Internet and improve digital literacy. Facilities: BharatNet, digital locker, e-education, e-health, e-sign, e-shopping, National Scholarship Portal.</p>
<p><b>UMANG</b> (Unified Mobile Application for New-age Governance): one free, multi-language app for <b>over 1,200</b> central and state government services, e.g. Aadhaar, DigiLocker, Bharat Bill Payment System, PAN, EPFO, PMKVY, AICTE, CBSE, bill payments, railway tickets, birth certificates, passport and more.</p>` },

    { h: 'The four types of e-governance', html: `<div class="tbl"><table><tr><th>Type</th><th>Meaning</th><th>Examples</th></tr>
<tr><td><b>G2C</b><br>Government to Citizen</td><td>Government services that give citizens access to a wide variety of public services. <b>Most services fall under G2C.</b> Saves citizens' time and cost; access anytime, from anywhere; overcomes geographic barriers.</td><td>Licence renewal, paying tax, birth certificate, Aadhaar services</td></tr>
<tr><td><b>G2B</b><br>Government to Business</td><td>Exchange of services between government and business. Gives businesses the forms they need to comply with rules. Aims to remove paperwork, save time and cost, and bring transparency.</td><td>Online company registration, GST returns</td></tr>
<tr><td><b>G2G</b><br>Government to Government</td><td>Interaction between government departments, organisations and agencies. They can <b>share the same database</b> online. Can be local or international; gives safe links between domestic or foreign governments.</td><td>Police and passport office share records</td></tr>
<tr><td><b>G2E</b><br>Government to Employee</td><td>The <b>internal part of G2G</b>. Brings employees together, improves knowledge sharing, gives HR training and online facilities to employees.</td><td>Applying for leave, salary payment record, checking holiday balance</td></tr></table></div>
<div class="note exam"><b>Exam point</b>"Checking the balance of holiday is an example of G2C" is <b>False</b>: it is <b>G2E</b>. Licence renewal → <b>G2C</b>. Agencies share the same database → <b>G2G</b>. Safe link with a foreign government → <b>G2G</b>.</div>` },

    { h: 'Security measures in e-commerce', html: `<p><b>E-commerce security</b> means the principles that guide safe electronic transactions when buying and selling over the Internet.</p>
<p><b>A) Encryption</b>: protects data (passwords, payment details, personal information) sent between the <b>browser</b> and the <b>server</b>. Two processes:</p>
<ul><li><b>Encryption</b>: converts <b>plain text</b> (readable data) into <b>cipher text</b> (coded, non-readable data).</li><li><b>Decryption</b>: the exact opposite, cipher text back to plain text.</li></ul>
<div class="tbl"><table><tr><th>Symmetric (private-key) encryption</th><th>Asymmetric (public-key) encryption</th></tr><tr><td>One <b>same secret key</b> locks and unlocks</td><td>A <b>pair of keys</b>: the public key locks, only the matching private key unlocks</td></tr><tr><td>Both sides must share the secret key safely</td><td>The public key can be given to anyone</td></tr></table></div>
<p><b>B) Digital signature</b> (also called electronic signature): guarantees the <b>authenticity</b> (it really came from that person) of an electronic document or message, and proves it is <b>original and unmodified</b>. It uses <b>asymmetric cryptography</b>. Used in e-commerce, software distribution and financial transactions. It is a direct transfer of information between two partners. Maharashtra Government Resolutions (GRs) carry digital signatures of officers.</p>
<p><b>C) Digital certificate</b>: an electronic "<b>password</b>" that lets a person or organisation exchange data securely over the Internet using <b>public key infrastructure (PKI)</b>. Also called a <b>public key certificate</b> or <b>identity certificate</b>. It is issued by a trusted supreme authority, and data moves between two authorised partners who both hold certificates. The padlock and "https" in your browser depend on the website's digital certificate.</p>` }
  ],
  figs: [
    { cap: 'Encryption turns plain text into cipher text; decryption turns it back. Only someone with the right key can read it.', svg: `<svg viewBox="0 0 700 250" role="img" aria-label="Plain text PAY 500 goes through encrypt with key to become cipher text, travels over the internet, then decrypt with key gives plain text PAY 500 again"><defs><marker id="a29f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="10" y="60" width="115" height="70" rx="10" class="bx"/><text x="67" y="90" text-anchor="middle" class="b">Plain text</text><text x="67" y="113" text-anchor="middle" class="sm mono">PAY 500</text>
<rect x="150" y="70" width="105" height="50" rx="10" class="c6"/><text x="202" y="100" text-anchor="middle" class="b w">Encrypt</text>
<rect x="280" y="60" width="130" height="70" rx="10" class="mg"/><text x="345" y="90" text-anchor="middle" class="b w">Cipher text</text><text x="345" y="113" text-anchor="middle" class="sm mono w">Xq#9!bT</text>
<rect x="435" y="70" width="105" height="50" rx="10" class="c6"/><text x="487" y="100" text-anchor="middle" class="b w">Decrypt</text>
<rect x="565" y="60" width="125" height="70" rx="10" class="bx"/><text x="627" y="90" text-anchor="middle" class="b">Plain text</text><text x="627" y="113" text-anchor="middle" class="sm mono">PAY 500</text>
<line x1="125" y1="95" x2="148" y2="95" class="ln" marker-end="url(#a29f1)"/><line x1="255" y1="95" x2="278" y2="95" class="ln" marker-end="url(#a29f1)"/><line x1="410" y1="95" x2="433" y2="95" class="ln" marker-end="url(#a29f1)"/><line x1="540" y1="95" x2="563" y2="95" class="ln" marker-end="url(#a29f1)"/>
<text x="202" y="50" text-anchor="middle" class="sm">key</text><text x="487" y="50" text-anchor="middle" class="sm">key</text><text x="345" y="155" text-anchor="middle" class="sm">travels over the Internet: a hacker sees only code</text>
<text x="350" y="200" text-anchor="middle" class="sm">Symmetric (private-key): the same secret key locks and unlocks.</text>
<text x="350" y="228" text-anchor="middle" class="sm">Asymmetric (public-key): public key locks, private key unlocks.</text></svg>` },
    { cap: 'EDI: business documents go computer to computer in a standard format, instead of being printed, posted and retyped.', svg: `<svg viewBox="0 0 680 280" role="img" aria-label="Top: with EDI, buyer's computer sends a purchase order in standard format directly to seller's computer. Bottom: the old paper way of print, post, retype, causing errors and delay"><defs><marker id="a29f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<text x="20" y="30" class="b">With EDI (paperless)</text>
<rect x="20" y="45" width="170" height="60" rx="10" class="bx"/><text x="105" y="81" text-anchor="middle">Buyer's computer</text>
<rect x="255" y="45" width="170" height="60" rx="10" class="c6"/><text x="340" y="70" text-anchor="middle" class="b w">Purchase order</text><text x="340" y="92" text-anchor="middle" class="sm w">standard format</text>
<rect x="490" y="45" width="170" height="60" rx="10" class="bx"/><text x="575" y="81" text-anchor="middle">Seller's computer</text>
<line x1="190" y1="75" x2="253" y2="75" class="ln" marker-end="url(#a29f2)"/><line x1="425" y1="75" x2="488" y2="75" class="ln" marker-end="url(#a29f2)"/>
<text x="340" y="135" text-anchor="middle" class="sm">Trading partners. Common documents: purchase orders and invoices.</text>
<text x="20" y="180" class="b">Old way (paper)</text>
<rect x="20" y="195" width="120" height="50" rx="10" class="bx"/><text x="80" y="225" text-anchor="middle">Print</text>
<rect x="190" y="195" width="150" height="50" rx="10" class="bx"/><text x="265" y="225" text-anchor="middle">Post / courier</text>
<rect x="390" y="195" width="120" height="50" rx="10" class="bx"/><text x="450" y="225" text-anchor="middle">Retype</text>
<rect x="555" y="195" width="110" height="50" rx="10" class="bad"/><text x="610" y="225" text-anchor="middle" class="sm w">errors, delay</text>
<line x1="140" y1="220" x2="188" y2="220" class="ln" marker-end="url(#a29f2)"/><line x1="340" y1="220" x2="388" y2="220" class="ln" marker-end="url(#a29f2)"/><line x1="510" y1="220" x2="553" y2="220" class="ln" marker-end="url(#a29f2)"/></svg>` },
    { cap: 'The four types of e-governance, each with typical examples.', svg: `<svg viewBox="0 0 680 340" role="img" aria-label="Government in the centre linked to four boxes: G2C citizens, G2B businesses, G2G other government departments, G2E employees">
<line x1="340" y1="170" x2="220" y2="70" class="ln"/><line x1="340" y1="170" x2="460" y2="70" class="ln"/><line x1="340" y1="170" x2="220" y2="270" class="ln"/><line x1="340" y1="170" x2="460" y2="270" class="ln"/>
<circle cx="340" cy="170" r="62" class="c6"/><text x="340" y="176" text-anchor="middle" class="b w">Government</text>
<rect x="20" y="25" width="200" height="80" rx="10" class="bx"/><text x="120" y="55" text-anchor="middle" class="b">G2C: Citizens</text><text x="120" y="80" text-anchor="middle" class="sm">licence renewal, tax</text>
<rect x="460" y="25" width="200" height="80" rx="10" class="bx"/><text x="560" y="55" text-anchor="middle" class="b">G2B: Business</text><text x="560" y="80" text-anchor="middle" class="sm">forms, less paperwork</text>
<rect x="20" y="235" width="200" height="80" rx="10" class="bx"/><text x="120" y="265" text-anchor="middle" class="b">G2G: Departments</text><text x="120" y="290" text-anchor="middle" class="sm">share one database</text>
<rect x="460" y="235" width="200" height="80" rx="10" class="bx"/><text x="560" y="265" text-anchor="middle" class="b">G2E: Employees</text><text x="560" y="290" text-anchor="middle" class="sm">leave, salary, holidays</text></svg>` }
  ],
  scen: [
    { t: 'Paying the kirana bill', q: 'Aaji pays ₹240 at the kirana shop by scanning the shop\'s QR code in the BHIM app. Which mode of payment is this? Which form of e-commerce?', a: `<b>Mobile payment</b> (UPI through BHIM): the customer scans a code in a mobile app. Because it is done on a wireless handheld device (smartphone), it is also <b>M-commerce</b>.` },
    { t: 'Topping up before a trip', q: 'Rohan adds ₹1,000 to his Paytm Wallet on Monday and uses it to pay for metro tickets all week. What kind of account is this?', a: `An <b>e-wallet</b>: a <b>pre-paid</b> account where money is stored first for future online transactions. It is protected with a password.` },
    { t: 'Biscuit company and supermarket', q: 'A supermarket chain\'s computer sends purchase orders directly to a biscuit company\'s computer in a fixed standard format, and the company\'s computer sends back invoices. No paper is printed. What is this called?', a: `<b>EDI (Electronic Data Interchange)</b>: computer-to-computer exchange of strictly formatted business documents. The two companies are <b>trading partners</b>, and purchase orders and invoices are the two most common EDI documents.` },
    { t: 'Name the e-governance type', q: 'Classify: (a) Rekha renews her driving licence online. (b) A teacher in a government school checks her leave balance on the portal. (c) The RTO and police share the same vehicle database. (d) A company downloads compliance forms from a government site.', a: `(a) <b>G2C</b> (b) <b>G2E</b> (c) <b>G2G</b> (d) <b>G2B</b>. Tip: look at <b>who is on the other side</b> of the government: citizen, employee, another department, or a business.` },
    { t: 'Online shopping safety', q: 'When Neha types her card details on a shopping site, the address shows "https" with a padlock. A hacker on the same Wi-Fi captures the data but cannot read it. Which security measures are working?', a: `<b>Encryption</b>: the card details were converted from plain text into cipher text between browser and server, so the hacker sees only code. The padlock means the site has a <b>digital certificate</b> issued by a trusted authority (PKI), proving the site is genuine.` },
    { t: 'A signed government order', q: 'A college receives a scholarship GR as a PDF from the state government. How can it be sure the PDF is really from the department and nobody changed the amount?', a: `By checking the <b>digital signature</b> on it. A digital signature uses asymmetric cryptography to guarantee the <b>authenticity</b> of the document and to prove it is <b>original and unmodified</b>.` }
  ],
  mist: [
    'Writing "M-commerce can be used through a desktop computer" → <b>False</b>. M-commerce uses <b>wireless handheld devices</b> (smartphones, tablets) without needing a desktop.',
    'Calling holiday-balance checking G2C → It is <b>G2E</b> (Government to Employee). G2E is the internal part of G2G.',
    'Saying "cipher text is readable" → <b>Plain text</b> is readable; <b>cipher text</b> is the coded, non-readable form.',
    'Mixing up symmetric and asymmetric → <b>Symmetric = private-key</b> (one shared key). <b>Asymmetric = public-key</b> (a key pair). Digital signatures use <b>asymmetric</b>.',
    'Writing an e-wallet is "post-paid" or "a bank loan" → An e-wallet is a <b>pre-paid</b> account.'
  ],
  qa: [
    { q: 'Explain M-Commerce. (Textbook Q6.2)', a: `<b>M-commerce (Mobile commerce)</b> is the buying and selling of goods and services through wireless handheld devices such as smartphones and tablets. As a form of e-commerce, it lets users access online shopping platforms without needing a desktop computer.<br><b>Applications:</b> mobile banking, ticket booking, e-bill payment, online auctions, stock market trading.` },
    { q: 'Describe the process of encryption. (Textbook Q6.3)', a: `Encryption is used on the Internet to protect user information (passwords, payment information, personal data) sent between a browser and a server. It has two processes:<ol><li><b>Encryption</b>: converts plain text (readable form of data) into cipher text (coded, non-readable form).</li><li><b>Decryption</b>: the exact opposite; converts cipher text back into plain text.</li></ol>Plain text → [Encryption] → Cipher text → [Decryption] → Plain text.<br><b>Types:</b> (1) Symmetric (private-key) encryption, (2) Asymmetric (public-key) encryption.` },
    { q: 'What is e-governance? Write any four advantages. (Textbook Q6.4 and Q6.8)', a: `<b>E-governance</b> is the implementation of information technology in government processes and functions to achieve simple, moral, accountable and transparent governance. Its purpose is to simplify processes for government, citizens and businesses at national, state and local levels. It delivers SMART government (Simple, Moral, Accountable, Responsive, Transparent).<br><b>Advantages:</b> (1) reduced corruption, (2) high transparency, (3) increased convenience, (4) reduction in overall cost. (Also: direct participation of constituents, expanded reach of government.)` },
    { q: 'Which are the different types of e-governance? (Textbook Q6.6)', a: `<ol><li><b>G2C (Government to Citizen)</b>: public services for citizens, e.g. licence renewal, paying tax.</li><li><b>G2B (Government to Business)</b>: services exchanged between government and businesses; removes paperwork, saves time and cost.</li><li><b>G2G (Government to Government)</b>: departments and agencies share the same database; local or international.</li><li><b>G2E (Government to Employee)</b>: online facilities for employees, e.g. applying for leave, salary records, holiday balance.</li></ol>` },
    { q: 'State two examples of G2E services. (Textbook Q6.7)', a: `(1) Applying for leave online. (2) Reviewing salary payment records. (Also: checking the balance of holidays, human resource training.)` },
    { q: 'Write a short note on EDI. / Differentiate digital signature and digital certificate.', a: `<b>EDI</b> is the electronic interchange of business information using a standardized format, so one company sends information to another electronically instead of on paper. Partners are called trading partners; the most common documents are purchase orders and invoices. It is a computer-to-computer interchange of strictly formatted documents.<div class="tbl"><table><tr><th>Digital signature</th><th>Digital certificate</th></tr><tr><td>Also called an electronic signature</td><td>Also called a public key or identity certificate</td></tr><tr><td>Proves a document is authentic, original and unmodified</td><td>An electronic "password" to exchange data securely using PKI</td></tr><tr><td>Uses asymmetric cryptography; direct transfer between two partners</td><td>Issued by a supreme (trusted) authority to authorised partners</td></tr></table></div>` }
  ]
},

/* ======================= DAY 30: Full revision and mock test ======================= */
30: {
  notes: [
    { h: 'Chapter 1: Advanced Web Designing (highest-value points)', html: `<ul><li><b>HTML5 input types (14):</b> color, date, datetime-local, email, file, image, month, number, range (default <b>0 to 100</b>), search, tel, time, url, week. <code>type="image"</code> makes an image work as a submit button.</li>
<li><b>Input restrictions:</b> disabled, max, min, <b>pattern</b> (regular expression), readonly, <b>placeholder</b>, <b>required</b>, autocomplete, autofocus, height/width (only for type image), <b>multiple</b> (email, file).</li>
<li><b><code>&lt;meta&gt;</code></b>: empty tag inside <code>&lt;head&gt;</code>. Attributes: name (author, description, keywords, copyright), content, charset (UTF-8, Big5), http-equiv (refresh, content-type, expires, set-cookie).</li>
<li><b>CSS rule</b> = selector + declaration block: <code>p{color:red; font-size:20px}</code>. <b>3 types:</b> inline (style attribute), internal/embedded (<code>&lt;style&gt;</code> in head), external (.css file joined with <code>&lt;link rel="stylesheet" href="a.css"&gt;</code>).</li>
<li><b>Selectors:</b> id (<code>#</code>), class (<code>.</code>), universal (<code>*</code>), group (<code>h1,p</code>). <b>position:</b> static (default), fixed, relative, absolute. <b>float:</b> left, right, none (default). <b>display:</b> block, inline, none.</li>
<li><b>Lists:</b> <code>&lt;ol&gt;</code> (type 1, A, a, I, i; start), <code>&lt;ul&gt;</code> (disc, circle, square), <code>&lt;dl&gt;</code> with dt, dd.</li>
<li><b>Media:</b> <code>&lt;audio&gt;</code>, <code>&lt;video&gt;</code> with autoplay, controls, loop, muted, src; <code>&lt;source&gt;</code> gives multiple formats. <b>Image map:</b> <code>&lt;map name&gt;</code> + <code>&lt;area shape coords href alt&gt;</code>, joined by <code>usemap="#name"</code>; shapes rect, circle, poly. <b>iframe:</b> src, srcdoc, name, height, width.</li>
<li><b>Hosting types:</b> shared, free, dedicated.</li></ul>` },

    { h: 'Chapter 2: SEO', html: `<ul><li><b>SEO</b> = Search Engine Optimization: improving a site so it appears higher in search results.</li>
<li><b>On-page SEO</b> (inside your page: title, meta, alt, keywords, content, speed) vs <b>off-page SEO</b> (outside: backlinks, social media).</li>
<li><b>White hat</b> = ethical techniques that follow search-engine rules. <b>Black hat</b> = manipulative techniques that can get the site banned. White hat: relevant content, well-labelled images, relevant links, good spelling and grammar, standard-compliant HTML, unique titles. Black hat: duplicate content, invisible text and stuffed keywords, cloaking (redirecting the user to another page), links from non-relevant sites.</li>
<li><b>Title:</b> up to <b>60 characters</b>. <b>Meta description:</b> between <b>70 and 160 characters</b>. Images need the <b>alt</b> attribute.</li>
<li><b>robots.txt</b> tells search-engine robots which pages not to crawl. <b>SEO audit</b> tools: SEOptimer, Seomator.</li></ul>
<div class="note exam"><b>Match</b>Image optimization → alt attribute; links to Twitter/Facebook → social media optimization; description about author → meta tag; white hat strategy → SEO technique.</div>` },

    { h: 'Chapter 3: Advanced JavaScript', html: `<ul><li><b>Features:</b> lightweight, interpreted, object-oriented scripting, platform independent, client-side scripting. <b>Client-side</b> runs in the browser (validation); <b>server-side</b> runs on the web server (dynamic pages).</li>
<li><b>switch:</b> <code>break</code> after each case; <code>default</code> is optional. <b>Loops:</b> for, while, do…while. <code>break</code> exits; <code>continue</code> skips to the next round.</li>
<li><b>DOM:</b> document properties head, title, URL, body; methods write(), writeln(), getElementById(); <b>innerHTML</b> changes content.</li>
<li><b>window</b> (parent of all objects): properties name, location, document, closed; methods alert, confirm, prompt, open, close, blur, focus, print, setTimeout.</li>
<li><b>Events:</b> onblur, onfocus, onchange, onselect, onsubmit, onreset, onload, onunload, plus mouse and key events.</li>
<li><b>Built-in objects:</b> String (length, charAt, indexOf, substr(start,len), substring(start,end), toUpperCase, trim), Math (ceil, floor, round, max, min, pow, sqrt, random), Date (getDay 0 to 6, getMonth <b>0 to 11</b>), Number, Array (push, pop, sort, reverse).</li>
<li><b>Correct code:</b> <code>setTimeout(next, 4000)</code>, not <code>next()</code>; use <code>toFixed()</code>, not "isFixed".</li></ul>` },

    { h: 'Chapter 4: Emerging Technologies', html: `<ul><li><b>IoT:</b> network of devices with electronics, software, <b>sensors, actuators</b> and connectivity. Advantages: resource use, less effort, time saving, data collection, security. Disadvantages: <b>privacy, complexity</b>. Applications: smart lighting, thermostats, locks, cameras, traffic signals.</li>
<li><b>Cloud:</b> on-demand network access to a shared pool of resources. Models: <b>IaaS</b> (AWS EC2, Azure VM, GCE), <b>PaaS</b> (tools to develop/test/host), <b>SaaS</b> (G Suite, GitHub, SAP, Slack, Dropbox). Types: public, private, hybrid. Benefits: cost saving, reliable, mobility.</li>
<li><b>AI:</b> intelligent machines that work and react like humans. Subfields: ML, neural networks, deep learning, cognitive computing, computer vision, NLP. Disadvantages: high cost, unemployment.</li>
<li><b>5G:</b> fifth generation; faster than 4G LTE; mmWave (huge data, short distance, blocked by walls); small cells; up to a million devices per km². Applications: games, automated vehicles, virtual classrooms.</li></ul>` },

    { h: 'Chapter 5: Server-Side Scripting (PHP)', html: `<ul><li><b>PHP</b> = Hypertext Preprocessor; open source, interpreted, runs on the server, file extension <b>.php</b>, code inside <code>&lt;?php ... ?&gt;</code>, <code>echo</code> prints, <code>.</code> joins strings. <b>Loosely typed.</b></li>
<li><b>Variables</b> start with <code>$</code> then a letter or _; <b>names are case sensitive</b> (keywords and function names are not). <b>Scope:</b> local, global (<code>global</code> keyword or <code>$GLOBALS[]</code>), static.</li>
<li><b>Data types (6):</b> String, Integer, Float, Boolean, Array, NULL. <code>var_dump()</code> shows type and value. Comments: <code>//</code>, <code>#</code>, <code>/* */</code>.</li>
<li><b>String functions:</b> strlen, str_word_count, strrev, strpos, str_replace, substr, strtolower, ucwords, trim. <b>Arrays:</b> indexed, associative (<code>"key"=&gt;value</code>), multidimensional; <code>count()</code>; <code>foreach</code>.</li>
<li><b>Forms:</b> <code>$_GET</code> (data visible in URL, size limit, bookmarkable, never for passwords) vs <code>$_POST</code> (hidden, no size limit, file upload).</li>
<li><b>Database:</b> PDO, <code>new PDO("pgsql:host=localhost;dbname=college", $user, $pass)</code>, try/catch PDOException, <code>prepare()</code> + <code>execute()</code>. <b>Cookie</b> is stored on the user's computer; <b>session</b> on the server.</li></ul>
<pre class="code"><code>&lt;?php
function vote($age) {
  if ($age &gt;= 18) echo "Eligible to vote";
  else echo "Not eligible";
}
vote(19);
?&gt;</code></pre>` },

    { h: 'Chapter 6: E-Commerce and E-Governance', html: `<ul><li><b>E-commerce:</b> buying and selling goods or services through an electronic medium such as the Internet. 7-row table vs traditional commerce (manual/automatic, hours/24×7, face to face/screen to face, local/global, payment, instant/late delivery).</li>
<li><b>Types:</b> B2C (Amazon, Flipkart), B2B (wholesaler, Tata Communications), C2C (OLX, Quikr), C2B (loan comparison, blogger, eBay).</li>
<li><b>Trade cycle:</b> pre-sales (search, negotiate) → execution (order, delivery) → settlement (invoice, payment) → after-sales (warranty, service).</li>
<li><b>Payments:</b> credit card, mobile payment (UPI, BHIM), bank transfer (NEFT, IMPS), e-wallet (<b>pre-paid</b>). <b>Forms:</b> M-commerce (handheld devices), social commerce (Facebook, Instagram). <b>EDI:</b> paperless, computer-to-computer, purchase orders and invoices.</li>
<li><b>E-governance:</b> SMART; G2C (licence, tax), G2B, G2G (shared database), G2E (leave, holiday balance). Digital India 1 July 2015; UMANG 1,200+ services.</li>
<li><b>Security:</b> encryption (plain → cipher; symmetric/asymmetric), digital signature (authentic, unmodified), digital certificate (PKI).</li></ul>` },

    { h: 'How to write the paper', html: `<ol><li><b>Multi-correct MCQs are all or nothing.</b> Tick exactly the number asked (two or three).</li>
<li><b>"Difference between" = a table</b> with at least 3 to 4 rows.</li>
<li><b>Short answers</b>: definition + 3 to 4 points + one example.</li>
<li><b>Programs</b>: full skeleton (<code>&lt;!DOCTYPE html&gt;</code>, html, head, body, script, or <code>&lt;?php ?&gt;</code>), indent, comment key lines. Step marks are given.</li>
<li><b>Exact spellings:</b> getElementById, innerHTML, charAt, toUpperCase, datetime-local, srcdoc, usemap, $_POST, str_word_count.</li>
<li>Theory follows the <b>book</b>; practical code must <b>run</b>.</li></ol>` }
  ],
  figs: [
    { cap: 'The whole book on one page: the must-know items of each chapter.', svg: `<svg viewBox="0 0 690 335" role="img" aria-label="Six coloured boxes, one per chapter, each listing three key topics: web design, SEO, JavaScript, emerging technologies, PHP, e-commerce">
<text x="345" y="25" text-anchor="middle" class="lg">IT Std XII: six chapters at a glance</text>
<rect x="15" y="40" width="210" height="135" rx="10" class="c1"/><text x="120" y="68" text-anchor="middle" class="b w">1 Web design</text><text x="120" y="95" text-anchor="middle" class="sm w">input types, meta</text><text x="120" y="118" text-anchor="middle" class="sm w">CSS types, position</text><text x="120" y="141" text-anchor="middle" class="sm w">media, image map</text><text x="120" y="164" text-anchor="middle" class="sm w">iframe, hosting</text>
<rect x="240" y="40" width="210" height="135" rx="10" class="c2"/><text x="345" y="68" text-anchor="middle" class="b w">2 SEO</text><text x="345" y="95" text-anchor="middle" class="sm w">on-page, off-page</text><text x="345" y="118" text-anchor="middle" class="sm w">white hat, black hat</text><text x="345" y="141" text-anchor="middle" class="sm w">title 60, desc 70-160</text><text x="345" y="164" text-anchor="middle" class="sm w">alt, robots.txt</text>
<rect x="465" y="40" width="210" height="135" rx="10" class="c3"/><text x="570" y="68" text-anchor="middle" class="b w">3 JavaScript</text><text x="570" y="95" text-anchor="middle" class="sm w">switch, loops</text><text x="570" y="118" text-anchor="middle" class="sm w">DOM, innerHTML</text><text x="570" y="141" text-anchor="middle" class="sm w">window, events</text><text x="570" y="164" text-anchor="middle" class="sm w">String, Math, Date</text>
<rect x="15" y="190" width="210" height="135" rx="10" class="c4"/><text x="120" y="218" text-anchor="middle" class="b w">4 Emerging tech</text><text x="120" y="245" text-anchor="middle" class="sm w">IoT: sensor, actuator</text><text x="120" y="268" text-anchor="middle" class="sm w">IaaS, PaaS, SaaS</text><text x="120" y="291" text-anchor="middle" class="sm w">AI subfields</text><text x="120" y="314" text-anchor="middle" class="sm w">5G, mmWave, cells</text>
<rect x="240" y="190" width="210" height="135" rx="10" class="c5"/><text x="345" y="218" text-anchor="middle" class="b w">5 PHP</text><text x="345" y="245" text-anchor="middle" class="sm w">$var, scope, 6 types</text><text x="345" y="268" text-anchor="middle" class="sm w">strings, 3 arrays</text><text x="345" y="291" text-anchor="middle" class="sm w">GET vs POST</text><text x="345" y="314" text-anchor="middle" class="sm w">PDO, cookie, session</text>
<rect x="465" y="190" width="210" height="135" rx="10" class="c6"/><text x="570" y="218" text-anchor="middle" class="b w">6 E-commerce</text><text x="570" y="245" text-anchor="middle" class="sm w">B2C, B2B, C2C, C2B</text><text x="570" y="268" text-anchor="middle" class="sm w">trade cycle, payments</text><text x="570" y="291" text-anchor="middle" class="sm w">EDI, G2C to G2E</text><text x="570" y="314" text-anchor="middle" class="sm w">encryption, signature</text></svg>` },
    { cap: 'How the coding chapters fit together: the browser runs HTML, CSS and JavaScript; the server runs PHP; PHP talks to the database with PDO.', svg: `<svg viewBox="0 0 680 270" role="img" aria-label="Browser with HTML CSS and JavaScript sends a request to the web server running PHP, which talks to a database through PDO and sends back an HTML response"><defs><marker id="a30f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arr"/></marker></defs>
<rect x="20" y="40" width="190" height="110" rx="10" class="c3"/><text x="115" y="70" text-anchor="middle" class="b w">Browser (client)</text><text x="115" y="96" text-anchor="middle" class="sm w">HTML + CSS + JS</text><text x="115" y="120" text-anchor="middle" class="sm w">form validation</text>
<rect x="250" y="40" width="190" height="110" rx="10" class="c5"/><text x="345" y="70" text-anchor="middle" class="b w">Web server</text><text x="345" y="96" text-anchor="middle" class="sm w">PHP runs here</text><text x="345" y="120" text-anchor="middle" class="sm w">$_GET / $_POST</text>
<rect x="480" y="40" width="180" height="110" rx="10" class="bx"/><text x="570" y="70" text-anchor="middle" class="b">Database</text><text x="570" y="96" text-anchor="middle" class="sm">PostgreSQL</text><text x="570" y="120" text-anchor="middle" class="sm">via PDO</text>
<line x1="210" y1="75" x2="248" y2="75" class="ln" marker-end="url(#a30f2)"/><line x1="250" y1="120" x2="212" y2="120" class="ln" marker-end="url(#a30f2)"/>
<line x1="440" y1="75" x2="478" y2="75" class="ln" marker-end="url(#a30f2)"/><line x1="480" y1="120" x2="442" y2="120" class="ln" marker-end="url(#a30f2)"/>
<text x="340" y="190" text-anchor="middle" class="sm">1. The browser sends form data to the server (GET or POST).</text>
<text x="340" y="215" text-anchor="middle" class="sm">2. PHP reads or saves data in the database using PDO.</text>
<text x="340" y="240" text-anchor="middle" class="sm">3. The server sends back plain HTML; the browser shows it.</text></svg>` }
  ],
  scen: [
    { t: 'Ch 1: Admission form', q: 'A college wants a form where the student must enter an email, pick a date of birth from a calendar, and the "Roll number" field must not be left empty. Which input types and attribute?', a: `<code>&lt;input type="email"&gt;</code>, <code>&lt;input type="date"&gt;</code>, and the <b>required</b> attribute on the roll number: <code>&lt;input type="number" name="roll" required&gt;</code>. The browser itself checks the email format and blocks submission if a required field is empty.` },
    { t: 'Ch 2: Site not showing in Google', q: 'Meera\'s bakery site has the title "Home" and images without alt text. Suggest three white-hat SEO fixes.', a: `(1) A clear <code>&lt;title&gt;</code> of up to 60 characters, e.g. "Meera's Bakery, Thane: Fresh Cakes". (2) A meta description of 70 to 160 characters. (3) <b>alt</b> text on every image. These are on-page, white-hat techniques. Getting backlinks from local food blogs helps off-page SEO.` },
    { t: 'Ch 3: What is the output?', q: `<pre class="code"><code>var s = "Mumbai";
document.write(s.charAt(2) + s.length);</code></pre>`, a: `Output: <b>m6</b>. Indexes start at 0: M(0) u(1) <b>m(2)</b>. <code>s.length</code> is 6. A string plus a number gives string joining, so "m" + 6 = "m6".` },
    { t: 'Ch 4: Smart farm', q: 'A farmer in Nashik puts soil-moisture sensors in his vineyard. The data is stored on Google Cloud and a pump starts automatically when the soil is dry. Name the technologies.', a: `<b>IoT</b>: sensors collect data and an <b>actuator</b> (the pump switch) acts. <b>Cloud computing</b> (a public cloud) stores and processes the data. If software learns from past data to predict when water is needed, that is <b>AI (machine learning)</b>.` },
    { t: 'Ch 5: What is the output?', q: `<pre class="code"><code>&lt;?php
$a = array(10, 20, 30);
echo count($a) . " " . strrev("abc");
?&gt;</code></pre>`, a: `Output: <b>3 cba</b>. <code>count($a)</code> gives the number of elements (3). <code>strrev()</code> reverses a string. The dot operator joins them with a space between.` },
    { t: 'Ch 6: Login form security', q: 'A bank\'s PHP login form sends the password. Which form method should it use, and what protects the password on the way?', a: `Use <b>POST</b> (<code>$_POST</code>), because GET shows data in the URL and must never be used for passwords (Ch 5). On the way, <b>encryption</b> turns the password into cipher text, and the site's <b>digital certificate</b> (https padlock) proves the bank's site is genuine (Ch 6).` }
  ],
  mist: [
    'Ticking only one option in a "select two" MCQ → Multi-correct MCQs are all or nothing. Tick <b>exactly</b> the number asked.',
    'Writing <code>getElementByID</code> or <code>innerHtml</code> → Exact spelling is <code>getElementById</code> and <code>innerHTML</code>. JavaScript is case sensitive.',
    'Saying PHP function names are case sensitive → In PHP, <b>variable names</b> are case sensitive; keywords and function names are <b>not</b>.',
    'Saying getMonth() returns 1 to 12 → It returns <b>0 to 11</b> (January = 0). getDay() returns 0 to 6 (Sunday = 0).',
    'Mixing up G2C and G2E, or B2B and B2C → Ask "who is on the other side?" Citizen = G2C, employee = G2E; shop buying to resell = B2B, final customer = B2C.'
  ],
  qa: [
    { q: 'Ch 1: Explain the three types of CSS with an example of each.', a: `<ol><li><b>Inline CSS</b>: written in the <code>style</code> attribute of one tag: <code>&lt;p style="color:red"&gt;Hi&lt;/p&gt;</code>.</li><li><b>Internal (embedded) CSS</b>: written inside <code>&lt;style&gt;</code> in the <code>&lt;head&gt;</code>; applies to that one page: <code>&lt;style&gt; h1{color:blue} &lt;/style&gt;</code>.</li><li><b>External CSS</b>: rules saved in a separate <code>.css</code> file (no HTML tags), linked with <code>&lt;link rel="stylesheet" href="style.css"&gt;</code>; one file styles many pages.</li></ol>` },
    { q: 'Ch 2: Differentiate between white hat and black hat SEO.', a: `<div class="tbl"><table><tr><th>White hat SEO</th><th>Black hat SEO</th></tr><tr><td>Techniques that follow search-engine guidelines</td><td>Techniques that are manipulative and break the guidelines</td></tr><tr><td>Relevant content, well-labelled images, relevant links, standard-compliant HTML, unique page titles</td><td>Duplicate content, invisible text and stuffed keywords, cloaking, links from non-relevant sites</td></tr><tr><td>Long-lasting results</td><td>Risk of the site being penalised or banned</td></tr></table></div>` },
    { q: 'Ch 3: Write a JavaScript program to check whether a number entered by the user is prime.', a: `<pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;&lt;head&gt;&lt;title&gt;Prime&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
&lt;script&gt;
var n = parseInt(prompt("Enter a number"));
var prime = n &gt; 1;
for (var i = 2; i &lt;= Math.sqrt(n); i++) {
  if (n % i == 0) { prime = false; break; }
}
if (prime) document.write(n + " is a prime number");
else document.write(n + " is not a prime number");
&lt;/script&gt;
&lt;/body&gt;&lt;/html&gt;</code></pre>` },
    { q: 'Ch 4: Explain the models of cloud computing in brief.', a: `<b>IaaS</b>: access to storage, networking and servers on demand; scalable; user manages apps and data (AWS EC2, Azure VM, GCE). <b>PaaS</b>: a ready platform with tools to develop, test and host apps; provider manages OS, security and backups. <b>SaaS</b>: ready software over the Internet by subscription; nothing to install (G Suite, Slack, Dropbox).` },
    { q: 'Ch 5: Differentiate between GET and POST methods.', a: `<div class="tbl"><table><tr><th>GET ($_GET)</th><th>POST ($_POST)</th></tr><tr><td>Data is visible in the URL</td><td>Data is not visible in the URL</td></tr><tr><td>Limited amount of data</td><td>No limit on data size</td></tr><tr><td>Page can be bookmarked</td><td>Page cannot be bookmarked</td></tr><tr><td>Never use for passwords or sensitive data</td><td>Used for sensitive data and file upload</td></tr></table></div>` },
    { q: 'Ch 6: Match the following: (1) M-commerce (2) Cipher text (3) EDI (4) Wholesaler-to-retailer (5) Licence renewal (6) Online leave for employees (7) Agencies share same database.', a: `(1) E-bill payment (2) Coded form of data (3) Paperless exchange of information (4) B2B (5) G2C (6) G2E (7) G2G.` }
  ]
}

});
