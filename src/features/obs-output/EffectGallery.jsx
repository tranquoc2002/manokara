import React, { useEffect, useState } from 'react';

// One list drives both the compact <select id="lfx"> and the thumbnail gallery.
// Keep motion entries in sync with src/renderers/motion-themes.js.
export const EFFECT_GROUPS = [
  { id: 'basic', label: 'Classic & basic', options: [
    ['jizura', 'JIZURA Auto · full effects'], ['karaoke-classic', 'Classic karaoke · two-line sweep']
  ] },
  { id: 'motion', label: 'Manokara Motion · word-timed scenes', options: [
    ['motion-starlit', 'Motion · Starlit KTV'], ['motion-golddust', 'Motion · Gold dust stage'], ['motion-snowwave', 'Motion · Snow wave'],
    ['motion-bubblewave', 'Motion · Bubble wave'], ['motion-rainspark', 'Motion · Rain sparkle'], ['motion-vertical', 'Motion · Vertical ballad'],
    ['motion-flow', 'Motion · Flow (streaming style)'], ['motion-fireflies', 'Motion · Firefly night'], ['motion-embers', 'Motion · Ember stage'],
    ['motion-sakura', 'Motion · Sakura breeze'], ['motion-pop', 'Motion · Word pop beat'], ['motion-kinetic', 'Motion · Kinetic shuffle'],
    ['motion-neon', 'Motion · Neon pulse']
  ] },
  { id: 'folia', label: 'Folia Major · original visualizers', options: [
    ['folia-classic', 'Folia · Luminous'], ['folia-cadenza', 'Folia · Mindscape'], ['folia-partita', 'Folia · Cloud Steps'],
    ['folia-fume', 'Folia · Fume'], ['folia-tilt', 'Folia · Tilt'], ['folia-claddagh', 'Folia · Claddagh'], ['folia-monet', 'Folia · Monet'],
    ['folia-diorama', 'Folia · Diorama'], ['folia-pendolo', 'Folia · Pendolo'], ['folia-sonnet', 'Folia · Sonnet'],
    ['folia-tempera', 'Folia · Tempera'], ['folia-lumiere', 'Folia · Lumiere']
  ] },
  { id: 'text', label: 'Text effects', options: [
    ['tempera', 'Tempera · ink'], ['sonnet', 'Sonnet · kinetic focus'], ['lumiere', 'Lumiere · light reveal'],
    ['hanabi', 'Hanabi · character burst'], ['clean', 'Clean fade'], ['word-pop', 'Word pop'], ['neon', 'Neon sweep'], ['glitch', 'Glitch hit']
  ] }
];
const FILTERS = [['all', 'All'], ['motion', 'Motion'], ['folia', 'Folia'], ['basic', 'Classic'], ['text', 'Text']];
const familyOf = value => EFFECT_GROUPS.find(group => group.options.some(([id]) => id === value))?.id || 'motion';
// Short tile names: the family is already shown by the filter and the group heading.
const shortName = label => label.replace(/^(Motion|Folia) · /, '');

/** A real capture of the effect (outputs/effect-thumbs), rendered with the same English sample line. */
function Thumb({ value }) {
  return <span className="fxg-thumb" data-family={familyOf(value)} aria-hidden="true">
    <img src={`./effect-thumbs/${value}.webp`} alt="" width="320" height="180" loading="lazy" decoding="async" draggable="false" />
  </span>;
}

export function EffectGallery({ value, onPick, text = label => label }) {
  const [filter, setFilter] = useState(() => familyOf(value));
  // Follow the active effect when it changes elsewhere (song style restore, other workspace).
  useEffect(() => { setFilter(current => current === 'all' ? current : familyOf(value)); }, [value]);
  const groups = EFFECT_GROUPS.filter(group => filter === 'all' || group.id === filter);
  return <div className="fxg" role="group" aria-label={text('Effect previews')}>
    <div className="fxg-filters" role="toolbar" aria-label={text('Effect family')}>
      {FILTERS.map(([id, label]) => <button key={id} type="button" className="fxg-chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>{text(label)}</button>)}
    </div>
    {groups.map(group => <section key={group.id} className="fxg-group" aria-label={text(group.label)}>
      {filter === 'all' && <h4 className="fxg-heading">{text(group.label)}</h4>}
      <div className="fxg-grid">
        {group.options.map(([id, label]) => <button key={id} type="button" className="fxg-tile" data-fx={id} aria-pressed={value === id} title={text(label)} onClick={() => onPick(id)}>
          <Thumb value={id} />
          <span className="fxg-name">{shortName(text(label))}</span>
        </button>)}
      </div>
    </section>)}
  </div>;
}
