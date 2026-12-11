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
    syncs: [{ t: 25, label: 'Serve' }],
  });

  assert.equal(chart, [
    'gantt',
    '    dateFormat H:mm',
    '    axisFormat %H:%M',
    '    tickInterval 15minute',
    '    section Ninja',
    '    Saute onions :ninja-saute-onions, 0:05, 20m',
    '    section Oven',
    '    Preheat 220 C :oven-preheat-220-c, 0:00, 12m',
    '    section Milestones',
    '    Serve :milestone, sync-serve, 0:25, 0m',
  ].join('\n'));
});

test('toMermaidGantt gives clashing labels distinct ids', () => {
  const chart = toMermaidGantt({
    tracks: [
      { name: 'Microwave', steps: [{ start: 0, end: 5, label: 'Broccoli' }] },
      { name: 'Wok', steps: [{ start: 5, end: 15, label: 'Broccoli' }] },
    ],
  });
  assert.match(chart, /:microwave-broccoli,/);
  assert.match(chart, /:wok-broccoli,/);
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
  // Ids start with a letter; the `0:05` clock times start with a digit.
  const ids = [...chart.matchAll(/ :([a-z][a-z0-9-]*),/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['pan-stir', 'pan-stir-2']);
  assert.equal(new Set(ids).size, ids.length);
});

test('toMermaidGantt omits the milestone section when there are no syncs', () => {
  const chart = toMermaidGantt({ tracks: [{ name: 'Pan', steps: [{ start: 0, end: 5, label: 'Fry' }] }] });
  assert.ok(!chart.includes('section Milestones'));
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
    tracks: [{ name: 'Ninja', steps: [{ start: 0, end: 30, label: 'Phase 1: LP 30 min' }] }],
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
