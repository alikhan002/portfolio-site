// Pointer and canvas effects, with constants measured from the reference site. Each returns a cleanup function.

const INK = "#242424";

// Letters near the pointer get heavier and wider, and each word splits away from the pointer.
// liveAfter: ms until the roll-in has finished and hover may start. sweep: run the idle left-to-right pass.
export function nameFx(root, { sweep = false, liveAfter = 0 } = {}) {
  const els = [...root.querySelectorAll("[data-idx]")];
  const words = [...root.querySelectorAll("[data-word]")].map((w) => [...w.querySelectorAll("[data-idx]")].map((e) => els.indexOf(e)));
  const n = els.length;
  const tw = new Float32Array(n), ts = new Float32Array(n), w = new Float32Array(n), s = new Float32Array(n);
  let rects = null, raf = 0, sweepRaf = 0, running = false, idle = true, live = false;

  const paint = () => els.forEach((el, i) => {
    const k = 6 * w[i];
    el.style.webkitTextStroke = k > 0.1 ? `${k}px ${INK}` : "";
    el.style.padding = `0 ${k}px`;
    el.style.transform = `translate(${s[i]}px, 0px)`;
  });
  const tick = () => {
    let moving = false;
    const rate = tw.every((v) => v === 0) ? 0.08 : 0.3; // slower when settling back
    for (let i = 0; i < n; i++) {
      const dw = tw[i] - w[i], ds = ts[i] - s[i];
      if (Math.abs(dw) > 0.001 || Math.abs(ds) > 0.01) { w[i] += dw * rate; s[i] += ds * rate; moving = true; }
      else { w[i] = tw[i]; s[i] = ts[i]; }
    }
    paint();
    if (moving) raf = requestAnimationFrame(tick); else running = false;
  };
  const run = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };
  const rest = () => { tw.fill(0); ts.fill(0); run(); };
  const point = (x, y) => {
    rects ||= els.map((e) => e.getBoundingClientRect()); // measured once at rest, like the reference
    tw.fill(0); ts.fill(0);
    for (const word of words) {
      const shift = word.map((i) => {
        const r = rects[i], dx = r.left + r.width / 2 - x, dy = r.top + r.height / 2 - y;
        const d = Math.hypot(dx, dy), reach = 3 * r.width;
        if (d >= reach || d === 0) return 0;
        const e = 1 - d / reach;
        tw[i] = e;
        return (dx / d) * e * e * 3;
      });
      // keep a word in one piece on each side of the pointer
      for (let k = 1; k < shift.length; k++) if (shift[k - 1] > 0 && shift[k] < shift[k - 1]) shift[k] = shift[k - 1];
      for (let k = shift.length - 2; k >= 0; k--) if (shift[k + 1] < 0 && shift[k] > shift[k + 1]) shift[k] = shift[k + 1];
      word.forEach((i, k) => { ts[i] = shift[k]; });
    }
    run();
  };

  const move = (e) => { if (live && innerWidth >= 1000) { idle = false; point(e.clientX, e.clientY); } };
  const leave = () => { idle = true; rest(); };
  const resize = () => { rects = null; };
  root.addEventListener("mousemove", move);
  root.addEventListener("mouseleave", leave);
  addEventListener("resize", resize);
  const timer = setTimeout(() => { live = true; root.classList.add("live"); }, liveAfter);

  if (sweep) {
    let t0 = 0, wait = 0;
    const loop = (now) => {
      sweepRaf = requestAnimationFrame(loop);
      if (!idle || !live || innerWidth < 1000) { t0 = 0; wait = 0; return; }
      wait ||= now;
      if (now - wait < 1000) return;
      t0 ||= now;
      const t = (now - t0) % 5600;
      if (t < 600) { const r = root.getBoundingClientRect(); point(r.left + r.width * (t / 600), r.top + r.height / 2); }
      else if (!tw.every((v) => v === 0)) rest();
    };
    sweepRaf = requestAnimationFrame(loop);
  }

  return () => {
    clearTimeout(timer); cancelAnimationFrame(raf); cancelAnimationFrame(sweepRaf);
    root.removeEventListener("mousemove", move); root.removeEventListener("mouseleave", leave); removeEventListener("resize", resize);
  };
}

// 18px dot grid. Dots within 290px of the pointer grow from r1 to r3 and darken.
export function dotGrid(canvas, { base = [212, 194, 78], hover = [184, 163, 58], interactive = true } = {}) {
  const ctx = canvas.getContext("2d");
  const mouse = { x: -1000, y: -1000 };
  let px = -1000, py = -1000, raf = 0, visible = false;

  const draw = () => {
    const dpr = devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    ctx.clearRect(0, 0, W, H);
    for (let y = 0; y <= H + 18; y += 18) for (let x = 0; x <= W + 18; x += 18) {
      const k = interactive ? Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 290) : 0;
      ctx.fillStyle = `rgb(${base.map((c, i) => Math.round(c + (hover[i] - c) * k))})`;
      ctx.beginPath(); ctx.arc(x, y, 1 + 2 * k, 0, 2 * Math.PI); ctx.fill();
    }
  };
  const loop = () => { draw(); raf = requestAnimationFrame(loop); };
  const place = () => { const r = canvas.getBoundingClientRect(); mouse.x = px === -1000 ? -1000 : px - r.left; mouse.y = px === -1000 ? -1000 : py - r.top; };
  const move = (e) => { px = e.clientX; py = e.clientY; place(); };
  const start = () => { cancelAnimationFrame(raf); if (!visible) return; if (interactive) loop(); else draw(); };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
  io.observe(canvas);
  addEventListener("resize", start);
  if (interactive) { addEventListener("mousemove", move, { passive: true }); addEventListener("scroll", place, { passive: true }); }

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", start);
    removeEventListener("mousemove", move); removeEventListener("scroll", place);
  };
}

// Draws an image as scattered squares that fly into place, then swaps in the sharp image.
export function assemble(canvas, src, { delay = 0, scatter = 160, step = 3 } = {}) {
  const ctx = canvas.getContext("2d");
  let raf = 0, timer = 0, dead = false;
  const img = new Image();
  img.onload = () => {
    const dpr = devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
    if (dead || !W || !H) return;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
    const k = Math.min(W / img.width, H / img.height), w = img.width * k, h = img.height * k, x0 = (W - w) / 2, y0 = H - h;
    const off = document.createElement("canvas"); off.width = W; off.height = H;
    const octx = off.getContext("2d"); octx.drawImage(img, x0, y0, w, h);
    const data = octx.getImageData(0, 0, W, H).data, bits = [];
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
      const i = (y * W + x) * 4;
      if (data[i + 3] < 30) continue;
      const a = Math.random() * Math.PI * 2, r = Math.random() * scatter;
      bits.push({ tx: x, ty: y, x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, a: data[i + 3] / 255, d: Math.random() });
    }
    let t0 = 0;
    const frame = (now) => {
      t0 ||= now;
      ctx.clearRect(0, 0, W, H);
      let done = true;
      for (const b of bits) {
        const p = Math.min(1, Math.max(0, (now - t0 - 500 * b.d) / 1100)), e = 1 - (1 - p) ** 3;
        ctx.globalAlpha = b.a * p; ctx.fillStyle = b.c;
        ctx.fillRect(b.x + (b.tx - b.x) * e, b.y + (b.ty - b.y) * e, step + 0.6, step + 0.6);
        if (p < 1) done = false;
      }
      if (!done) { raf = requestAnimationFrame(frame); return; }
      ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); ctx.drawImage(img, x0, y0, w, h);
    };
    timer = setTimeout(() => { raf = requestAnimationFrame(frame); }, delay);
  };
  img.src = src;
  return () => { dead = true; clearTimeout(timer); cancelAnimationFrame(raf); };
}

// Moves el towards the pointer (relative to host) with easing. clamp keeps it inside the host once the pointer leaves.
export function follower(el, host, rate, { clamp = false, start } = {}) {
  let tx = start?.x ?? 0, ty = start?.y ?? 0, x = tx, y = ty, raf = 0, mx = 0, my = 0, inside = false, seen = false;
  const hold = () => {
    const r = host.getBoundingClientRect(), h = el.offsetHeight || 40;
    tx = Math.max(24, Math.min(mx - r.left, r.width - 24)); ty = Math.max(24, Math.min(my - r.top, r.height - 24 - h));
  };
  const track = () => {
    const r = host.getBoundingClientRect();
    if (!clamp) { tx = mx - r.left; ty = my - r.top; return; }
    const hit = mx >= r.left && mx <= r.right && my >= r.top && my <= r.bottom;
    if (hit) { tx = mx - r.left; ty = my - r.top; inside = true; if (!seen) { seen = true; x = tx; y = ty; } }
    else if (inside) { inside = false; hold(); }
  };
  const move = (e) => { mx = e.clientX; my = e.clientY; track(); };
  const loop = () => { x += (tx - x) * rate; y += (ty - y) * rate; el.style.transform = `translate(${x}px, ${y}px)`; raf = requestAnimationFrame(loop); };
  document.addEventListener("mousemove", move);
  if (clamp) addEventListener("scroll", track, { passive: true });
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); document.removeEventListener("mousemove", move); removeEventListener("scroll", track); };
}
