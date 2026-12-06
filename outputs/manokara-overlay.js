/* Generated from src/renderers/overlay.js. Original Manokara layouts. */
(() => {
  // src/domain/overlay-layout.mjs
  var themes = ["glass", "paper", "minimal", "card", "vinyl", "signal", "carousel", "poster", "tanzaku", "sticker", "ticket", "film", "nightglass", "pastel", "line"];
  var railThemes = /* @__PURE__ */ new Set(["carousel", "tanzaku", "film"]);
  var transitions = ["none", "fade", "slide", "flip", "pop", "blur"];
  var playlistParticles = ["none", "starlight", "golddust", "snow", "bubbles", "rain", "petals", "fireflies", "embers", "notes", "confetti", "hearts"];
  var statusLanguages = ["off", "en", "vi", "ja"];
  var compactEffects = /* @__PURE__ */ new Set(["tempera", "sonnet", "lumiere", "hanabi", "clean", "word-pop", "neon", "glitch"]);
  var compactLyrics = (state) => compactEffects.has(state?.effect) && !state.centerFree;
  var clone = (value) => JSON.parse(JSON.stringify(value));
  var number = (value, fallback, min, max) => Number.isFinite(Number(value)) ? Math.min(max, Math.max(min, Number(value))) : fallback;
  var color = (value, fallback) => /^#[\da-f]{6}$/i.test(value || "") ? value : fallback;
  function defaults(theme = "glass") {
    const block = (x, y, w, h, size, label) => ({ x, y, w, h, size, label, visible: true, align: "left", bold: false });
    const value = {
      version: 1,
      width: 1920,
      height: 1080,
      lyric: { x: 0, y: 0, w: 1920, h: 1080, visible: true },
      lyricCompact: { x: 160, y: 800, w: 1600, h: 240, visible: true, autoFit: true },
      playlist: {
        theme: themes.includes(theme) ? theme : "glass",
        foreground: "#ffffff",
        accent: "#b9dcc7",
        background: "#15221d",
        opacity: 0.72,
        radius: 22,
        font: "system",
        limit: 8,
        listMode: "all",
        numbering: true,
        progress: true,
        hideIdle: false,
        layout: "separate",
        group: { x: 88, y: 88, w: 640, h: 840, visible: true },
        autoScroll: false,
        scrollSpeed: 24,
        scrollPause: 2,
        transition: "slide",
        particles: "none",
        particleDensity: 100,
        statusLabels: "off",
        blocks: { current: block(88, 88, 640, 280, 42, "Now Singing"), list: block(88, 384, 440, 528, 27, "Song List"), next: block(544, 384, 360, 208, 29, "Next On") }
      }
    };
    const p = value.playlist;
    if (theme === "paper") {
      p.foreground = "#433c35";
      p.background = "#faf3df";
      p.accent = "#aa5139";
      p.opacity = 0.97;
      p.radius = 3;
      p.font = "serif";
      p.blocks = { current: block(96, 88, 580, 288, 42, "Now Singing"), list: block(96, 392, 580, 504, 28, "Song List"), next: block(700, 120, 320, 264, 30, "Next On") };
    }
    if (theme === "minimal") {
      p.opacity = 0;
      p.radius = 0;
      p.font = "geist";
      p.accent = "#e4f0ca";
      p.blocks = { current: block(96, 96, 760, 248, 52, "Now Singing"), list: block(96, 360, 560, 528, 30, "Song List"), next: block(96, 912, 760, 112, 28, "Next On") };
    }
    if (theme === "card") {
      p.accent = "#dfc3f9";
      p.background = "#211b32";
      p.radius = 28;
      p.opacity = 0.93;
      p.blocks = { current: block(96, 88, 460, 580, 38, "Now Singing"), list: block(580, 88, 460, 580, 27, "Song List"), next: block(96, 692, 460, 164, 29, "Next On") };
    }
    if (theme === "vinyl") {
      p.accent = "#efca92";
      p.background = "#29241f";
      p.opacity = 0.94;
      p.radius = 18;
      p.blocks = { current: block(96, 88, 940, 336, 42, "Now Singing"), list: block(96, 448, 520, 504, 27, "Song List"), next: block(640, 448, 396, 208, 30, "Next On") };
    }
    if (theme === "signal") {
      p.accent = "#8ee3dd";
      p.background = "#10282b";
      p.opacity = 0.92;
      p.radius = 16;
      p.blocks = { current: block(80, 836, 1100, 164, 38, "Now Singing"), list: block(80, 216, 560, 580, 28, "Song List"), next: block(1196, 836, 644, 164, 30, "Next On") };
      p.blocks.list.visible = false;
    }
    if (theme === "carousel") {
      p.accent = "#7dd3fc";
      p.background = "#0f172a";
      p.opacity = 0.82;
      p.radius = 20;
      p.transition = "slide";
      p.blocks = { current: block(80, 812, 700, 196, 38, "Now Singing"), list: block(800, 812, 1040, 196, 26, "Song List"), next: block(1196, 600, 644, 180, 30, "Next On") };
      p.blocks.next.visible = false;
    }
    if (theme === "poster") {
      p.foreground = "#fffaf0";
      p.accent = "#ff5a36";
      p.background = "#111111";
      p.opacity = 0.9;
      p.radius = 0;
      p.font = "geist";
      p.transition = "pop";
      p.blocks = { current: block(96, 96, 1100, 400, 76, "Now Singing"), list: block(96, 528, 620, 456, 28, "Song List"), next: block(740, 528, 456, 220, 32, "Next On") };
      p.blocks.current.bold = true;
    }
    if (theme === "tanzaku") {
      p.foreground = "#2b2118";
      p.accent = "#b91c1c";
      p.background = "#f7f0e1";
      p.opacity = 0.96;
      p.radius = 6;
      p.font = "serif";
      p.transition = "fade";
      p.blocks = { current: block(1640, 60, 220, 960, 40, "Now Singing"), list: block(900, 60, 720, 700, 28, "Song List"), next: block(900, 780, 720, 240, 30, "Next On") };
    }
    if (theme === "sticker") {
      p.foreground = "#3b1d2f";
      p.accent = "#ff4f9a";
      p.background = "#ffe4f1";
      p.opacity = 1;
      p.radius = 28;
      p.transition = "pop";
      p.particles = "hearts";
      p.particleDensity = 60;
      p.blocks = { current: block(96, 96, 640, 260, 42, "Now Singing"), list: block(96, 392, 500, 540, 28, "Song List"), next: block(624, 404, 380, 210, 30, "Next On") };
    }
    if (theme === "ticket") {
      p.foreground = "#2d2a26";
      p.accent = "#c2410c";
      p.background = "#f6efe1";
      p.opacity = 0.98;
      p.radius = 14;
      p.font = "mono";
      p.transition = "flip";
      p.blocks = { current: block(96, 96, 720, 260, 40, "Now Singing"), list: block(96, 392, 540, 560, 26, "Song List"), next: block(660, 392, 380, 230, 28, "Next On") };
    }
    if (theme === "film") {
      p.foreground = "#f5f5f5";
      p.accent = "#facc15";
      p.background = "#141414";
      p.opacity = 0.94;
      p.radius = 6;
      p.transition = "slide";
      p.blocks = { current: block(80, 80, 760, 250, 40, "Now Singing"), list: block(80, 820, 1760, 200, 24, "Song List"), next: block(860, 80, 420, 250, 30, "Next On") };
    }
    if (theme === "nightglass") {
      p.foreground = "#eef2ff";
      p.accent = "#a5b4fc";
      p.background = "#0b1026";
      p.opacity = 0.62;
      p.radius = 26;
      p.transition = "blur";
      p.particles = "starlight";
      p.particleDensity = 70;
      p.blocks = { current: block(96, 88, 660, 300, 42, "Now Singing"), list: block(96, 410, 470, 520, 27, "Song List"), next: block(590, 410, 380, 210, 29, "Next On") };
    }
    if (theme === "pastel") {
      p.foreground = "#4a3f55";
      p.accent = "#c084fc";
      p.background = "#fdf2f8";
      p.opacity = 0.96;
      p.radius = 32;
      p.transition = "pop";
      p.blocks = { current: block(96, 88, 460, 560, 38, "Now Singing"), list: block(580, 88, 440, 560, 27, "Song List"), next: block(96, 672, 460, 180, 29, "Next On") };
    }
    if (theme === "line") {
      p.foreground = "#ffffff";
      p.accent = "#ffffff";
      p.background = "#000000";
      p.opacity = 0;
      p.radius = 0;
      p.font = "geist";
      p.transition = "fade";
      p.blocks = { current: block(96, 96, 760, 220, 44, "Now Singing"), list: block(96, 350, 520, 560, 28, "Song List"), next: block(640, 350, 380, 180, 30, "Next On") };
    }
    return value;
  }
  function normalize(raw) {
    const d = defaults();
    let source = raw;
    try {
      if (typeof source === "string") source = JSON.parse(source);
    } catch (_) {
      source = null;
    }
    if (!source || typeof source !== "object") return d;
    d.width = Math.round(number(source.width, 1920, 320, 3840));
    d.height = Math.round(number(source.height, 1080, 240, 2160));
    function rect(raw2, base) {
      raw2 = raw2 || {};
      const w = number(raw2.w, Math.min(base.w, d.width), 32, d.width), h = number(raw2.h, Math.min(base.h, d.height), 32, d.height);
      return { ...base, x: number(raw2.x, Math.min(base.x, d.width - w), 0, d.width - w), y: number(raw2.y, Math.min(base.y, d.height - h), 0, d.height - h), w, h, visible: raw2.visible !== false };
    }
    d.lyric = rect(source.lyric, d.lyric);
    d.lyricCompact = { ...rect(source.lyricCompact, d.lyricCompact), autoFit: source.lyricCompact?.autoFit !== false };
    const p = source.playlist || {}, out = d.playlist;
    out.theme = themes.includes(p.theme) ? p.theme : "glass";
    out.foreground = color(p.foreground, out.foreground);
    out.accent = color(p.accent, out.accent);
    out.background = color(p.background, out.background);
    out.opacity = number(p.opacity, out.opacity, 0, 1);
    out.radius = number(p.radius, out.radius, 0, 80);
    out.font = ["system", "geist", "serif", "mono"].includes(p.font) ? p.font : "system";
    out.limit = Math.round(number(p.limit, 8, 1, 20));
    out.listMode = ["all", "upcoming", "history"].includes(p.listMode) ? p.listMode : "all";
    out.numbering = p.numbering !== false;
    out.progress = p.progress !== false;
    out.hideIdle = p.hideIdle === true;
    out.layout = p.layout === "unified" ? "unified" : "separate";
    out.group = rect(p.group, out.group);
    out.autoScroll = p.autoScroll === true;
    out.scrollSpeed = number(p.scrollSpeed, 24, 8, 80);
    out.scrollPause = number(p.scrollPause, 2, 0, 10);
    out.transition = transitions.includes(p.transition) ? p.transition : "slide";
    out.particles = playlistParticles.includes(p.particles) ? p.particles : "none";
    out.particleDensity = Math.round(number(p.particleDensity, 100, 0, 300));
    out.statusLabels = statusLanguages.includes(p.statusLabels) ? p.statusLabels : "off";
    for (const key of ["current", "list", "next"]) {
      const b = p.blocks?.[key] || {}, base = out.blocks[key];
      out.blocks[key] = { ...rect(b, base), size: number(b.size, base.size, 12, 96), label: String(b.label ?? base.label).slice(0, 80), align: ["left", "center", "right"].includes(b.align) ? b.align : "left", bold: b.bold === true };
    }
    return d;
  }

  // src/renderers/motion-particles.js
  var PARTICLE_TYPES = Object.freeze(["starlight", "golddust", "snow", "bubbles", "rain", "petals", "fireflies", "embers", "notes", "confetti", "hearts"]);
  var TAU = Math.PI * 2;
  var rand = (a, b) => a + Math.random() * (b - a);
  var pick = (list) => list[Math.floor(Math.random() * list.length)];
  var BASE = { starlight: 70, golddust: 90, snow: 110, bubbles: 34, rain: 130, petals: 38, fireflies: 34, embers: 70, notes: 16, confetti: 60, hearts: 18 };
  function hexToRgb(hex) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(hex || "");
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
  }
  var rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  var kinds = {
    starlight: {
      spawn: (p, w, h) => Object.assign(p, { x: rand(0, w), y: rand(0, h), r: rand(0.6, 2.2), phase: rand(0, TAU), speed: rand(0.6, 1.8), vy: rand(-4, -1) }),
      step(p, dt, w, h) {
        p.phase += dt * p.speed;
        p.y += p.vy * dt;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = rand(0, w);
        }
      },
      draw(ctx, p, c) {
        const a = 0.35 + 0.65 * Math.max(0, Math.sin(p.phase));
        ctx.fillStyle = rgba(c.white, a);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
        if (p.r > 1.6 && a > 0.7) {
          ctx.strokeStyle = rgba(c.accent, a * 0.8);
          ctx.lineWidth = 0.8;
          const l = p.r * 4 * a;
          ctx.beginPath();
          ctx.moveTo(p.x - l, p.y);
          ctx.lineTo(p.x + l, p.y);
          ctx.moveTo(p.x, p.y - l);
          ctx.lineTo(p.x, p.y + l);
          ctx.stroke();
        }
      }
    },
    golddust: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : rand(-40, -5), r: rand(0.8, 2.6), vy: rand(14, 42), vx: rand(-8, 8), phase: rand(0, TAU), spin: rand(2, 6) }),
      step(p, dt, w, h) {
        p.phase += dt * p.spin;
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.phase * 0.5) * 10) * dt;
        return p.y > h + 10;
      },
      draw(ctx, p, c) {
        const glint = 0.4 + 0.6 * Math.abs(Math.sin(p.phase));
        ctx.fillStyle = rgba(c.gold, glint);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase * 0.3);
        ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
        ctx.restore();
      }
    },
    snow: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : -10, r: rand(1.2, 4.2), vy: rand(18, 55), drift: rand(10, 30), phase: rand(0, TAU) }),
      step(p, dt, w, h) {
        p.phase += dt;
        p.y += p.vy * dt * (p.r / 3);
        p.x += Math.sin(p.phase) * p.drift * dt;
        return p.y > h + 10;
      },
      draw(ctx, p, c) {
        ctx.fillStyle = rgba(c.white, 0.55 + p.r / 10);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      }
    },
    bubbles: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : h + 30, r: rand(6, 22), vy: rand(-55, -20), phase: rand(0, TAU), wob: rand(8, 22) }),
      step(p, dt, w, h, audio) {
        p.phase += dt * 1.6;
        p.y += p.vy * dt * (1 + audio);
        p.x += Math.sin(p.phase) * p.wob * dt;
        return p.y < -40;
      },
      draw(ctx, p, c) {
        ctx.strokeStyle = rgba(c.accent, 0.55);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.stroke();
        ctx.fillStyle = rgba(c.accent, 0.08);
        ctx.fill();
        ctx.fillStyle = rgba(c.white, 0.65);
        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.18, 0, TAU);
        ctx.fill();
      }
    },
    rain: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(-h * 0.3, w), y: init ? rand(0, h) : rand(-60, -10), len: rand(12, 30), v: rand(520, 900) }),
      step(p, dt, w, h) {
        p.y += p.v * dt;
        p.x += p.v * 0.28 * dt;
        return p.y > h + 30;
      },
      draw(ctx, p, c) {
        ctx.strokeStyle = rgba(c.accent, 0.35);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len * 0.28, p.y - p.len);
        ctx.stroke();
      }
    },
    petals: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(-50, w), y: init ? rand(0, h) : -20, s: rand(5, 11), vy: rand(30, 70), vx: rand(20, 55), rot: rand(0, TAU), vr: rand(-2, 2), flip: rand(0, TAU) }),
      step(p, dt, w, h) {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.flip) * 25) * dt;
        p.rot += p.vr * dt;
        p.flip += dt * 2.2;
        return p.y > h + 20 || p.x > w + 40;
      },
      draw(ctx, p, c) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.abs(Math.cos(p.flip)) * 0.8 + 0.2);
        ctx.fillStyle = rgba(c.accent, 0.85);
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s, -p.s * 0.6, p.s * 0.7, p.s * 0.6, 0, p.s);
        ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.6, -p.s, -p.s * 0.6, 0, -p.s);
        ctx.fill();
        ctx.restore();
      }
    },
    fireflies: {
      spawn: (p, w, h) => Object.assign(p, { x: rand(0, w), y: rand(h * 0.2, h), r: rand(1.5, 3.2), a: rand(0, TAU), v: rand(10, 28), phase: rand(0, TAU), turn: rand(-1, 1) }),
      step(p, dt, w, h) {
        p.a += p.turn * dt + Math.sin(p.phase) * 0.6 * dt;
        p.phase += dt * 1.3;
        p.x += Math.cos(p.a) * p.v * dt;
        p.y += Math.sin(p.a) * p.v * dt;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
      },
      draw(ctx, p, c) {
        const glow = 0.25 + 0.75 * Math.max(0, Math.sin(p.phase * 1.7));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        g.addColorStop(0, rgba(c.accent, glow));
        g.addColorStop(1, rgba(c.accent, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, TAU);
        ctx.fill();
      }
    },
    embers: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(h * 0.3, h) : h + 10, r: rand(1, 3), vy: rand(-90, -35), vx: rand(-15, 15), life: rand(2, 5), age: 0, phase: rand(0, TAU) }),
      step(p, dt, w, h, audio) {
        p.age += dt;
        p.phase += dt * 4;
        p.y += p.vy * dt * (1 + audio * 1.5);
        p.x += (p.vx + Math.sin(p.phase) * 12) * dt;
        return p.age > p.life || p.y < -10;
      },
      draw(ctx, p, c) {
        const fade = 1 - p.age / p.life;
        ctx.fillStyle = rgba(fade > 0.5 ? c.fireHot : c.accent, fade);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.5 + fade * 0.5), 0, TAU);
        ctx.fill();
      }
    },
    notes: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : h + 30, s: rand(16, 34), vy: rand(-45, -20), phase: rand(0, TAU), glyph: pick(["♪", "♫", "♩", "♬"]), rot: rand(-0.4, 0.4) }),
      step(p, dt, w, h, audio) {
        p.phase += dt * 1.4;
        p.y += p.vy * dt * (1 + audio);
        p.x += Math.sin(p.phase) * 18 * dt;
        return p.y < -40;
      },
      draw(ctx, p, c) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + Math.sin(p.phase) * 0.2);
        ctx.font = `700 ${p.s}px system-ui,sans-serif`;
        ctx.fillStyle = rgba(c.accent, 0.7);
        ctx.fillText(p.glyph, 0, 0);
        ctx.restore();
      }
    },
    confetti: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : -20, w: rand(5, 10), h: rand(8, 15), vy: rand(60, 140), vx: rand(-30, 30), rot: rand(0, TAU), vr: rand(-6, 6), color: pick(["accent", "gold", "pink", "white", "cyan"]) }),
      step(p, dt, w, h) {
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        p.rot += p.vr * dt;
        return p.y > h + 20;
      },
      draw(ctx, p, c) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.cos(p.rot * 1.3), 1);
        ctx.fillStyle = rgba(c[p.color], 0.9);
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    },
    hearts: {
      spawn: (p, w, h, init) => Object.assign(p, { x: rand(0, w), y: init ? rand(0, h) : h + 30, s: rand(8, 18), vy: rand(-50, -22), phase: rand(0, TAU) }),
      step(p, dt, w, h) {
        p.phase += dt * 1.8;
        p.y += p.vy * dt;
        p.x += Math.sin(p.phase) * 20 * dt;
        return p.y < -40;
      },
      draw(ctx, p, c) {
        const s = p.s * (1 + Math.sin(p.phase * 2) * 0.08);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = rgba(c.accent, 0.75);
        ctx.beginPath();
        ctx.moveTo(0, s * 0.35);
        ctx.bezierCurveTo(s, -s * 0.3, s * 0.5, -s, 0, -s * 0.45);
        ctx.bezierCurveTo(-s * 0.5, -s, -s, -s * 0.3, 0, s * 0.35);
        ctx.fill();
        ctx.restore();
      }
    }
  };
  function burstParticles(rect, kind, count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU), v = rand(80, 260);
      out.push({ x: rand(rect.left, rect.right), y: rand(rect.top, rect.bottom), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, age: 0, life: rand(0.5, 1.1), r: rand(1.2, 3.2), kind, rot: rand(0, TAU), color: pick(["accent", "gold", "pink", "white", "cyan"]) });
    }
    return out;
  }
  function createParticles(canvas) {
    const ctx = canvas.getContext("2d");
    let type = "none", density = 1, colors = null, audio = 0, pool = [], bursts = [], raf = 0, last = 0, w = 0, h = 0, dpr = 1, accentKey = "";
    function resize() {
      dpr = Math.min(1.5, globalThis.devicePixelRatio || 1);
      w = canvas.clientWidth || innerWidth;
      h = canvas.clientHeight || innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function target() {
      return type === "none" ? 0 : Math.round((BASE[type] || 40) * density * Math.max(0.35, Math.min(2, w * h / (1920 * 1080))));
    }
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
      last = now;
      if (canvas.clientWidth !== w || canvas.clientHeight !== h) resize();
      ctx.clearRect(0, 0, w, h);
      const k = kinds[type];
      if (k) {
        const want = target();
        while (pool.length < want) pool.push(k.spawn({}, w, h, true));
        if (pool.length > want) pool.length = want;
        for (const p of pool) {
          if (k.step(p, dt, w, h, audio)) k.spawn(p, w, h, false);
          k.draw(ctx, p, colors);
        }
      }
      if (bursts.length) {
        bursts = bursts.filter((p) => (p.age += dt) < p.life);
        for (const p of bursts) {
          p.vy += 240 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += dt * 8;
          const fade = 1 - p.age / p.life;
          if (p.kind === "confetti") {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = rgba(colors[p.color], fade);
            ctx.fillRect(-4, -6, 8, 12);
            ctx.restore();
          } else {
            ctx.fillStyle = rgba(p.color === "gold" ? colors.gold : colors.burst, fade);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * fade + 0.4, 0, TAU);
            ctx.fill();
          }
        }
      }
      if (k || bursts.length) raf = requestAnimationFrame(frame);
    }
    function wake() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }
    return {
      update(next = {}) {
        const nextType = kinds[next.type] ? next.type : "none";
        if (nextType !== type) {
          type = nextType;
          pool = [];
        }
        density = Math.max(0, Math.min(3, Number.isFinite(next.density) ? next.density : 1));
        audio = Math.max(0, Math.min(1, Number(next.audio) || 0));
        const key = (next.accent || "") + "|" + (next.burstColor || "");
        if (!colors || key !== accentKey) {
          accentKey = key;
          colors = { accent: hexToRgb(next.accent || "#ffffff"), burst: hexToRgb(next.burstColor || next.accent || "#ffffff"), white: [255, 255, 255], gold: [251, 211, 120], pink: [249, 168, 212], cyan: [125, 211, 252], fireHot: [254, 240, 138] };
        }
        if (type !== "none" && density > 0) wake();
        else if (!bursts.length) {
          pool = [];
          ctx.clearRect(0, 0, w, h);
        }
      },
      burst(rect, kind) {
        if (!rect || !kind || !rect.width) return;
        bursts.push(...burstParticles(rect, kind, kind === "confetti" ? 36 : 24));
        wake();
      },
      destroy() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        pool = [];
        bursts = [];
      }
    };
  }

  // src/renderers/overlay.js
  var STATUS_TEXT = {
    en: { playing: "Now singing", paused: "Paused", counting: "Next song soon", mc: "Chatting", ready: "Getting ready" },
    vi: { playing: "Đang hát", paused: "Tạm dừng", counting: "Sắp tới bài tiếp", mc: "Đang trò chuyện", ready: "Đang chuẩn bị" },
    ja: { playing: "歌唱中", paused: "一時停止", counting: "まもなく次の曲", mc: "トーク中", ready: "準備中" }
  };
  var TRANSITION_FRAMES = {
    fade: [{ opacity: 0 }, { opacity: 1 }],
    slide: [{ opacity: 0, transform: "translateY(28%)" }, { opacity: 1, transform: "translateY(0)" }],
    flip: [{ opacity: 0, transform: "perspective(900px) rotateX(-75deg)", transformOrigin: "50% 0" }, { opacity: 1, transform: "perspective(900px) rotateX(0)", transformOrigin: "50% 0" }],
    pop: [{ opacity: 0, transform: "scale(.82)" }, { opacity: 1, transform: "scale(1.04)", offset: 0.7 }, { opacity: 1, transform: "scale(1)" }],
    blur: [{ opacity: 0, filter: "blur(14px)", transform: "scale(1.05)" }, { opacity: 1, filter: "blur(0)", transform: "scale(1)" }]
  };
  var geometry = (node, rect) => Object.assign(node.style, { left: rect.x + "px", top: rect.y + "px", width: rect.w + "px", height: rect.h + "px" });
  var measureCanvas;
  var measurementKey = "";
  var measurement;
  document.fonts?.addEventListener("loadingdone", () => {
    measurementKey = "";
  });
  function lyricRect(config, state) {
    if (!compactLyrics(state)) return config.lyric;
    const base = config.lyricCompact;
    if (!base.autoFit) return base;
    const [family, ...variants] = String(state.googleFont || "").split(":"), variant = variants.join(":");
    const fontHref = family && (!variant || /^[\w;@_-]+$/.test(variant)) ? "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(family).replace(/%20/g, "+") + (variant ? ":" + variant : "") + "&display=swap" : "";
    const oldFont = document.getElementById("manokara-measure-font");
    if (fontHref) {
      if (!oldFont || oldFont.getAttribute("href") !== fontHref) {
        const link = oldFont || document.createElement("link");
        link.id = "manokara-measure-font";
        link.rel = "stylesheet";
        link.href = fontHref;
        if (!oldFont) document.head.append(link);
      }
    } else oldFont?.remove();
    const size = Math.max(24, Math.min(160, Number(state.size) || 64));
    const key = JSON.stringify([config.width, config.height, state.lrc, state.romajiLrc, state.title, state.font, state.googleFont, state.bold, size]);
    if (key !== measurementKey) {
      let rows = function(text, multiplier) {
        ctx.font = weight + " " + size * multiplier + "px " + font;
        let count = 1, used = 0;
        for (const token of text.split(/(\s+)/)) {
          const width = ctx.measureText(token).width;
          if (used && used + width > contentW) {
            count++;
            used = 0;
          }
          if (width > contentW) {
            count += Math.ceil(width / contentW) - 1;
            used = width % contentW;
          } else used += width;
        }
        return count;
      };
      measurementKey = key;
      measureCanvas ?? (measureCanvas = document.createElement("canvas"));
      const ctx = measureCanvas.getContext("2d");
      const font = state.font || 'system-ui,"Yu Gothic",sans-serif', weight = state.bold === false ? 400 : 800;
      const texts = ManokaraCore.parseLyrics(state.lrc || "", state.duration).lines.map((line) => line.x).filter(Boolean);
      if (!texts.length) texts.push(state.title || "Your song, your stage");
      const secondary = ManokaraCore.parseLyrics(state.romajiLrc || "", state.duration).lines.map((line) => line.x).filter(Boolean);
      const pad = Math.ceil(size * 0.65), limit = Math.max(80, config.width * 0.92 - pad * 2);
      ctx.font = weight + " " + size + "px " + font;
      const widest = Math.max(...texts.map((text) => ctx.measureText(text).width), ...secondary.map((text) => ctx.measureText(text).width * 0.48));
      const w2 = Math.min(config.width, Math.max(160, Math.min(limit, widest) + pad * 2)), contentW = Math.max(1, w2 - pad * 2);
      const currentRows = Math.max(...texts.map((text) => rows(text, 1))), previousRows = texts.length > 1 ? Math.max(...texts.map((text) => rows(text, 0.55))) : 0;
      const romajiRows = secondary.length ? Math.max(...secondary.map((text) => rows(text, 0.48))) : 0;
      const h2 = Math.min(config.height, Math.max(96, Math.ceil(pad * 2 + size * 1.15 * (currentRows + previousRows * 0.55 + romajiRows * 0.48) + size * 0.4 * ((previousRows ? 1 : 0) + (romajiRows ? 1 : 0)))));
      measurement = { w: w2, h: h2 };
    }
    const { w, h } = measurement;
    return { ...base, w, h, x: Math.max(0, Math.min(config.width - w, base.x + (base.w - w) / 2)), y: Math.max(0, Math.min(config.height - h, base.y + base.h - h)) };
  }
  function fit(stage, container, config) {
    const scale = Math.min(container.clientWidth / config.width, container.clientHeight / config.height) || 1;
    Object.assign(stage.style, { width: config.width + "px", height: config.height + "px", transform: "scale(" + scale + ")", left: (container.clientWidth - config.width * scale) / 2 + "px", top: (container.clientHeight - config.height * scale) / 2 + "px" });
    return scale;
  }
  var fonts = { system: 'system-ui,"Yu Gothic",sans-serif', geist: '"Geist Variable",system-ui,sans-serif', serif: 'Georgia,"Yu Mincho",serif', mono: '"Cascadia Code",Consolas,monospace' };
  function createPlaylist(stage, options = {}) {
    const root = document.createElement("div");
    root.className = "playlist-output";
    stage.appendChild(root);
    let particleCanvas = null, particles = null;
    if (options.particles !== false) {
      particleCanvas = document.createElement("canvas");
      particleCanvas.className = "playlist-particles";
      particleCanvas.setAttribute("aria-hidden", "true");
      root.append(particleCanvas);
      particles = createParticles(particleCanvas);
    }
    let statusLabel = null, lastNow = null, lastNext = null;
    const group = document.createElement("div");
    group.className = "playlist-group";
    root.append(group);
    const nodes = {};
    let lastConfig = "", lastData = "", lastList = "", config = defaults(), state = {}, progress, progressText, playbackMarker, pendingListFit = true, scrollAnimation, scrollKey = "";
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    for (const key of ["current", "list", "next"]) {
      const node = document.createElement("section");
      node.className = "playlist-block";
      node.dataset.block = key;
      const heading = document.createElement("h2"), content = document.createElement("div");
      content.className = "playlist-content";
      node.append(heading, content);
      root.append(node);
      nodes[key] = { node, heading, content };
    }
    const textNode = (tag, text, cls) => {
      const el = document.createElement(tag);
      el.textContent = text;
      if (cls) el.className = cls;
      return el;
    };
    const track = document.createElement("div");
    track.className = "playlist-list-track";
    nodes.list.content.append(track);
    function place(nextConfig) {
      const p = nextConfig.playlist, unified = p.layout === "unified";
      root.dataset.layout = p.layout;
      group.hidden = !unified;
      if (unified) {
        Object.assign(group.style, { left: p.group.x + "px", top: p.group.y + "px", width: "640px", height: "840px", transform: "scale(" + p.group.w / 640 + "," + p.group.h / 840 + ")" });
        const visible = ["current", "list", "next"].filter((key) => p.blocks[key].visible);
        let y = 0;
        const heights = { current: 280, next: 160 };
        const fixed = visible.reduce((n, key) => n + (heights[key] || 0), 0);
        for (const key of ["current", "list", "next"]) {
          const node = nodes[key].node;
          if (node.parentElement !== group) group.append(node);
          const h = key === "list" ? 840 - fixed : key === "current" && !visible.includes("list") ? 840 - (visible.includes("next") ? 160 : 0) : heights[key];
          geometry(node, { x: 0, y, w: 640, h: visible.length === 1 ? 840 : h });
          if (p.blocks[key].visible) y += visible.length === 1 ? 840 : h;
        }
      } else for (const [key, { node }] of Object.entries(nodes)) {
        if (node.parentElement !== root) root.append(node);
        geometry(node, p.blocks[key]);
      }
    }
    function stopScroll() {
      scrollAnimation?.cancel();
      scrollAnimation = null;
      scrollKey = "";
      track.style.transform = "";
    }
    function fitRail() {
      const { node, content } = nodes.list;
      delete content.dataset.scroll;
      content.style.height = "";
      content.style.fontSize = "";
      const rows = [...track.querySelectorAll(".playlist-list-row")], current = rows.find((row) => row.dataset.current === "true") || rows[0];
      if (!current || !content.clientWidth) {
        track.style.transform = "";
        return;
      }
      const offset = Math.max(0, Math.min(track.scrollWidth - content.clientWidth, current.offsetLeft + current.offsetWidth / 2 - content.clientWidth / 2));
      track.style.transform = "translateX(" + (-offset).toFixed(1) + "px)";
      void node;
    }
    function fitList() {
      const { node, heading, content } = nodes.list;
      if (node.hidden) {
        pendingListFit = false;
        return;
      }
      if (!node.clientHeight) return;
      if (railThemes.has(config.playlist.theme)) {
        stopScroll();
        fitRail();
        pendingListFit = false;
        return;
      }
      content.style.fontSize = "";
      content.style.height = "";
      const style = getComputedStyle(node), head = getComputedStyle(heading);
      const available = node.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - heading.offsetHeight - parseFloat(head.marginBottom);
      if (config.playlist.autoScroll && !reducedMotion.matches) {
        content.style.height = Math.max(0, available) + "px";
        content.dataset.scroll = "true";
        const distance = Math.max(0, track.scrollHeight - Math.max(0, available));
        if (distance > 1) {
          const p = config.playlist, key = JSON.stringify([distance, p.scrollSpeed, p.scrollPause]);
          if (key !== scrollKey) {
            const phase = scrollAnimation ? (scrollAnimation.currentTime || 0) / scrollAnimation.effect.getTiming().duration % 1 : 0;
            stopScroll();
            scrollKey = key;
            const travel = distance / p.scrollSpeed, hold = p.scrollPause, total = 2 * (travel + hold), bottom = "translateY(-" + distance + "px)";
            scrollAnimation = track.animate([{ transform: "translateY(0)", offset: 0 }, { transform: "translateY(0)", offset: hold / total }, { transform: bottom, offset: (hold + travel) / total }, { transform: bottom, offset: (2 * hold + travel) / total }, { transform: "translateY(0)", offset: 1 }], { duration: total * 1e3, iterations: Infinity, easing: "linear" });
            scrollAnimation.currentTime = phase * total * 1e3;
          }
        } else stopScroll();
      } else {
        delete content.dataset.scroll;
        stopScroll();
        let size = parseFloat(getComputedStyle(node).fontSize);
        for (let i = 0; i < 2 && available > 0 && content.scrollHeight > available && size > 12; i++) {
          size = Math.max(12, size * available / content.scrollHeight * 0.97);
          content.style.fontSize = size + "px";
        }
      }
      pendingListFit = false;
    }
    function render(nextConfig, nextState) {
      config = normalize(nextConfig);
      state = nextState || {};
      const p = config.playlist;
      const ckey = JSON.stringify(p);
      if (ckey !== lastConfig) {
        lastConfig = ckey;
        pendingListFit = true;
        root.dataset.theme = p.theme;
        root.dataset.rail = String(railThemes.has(p.theme));
        root.dataset.transition = p.transition;
        particles?.update({ type: reducedMotion.matches ? "none" : p.particles, density: p.particleDensity / 100, accent: p.accent, burstColor: p.accent });
        root.style.color = p.foreground;
        root.style.fontFamily = fonts[p.font];
        root.style.setProperty("--playlist-accent", p.accent);
        root.style.setProperty("--playlist-surface", p.background + Math.round(p.opacity * 255).toString(16).padStart(2, "0"));
        root.style.setProperty("--playlist-radius", p.radius + "px");
        place(config);
        for (const [key, { node, heading }] of Object.entries(nodes)) {
          const b = p.blocks[key];
          const fontScale = p.layout === "unified" ? Math.min(config.width / 1920, config.height / 1080) : 1;
          node.style.fontSize = b.size / fontScale + "px";
          node.style.textAlign = b.align;
          node.style.fontWeight = b.bold ? "700" : "400";
          node.dataset.bold = String(b.bold);
          heading.textContent = b.label;
        }
      }
      const active = !!state.now;
      root.hidden = p.hideIdle && !active || p.layout === "unified" && (!p.group.visible || !Object.values(p.blocks).some((b) => b.visible));
      for (const [key, { node }] of Object.entries(nodes)) node.hidden = !p.blocks[key].visible;
      root.dataset.playing = state.status === "playing" ? "true" : "false";
      const marker = { playing: "●", paused: "Ⅱ", counting: "…", mc: "MC", ready: "○" }[state.status] || "○";
      if (playbackMarker && playbackMarker.textContent !== marker) playbackMarker.textContent = marker;
      const statusText = STATUS_TEXT[p.statusLabels]?.[state.status] || "";
      root.dataset.status = state.status || "ready";
      if (statusLabel && statusLabel.textContent !== statusText) {
        statusLabel.textContent = statusText;
        statusLabel.hidden = !statusText;
      }
      const rail = railThemes.has(p.theme), scrolling = p.autoScroll && !reducedMotion.matches && !rail;
      const dkey = JSON.stringify([state.now, state.next, state.videoId, state.currentIndex, state.nextIndex, state.songs, state.history, p.theme, p.progress, p.numbering, p.listMode, p.limit, scrolling, p.statusLabels]);
      if (dkey === lastData) {
        if (pendingListFit) fitList();
        return;
      }
      lastData = dkey;
      pendingListFit = true;
      const cur = nodes.current.content;
      cur.replaceChildren();
      progress = null;
      progressText = null;
      playbackMarker = null;
      statusLabel = textNode("div", STATUS_TEXT[p.statusLabels]?.[state.status] || "", "playlist-status-label");
      statusLabel.hidden = !statusLabel.textContent;
      cur.append(statusLabel);
      if (["card", "vinyl", "signal", "carousel", "sticker", "nightglass", "film"].includes(p.theme)) {
        const art = document.createElement("div");
        art.className = "playlist-art";
        const fallback = textNode("div", "", "playlist-art-fallback");
        fallback.setAttribute("aria-hidden", "true");
        fallback.append(textNode("span", "m", "playlist-art-monogram"));
        art.append(fallback);
        if (/^[\w-]{11}$/.test(state.videoId || "")) {
          const img = document.createElement("img");
          img.alt = "";
          img.referrerPolicy = "no-referrer";
          img.src = "https://i.ytimg.com/vi/" + state.videoId + "/mqdefault.jpg";
          img.addEventListener("error", () => img.remove(), { once: true });
          art.append(img);
        }
        cur.append(art);
      }
      cur.append(textNode("div", state.now || "—", "playlist-song-title"));
      if (active) {
        playbackMarker = textNode("small", marker, "playlist-state");
        cur.append(playbackMarker);
      }
      if (p.numbering && state.currentIndex >= 0) cur.append(textNode("small", String(state.currentIndex + 1).padStart(2, "0"), "playlist-position"));
      if (p.progress) {
        const row = textNode("div", "", "playlist-progress");
        progress = textNode("i", "");
        row.append(progress);
        progressText = textNode("small", "", "playlist-time");
        cur.append(row, progressText);
      }
      let songs = Array.isArray(state.songs) ? state.songs : [];
      if (p.listMode === "upcoming") songs = songs.filter((s) => s.index >= state.nextIndex && state.nextIndex >= 0);
      if (p.listMode === "history") songs = Array.isArray(state.history) ? state.history : [];
      let start = 0;
      if (p.listMode === "all") {
        const i = songs.findIndex((s) => s.index === state.currentIndex);
        if (i >= p.limit) start = Math.floor(i / p.limit) * p.limit;
      }
      const visibleSongs = scrolling || rail ? songs.slice(0, 120) : songs.slice(start, start + p.limit);
      const listKey = JSON.stringify([visibleSongs, p.numbering]);
      if (listKey !== lastList) {
        lastList = listKey;
        stopScroll();
        track.replaceChildren();
        for (const song of visibleSongs) {
          const row = textNode("div", "", "playlist-list-row");
          row.dataset.index = String(song.index);
          if (p.numbering) row.append(textNode("span", String(song.index + 1).padStart(2, "0"), "playlist-index"));
          row.append(textNode("span", song.title, "playlist-list-title"));
          track.append(row);
        }
        if (!track.childNodes.length) track.append(textNode("div", "—", "playlist-empty"));
      }
      for (const row of track.querySelectorAll(".playlist-list-row")) row.dataset.current = String(Number(row.dataset.index) === state.currentIndex && p.listMode !== "history");
      nodes.next.content.replaceChildren(textNode("div", state.next || "—", "playlist-song-title"));
      if (p.numbering && state.nextIndex >= 0) nodes.next.content.append(textNode("span", String(state.nextIndex + 1).padStart(2, "0"), "playlist-next-number"));
      fitList();
      const frames = TRANSITION_FRAMES[p.transition];
      if (frames && !reducedMotion.matches && options.transitions !== false) {
        if (lastNow !== null && state.now !== lastNow) {
          cur.animate(frames, { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" });
          particles?.burst(nodes.current.node.getBoundingClientRect(), p.particles === "confetti" || p.theme === "sticker" || p.theme === "poster" ? "confetti" : "sparkle");
        }
        if (lastNext !== null && state.next !== lastNext) nodes.next.content.animate(frames, { duration: 620, delay: 120, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
      }
      lastNow = state.now ?? "";
      lastNext = state.next ?? "";
    }
    function tick(time, duration) {
      if (!progress) return;
      const seconds = Math.max(0, Number(time) || 0), total = Math.max(0, Number(duration) || 0);
      progress.style.transform = "scaleX(" + Math.min(1, total ? seconds / total : 0) + ")";
      const format = (n) => Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
      const value = format(seconds) + (total ? " / " + format(total) : "");
      if (progressText.textContent !== value) progressText.textContent = value;
    }
    const motionChange = () => {
      lastData = "";
      pendingListFit = true;
      render(config, state);
    };
    reducedMotion.addEventListener("change", motionChange);
    return { root, nodes, render, tick, place, destroy: () => {
      stopScroll();
      particles?.destroy();
      reducedMotion.removeEventListener("change", motionChange);
      root.remove();
    } };
  }
  window.ManokaraOverlay = { themes, railThemes, defaults, normalize, clone, geometry, fit, createPlaylist, compactLyrics, lyricRect };
})();
