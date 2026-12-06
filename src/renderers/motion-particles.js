/* Original canvas particle layer for Manokara Motion and the playlist overlay.
   Ambient particles are decorative, so they run on wall-clock time; lyric
   timing never depends on them. Density 0 or type "none" stops the loop. */

export const PARTICLE_TYPES = Object.freeze(['starlight', 'golddust', 'snow', 'bubbles', 'rain', 'petals', 'fireflies', 'embers', 'notes', 'confetti', 'hearts']);

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];
const BASE = { starlight: 70, golddust: 90, snow: 110, bubbles: 34, rain: 130, petals: 38, fireflies: 34, embers: 70, notes: 16, confetti: 60, hearts: 18 };

function hexToRgb(hex) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(hex || '');
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
}
const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

const kinds = {
  starlight: {
    spawn: (p, w, h) => Object.assign(p, { x: rand(0, w), y: rand(0, h), r: rand(.6, 2.2), phase: rand(0, TAU), speed: rand(.6, 1.8), vy: rand(-4, -1) }),
    step(p, dt, w, h) { p.phase += dt * p.speed; p.y += p.vy * dt; if (p.y < -10) { p.y = h + 10; p.x = rand(0, w); } },
    draw(ctx, p, c) {
      const a = .35 + .65 * Math.max(0, Math.sin(p.phase));
      ctx.fillStyle = rgba(c.white, a);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
      if (p.r > 1.6 && a > .7) { // four-point twinkle
        ctx.strokeStyle = rgba(c.accent, a * .8); ctx.lineWidth = .8;
        const l = p.r * 4 * a; ctx.beginPath(); ctx.moveTo(p.x - l, p.y); ctx.lineTo(p.x + l, p.y); ctx.moveTo(p.x, p.y - l); ctx.lineTo(p.x, p.y + l); ctx.stroke();
      }
    }
  },
  golddust: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : rand(-40, -5), r: rand(.8, 2.6), vy: rand(14, 42), vx: rand(-8, 8), phase: rand(0, TAU), spin: rand(2, 6) }),
    step(p, dt, w, h) { p.phase += dt * p.spin; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.phase * .5) * 10) * dt; return p.y > h + 10; },
    draw(ctx, p, c) {
      const glint = .4 + .6 * Math.abs(Math.sin(p.phase));
      ctx.fillStyle = rgba(c.gold, glint);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.phase * .3);
      ctx.fillRect(-p.r, -p.r * .45, p.r * 2, p.r * .9); ctx.restore();
    }
  },
  snow: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : -10, r: rand(1.2, 4.2), vy: rand(18, 55), drift: rand(10, 30), phase: rand(0, TAU) }),
    step(p, dt, w, h) { p.phase += dt; p.y += p.vy * dt * (p.r / 3); p.x += Math.sin(p.phase) * p.drift * dt; return p.y > h + 10; },
    draw(ctx, p, c) { ctx.fillStyle = rgba(c.white, .55 + p.r / 10); ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); }
  },
  bubbles: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : h + 30, r: rand(6, 22), vy: rand(-55, -20), phase: rand(0, TAU), wob: rand(8, 22) }),
    step(p, dt, w, h, audio) { p.phase += dt * 1.6; p.y += p.vy * dt * (1 + audio); p.x += Math.sin(p.phase) * p.wob * dt; return p.y < -40; },
    draw(ctx, p, c) {
      ctx.strokeStyle = rgba(c.accent, .55); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.stroke();
      ctx.fillStyle = rgba(c.accent, .08); ctx.fill();
      ctx.fillStyle = rgba(c.white, .65); ctx.beginPath(); ctx.arc(p.x - p.r * .35, p.y - p.r * .35, p.r * .18, 0, TAU); ctx.fill();
    }
  },
  rain: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(-h * .3, w), y: init ? rand(0, h) : rand(-60, -10), len: rand(12, 30), v: rand(520, 900) }),
    step(p, dt, w, h) { p.y += p.v * dt; p.x += p.v * .28 * dt; return p.y > h + 30; },
    draw(ctx, p, c) {
      ctx.strokeStyle = rgba(c.accent, .35); ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len * .28, p.y - p.len); ctx.stroke();
    }
  },
  petals: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(-50, w), y: init ? rand(0, h) : -20, s: rand(5, 11), vy: rand(30, 70), vx: rand(20, 55), rot: rand(0, TAU), vr: rand(-2, 2), flip: rand(0, TAU) }),
    step(p, dt, w, h) { p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.flip) * 25) * dt; p.rot += p.vr * dt; p.flip += dt * 2.2; return p.y > h + 20 || p.x > w + 40; },
    draw(ctx, p, c) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.abs(Math.cos(p.flip)) * .8 + .2);
      ctx.fillStyle = rgba(c.accent, .85);
      ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s, -p.s * .6, p.s * .7, p.s * .6, 0, p.s); ctx.bezierCurveTo(-p.s * .7, p.s * .6, -p.s, -p.s * .6, 0, -p.s); ctx.fill();
      ctx.restore();
    }
  },
  fireflies: {
    spawn: (p, w, h) => Object.assign(p, { x: rand(0, w), y: rand(h * .2, h), r: rand(1.5, 3.2), a: rand(0, TAU), v: rand(10, 28), phase: rand(0, TAU), turn: rand(-1, 1) }),
    step(p, dt, w, h) { p.a += p.turn * dt + Math.sin(p.phase) * .6 * dt; p.phase += dt * 1.3; p.x += Math.cos(p.a) * p.v * dt; p.y += Math.sin(p.a) * p.v * dt; if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20; if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20; },
    draw(ctx, p, c) {
      const glow = .25 + .75 * Math.max(0, Math.sin(p.phase * 1.7));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
      g.addColorStop(0, rgba(c.accent, glow)); g.addColorStop(1, rgba(c.accent, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, TAU); ctx.fill();
    }
  },
  embers: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(h * .3, h) : h + 10, r: rand(1, 3), vy: rand(-90, -35), vx: rand(-15, 15), life: rand(2, 5), age: 0, phase: rand(0, TAU) }),
    step(p, dt, w, h, audio) { p.age += dt; p.phase += dt * 4; p.y += p.vy * dt * (1 + audio * 1.5); p.x += (p.vx + Math.sin(p.phase) * 12) * dt; return p.age > p.life || p.y < -10; },
    draw(ctx, p, c) {
      const fade = 1 - p.age / p.life;
      ctx.fillStyle = rgba(fade > .5 ? c.fireHot : c.accent, fade);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.5 + fade * .5), 0, TAU); ctx.fill();
    }
  },
  notes: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : h + 30, s: rand(16, 34), vy: rand(-45, -20), phase: rand(0, TAU), glyph: pick(['♪', '♫', '♩', '♬']), rot: rand(-.4, .4) }),
    step(p, dt, w, h, audio) { p.phase += dt * 1.4; p.y += p.vy * dt * (1 + audio); p.x += Math.sin(p.phase) * 18 * dt; return p.y < -40; },
    draw(ctx, p, c) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot + Math.sin(p.phase) * .2); ctx.font = `700 ${p.s}px system-ui,sans-serif`; ctx.fillStyle = rgba(c.accent, .7); ctx.fillText(p.glyph, 0, 0); ctx.restore(); }
  },
  confetti: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : -20, w: rand(5, 10), h: rand(8, 15), vy: rand(60, 140), vx: rand(-30, 30), rot: rand(0, TAU), vr: rand(-6, 6), color: pick(['accent', 'gold', 'pink', 'white', 'cyan']) }),
    step(p, dt, w, h) { p.y += p.vy * dt; p.x += p.vx * dt; p.rot += p.vr * dt; return p.y > h + 20; },
    draw(ctx, p, c) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(Math.cos(p.rot * 1.3), 1); ctx.fillStyle = rgba(c[p.color], .9); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); }
  },
  hearts: {
    spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : h + 30, s: rand(8, 18), vy: rand(-50, -22), phase: rand(0, TAU) }),
    step(p, dt, w, h) { p.phase += dt * 1.8; p.y += p.vy * dt; p.x += Math.sin(p.phase) * 20 * dt; return p.y < -40; },
    draw(ctx, p, c) {
      const s = p.s * (1 + Math.sin(p.phase * 2) * .08);
      ctx.save(); ctx.translate(p.x, p.y); ctx.fillStyle = rgba(c.accent, .75); ctx.beginPath();
      ctx.moveTo(0, s * .35); ctx.bezierCurveTo(s, -s * .3, s * .5, -s, 0, -s * .45); ctx.bezierCurveTo(-s * .5, -s, -s, -s * .3, 0, s * .35); ctx.fill(); ctx.restore();
    }
  }
};

/** Short-lived burst around a rectangle (line change). */
function burstParticles(rect, kind, count) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = rand(0, TAU), v = rand(80, 260);
    out.push({ x: rand(rect.left, rect.right), y: rand(rect.top, rect.bottom), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, age: 0, life: rand(.5, 1.1), r: rand(1.2, 3.2), kind, rot: rand(0, TAU), color: pick(['accent', 'gold', 'pink', 'white', 'cyan']) });
  }
  return out;
}

export function createParticles(canvas) {
  const ctx = canvas.getContext('2d');
  let type = 'none', density = 1, colors = null, audio = 0, pool = [], bursts = [], raf = 0, last = 0, w = 0, h = 0, dpr = 1, accentKey = '';
  function resize() {
    dpr = Math.min(1.5, globalThis.devicePixelRatio || 1);
    w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function target() { return type === 'none' ? 0 : Math.round((BASE[type] || 40) * density * Math.max(.35, Math.min(2, (w * h) / (1920 * 1080)))); }
  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
    if (canvas.clientWidth !== w || canvas.clientHeight !== h) resize();
    ctx.clearRect(0, 0, w, h);
    const k = kinds[type];
    if (k) {
      const want = target();
      while (pool.length < want) pool.push(k.spawn({}, w, h, true));
      if (pool.length > want) pool.length = want;
      for (const p of pool) { if (k.step(p, dt, w, h, audio)) k.spawn(p, w, h, false); k.draw(ctx, p, colors); }
    }
    if (bursts.length) {
      bursts = bursts.filter(p => (p.age += dt) < p.life);
      for (const p of bursts) {
        p.vy += 240 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 8;
        const fade = 1 - p.age / p.life;
        if (p.kind === 'confetti') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = rgba(colors[p.color], fade); ctx.fillRect(-4, -6, 8, 12); ctx.restore(); }
        else { ctx.fillStyle = rgba(p.color === 'gold' ? colors.gold : colors.burst, fade); ctx.beginPath(); ctx.arc(p.x, p.y, p.r * fade + .4, 0, TAU); ctx.fill(); }
      }
    }
    if (k || bursts.length) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  return {
    update(next = {}) {
      const nextType = kinds[next.type] ? next.type : 'none';
      if (nextType !== type) { type = nextType; pool = []; }
      density = Math.max(0, Math.min(3, Number.isFinite(next.density) ? next.density : 1));
      audio = Math.max(0, Math.min(1, Number(next.audio) || 0));
      const key = (next.accent || '') + '|' + (next.burstColor || '');
      if (!colors || key !== accentKey) {
        accentKey = key;
        colors = { accent: hexToRgb(next.accent || '#ffffff'), burst: hexToRgb(next.burstColor || next.accent || '#ffffff'), white: [255, 255, 255], gold: [251, 211, 120], pink: [249, 168, 212], cyan: [125, 211, 252], fireHot: [254, 240, 138] };
      }
      if (type !== 'none' && density > 0) wake();
      else if (!bursts.length) { pool = []; ctx.clearRect(0, 0, w, h); }
    },
    burst(rect, kind) {
      if (!rect || !kind || !rect.width) return;
      bursts.push(...burstParticles(rect, kind, kind === 'confetti' ? 36 : 24));
      wake();
    },
    destroy() { if (raf) cancelAnimationFrame(raf); raf = 0; pool = []; bursts = []; }
  };
}
