import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight';
import '@fontsource/space-mono';
import '@fontsource/mrs-saint-delafield';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { markup } from './markup.js';
import { me, films, skills, journey } from './data.js';
import { heroRing } from './ring.js';
import { ballPit } from './balls.js';

gsap.registerPlugin(ScrollTrigger);
history.scrollRestoration = 'manual';
document.querySelector('#app').innerHTML = markup;

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => innerWidth <= 760;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const pad = (n) => String(n).padStart(2, '0');
const setCount = (el, t) => { el.textContent = (el.dataset.n * t).toFixed(+el.dataset.dec); };

document.documentElement.classList.toggle('static', still);

let lenis = null;
if (!still) {
  lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- contact, clock, lightbox ---------- */
const toast = $('.toast');
let toastTimer;
const say = (m) => { toast.textContent = m; toast.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 2200); };
$('.email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(me.email); say('Email copied'); }
  catch { getSelection().selectAllChildren($('.email')); say('Press Ctrl+C to copy'); }
});

const contactForm = $('.contact-form');
if (contactForm) {
  const statusEl = $('.form-status', contactForm);
  const submitBtn = $('.submit-btn', contactForm);
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const setStatus = (msg, isErr = false) => {
    statusEl.textContent = msg;
    statusEl.classList.toggle('err', isErr);
  };
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(contactForm);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();

    if (name.length < 2) { setStatus('Please enter your name.', true); contactForm.name.focus(); return; }
    if (!emailRe.test(email)) { setStatus('Please enter a valid email address.', true); contactForm.email.focus(); return; }
    if (message.length < 5) { setStatus('Please enter a message (at least 5 characters).', true); contactForm.message.focus(); return; }

    submitBtn.disabled = true;
    try {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const link = document.createElement('a');
      link.href = `mailto:${me.email}?subject=${subject}&body=${body}`;
      link.click();
      contactForm.reset();
      setStatus(`Opening your email app to send to ${me.email}.`);
      say('Email draft ready');
    } catch {
      setStatus(`Could not open email app. Please email ${me.email} directly.`, true);
      say('Failed to open email app');
    } finally {
      submitBtn.disabled = false;
    }
  });
}
const tick = () => { $('time').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }); };
tick(); setInterval(tick, 1000);

const box = $('.box'), player = $('video', box);
$$('[data-watch]').forEach((b) => b.addEventListener('click', () => {
  player.src = `./media/${films[b.dataset.watch].file}.mp4`;
  box.showModal(); lenis?.stop(); player.play().catch(() => {});
}));
$('button', box).addEventListener('click', () => box.close());
box.addEventListener('close', () => { player.pause(); lenis?.start(); });

/* ---------- lazy film loading ---------- */
const filmVideos = $$('.film video');
const load = (v) => { if (!v.src) v.src = `./media/${v.dataset.file}${narrow() ? '-s' : ''}.mp4`; };

/* ---------- menu jumps ---------- */
const jumpAt = { about: 0.7, work: 0.02, projects: 0.1, skills: 0.5, journey: 0.04, recognition: 0.1 };
function goTo(id, at = jumpAt[id] || 0) {
  const s = $(`#${id}`);
  if (still) { s.scrollIntoView(); return; }
  const y = id === 'hero' ? 0 : s.offsetTop + at * s.dataset.story * innerHeight;
  lenis.scrollTo(y, { duration: 1.4 });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-go]');
  if (a) { e.preventDefault(); goTo(a.dataset.go); }
});

if (still) {
  $$('[data-n]').forEach((el) => setCount(el, 1));
  $('.cert-n').textContent = '3';
  filmVideos.forEach((v) => { v.controls = true; load(v); });
  const pit = $('.pit');
  pit.innerHTML = skills.map(([n, f]) => `<div class="ball k${f}"><span>${n}</span></div>`).join('');
  $$('[data-tab]').forEach((b) => b.addEventListener('click', () => $$('.proj')[b.dataset.tab].scrollIntoView()));
} else {
  start();
}

function start() {
  /* scene heights: one screen to show, the story, one screen while the next page covers it */
  const scenes = $$('.scene');
  scenes.forEach((s, i) => {
    s.style.zIndex = i + 1;
    const last = i === scenes.length - 1;
    s.style.height = `${(1 + +s.dataset.story + (last ? 0 : 1)) * 100}vh`;
    if (i) s.style.marginTop = '-100vh';
  });
  const scrub = (id, render) => {
    const s = $(`#${id}`), o = { p: 0 };
    gsap.to(o, { p: 1, ease: 'none', onUpdate: () => render(o.p),
      scrollTrigger: { trigger: s, start: 'top top', end: () => `+=${s.dataset.story * innerHeight}`, scrub: true, invalidateOnRefresh: true } });
    render(0);
  };
  const onScreen = (id, cb) => ScrollTrigger.create({ trigger: `#${id}`, start: 'top bottom', end: 'bottom top', onToggle: (t) => cb(t.isActive) });

  /* each new page rises while the one underneath sinks back */
  scenes.slice(1).forEach((next, i) => {
    const under = $('.inner', scenes[i]);
    if (next.id === 'work') return; // the door fades instead
    gsap.fromTo(under, { scale: 1, filter: 'brightness(1)' }, { scale: 0.92, filter: 'brightness(0.35)', ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } });
  });

  /* 1. hero */
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('#app', { opacity: 0, duration: 0.7, ease: 'none' })
    .from('h1 b', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.2)
    .from('.intro .pill, blockquote', { y: 24, opacity: 0, duration: 1, stagger: 0.15 }, 0.7);
  const ring = heroRing($('#ring'), films.map((f) => f.file));
  ring.run(true);
  ScrollTrigger.create({ trigger: '#about', start: 'top top', onEnter: () => ring.run(false), onLeaveBack: () => ring.run(true) });

  /* 2. the door */
  const door = $('.door'), panel = $('.panel'), about = $('.about'), leaves = $('.leaves'), copy = $('.arch-copy'), hint = $('.door .hint');
  const countEls = $$('.count'), wires = $$('.wires path'), whyWord = $('.why');
  const archRect = () => {
    const W = door.offsetWidth, H = door.offsetHeight;
    const w = narrow() ? W * 0.66 : Math.min(W * 0.3, H * 0.54);
    const h = narrow() ? H * 0.46 : H * 0.74;
    return { W, H, x: (W - w) / 2, y: (H - h) / 2, w, h };
  };
  const clipTo = (el, a, k) => { // k: 0 full screen, 1 arch
    const r = (a.w / 2) * k;
    el.style.clipPath = `inset(${a.y * k}px ${a.x * k}px ${(a.H - a.y - a.h) * k}px ${a.x * k}px round ${r}px ${r}px 0px 0px)`;
  };
  const drawWires = () => {
    const a = archRect(), d = door.getBoundingClientRect(), sc = d.width / a.W || 1;
    countEls.forEach((c, i) => {
      const left = i % 2 === 0, top = i < 2;
      const sx = c.offsetLeft + (narrow() ? c.offsetWidth / 2 : left ? c.offsetWidth + 12 : -12);
      const sy = c.offsetTop + (narrow() ? (top ? c.offsetHeight + 6 : -6) : c.offsetHeight / 2);
      const ex = left ? a.x : a.x + a.w, ey = a.y + a.h * (top ? 0.34 : 0.76);
      wires[i].setAttribute('d', `M${sx} ${sy} L${(sx + ex) / 2} ${sy} L${ex} ${ey}`);
    });
    return sc;
  };
  scrub('about', (p) => {
    const a = archRect();
    const shrink = seg(p, 0.03, 0.17), grow = seg(p, 0.45, 0.57), back = seg(p, 0.8, 0.88);
    const open = seg(p, 0.36, 0.5) * (1 - seg(p, 0.87, 0.94));
    const gone = seg(p, 0.94, 1);
    const closedPhase = p < 0.36;
    panel.style.visibility = closedPhase ? 'visible' : 'hidden';
    clipTo(panel, a, shrink);
    whyWord.style.transform = `translate(-50%,-50%) scale(${1 - shrink * 0.25})`;
    about.style.visibility = closedPhase || p > 0.94 ? 'hidden' : 'visible';
    clipTo(about, a, 1 - grow + back * grow);
    leaves.style.visibility = closedPhase ? 'hidden' : 'visible';
    const g = grow * (1 - back);
    Object.assign(leaves.style, { left: `${a.x}px`, top: `${a.y}px`, width: `${a.w}px`, height: `${a.h}px`,
      transform: `scale(${1 + g * (a.W / a.w) * 0.9})`, opacity: (1 - seg(g, 0.3, 0.9)) * (1 - gone) });
    $('.leaf.l', leaves).style.transform = `rotateY(${-105 * open}deg)`;
    $('.leaf.r', leaves).style.transform = `rotateY(${105 * open}deg)`;
    $$('.leaf', leaves).forEach((l) => { l.style.filter = `brightness(${1 - open * 0.65})`; });
    const inArch = seg(p, 0.14, 0.2) * (1 - seg(p, 0.34, 0.39));
    copy.style.opacity = inArch; copy.style.width = `${a.w * 0.84}px`;
    drawWires();
    const c = seg(p, 0.17, 0.3), fade = 1 - seg(p, 0.35, 0.4);
    countEls.forEach((el) => { el.style.opacity = seg(p, 0.16, 0.2) * fade; setCount($('b', el), c); });
    wires.forEach((w) => { w.style.strokeDashoffset = 1 - c; w.style.opacity = fade * (c > 0 ? 1 : 0); });
    hint.style.opacity = inArch;
    const shown = seg(p, 0.5, 0.62);
    $('.about-text').style.transform = `translateY(${(1 - shown) * 30}px)`;
    $('.about figure').style.transform = `translateY(${(1 - shown) * 60}px)`;
    door.classList.toggle('on-light', p > 0.52 && p < 0.82);
  });

  /* 3. the studio */
  const reel = $$('.film'), infos = $$('.work-info article'), workNo = $('.work-head b');
  const N = films.length;
  let entering = 0, workP = 0, active = -1, workOn = false;
  const drawReel = () => {
    let pos = workP * (N - 1);
    const f = Math.floor(pos);
    pos = f + seg(pos - f, 0.22, 0.78); // rest in the centre
    if (entering < 1) pos = -(1 - entering) * 0.75;
    const W = innerWidth;
    reel.forEach((el, i) => {
      const d = i - pos, ad = Math.min(Math.abs(d), 1.4);
      el.style.visibility = Math.abs(d) < 1.3 ? 'visible' : 'hidden';
      el.style.transform = `translate(-50%,0) translateX(${d * W * (narrow() ? 1.02 : 0.74)}px) translateZ(${-ad * 260}px) rotateY(${-clamp(d, -1, 1) * 48}deg)`;
    });
    const now = clamp(Math.round(pos), 0, N - 1);
    if (now !== active) {
      active = now;
      workNo.textContent = pad(now + 1);
      infos.forEach((el, i) => el.classList.toggle('on', i === now));
      playReel();
    }
  };
  const playReel = () => filmVideos.forEach((v, i) => {
    if (workOn && Math.abs(i - active) <= 1) load(v);
    if (workOn && i === active) v.play().catch(() => {}); else v.pause();
  });
  const reflect = () => {
    reel.forEach((el, i) => {
      if (Math.abs(i - active) > 1) return;
      const v = filmVideos[i];
      if (v.readyState >= 2) $('canvas', el).getContext('2d').drawImage(v, 0, 0, 320, 180);
      else {
        if (!v._still) { v._still = new Image(); v._still.src = v.poster; }
        if (v._still.complete && v._still.naturalWidth) $('canvas', el).getContext('2d').drawImage(v._still, 0, 0, 320, 180);
      }
    });
  };
  scrub('work', (p) => { workP = p; drawReel(); });
  gsap.to({}, { scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'top top', scrub: true, onUpdate: (t) => { entering = t.progress; drawReel(); }, onRefresh: (t) => { entering = t.progress; drawReel(); } } });
  gsap.fromTo('#work .stage', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: '#work', start: 'top 85%', end: 'top 20%', scrub: true } });
  onScreen('work', (on) => { workOn = on; playReel(); gsap.ticker[on ? 'add' : 'remove'](reflect); });

  /* 4. core projects */
  const projs = $$('.proj'), tabs = $$('[data-tab]');
  scrub('projects', (p) => {
    const x = p * projs.length;
    const cur = clamp(Math.floor(x), 0, projs.length - 1);
    $('.core-head b').textContent = pad(cur + 1);
    tabs.forEach((t, i) => t.classList.toggle('on', i === cur));
    projs.forEach((el, i) => {
      const inn = i === 0 ? 1 : seg(x - i, -0.1, 0.1);
      const out = i === projs.length - 1 ? 0 : seg(x - i, 0.9, 1.1);
      el.style.opacity = clamp(inn * 2 - 1) * clamp(1 - out * 2);
      el.style.visibility = el.style.opacity > 0 ? 'visible' : 'hidden';
      el.style.transform = `perspective(1400px) translateY(${(1 - inn) * 90 - out * 90}px) rotateX(${(1 - inn) * 9}deg)`;
      const beat = clamp(Math.floor((x - i) * 3), 0, 2);
      $$('.beats > div', el).forEach((b, k) => b.classList.toggle('on', k === beat));
      $$('.dots i', el).forEach((b, k) => b.classList.toggle('on', k <= beat));
      $$('.m', el).forEach((m, k) => m.classList.toggle('on', k === beat));
    });
  });
  tabs.forEach((b) => b.addEventListener('click', () => goTo('projects', (+b.dataset.tab + 0.15) / projs.length)));

  /* 5. skills */
  const pit = ballPit($('.pit'), skills);
  ScrollTrigger.create({ trigger: '#skills', start: 'top 35%', end: 'bottom top', onToggle: (t) => pit.run(t.isActive) });

  /* 6. journey */
  const miles = $$('.miles article'), hand = $('.hand'), fill = $('.dial .fill'), year = $('.year');
  const turn = journey.map((j) => (j.t - 2023) / 4);
  scrub('journey', (p) => {
    const x = clamp(p / 0.95) * (journey.length - 1);
    const i = Math.floor(x), k = Math.min(i + 1, journey.length - 1);
    const t = lerp(turn[i], turn[k], seg(x - i, 0.25, 0.75));
    hand.style.transform = `rotate(${t * 300}deg)`;
    fill.style.strokeDashoffset = 1 - t;
    const now = Math.round(x);
    year.textContent = Math.floor(journey[now].t);
    miles.forEach((m, n) => m.classList.toggle('on', n === now));
  });

  /* 7. recognition */
  const ach = $$('.ach-box article'), rows = $$('.register li'), bar = $('.prog i');
  scrub('recognition', (p) => {
    const x = clamp(p / 0.95, 0, 0.999) * ach.length;
    const cur = Math.floor(x), t = seg(x - cur, 0, 0.55);
    $('.ach-i').textContent = pad(cur + 1);
    ach.forEach((el, i) => {
      el.classList.toggle('on', i === cur);
      const b = $('b', el);
      if (i === cur) { setCount(b, t); b.style.transform = `translateY(${(1 - t) * 35}%)`; bar.style.transform = `scaleX(${t * b.dataset.fill})`; }
    });
    let n = 0;
    rows.forEach((r, i) => {
      const k = seg(p, 0.06 + i * 0.27, 0.24 + i * 0.27);
      r.style.opacity = k;
      r.style.transform = `translateY(${(1 - k) * 18}px)`;
      $('s', r).style.transform = `scaleX(${k})`;
      if (k > 0.4) n = i + 1;
    });
    rows.forEach((r, i) => r.classList.toggle('new', i === n - 1));
    $('.cert-n').textContent = n;
  });

  addEventListener('resize', () => ScrollTrigger.refresh());
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
