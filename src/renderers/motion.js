/* Manokara Motion: timeline-driven lyric motion for OBS/window outputs.
   Build with `npm run build:motion` (also part of build:react).

   Every frame is a pure function of the shared playback clock: pause, seek and
   relay updates never restart an animation. Line choreography reuses the MIT
   @vysmo/text preset catalog (evaluated here, not by its rAF player), word
   highlights follow Enhanced LRC word timing and the particle layer is an
   original canvas system. */
import { resolvePreset, listPresets, computeStaggerDelays } from '@vysmo/text';
import { parseEasing } from '@vysmo/easings';
import { createParticles, PARTICLE_TYPES } from './motion-particles.js';
import { THEMES, ENTER_PRESETS, KINETIC_PAIRS } from './motion-themes.js';

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const presetNames = new Set(listPresets());
const presetCache = new Map(), easeCache = new Map();
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
const wordSegmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;
const graphemes = text => segmenter ? [...segmenter.segment(text)].map(s => s.segment) : Array.from(text);
const words = text => wordSegmenter ? [...wordSegmenter.segment(text)].map(s => s.segment) : (text.match(/\s+|[^\s]+/gu) || []);
const cjk = /[぀-ヿ㐀-鿿가-힯豈-﫿]/;

function ease(name) {
  if (typeof name === 'function') return name;
  const key = String(name || 'linear');
  if (!easeCache.has(key)) {
    let fn;
    try { fn = parseEasing(key); } catch (_) { fn = t => t; }
    easeCache.set(key, fn);
  }
  return easeCache.get(key);
}
function preset(name) {
  if (!name || !presetNames.has(name)) return null;
  if (!presetCache.has(name)) presetCache.set(name, resolvePreset(name));
  return presetCache.get(name);
}
// Small deterministic PRNG so scattered presets look identical in OBS,
// the popup and Studio for the same line.
function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hash(text) { let h = 2166136261; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/** Plan a preset for a known slice count. Ranges resolve per slice with a seeded RNG. */
function plan(p, count, seed) {
  if (!p) return null;
  const random = rng(seed);
  const specs = p.animations.map(spec => {
    const stagger = spec.stagger ?? p.stagger ?? 30, order = spec.staggerOrder ?? p.staggerOrder ?? 'start';
    const offsets = computeStaggerDelays(count, stagger, order, random);
    const jitter = spec.jitterDelay || 0;
    const value = v => typeof v === 'number' ? v : v.min + (v.max - v.min) * random();
    const slices = offsets.map(o => ({ offset: o + (jitter ? random() * jitter : 0), from: value(spec.from), to: value(spec.to) }));
    return { prop: spec.prop, delay: spec.delay || 0, duration: Math.max(1, spec.duration ?? 600), ease: ease(spec.ease), slices };
  });
  let total = 0;
  for (const spec of specs) for (const s of spec.slices) total = Math.max(total, s.offset + spec.delay + spec.duration);
  return { specs, total, perspective: p.perspective || (p.animations.some(a => /rotate[XY]|translateZ/.test(a.prop)) ? 800 : 0) };
}
/** Evaluate one slice at local time ms. Later specs win once their window opens. */
function evaluate(planned, index, ms, out) {
  for (const key in out) delete out[key];
  if (!planned) return out;
  for (const spec of planned.specs) {
    const s = spec.slices[index]; if (!s) continue;
    const local = ms - spec.delay - s.offset;
    if (local < 0 && spec.prop in out) continue;
    const t = clamp(local / spec.duration);
    out[spec.prop] = s.from + (s.to - s.from) * spec.ease(t);
  }
  return out;
}
const lengthProps = new Set(['translateX', 'translateY', 'translateZ']);
function compose(vals, unit, extra) {
  const parts = [];
  const tx = (vals.translateX || 0) * unit + (extra.x || 0), ty = (vals.translateY || 0) * unit + (extra.y || 0), tz = (vals.translateZ || 0) * unit;
  if (tx || ty || tz) parts.push(`translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,${tz.toFixed(2)}px)`);
  if (vals.rotate) parts.push(`rotate(${vals.rotate.toFixed(2)}deg)`);
  if (vals.rotateX) parts.push(`rotateX(${vals.rotateX.toFixed(2)}deg)`);
  if (vals.rotateY) parts.push(`rotateY(${vals.rotateY.toFixed(2)}deg)`);
  if (vals.rotateZ) parts.push(`rotateZ(${vals.rotateZ.toFixed(2)}deg)`);
  const scale = (vals.scale ?? 1) * (extra.scale ?? 1);
  if (scale !== 1) parts.push(`scale(${scale.toFixed(4)})`);
  if (vals.scaleX != null && vals.scaleX !== 1) parts.push(`scaleX(${vals.scaleX.toFixed(4)})`);
  if (vals.scaleY != null && vals.scaleY !== 1) parts.push(`scaleY(${vals.scaleY.toFixed(4)})`);
  if (vals.skewX) parts.push(`skewX(${vals.skewX.toFixed(2)}deg)`);
  if (vals.skewY) parts.push(`skewY(${vals.skewY.toFixed(2)}deg)`);
  const filters = [];
  const blur = Math.min((vals.blur || 0) * unit, 18) + (extra.blur || 0);
  if (blur > .05) filters.push(`blur(${blur.toFixed(2)}px)`);
  if (vals.brightness != null && vals.brightness !== 1) filters.push(`brightness(${vals.brightness.toFixed(3)})`);
  if (vals.saturate != null && vals.saturate !== 1) filters.push(`saturate(${vals.saturate.toFixed(3)})`);
  if (vals.contrast != null && vals.contrast !== 1) filters.push(`contrast(${vals.contrast.toFixed(3)})`);
  if (vals.hueRotate) filters.push(`hue-rotate(${vals.hueRotate.toFixed(1)}deg)`);
  return { transform: parts.join(' '), filter: filters.join(' '), opacity: clamp((vals.opacity ?? 1) * (extra.opacity ?? 1)) };
}

/** Compile LRC into lines with per-token timing (shared with Folia/Classic semantics). */
function compile(state) {
  const parsed = globalThis.ManokaraCore.foliaLyrics(state.lrc || '', Number(state.duration) || 0).lines;
  return parsed.map((line, index) => {
    const text = String(line.fullText || '');
    const tokens = [];
    for (const word of line.words) {
      // Split timed words further at word boundaries so CJK/Latin mixes wrap naturally.
      const chunks = words(word.text);
      const weights = chunks.map(c => /^\s+$/.test(c) ? .3 : Math.max(.3, graphemes(c).length));
      const total = weights.reduce((a, b) => a + b, 0) || 1;
      let cursor = 0;
      chunks.forEach((chunk, i) => {
        const start = word.startTime + (word.endTime - word.startTime) * cursor / total;
        cursor += weights[i];
        tokens.push({ text: chunk, start, end: word.startTime + (word.endTime - word.startTime) * cursor / total, space: /^\s+$/.test(chunk) });
      });
    }
    return { index, text, start: line.startTime, end: line.endTime, tokens, blank: !text.trim() };
  });
}

function buildLine(line, split, vertical) {
  const el = document.createElement('div');
  el.className = 'mo-line';
  const slices = [];
  const tokens = line.tokens.length ? line.tokens : [{ text: line.text, start: line.start, end: line.end }];
  for (const token of tokens) {
    if (token.space || /^\s+$/.test(token.text)) { el.append(document.createTextNode(token.text)); continue; }
    const word = document.createElement('span');
    word.className = 'mo-w';
    const parts = split === 'word' || split === 'line' ? [token.text] : graphemes(token.text);
    parts.forEach((part, i) => {
      const s = document.createElement('span');
      s.className = 'mo-s';
      s.textContent = part;
      s.dataset.t = part;
      const span = (token.end - token.start) / parts.length;
      word.append(s);
      slices.push({ el: s, start: token.start + span * i, end: token.start + span * (i + 1), key: '', p: -1, word: slices.length });
    });
    el.append(word);
  }
  if (vertical) el.dataset.vertical = 'true';
  return { el, slices, line };
}

const PARTICLE_SET = new Set(PARTICLE_TYPES);
export function create(host) {
  const root = document.createElement('div');
  root.className = 'mo-root';
  root.hidden = true;
  const canvas = document.createElement('canvas');
  canvas.className = 'mo-particles';
  const stage = document.createElement('div');
  stage.className = 'mo-stage';
  root.append(canvas, stage);
  host.append(root);
  const particles = createParticles(canvas);
  let compiledKey = '', lines = [], themeKey = '', theme = THEMES['motion-starlit'];
  const nodes = new Map(); // key -> {el, slices, line, plan, role}
  let lastActive = -2, flowOffset = 0, sceneKey = '';
  const scratch = {};

  function nodeFor(key, line, split, seed, presetName) {
    let node = nodes.get(key);
    if (!node) {
      node = buildLine(line, split, theme.layout === 'vertical');
      node.key = key;
      node.plan = plan(preset(presetName), node.slices.length, seed);
      node.presetName = presetName;
      stage.append(node.el);
      nodes.set(key, node);
    }
    node.used = true;
    return node;
  }
  function themeFor(state) {
    const base = THEMES[state.effect] || THEMES['motion-starlit'];
    const enter = state.motionEnter && state.motionEnter !== 'auto' && presetNames.has(state.motionEnter) ? state.motionEnter : base.enter;
    const kind = state.motionParticles && state.motionParticles !== 'auto' ? state.motionParticles : base.particles;
    return { ...base, enter, particles: kind === 'none' || !PARTICLE_SET.has(kind) ? 'none' : kind };
  }
  // Index of the line being sung (or about to be, within lead seconds).
  function activeIndex(time, lead) {
    let lo = 0, hi = lines.length;
    while (lo < hi) { const mid = (lo + hi) >>> 1; if (lines[mid].start <= time + lead) lo = mid + 1; else hi = mid; }
    return lo - 1;
  }
  function paintSlices(node, ms, time, unit, opts, role) {
    const vertical = theme.layout === 'vertical';
    const hl = theme.highlight, sung = role === 'current' || role === 'past';
    node.slices.forEach((slice, i) => {
      const vals = evaluate(node.plan, i, ms, scratch);
      let p = role === 'past' ? 1 : role === 'current' ? (time <= slice.start ? 0 : slice.end <= slice.start ? 1 : clamp((time - slice.start) / (slice.end - slice.start))) : 0;
      const extra = {};
      if (role === 'current') {
        const active = time >= slice.start && time < slice.end + .12;
        const bump = active ? Math.sin(Math.PI * clamp((time - slice.start) / Math.max(.12, slice.end - slice.start + .12))) : 0;
        if (hl === 'lift' || hl === 'bounce') extra.y = -(hl === 'bounce' ? .22 : .08) * unit * 64 * bump;
        if (hl === 'bounce') extra.scale = 1 + .18 * bump;
        if (hl === 'pulse') extra.scale = 1 + .08 * bump * (1 + (opts.audio || 0));
      }
      if (theme.idle === 'wave') extra.y = (extra.y || 0) + Math.sin(time * 2.4 + i * .55) * .06 * unit * 64;
      if (theme.idle === 'float') extra.y = (extra.y || 0) + Math.sin(time * 1.3 + i * .9) * .035 * unit * 64;
      const style = compose(vals, unit, extra);
      const pq = Math.round(p * 200) / 200;
      const key = style.transform + '|' + style.filter + '|' + style.opacity.toFixed(3) + '|' + pq;
      if (key === slice.key) return;
      slice.key = key;
      slice.el.style.transform = style.transform;
      slice.el.style.filter = style.filter;
      slice.el.style.opacity = String(style.opacity);
      if (pq !== slice.p) {
        slice.p = pq;
        slice.el.style.setProperty('--p', String(pq));
        slice.el.dataset.state = pq >= 1 ? 'sung' : pq > 0 ? 'active' : 'future';
      }
    });
    if (node.plan?.perspective) node.el.style.perspective = node.plan.perspective + 'px';
    node.el.dataset.role = role;
    if (sung) node.el.dataset.sung = 'true'; else delete node.el.dataset.sung;
    void vertical;
  }

  function layoutRole(node, role, slot) {
    node.el.dataset.slot = slot || role;
  }

  function draw(state, time, opts = {}) {
    root.hidden = false;
    const t = themeFor(state);
    const nextThemeKey = JSON.stringify([state.effect, t.enter, t.particles]);
    if (nextThemeKey !== themeKey) {
      themeKey = nextThemeKey; theme = t;
      for (const node of nodes.values()) node.el.remove();
      nodes.clear(); lastActive = -2;
      root.dataset.layout = theme.layout; root.dataset.highlight = theme.highlight; root.dataset.theme = state.effect;
    }
    const key = (state.lrc || '') + '|' + state.duration;
    if (key !== compiledKey) { compiledKey = key; lines = compile(state); for (const node of nodes.values()) node.el.remove(); nodes.clear(); lastActive = -2; }
    const size = Math.max(12, (Number(state.size) || 64) * Math.min(innerWidth / 1920, innerHeight / 1080) * (theme.scale || 1));
    const unit = size / 64;
    const accent = opts.accent || theme.palette.accent;
    const textColor = /^#[\da-f]{6}$/i.test(state.foreground || '') && state.foreground.toLowerCase() !== '#ffffff' ? state.foreground : theme.palette.text;
    const scene = [size, accent, textColor, state.font, state.bold, opts.shape, opts.centerFree, opts.zone, theme.layout].join('|');
    if (scene !== sceneKey) {
      sceneKey = scene;
      root.style.setProperty('--mo-size', size + 'px');
      root.style.setProperty('--mo-accent', accent);
      root.style.setProperty('--mo-text', textColor);
      root.style.setProperty('--mo-glow', theme.palette.glow || accent);
      root.style.setProperty('--mo-shadow', theme.palette.shadow || '#000000b0');
      root.style.fontFamily = state.font || 'system-ui,"Yu Gothic",sans-serif';
      root.style.fontWeight = state.bold === false ? '400' : '800';
      root.dataset.center = opts.centerFree ? 'on' : 'off';
      root.dataset.shape = opts.shape || 'wide';
    }
    root.dataset.zone = opts.zone || '';
    particles.update({ type: theme.particles, density: (Number(state.motionDensity ?? 100) || 0) / 100 * (theme.density || 1), accent, audio: opts.audio || 0, burstColor: theme.palette.burst || accent });

    for (const node of nodes.values()) node.used = false;
    const special = state.counting || state.mc || !state.title;
    if (special) {
      const label = state.counting ? String(Math.max(1, Math.ceil(opts.countdown || 0))) : state.mc ? (state.memo || 'MC break') : '';
      if (label) {
        const pseudo = { index: -1, text: label, start: 0, end: 1, tokens: [{ text: label, start: 0, end: 0 }] };
        const name = theme.enter || 'enter/fade-up', p = preset(name);
        const node = nodeFor('special:' + label, pseudo, p?.split || 'character', hash(label), name);
        node.since ??= performance.now();
        layoutRole(node, 'current', state.counting ? 'count' : 'current');
        paintSlices(node, performance.now() - node.since, 1, unit, opts, 'past');
      }
    } else if (lines.length) {
      if (theme.layout === 'flow') drawFlow(time, unit, opts);
      else if (theme.layout === 'ktv') drawKtv(time, unit, opts);
      else drawStacked(time, unit, opts);
    }
    for (const [k, node] of nodes) if (!node.used) { node.el.remove(); nodes.delete(k); }
  }

  function enterName(line) {
    if (theme.kinetic) {
      const pair = KINETIC_PAIRS[hash(line.text + line.index) % KINETIC_PAIRS.length];
      return pair;
    }
    return [theme.enter, theme.exit];
  }

  // Single/stack/vertical: current line enters with the preset; the previous
  // line leaves through the exit preset; optional dim context lines.
  function drawStacked(time, unit, opts) {
    const lead = theme.lead ?? .18;
    const i = activeIndex(time, lead);
    const line = lines[i];
    const gap = !line || line.blank || time > line.end + .35 && (lines[i + 1]?.start ?? Infinity) - time > 1.2;
    const changed = i !== lastActive, firstFrame = lastActive === -2;
    if (changed) lastActive = i;
    if (line && !gap) {
      const [enter] = enterName(line), p = preset(enter);
      const node = nodeFor('cur:' + i, line, p?.split || theme.split || 'character', hash(line.text) ^ i, enter);
      layoutRole(node, 'current', 'current');
      paintSlices(node, (time - (line.start - lead)) * 1000, time, unit, opts, 'current');
      if (changed && !firstFrame && theme.burst) particles.burst(node.el.getBoundingClientRect(), theme.burst);
    }
    // Exit ghost for the previous line.
    const prev = lines[i - 1];
    if (prev && !prev.blank) {
      const [, exit] = enterName(prev);
      const leftAt = gap && line ? line.end + .35 : (line ? line.start - lead : prev.end);
      const since = (time - leftAt) * 1000;
      const ex = preset(exit);
      const planned = plan(ex, 1, 1);
      if (theme.context && !gap) {
        const node = nodeFor('ctx:' + (i - 1), prev, 'word', 0, null);
        layoutRole(node, 'past', 'previous');
        paintSlices(node, 0, time, unit, opts, 'past');
      } else if (ex && since >= 0 && since < (planned?.total || 0) + 600) {
        const node = nodeFor('out:' + (i - 1) + ':' + exit, prev, ex.split || 'character', hash(prev.text) ^ (i - 1), exit);
        layoutRole(node, 'past', 'leaving');
        paintSlices(node, since, time, unit, opts, 'past');
      }
    }
    if (gap && line && !line.blank && time - (line.end + .35) < 1.2) {
      const [, exit] = enterName(line), ex = preset(exit);
      if (ex) {
        const node = nodeFor('out:' + i + ':' + exit, line, ex.split || 'character', hash(line.text) ^ i, exit);
        layoutRole(node, 'past', 'leaving');
        paintSlices(node, (time - (line.end + .35)) * 1000, time, unit, opts, 'past');
      }
    }
    if (theme.context) {
      let n = i + 1; while (lines[n]?.blank) n++;
      const next = lines[n];
      if (next && !gap && next.start - time < 12) {
        const node = nodeFor('ctx:' + n, next, 'word', 0, null);
        layoutRole(node, 'next', 'next');
        paintSlices(node, 0, time, unit, opts, 'next');
      }
    }
  }

  // Two alternating rows, like a KTV machine: the next row is already visible.
  function drawKtv(time, unit, opts) {
    const lead = 1.2;
    const sung = lines.filter(line => !line.blank);
    let lo = 0, hi = sung.length;
    while (lo < hi) { const mid = (lo + hi) >>> 1; if (sung[mid].start <= time) lo = mid + 1; else hi = mid; }
    let idx = lo - 1;
    const cur = sung[idx];
    if (!cur || time > cur.end + .4) {
      const upcoming = sung[idx + 1];
      if (!upcoming || upcoming.start - time > 5) return;
      idx = idx + 1;
    }
    if (idx !== lastActive) { lastActive = idx; }
    for (const k of [idx, idx + 1]) {
      const line = sung[k]; if (!line) continue;
      const row = k % 2 ? 'row1' : 'row0';
      const appear = k === 0 ? line.start - lead : Math.min(line.start - lead, sung[k - 1].start);
      const p = preset(theme.enter);
      const node = nodeFor('ktv:' + line.index, line, p?.split || 'character', hash(line.text) ^ line.index, theme.enter);
      layoutRole(node, k === idx ? 'current' : 'next', row);
      paintSlices(node, (time - appear) * 1000, time, unit, opts, k === idx && time >= line.start - .05 ? 'current' : 'next');
    }
  }

  // Scrolling column (streaming-app style): active line large and lit, others
  // dimmed with depth blur. Scroll offset eases on each line change.
  function drawFlow(time, unit, opts) {
    const i = Math.max(0, activeIndex(time, .25));
    const from = Math.max(0, i - 3), to = Math.min(lines.length - 1, i + 4);
    const visible = [];
    for (let k = from; k <= to; k++) if (!lines[k].blank || k === i) visible.push(k);
    const nodesInOrder = visible.map(k => {
      const line = lines[k];
      const node = nodeFor('flow:' + k, line.blank ? { ...line, tokens: [{ text: '•  •  •', start: line.start, end: line.end }] } : line, 'word', 0, null);
      return { k, node };
    });
    // Layout: measure heights once per node.
    let y = 0; const positions = new Map();
    for (const { k, node } of nodesInOrder) {
      node.h ??= 0;
      if (!node.h || node.measuredUnit !== unit) { node.el.style.transform = ''; node.h = node.el.offsetHeight || unit * 80; node.measuredUnit = unit; }
      positions.set(k, y); y += node.h + unit * 30;
    }
    const line = lines[i];
    const prevLine = lines[i - 1];
    const anchor = innerHeight * .42;
    const target = positions.get(i) ?? 0;
    const prevTarget = positions.get(i - 1) ?? target;
    const progress = easeOutCubic(clamp((time - (line.start - .25)) / .6));
    flowOffset = prevLine ? prevTarget + (target - prevTarget) * progress : target;
    for (const { k, node } of nodesInOrder) {
      const distance = k - i;
      const role = distance < 0 ? 'past' : distance === 0 ? 'current' : 'next';
      const top = anchor + positions.get(k) - flowOffset;
      const depth = Math.abs(distance);
      const blur = depth ? Math.min(4, depth * 1.4) * unit : 0;
      const opacity = depth === 0 ? 1 : Math.max(.12, .55 - depth * .12);
      const scale = depth === 0 ? 1 : .94;
      node.el.style.transform = `translate3d(0,${top.toFixed(1)}px,0) scale(${scale})`;
      node.el.style.filter = blur ? `blur(${blur.toFixed(2)}px)` : '';
      node.el.style.opacity = String(opacity);
      layoutRole(node, role, 'flow');
      paintSlices(node, 9999, time, unit, opts, role);
    }
  }

  function hide() {
    if (root.hidden) return;
    root.hidden = true;
    particles.update({ type: 'none' });
    for (const node of nodes.values()) node.el.remove();
    nodes.clear(); lastActive = -2;
  }
  return { draw, hide, destroy() { particles.destroy(); root.remove(); } };
}

globalThis.ManokaraMotion = { create, themes: THEMES, enterPresets: ENTER_PRESETS, particleTypes: PARTICLE_TYPES };
