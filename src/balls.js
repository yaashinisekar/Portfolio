// Small circle physics: gravity, wall and floor bounce, pairwise collision, fixed 60 Hz.
export function ballPit(pit, skills) {
  const balls = skills.map(([name, fam], i) => {
    const el = document.createElement('div');
    el.className = `ball k${fam}`;
    el.innerHTML = `<span>${name}</span>`;
    pit.appendChild(el);
    return { el, i, x: 0, y: 0, vx: 0, vy: 0, r: 40, big: name.length > 8 ? 1.15 : 1 - (i % 3) * 0.07 };
  });
  let W = 0, H = 0, acc = 0, last = 0, raf = 0, held = null, dropped = false;
  const mouse = { x: -999, y: -999, px: -999, py: -999 };

  function size() {
    W = pit.clientWidth; H = pit.clientHeight;
    const sum = balls.reduce((s, b) => s + b.big * b.big, 0);
    const base = Math.sqrt((W * H * 0.5) / (Math.PI * sum));
    balls.forEach((b) => {
      b.r = base * b.big;
      Object.assign(b.el.style, { width: `${b.r * 2}px`, height: `${b.r * 2}px`, fontSize: `${Math.max(9, b.r * 0.3)}px` });
      b.x = Math.min(Math.max(b.x, b.r), W - b.r); b.y = Math.min(b.y, H - b.r);
    });
  }
  function drop() {
    dropped = true;
    balls.forEach((b, i) => {
      b.x = b.r + ((i * 0.618) % 1) * (W - 2 * b.r);
      b.y = -b.r - i * b.r * 0.9;
      b.vx = ((i % 5) - 2) * 0.6; b.vy = 0;
    });
  }
  function step() {
    for (const b of balls) {
      if (b === held) { b.vx = (mouse.x - b.x) * 0.4; b.vy = (mouse.y - b.y) * 0.4; }
      else { b.vy += 0.55; b.vx *= 0.995; b.vy *= 0.995; }
      b.x += b.vx; b.y += b.vy;
      const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy), reach = b.r + 18;
      if (!held && d < reach && d > 0) {
        const speed = Math.min(Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py), 40);
        b.vx += (dx / d) * (0.4 + speed * 0.12); b.vy += (dy / d) * (0.4 + speed * 0.12);
      }
    }
    for (let it = 0; it < 6; it++) {
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j];
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, over = a.r + b.r - d;
          if (over <= 0) continue;
          const nx = dx / d, ny = dy / d, wa = a === held ? 0 : b === held ? 1 : 0.5, wb = 1 - wa;
          a.x -= nx * over * wa; a.y -= ny * over * wa; b.x += nx * over * wb; b.y += ny * over * wb;
          const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rel < 0) {
            const k = rel * 1.2;
            a.vx += nx * k * wa; a.vy += ny * k * wa; b.vx -= nx * k * wb; b.vy -= ny * k * wb;
          }
        }
        if (a.x < a.r) { a.x = a.r; a.vx = Math.abs(a.vx) * 0.5; }
        if (a.x > W - a.r) { a.x = W - a.r; a.vx = -Math.abs(a.vx) * 0.5; }
        if (a.y > H - a.r) { a.y = H - a.r; if (a.vy > 0) a.vy = a.vy > 2 ? -a.vy * 0.35 : 0; a.vx *= 0.98; }
      }
    }
    mouse.px = mouse.x; mouse.py = mouse.y;
  }
  const draw = () => balls.forEach((b) => { b.el.style.transform = `translate3d(${b.x - b.r}px,${b.y - b.r}px,0)`; });
  function frame(t) {
    acc += Math.min(t - last, 100); last = t;
    while (acc >= 1000 / 60) { step(); acc -= 1000 / 60; }
    draw();
    raf = requestAnimationFrame(frame);
  }
  const at = (e) => { const r = pit.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  pit.addEventListener('pointerdown', (e) => {
    at(e);
    held = balls.find((b) => Math.hypot(b.x - mouse.x, b.y - mouse.y) < b.r) || null;
    if (held) pit.setPointerCapture(e.pointerId);
  });
  pit.addEventListener('pointermove', at);
  const release = () => { held = null; };
  pit.addEventListener('pointerup', release);
  pit.addEventListener('pointercancel', release);
  pit.addEventListener('pointerleave', () => { if (!held) mouse.x = mouse.y = -999; });
  // a finger on a ball drags it; a finger on empty space still scrolls the page
  pit.addEventListener('touchstart', (e) => {
    const r = pit.getBoundingClientRect(), t = e.touches[0];
    if (balls.some((b) => Math.hypot(b.x - (t.clientX - r.left), b.y - (t.clientY - r.top)) < b.r)) e.preventDefault();
  }, { passive: false });
  addEventListener('resize', size);

  return {
    run(on) {
      if (on && !raf) { size(); if (!dropped) drop(); last = performance.now(); raf = requestAnimationFrame(frame); }
      else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
    },
  };
}
