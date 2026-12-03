// The live yard: every active chogot (or a random sample, if there are more than
// fit) wandering around a patch of grass on a <canvas>. Each one idles, walks,
// hops and naps, using the frames from its species' sprite sheet.

import { sheetFor, isHatchling } from './species.js';

// Cells are [col, row] on the 8x2 creature sheets (same layout for every species).
const ANIMS = {
  idle: { fps: 4, cells: [[0, 0], [1, 0], [0, 0], [1, 0], [2, 0]] },
  walk: { fps: 6, cells: [[3, 0], [4, 0]] },
  happy: { fps: 5, cells: [[7, 0], [0, 1]] },
  sleep: { fps: 1.5, cells: [[4, 1], [5, 1]] },
};

// Fraction of the yard's height that's sky; must match --horizon in style.css.
export const HORIZON = 0.4;

function rnd(a, b) { return a + Math.random() * (b - a); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

// Name bubbles: longest label drawn (the details tip shows the whole name).
const LABEL_CHARS = 12;
const BORDER = 2;

function label(name) {
  if (!name) return null;
  const chars = Array.from(name);
  return chars.length > LABEL_CHARS ? `${chars.slice(0, LABEL_CHARS - 1).join('')}…` : name;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Starts the yard on `canvas`, sized to its parent. Options:
//   night     bool, makes naps more likely
//   onSample  called with how many chogots are on screen whenever that changes
// Returns { setChogots(list), hitTest(x, y), setHover(entity), destroy() }.
export function startYard(canvas, { night = false, onSample } = {}) {
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const images = new Map();
  let pool = [];       // every chogot we were given, shuffled
  let entities = [];   // the ones on screen
  let hovered = null;
  let w = 0, h = 0, scale = 3, raf = 0, last = 0, visible = true, stopped = false;

  function image(name, src) {
    let img = images.get(name);
    if (!img) {
      img = new Image();
      img.src = src;
      img.decode().then(() => { if (!raf) draw(); }).catch(() => {});
      images.set(name, img);
    }
    return img;
  }

  const groundTop = () => h * HORIZON + 6 * scale;

  // Bubble metrics at the current scale: font size, padding, and total height (the box plus its 2-border tail).
  function bubbleMetrics() {
    const px = scale === 3 ? 10 : 8;
    const padX = scale * 2, padY = scale + 1;
    return { px, padX, padY, height: px + 2 * padY + 2 * BORDER };
  }

  // A pixel speech bubble with the chogot's name, over its head.
  function drawBubble(e, m) {
    const footX = Math.round(e.x + e.size / 2);
    const top = Math.round(e.y) - e.size - e.hop - scale;
    const tw = Math.ceil(ctx.measureText(e.label).width);
    const bw = tw + 2 * m.padX, bh = m.px + 2 * m.padY, b = BORDER;
    const bx = clamp(footX - Math.round(bw / 2), 1, Math.max(1, w - bw - 1));
    const by = Math.max(1, top - 2 * b - bh);
    const tx = clamp(footX, bx + 3 * b, bx + bw - 3 * b);

    ctx.fillStyle = '#3a2a1e'; // --bark: outline with notched corners, and the tail
    ctx.fillRect(bx + b, by, bw - 2 * b, bh);
    ctx.fillRect(bx, by + b, bw, bh - 2 * b);
    ctx.fillRect(tx - 2 * b, by + bh, 4 * b, b);
    ctx.fillRect(tx - b, by + bh + b, 2 * b, b);
    ctx.fillStyle = '#fbf4e8'; // --paper
    ctx.fillRect(bx + b, by + b, bw - 2 * b, bh - 2 * b);
    ctx.fillRect(tx - b, by + bh - b, 2 * b, 2 * b);
    ctx.fillStyle = '#3a2a1e';
    ctx.fillText(e.label, bx + m.padX, by + bh / 2 + 1);
  }

  function capacity() {
    const area = w * (h - groundTop());
    return clamp(Math.round(area / 4200), 4, 90);
  }

  function makeEntity(data) {
    const sheet = sheetFor(data.species, data.lifeStage);
    const size = sheet.frame * scale;
    const e = {
      data,
      label: label(data.name),
      sheet,
      img: image(sheet.name, sheet.src),
      size,
      slow: isHatchling(data.lifeStage) ? 0.75 : 1,
      x: rnd(0, Math.max(0, w - size)),
      y: rnd(groundTop() + size * 0.5, h - 4),
      tx: 0, ty: 0, speed: 0,
      state: 'idle',
      timer: rnd(0, 3),
      t: rnd(0, 10),
      hop: 0,
    };
    if (Math.random() < (night ? 0.4 : 0.08)) { e.state = 'sleep'; e.timer = rnd(4, 14); }
    return e;
  }

  function fill() {
    const want = Math.min(capacity(), pool.length);
    while (entities.length < want) entities.push(makeEntity(pool[entities.length]));
    if (entities.length > want) entities.length = want;
    onSample?.(entities.length);
  }

  function nextState(e) {
    const r = Math.random();
    const sleepP = night ? 0.25 : 0.05;
    e.hop = 0;
    if (r < sleepP) {
      e.state = 'sleep'; e.timer = rnd(6, 16);
    } else if (r < sleepP + 0.12) {
      e.state = 'happy'; e.timer = rnd(1.2, 2.4);
    } else if (r < 0.6) {
      e.state = 'walk';
      e.tx = clamp(e.x + (Math.random() < 0.5 ? -1 : 1) * rnd(30, 260), 0, Math.max(0, w - e.size));
      e.ty = clamp(e.y + rnd(-30, 30), groundTop() + e.size * 0.5, h - 4);
      e.speed = rnd(14, 28) * e.slow;
      e.timer = 30;
    } else {
      e.state = 'idle'; e.timer = rnd(1.5, 5);
    }
  }

  function update(dt) {
    for (const e of entities) {
      e.t += dt;
      if (e === hovered) { e.state = 'happy'; e.timer = 0.6; }
      e.timer -= dt;
      if (e.state === 'walk') {
        const dx = e.tx - e.x, dy = e.ty - e.y;
        const dist = Math.hypot(dx, dy);
        const stepLen = e.speed * dt;
        if (dist <= stepLen) { e.x = e.tx; e.y = e.ty; e.timer = 0; }
        else { e.x += (dx / dist) * stepLen; e.y += (dy / dist) * stepLen; }
      }
      e.hop = e.state === 'happy' ? Math.round(Math.abs(Math.sin(e.t * Math.PI * 2.5)) * 2) * scale : 0;
      if (e.timer <= 0) nextState(e);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const order = entities.slice().sort((a, b) => a.y - b.y);
    for (const e of order) {
      const footX = Math.round(e.x + e.size / 2);
      const footY = Math.round(e.y);
      // Shadow: a flat pixel-stepped oval under the feet.
      ctx.fillStyle = night ? 'rgba(0, 0, 0, 0.28)' : 'rgba(40, 70, 20, 0.2)';
      const sw = Math.round(e.size * 0.6), sx = footX - Math.round(sw / 2);
      ctx.fillRect(sx + scale, footY - scale, sw - 2 * scale, 2 * scale);
      ctx.fillRect(sx, footY - Math.round(scale / 2), sw, scale);

      if (!e.img.complete || !e.img.naturalWidth) continue;
      const anim = ANIMS[e.state] || ANIMS.idle;
      const cell = reduceMotion ? ANIMS.idle.cells[0] : anim.cells[Math.floor(e.t * anim.fps) % anim.cells.length];
      const f = e.sheet.frame;
      ctx.drawImage(e.img, cell[0] * f, cell[1] * f, f, f, Math.round(e.x), footY - e.size - e.hop, e.size, e.size);
    }

    // Names go on top of every sprite, back to front. The hovered one shows the tip instead.
    const named = order.filter((e) => e.label && e !== hovered);
    if (named.length) {
      const m = bubbleMetrics();
      ctx.font = `${m.px}px Silkscreen, ui-monospace, monospace`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.direction = 'ltr';
      for (const e of named) drawBubble(e, m);
    }
  }

  function step(t) {
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    update(dt);
    draw();
    raf = requestAnimationFrame(step);
  }

  function play() {
    if (reduceMotion || raf || !visible || stopped) return;
    last = 0;
    raf = requestAnimationFrame(step);
  }

  function pause() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const oldScale = scale;
    w = rect.width;
    h = rect.height;
    scale = w < 560 ? 2 : 3;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (scale !== oldScale) entities = [];
    // Keep everyone inside the yard after a resize.
    for (const e of entities) {
      e.x = clamp(e.x, 0, Math.max(0, w - e.size));
      e.y = clamp(e.y, groundTop() + e.size * 0.5, h - 4);
      if (e.state === 'walk') e.timer = 0;
    }
    fill();
    draw();
  }

  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) play(); else pause();
  });
  const ro = new ResizeObserver(resize);
  // Name bubbles use the pixel font; redraw once it's in (matters when paused or reduced-motion).
  document.fonts?.load('10px Silkscreen').then(() => { if (!raf && !stopped) draw(); }).catch(() => {});
  resize();
  io.observe(canvas);
  ro.observe(canvas.parentElement);
  play();

  return {
    // Named chogots (leaderboard players) go first, so they're on screen even when the yard samples.
    setChogots(list) {
      const mixed = shuffle(list || []);
      pool = [...mixed.filter((c) => c.name), ...mixed.filter((c) => !c.name)];
      entities = [];
      hovered = null;
      fill();
      draw();
    },
    // The front-most chogot under (x, y) in CSS pixels, or null. A name bubble counts as part of its chogot.
    hitTest(x, y) {
      const order = entities.slice().sort((a, b) => b.y - a.y);
      const bubble = bubbleMetrics().height + scale;
      for (const e of order) {
        const top = e.y - e.size - 2 * scale - (e.label ? bubble : 0);
        if (x >= e.x - 2 && x <= e.x + e.size + 2 && y >= top && y <= e.y + scale) return e;
      }
      return null;
    },
    // Hovered chogots stop and hop. Returns where to anchor a label: { x, y } (top-center).
    setHover(e) {
      hovered = e;
      if (e && e.state === 'walk') e.timer = 0;
      if (!raf) draw();
      return e ? { x: e.x + e.size / 2, y: e.y - e.size - 4 * scale } : null;
    },
    destroy() {
      stopped = true;
      pause();
      io.disconnect();
      ro.disconnect();
    },
  };
}
