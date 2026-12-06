/* Original Manokara Motion themes. Enter/exit names refer to the MIT
   @vysmo/text preset catalog; particles and highlights are Manokara code. */

const P = (text, accent, glow, extra = {}) => ({ text, accent, glow, ...extra });

export const THEMES = Object.freeze({
  'motion-starlit': { label: 'Starlit KTV', layout: 'ktv', enter: 'enter/blur-in', exit: 'exit/mist-out', highlight: 'sweep',
    particles: 'starlight', density: 1, palette: P('#ffffff', '#7dd3fc', '#38bdf8', { burst: '#e0f2fe' }) },
  'motion-golddust': { label: 'Gold dust stage', layout: 'single', enter: 'enter/haze-scatter-spring', exit: 'exit/mist-out', highlight: 'glow',
    particles: 'golddust', density: 1.1, burst: 'sparkle', context: true, palette: P('#fff8e7', '#fbbf24', '#f59e0b', { burst: '#fde68a' }) },
  'motion-snowwave': { label: 'Snow wave', layout: 'single', enter: 'enter/soar-swarm', exit: 'exit/mist-out', highlight: 'sweep',
    particles: 'snow', idle: 'wave', context: true, palette: P('#f8fafc', '#bae6fd', '#7dd3fc') },
  'motion-bubblewave': { label: 'Bubble wave', layout: 'single', enter: 'enter/elastic-rise', exit: 'exit/scale-out', highlight: 'bounce',
    particles: 'bubbles', idle: 'wave', context: true, palette: P('#ffffff', '#a5f3fc', '#22d3ee') },
  'motion-rainspark': { label: 'Rain sparkle', layout: 'single', enter: 'enter/swipe-scatter', exit: 'exit/fade-down', highlight: 'glow',
    particles: 'rain', burst: 'sparkle', palette: P('#e2e8f0', '#c4b5fd', '#a78bfa', { burst: '#ede9fe' }) },
  'motion-vertical': { label: 'Vertical ballad', layout: 'vertical', enter: 'enter/blur-in', exit: 'exit/mist-out', highlight: 'sweep',
    particles: 'petals', density: .7, context: true, scale: .9, palette: P('#fffaf5', '#fda4af', '#fb7185') },
  'motion-flow': { label: 'Flow · streaming style', layout: 'flow', enter: null, exit: null, highlight: 'lift',
    particles: 'none', scale: .95, palette: P('#ffffff', '#ffffff', '#ffffffaa') },
  'motion-fireflies': { label: 'Firefly night', layout: 'single', enter: 'enter/depth-zoom', exit: 'exit/mist-out', highlight: 'glow',
    particles: 'fireflies', idle: 'float', context: true, palette: P('#f7fee7', '#bef264', '#a3e635') },
  'motion-embers': { label: 'Ember stage', layout: 'single', enter: 'enter/expand-scatter', exit: 'exit/rise-out-kick', highlight: 'fire',
    particles: 'embers', burst: 'sparkle', palette: P('#fff7ed', '#fb923c', '#f97316', { burst: '#fdba74' }) },
  'motion-sakura': { label: 'Sakura breeze', layout: 'single', enter: 'enter/glide-scatter', exit: 'exit/fade-down', highlight: 'sweep',
    particles: 'petals', context: true, idle: 'float', palette: P('#ffffff', '#f9a8d4', '#f472b6') },
  'motion-pop': { label: 'Word pop beat', layout: 'single', enter: 'enter/drop-scatter-bounce-word', exit: 'exit/scale-out', highlight: 'bounce',
    particles: 'notes', density: .6, burst: 'confetti', split: 'word', palette: P('#ffffff', '#facc15', '#f472b6') },
  'motion-kinetic': { label: 'Kinetic shuffle', layout: 'single', enter: 'enter/fade-up', exit: 'exit/fade-down', highlight: 'sweep',
    particles: 'none', kinetic: true, palette: P('#ffffff', '#5eead4', '#2dd4bf') },
  'motion-neon': { label: 'Neon pulse', layout: 'single', enter: 'enter/flip-x', exit: 'exit/flip-away', highlight: 'pulse',
    particles: 'notes', density: .5, context: true, palette: P('#fdf4ff', '#e879f9', '#d946ef') }
});

export const MOTION_EFFECTS = Object.freeze(Object.keys(THEMES));

// Curated subset of the catalog for the "Line entrance" picker.
export const ENTER_PRESETS = Object.freeze([
  'enter/fade-up', 'enter/blur-in', 'enter/scale-in', 'enter/elastic-rise', 'enter/flip-x', 'enter/depth-zoom',
  'enter/haze-scatter-spring', 'enter/soar-swarm', 'enter/swipe-scatter', 'enter/glide-scatter', 'enter/expand-scatter',
  'enter/drop-scatter-bounce-word', 'enter/bloom-scatter', 'enter/grow-spring', 'enter/lift-spring', 'enter/slide-bounce',
  'enter/swirl-scatter', 'enter/tilt-in-spring', 'enter/topple', 'enter/spin-scatter', 'enter/pivot-scatter',
  'enter/fold-in-scatter-bounce', 'enter/rotate-y-in-deep', 'enter/stretch-x-bounce', 'enter/haze-outward',
  'enter/glide-outward', 'enter/loom', 'enter/soar-bounce', 'enter/settle-scatter', 'enter/flip-up-spring'
]);

export const KINETIC_PAIRS = Object.freeze([
  ['enter/fade-up', 'exit/fade-down'], ['enter/blur-in', 'exit/mist-out'], ['enter/flip-x', 'exit/flip-away'],
  ['enter/elastic-rise', 'exit/scale-out'], ['enter/swipe-scatter', 'exit/lean-out-snap'], ['enter/depth-zoom', 'exit/dissolve-kick'],
  ['enter/swirl-scatter', 'exit/swirl-out-curl'], ['enter/topple', 'exit/topple-out-burst'], ['enter/glide-scatter', 'exit/rise-out-kick'],
  ['enter/expand-scatter', 'exit/implode-burst'], ['enter/tilt-in-spring', 'exit/tilt-out-burst'], ['enter/fold-in-scatter-bounce', 'exit/fold-out-burst']
]);
