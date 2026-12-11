// Tests for the RenderTimeline -> Mermaid gantt conversion.
//
// The behaviours asserted here were established by rendering mermaid 11.4.1 in
// Chromium, not read off the docs page: the docs do not state what a colon in a
// label does, and do not cover `dateFormat H:mm` with bare times at all.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseRenderTimelineUrl,
  minutesToClock,
  sanitizeLabel,
  slug,
  pickTickInterval,
  toMermaidGantt,
  renderTimelineUrlToMermaid,
} from '../lib/timeline.js';

/**
 * Warnings about where a milestone went, with the per-chart `:active` tag
 * warning (which every chart with an off-appliance bar raises) filtered out.
 */
const placement = (warnings) => warnings.filter((w) => !w.startsWith('tagged') && !w.startsWith('dropped'));

const ENDPOINT = 'https://www.wolframcloud.com/obj/pirk0/RenderTimeline';

const url = (steps, syncs) => {
  const q = new URLSearchParams({ steps: JSON.stringify(steps) });
  if (syncs) q.set('syncs', JSON.stringify(syncs));
  return `${ENDPOINT}?${q}`;
};

test('minutesToClock formats offsets as H:mm', () => {
  assert.equal(minutesToClock(0), '0:00');
  assert.equal(minutesToClock(5), '0:05');
  assert.equal(minutesToClock(60), '1:00');
  assert.equal(minutesToClock(79), '1:19');
  assert.equal(minutesToClock(315), '5:15');
});

test('minutesToClock rejects what `dateFormat H:mm` cannot express', () => {
  assert.throws(() => minutesToClock(-1), /non-negative/);
  assert.throws(() => minutesToClock(1.5), /whole number/);
  assert.throws(() => minutesToClock(1440), /exceeds 24 h/);
});

test('sanitizeLabel removes colons, which Mermaid would silently truncate', () => {
  // Verified in Chromium: "Off heat: coconut + tofu" renders as "Off heat".
  assert.equal(sanitizeLabel('Off heat: coconut + tofu'), 'Off heat - coconut + tofu');
  assert.equal(sanitizeLabel('Saute 95 C: potato + mushrooms'), 'Saute 95 C - potato + mushrooms');
  assert.equal(sanitizeLabel('Phase 1: LP 30 min + release'), 'Phase 1 - LP 30 min + release');
});

test('sanitizeLabel keeps characters that render fine', () => {
  // Commas, semicolons, parens, & and % were all confirmed safe.
  assert.equal(sanitizeLabel('Add spinach, wilt'), 'Add spinach, wilt');
  assert.equal(sanitizeLabel('Off heat - coconut + tofu; fold cauli'), 'Off heat - coconut + tofu; fold cauli');
  assert.equal(sanitizeLabel('Reduce (about half)'), 'Reduce (about half)');
  // Non-ASCII renders correctly in Mermaid, unlike the Wolfram endpoint.
  assert.equal(sanitizeLabel('Preheat 220°C fan'), 'Preheat 220°C fan');
  assert.equal(sanitizeLabel('Sauté – onions × 2'), 'Sauté – onions × 2');
});

test('sanitizeLabel never returns an empty label', () => {
  assert.equal(sanitizeLabel(''), 'Step');
  assert.equal(sanitizeLabel('   '), 'Step');
  assert.equal(sanitizeLabel(undefined), 'Step');
});

test('slug produces ids safe for Mermaid', () => {
  assert.equal(slug('Instant Pot'), 'instant-pot');
  assert.equal(slug('Kombu in, Sous Vide 60 C'), 'kombu-in-sous-vide-60-c');
  assert.equal(slug('!!!'), 'step');
  assert.match(slug('Strain + deglazed wok in'), /^[a-z0-9-]+$/);
});

test('pickTickInterval scales with the length of the cook', () => {
  assert.equal(pickTickInterval(40), '15minute');
  assert.equal(pickTickInterval(90), '15minute');
  assert.equal(pickTickInterval(160), '30minute');
  assert.equal(pickTickInterval(315), '60minute');
});

test('parseRenderTimelineUrl decodes tracks in order, with syncs', () => {
  const parsed = parseRenderTimelineUrl(url(
    {
      Ninja: { color: '#5A8CD1', steps: [[5, 25, 'Saute onions'], [25, 45, 'Pressure cook']] },
      Oven: { color: '#D1A83A', steps: [[0, 12, 'Preheat 220 C']] },
    },
    [{ t: 45, color: '#595959', label: 'Serve' }],
  ));

  assert.deepEqual(parsed.tracks.map((t) => t.name), ['Ninja', 'Oven']);
  assert.equal(parsed.tracks[0].color, '#5A8CD1');
  assert.deepEqual(parsed.tracks[0].steps[0], { start: 5, end: 25, label: 'Saute onions' });
  assert.deepEqual(parsed.syncs, [{ t: 45, color: '#595959', label: 'Serve' }]);
});

test('parseRenderTimelineUrl accepts bare triples without a colour wrapper', () => {
  const parsed = parseRenderTimelineUrl(url({ Wok: [[0, 10, 'Fry']] }));
  assert.deepEqual(parsed.tracks[0].steps, [{ start: 0, end: 10, label: 'Fry' }]);
  assert.equal(parsed.tracks[0].color, undefined);
  assert.deepEqual(parsed.syncs, []);
});

test('parseRenderTimelineUrl rejects a URL with no steps', () => {
  assert.throws(() => parseRenderTimelineUrl(ENDPOINT), /no `steps` parameter/);
});

test('toMermaidGantt emits absolute start + duration per track', () => {
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Ninja', steps: [{ start: 5, end: 25, label: 'Saute onions' }] },
      { name: 'Oven', steps: [{ start: 0, end: 12, label: 'Preheat 220 C' }] },
    ],
    syncs: [{ t: 12, label: 'Oven up to temp' }],
  });

  assert.equal(chart, [
    'gantt',
    '    dateFormat H:mm',
    '    axisFormat %H:%M',
    '    tickInterval 15minute',
    '    section Ninja',
    '    Saute onions :active, ninja-saute-onions, 0:05, 20m',
    '    section Oven',
    '    Preheat 220 C :oven-preheat-220-c, 0:00, 12m',
    '    Oven up to temp :milestone, sync-oven-up-to-temp, 0:12, 0m',
  ].join('\n'));
});

test('toMermaidGantt puts a milestone in the section whose step ends at its time', () => {
  const warnings = [];
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Wok', steps: [{ start: 0, end: 10, label: 'Fry mushrooms' }] },
      { name: 'Pot', steps: [{ start: 0, end: 40, label: 'Simmer' }] },
    ],
    // The label names the destination (the pot), but the step it completes is
    // the wok's, so it belongs to Wok.
    syncs: [{ t: 10, label: 'Deglaze into pot' }],
    onWarning: (m) => warnings.push(m),
  });

  const wok = chart.slice(chart.indexOf('section Wok'), chart.indexOf('section Pot'));
  assert.match(wok, /Deglaze into pot :milestone, sync-deglaze-into-pot, 0:10, 0m/);
  assert.ok(!chart.slice(chart.indexOf('section Pot')).includes('milestone'));
  assert.deepEqual(placement(warnings), []);
});

test('toMermaidGantt orders a milestone by time among its track\'s bars', () => {
  const chart = toMermaidGantt({
    tracks: [{
      name: 'Ninja',
      steps: [
        { start: 0, end: 15, label: 'Squash' },
        { start: 15, end: 28, label: 'Carrot' },
        { start: 28, end: 36, label: 'Cauliflower' },
      ],
    }],
    syncs: [{ t: 28, label: 'Carrot done' }, { t: 15, label: 'Squash to wok' }],
  });

  // The bar sharing a milestone's time comes first, so the marker reads as the
  // completion of the step above it.
  assert.deepEqual(chart.split('\n').slice(5), [
    '    Squash :active, ninja-squash, 0:00, 15m',
    '    Carrot :active, ninja-carrot, 0:15, 13m',
    '    Squash to wok :milestone, sync-squash-to-wok, 0:15, 0m',
    '    Cauliflower :active, ninja-cauliflower, 0:28, 8m',
    '    Carrot done :milestone, sync-carrot-done, 0:28, 0m',
  ]);
});

test('toMermaidGantt drops a Ready milestone and says so', () => {
  const warnings = [];
  const chart = toMermaidGantt({
    tracks: [{ name: 'Pot', steps: [{ start: 0, end: 30, label: 'Simmer' }] }],
    syncs: [{ t: 30, label: 'Ready' }],
    onWarning: (m) => warnings.push(m),
  });

  assert.ok(!chart.includes('milestone'));
  assert.deepEqual(placement(warnings), [], 'no milestone should need a judgement call here');
  const dropped = warnings.filter((w) => w.startsWith('dropped'));
  assert.equal(dropped.length, 1);
  assert.match(dropped[0], /dropped milestone "Ready" at 0:30/);
});

test('toMermaidGantt keeps a milestone at the end of the cook that is not just "Ready"', () => {
  const warnings = [];
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Pot', steps: [{ start: 0, end: 30, label: 'Simmer' }] },
      { name: 'Blender', steps: [{ start: 30, end: 35, label: 'Blend' }] },
    ],
    // "Ready to chill" is not "Ready": it names what happens next, so it stays.
    syncs: [{ t: 35, label: 'Ready to chill' }],
    onWarning: (m) => warnings.push(m),
  });

  assert.match(chart.slice(chart.indexOf('section Blender')), /Ready to chill :milestone, sync-ready-to-chill, 0:35, 0m/);
  assert.deepEqual(placement(warnings), []);
});

test('toMermaidGantt warns when several tracks end at a milestone\'s time', () => {
  const warnings = [];
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Air fryer', steps: [{ start: 0, end: 23, label: 'Potato' }] },
      { name: 'Wok', steps: [{ start: 10, end: 23, label: 'Onions' }] },
      { name: 'Pan', steps: [{ start: 23, end: 40, label: 'Curry' }] },
    ],
    syncs: [{ t: 23, label: 'Potato in' }],
    onWarning: (m) => warnings.push(m),
  });

  // First track in order wins, because nothing in the data distinguishes them.
  const airFryer = chart.slice(chart.indexOf('section Air fryer'), chart.indexOf('section Wok'));
  assert.match(airFryer, /Potato in :milestone/);
  const placed = placement(warnings);
  assert.equal(placed.length, 1);
  assert.match(placed[0], /"Potato in" at 0:23 put under "Air fryer"/);
  assert.match(placed[0], /Air fryer, Wok/);
  assert.match(placed[0], /judgement call/);
});

test('toMermaidGantt falls back to the last step finishing before an unmatched milestone', () => {
  const warnings = [];
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Grain', steps: [{ start: 0, end: 60, label: 'Buckwheat' }] },
      { name: 'Wok', steps: [{ start: 60, end: 100, label: 'Mushrooms' }] },
      { name: 'Mix', steps: [{ start: 100, end: 160, label: 'Chill' }] },
    ],
    syncs: [{ t: 141, label: 'Into the pan' }],
    onWarning: (m) => warnings.push(m),
  });

  // No step ends at 141. The last one to finish before it is the wok's, at 100.
  const wok = chart.slice(chart.indexOf('section Wok'), chart.indexOf('section Mix'));
  assert.match(wok, /Into the pan :milestone, sync-into-the-pan, 2:21, 0m/);
  const placed = placement(warnings);
  assert.equal(placed.length, 1);
  assert.match(placed[0], /"Into the pan" at 2:21 put under "Wok"/);
  assert.match(placed[0], /no step ends at that time.*1:40.*check it/);
});

test('toMermaidGantt gives clashing labels distinct ids', () => {
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Microwave', steps: [{ start: 0, end: 5, label: 'Broccoli' }] },
      { name: 'Wok', steps: [{ start: 5, end: 15, label: 'Broccoli' }] },
    ],
  });
  assert.match(chart, /Broccoli :microwave-broccoli,/);
  assert.match(chart, /:active, wok-broccoli,/);
});

test('toMermaidGantt dedupes ids repeated within one track', () => {
  const chart = toMermaidGantt({
    tracks: [{
      name: 'Pan',
      steps: [
        { start: 0, end: 5, label: 'Stir' },
        { start: 5, end: 10, label: 'Stir' },
      ],
    }],
  });
  const ids = [...chart.matchAll(/ :(?:active, )?([a-z][a-z0-9-]*),/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['pan-stir', 'pan-stir-2']);
  assert.equal(new Set(ids).size, ids.length);
});

test('toMermaidGantt leaves an unattended appliance untagged and tags everything else :active', () => {
  const warnings = [];
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Oven', steps: [{ start: 0, end: 40, label: 'Roast' }] },
      { name: 'Air fryer', steps: [{ start: 0, end: 20, label: 'Potato' }] },
      { name: 'Microwave', steps: [{ start: 0, end: 5, label: 'Broccoli' }] },
      { name: 'Steamer', steps: [{ start: 0, end: 30, label: 'Seitan' }] },
      { name: 'Grill', steps: [{ start: 0, end: 20, label: 'Char peppers' }] },
      // Both have a saute mode, so the track name does not settle it.
      { name: 'Ninja', steps: [{ start: 0, end: 35, label: 'Pressure cook' }] },
      { name: 'Instant Pot', steps: [{ start: 0, end: 50, label: 'Beans' }] },
      { name: 'Wok', steps: [{ start: 30, end: 40, label: 'Fry' }] },
    ],
    onWarning: (m) => warnings.push(m),
  });

  for (const label of ['Roast', 'Potato', 'Broccoli', 'Seitan', 'Char peppers']) {
    assert.match(chart, new RegExp(`${label} :[a-z][a-z0-9-]*,`), `${label} should be hands-off, i.e. untagged`);
    assert.doesNotMatch(chart, new RegExp(`${label} :active,`), `${label} should not be tagged hands-on`);
  }
  for (const label of ['Pressure cook', 'Beans', 'Fry']) {
    assert.match(chart, new RegExp(`${label} :active,`), `${label} should default to hands-on`);
  }

  // The three off-appliance bars are guesses, and the converter says so once.
  const tagged = warnings.filter((w) => w.startsWith('tagged'));
  assert.equal(tagged.length, 1);
  assert.match(tagged[0], /tagged 3 bars `:active` by default/);
  assert.match(tagged[0], /Oven, Grill, Air fryer, Microwave, Steamer/);
  // The warning names the bars, so it is a checklist rather than a count.
  assert.match(tagged[0], /Ninja: Pressure cook; Instant Pot: Beans; Wok: Fry/);
});

test('toMermaidGantt raises no tag warning when every bar is on an unattended appliance', () => {
  const warnings = [];
  toMermaidGantt({
    tracks: [{ name: 'Oven', steps: [{ start: 0, end: 40, label: 'Roast' }] }],
    onWarning: (m) => warnings.push(m),
  });
  assert.deepEqual(warnings, []);
});

test('toMermaidGantt never emits a Milestones section', () => {
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Pan', steps: [{ start: 0, end: 5, label: 'Fry' }] },
      { name: 'Pot', steps: [{ start: 5, end: 20, label: 'Simmer' }] },
    ],
    syncs: [{ t: 5, label: 'Into the pot' }],
  });
  assert.ok(!chart.includes('section Milestones'));
  // Every section is a track that has bars.
  const sections = [...chart.matchAll(/^    section (.+)$/gm)].map((m) => m[1]);
  assert.deepEqual(sections, ['Pan', 'Pot']);
});

test('toMermaidGantt emits no milestone at all when there are no syncs', () => {
  const chart = toMermaidGantt({ tracks: [{ name: 'Pan', steps: [{ start: 0, end: 5, label: 'Fry' }] }] });
  assert.ok(!chart.includes('milestone'));
});

test('toMermaidGantt rejects a non-positive duration rather than drawing a zero-width bar', () => {
  assert.throws(
    () => toMermaidGantt({ tracks: [{ name: 'Pan', steps: [{ start: 10, end: 10, label: 'Rest' }] }] }),
    /non-positive duration/,
  );
  assert.throws(
    () => toMermaidGantt({ tracks: [{ name: 'Pan', steps: [{ start: 10, end: 5, label: 'Rest' }] }] }),
    /non-positive duration/,
  );
});

test('toMermaidGantt rejects a timeline with no steps at all', () => {
  assert.throws(() => toMermaidGantt({ tracks: [] }), /no steps/);
  assert.throws(() => toMermaidGantt({ tracks: [{ name: 'Pan', steps: [] }] }), /no steps/);
});

test('toMermaidGantt sanitizes colons in track, step and sync labels', () => {
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Ninja', steps: [{ start: 0, end: 30, label: 'Phase 1: LP 30 min' }] },
      { name: 'Fridge', steps: [{ start: 30, end: 240, label: 'Chill' }] },
    ],
    syncs: [{ t: 30, label: 'All cooked: chill' }],
  });
  // The label — everything before the ` :` separator — must hold no colon, or
  // Mermaid would split there and drop the rest of the label.
  for (const line of chart.split('\n').filter((l) => l.includes(' :'))) {
    const label = line.slice(0, line.indexOf(' :'));
    assert.ok(!label.includes(':'), `colon left in label: ${line}`);
  }
  assert.match(chart, /Phase 1 - LP 30 min :/);
  assert.match(chart, /All cooked - chill :milestone/);
});

test('renderTimelineUrlToMermaid wraps the chart in a mermaid fence', () => {
  const block = renderTimelineUrlToMermaid(url({ Wok: { steps: [[0, 10, 'Fry']] } }));
  assert.ok(block.startsWith('```mermaid\ngantt\n'));
  assert.ok(block.endsWith('\n```'));
});
