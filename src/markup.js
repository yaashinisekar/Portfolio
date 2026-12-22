import { me, films, projects, counters, facts, journey, achievements, certs } from './data.js';

const label = (t) => `<p class="label"><i></i>${t}<s></s></p>`;
const arc = `<svg class="arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 Q50 -100 100 100 Z"/></svg>`;
const ext = 'target="_blank" rel="noopener noreferrer"';
const pad = (n) => String(n).padStart(2, '0');
const portrait = './media/portrait.webp';

const dial = () => {
  let s = '';
  const pt = (a, r) => [300 + r * Math.sin(a), 300 - r * Math.cos(a)].map((v) => v.toFixed(1));
  for (let q = 0; q <= 16; q++) {
    const a = (q / 16) * (5 * Math.PI / 3), year = q % 4 === 0;
    const [x1, y1] = pt(a, 250), [x2, y2] = pt(a, year ? 226 : 238);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${year ? 'yr' : 'qt'}"/>`;
    if (year) { const [x, y] = pt(a, 280); s += `<text x="${x}" y="${y}">${2023 + q / 4}</text>`; }
  }
  const [ex, ey] = pt(5 * Math.PI / 3, 250);
  const d = `M300 50 A250 250 0 1 1 ${ex} ${ey}`;
  return `<svg viewBox="0 0 600 600" aria-hidden="true"><path class="track" d="${d}"/><path class="fill" d="${d}" pathLength="1"/>${s}<g class="hand"><line x1="300" y1="300" x2="300" y2="72"/><circle cx="300" cy="72" r="9"/></g></svg>`;
};

export const markup = `
<header class="top">
  <a href="#hero" class="mark" data-go="hero" aria-label="Yaashini C. Home">${me.first}<i></i></a>
  <nav aria-label="Primary">${['about', 'work', 'projects', 'skills', 'journey', 'contact'].map((s) => `<a href="#${s}" data-go="${s}">${s[0].toUpperCase() + s.slice(1)}</a>`).join('')}</nav>
  <a class="res" href="${me.resume}" ${ext} aria-label="Open Resume PDF">Resume ↗</a>
</header>
<main>
<section class="scene" id="hero" data-story="0"><div class="stage"><div class="inner">
  <canvas id="ring" aria-hidden="true"></canvas>
  <div class="shade"></div>
  <img class="me" src="${portrait}" alt="Portrait of ${me.name}" width="892" height="1381" fetchpriority="high">
  <div class="intro">
    <p class="mono">Hi, I'm Yaashini</p>
    <h1><span><b>Full Stack</b></span><span><b><em>Developer</em></b></span></h1>
    <p class="mono hero-stack">React.js • Java Spring Boot • UI/UX • Data Analytics</p>
    <a class="pill" href="#work" data-go="work"><i>→</i>See my work</a>
  </div>
  <blockquote><p>From <strong>thoughtful design</strong> to <strong>reliable code</strong>, I build experiences that work.</p><footer class="sign">${me.name}</footer></blockquote>
</div></div></section>

<section class="scene" id="about" data-story="5"><div class="stage"><div class="inner door">
  <div class="about">
    <figure><div class="frame"><img src="${portrait}" alt="Portrait of ${me.name}" width="892" height="1381" loading="lazy"></div><figcaption class="mono">${me.name} · Coimbatore</figcaption></figure>
    <div class="about-text">
      ${label('About me')}
      <h2>I build complete applications, <em>from design to deployment.</em></h2>
      <p>B.Tech Information Technology student with hands-on experience building full-stack applications using React.js, Java Spring Boot and MySQL, backed by UI/UX design and data analytics skills.</p>
      <dl>${facts.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
  </div>
  <div class="panel"><div class="grid4"></div><span class="why">WHY</span></div>
  <div class="leaves"><div class="leaf l"></div><div class="leaf r"></div></div>
  <svg class="wires" aria-hidden="true">${counters.map(() => '<path pathLength="1"/>').join('')}</svg>
  <div class="arch-copy"><p class="mono">Why me</p><h2>Ideas that ship as <em>working software</em></h2><p>I plan the screens and the API contracts before I write the code.</p><span class="sign">${me.name}</span></div>
  ${counters.map((c, i) => `<div class="count c${i}"><b data-n="${c.n}" data-dec="${c.dec || 0}">0</b><span class="mono">${c.cap}</span></div>`).join('')}
  <p class="hint mono">Scroll to open the door</p>
</div></div></section>

<section class="scene" id="work" data-story="6"><div class="stage"><div class="inner studio">
  <div class="floor"></div>
  <header class="work-head">${label('Selected work')}<p class="mono">Now screening</p><p class="big-count"><b>01</b> / ${pad(films.length)}</p></header>
  <div class="reel">${films.map((f) => `<div class="film"><video muted loop playsinline preload="none" poster="./media/${f.file}.webp" data-file="${f.file}" aria-label="${f.kind}: ${f.title}"></video><canvas width="320" height="180" aria-hidden="true"></canvas></div>`).join('')}</div>
  <div class="work-info">${films.map((f, i) => `<article><p class="mono">${f.kind} · sample data</p><h3>${f.title}</h3><p>${f.line}</p><button class="link mono" data-watch="${i}" aria-label="Watch ${f.kind} ${f.title} full screen">Watch full screen ↗</button></article>`).join('')}</div>
</div></div></section>

<section class="scene rise" id="projects" data-story="3">${arc}<div class="stage"><div class="inner">
  <header class="core-head">${label('Core projects')}<p class="big-count"><b>01</b> / ${pad(projects.length)}</p></header>
  ${projects.map((p) => `<article class="proj" data-id="${p.id}">
    <div class="story">
      <p class="mono blue">${p.kind}</p><h3>${p.name}</h3><p class="hook">${p.hook}</p>
      <div class="beats">${p.beats.map(([c, t]) => `<div><span class="mono">${c}</span><p>${t}</p></div>`).join('')}</div>
      <div class="dots"><i></i><i></i><i></i></div>
      <p class="mono stack">${p.stack}</p>
      <a class="pill dark" href="${p.repo}" ${ext}>View on GitHub<i>↗</i></a>
    </div>
    <div class="browser"><div class="bar"><i></i><i></i><i></i><span>${p.url}</span><em>illustration</em></div><div class="mock ${p.id}">${p.id === 'quiz' ? `
      <div class="m m0"><h4>Sign in</h4><div class="roles"><b>Admin<small>manage questions</small></b><b>User<small>take quizzes</small></b></div></div>
      <div class="m m1"><div class="mrow"><span>Question 3 of 10</span><b class="timer">17:42</b></div><h4>Which hook runs a side effect?</h4>${['useState', 'useEffect', 'useMemo', 'useRef'].map((o, i) => `<div class="opt${i === 1 ? ' on' : ''}">${o}</div>`).join('')}</div>
      <div class="m m2"><div class="ring-score"><b>8/10</b></div><div class="cells">${Array.from({ length: 10 }, (_, i) => `<i class="${i === 3 || i === 7 ? 'no' : ''}">${i === 3 || i === 7 ? '✕' : '✓'}</i>`).join('')}</div></div>` : `
      <div class="m m0"><h4>New expense</h4>${[['Food', '₹3,200'], ['Transport', '₹900'], ['Shopping', '₹2,300'], ['Books', '₹600']].map(([a, b]) => `<div class="opt"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
      <div class="m m1"><h4>REST API</h4>${[['POST', '/auth/login'], ['GET', '/transactions'], ['POST', '/transactions'], ['GET', '/budgets']].map(([a, b]) => `<div class="opt"><b>${a}</b><span>${b}</span></div>`).join('')}<div class="opt on">JWT verified</div></div>
      <div class="m m2"><h4>This month</h4><div class="chart">${[45, 62, 52, 78, 66, 94].map((h) => `<i style="--h:${h}%"></i>`).join('')}</div><div class="alert">Shopping is over its ₹1,800 cap</div></div>`}</div></div>
  </article>`).join('')}
  <div class="tabs">${projects.map((p, i) => `<button class="mono" data-tab="${i}"><b>${pad(i + 1)}</b> ${p.name}</button>`).join('')}</div>
</div></div></section>

<section class="scene rise" id="skills" data-story="1">${arc}<div class="stage"><div class="inner">
  <header>${label('Skills')}<h2>The stack, <em>in your hands</em></h2>
    <p class="legend mono"><span class="k0">Languages &amp; Backend</span><span class="k1">Frontend &amp; Database</span><span class="k2">Design &amp; Analytics · Tools</span></p>
    <p class="mono hint2">Push them around, or pick one up</p></header>
  <div class="pit"></div>
</div></div></section>

<section class="scene rise" id="journey" data-story="3.5">${arc}<div class="stage"><div class="inner">
  <header>${label('Journey')}<h2>Education and <em>achievements</em></h2></header>
  <div class="dial">${dial()}<b class="year">2023</b></div>
  <div class="miles">${journey.map((j) => `<article><p class="mono">${j.period}</p><h3>${j.title}</h3><p class="place">${j.place}</p><p>${j.line}</p></article>`).join('')}</div>
</div></div></section>

<section class="scene rise" id="recognition" data-story="3">${arc}<div class="stage"><div class="inner">
  <header>${label('Recognition')}<h2>The numbers, and <em>the paper</em></h2></header>
  <div class="nums">
    <p class="mono"><b class="ach-i">01</b> / ${pad(achievements.length)} · Achievements</p>
    <div class="ach-box">${achievements.map((a) => `<article><b data-n="${a.n}" data-dec="${a.dec || 0}" data-fill="${a.fill}">0</b><p>${a.cap}</p><span class="mono">${a.sub}</span></article>`).join('')}</div>
    <div class="prog"><i></i></div>
  </div>
  <div class="register">
    <p class="mono">Certifications · <b class="cert-n">0</b> / ${certs.length}</p>
    <ol>${certs.map(([n, by], i) => `<li><span class="mono">${pad(i + 1)}</span><b>${n}</b><span class="mono">${by}</span><s></s></li>`).join('')}</ol>
  </div>
</div></div></section>

<section class="scene rise" id="contact" data-story="0">${arc}<div class="stage"><div class="inner">
  <div class="mid">
    ${label('Contact')}
    <h2>Have an idea? Let's <em>build it calmly.</em></h2>
    <button class="pill email" type="button" aria-label="Copy email address ${me.email}">${me.email}<i>⧉</i></button>
    <form class="contact-form" novalidate>
      <div class="form-row">
        <label class="field"><span class="mono">Name</span><input type="text" name="name" autocomplete="name" placeholder="Your name" required></label>
        <label class="field"><span class="mono">Email</span><input type="email" name="email" autocomplete="email" placeholder="you@example.com" required></label>
      </div>
      <label class="field"><span class="mono">Message</span><textarea name="message" rows="2" placeholder="Tell me about the role or project" required></textarea></label>
      <div class="form-foot">
        <button class="pill dark submit-btn" type="submit">Send message<i>→</i></button>
        <p class="form-status mono" role="status" aria-live="polite"></p>
      </div>
    </form>
    <p class="links mono"><a href="${me.github}" ${ext}>GitHub ↗</a><a href="${me.linkedin}" ${ext}>LinkedIn ↗</a><a href="${me.resume}" ${ext} aria-label="Open Resume PDF">Resume ↗</a></p>
    <span class="sign">${me.name}</span>
  </div>
  <footer class="mono"><span>© ${new Date().getFullYear()} ${me.name}</span><span>Local time <time></time></span><a href="#hero" data-go="hero">Back to top ↑</a></footer>
</div></div></section>
</main>
<div class="toast mono" role="status"></div>
<dialog class="box"><button class="mono" aria-label="Close player">Close ✕</button><video controls playsinline loop></video></dialog>
`;
