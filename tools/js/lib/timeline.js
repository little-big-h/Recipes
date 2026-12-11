// timeline.js — turn a RenderTimeline URL into a Mermaid gantt chart.
//
// The Wolfram `RenderTimeline` endpoint encoded a cooking schedule as two query
// params: `steps` (an object of track name -> {color, steps: [[startMin, endMin,
// label], ...]}) and `syncs` (an array of {t, color, label} vertical markers).
// Times are whole-minute offsets from the start of the cook.
//
// Mermaid renders natively in GitHub's markdown view and in Obsidian, so the
// chart becomes part of the recipe file instead of a request to a live host.
//
// Two render-time traps, both verified against mermaid 11.4.1 in Chromium
// rather than taken from the docs:
//
//   * A COLON in a task label silently truncates it. Mermaid splits `Title
//     :metadata` on the FIRST colon, so "Off heat: coconut + tofu" renders as
//     "Off heat" and the rest is eaten as metadata — parse() returns true, a bar
//     is drawn, nothing errors. sanitizeLabel() rewrites colons to " - ".
//   * An invalid duration token yields a ZERO-duration task, also silently.
//     So durations are computed as integers here and asserted, never formatted
//     from a float.
//
// Commas, semicolons, parentheses, `&`, `#`, `%` and `+` in labels are all safe.
// Non-ASCII is safe too (`220°C`, `Sauté`, `–`, `×` and emoji all render), which
// is why the ASCII-only rule the Wolfram endpoint forced no longer applies.

/** Mermaid reads these as task tags or structure, never as an id. */
const RESERVED_IDS = new Set([
  'active', 'done', 'crit', 'milestone', 'vert',
  'after', 'until', 'section', 'gantt', 'title',
]);

/** Minutes in a day. `dateFormat H:mm` only spans hours 0..23. */
const MINUTES_PER_DAY = 24 * 60;

/**
 * Decode a RenderTimeline URL into tracks and syncs.
 * Track order is preserved: it is the order of first device use, which is the
 * top-to-bottom row order the chart is meant to show.
 */
export function parseRenderTimelineUrl(url) {
  const params = new URL(url).searchParams;
  const rawSteps = params.get('steps');
  if (!rawSteps) throw new Error('RenderTimeline URL has no `steps` parameter');

  const stepsObj = JSON.parse(rawSteps);
  const syncsRaw = params.get('syncs');
  const syncs = syncsRaw ? JSON.parse(syncsRaw) : [];

  const tracks = Object.entries(stepsObj).map(([name, spec]) => {
    // Older URLs put the triples directly under the track name; newer ones wrap
    // them in {color, steps}. Accept both.
    const triples = Array.isArray(spec) ? spec : (spec?.steps ?? []);
    return {
      name,
      color: Array.isArray(spec) ? undefined : spec?.color,
      steps: triples.map(([start, end, label]) => ({ start, end, label: label ?? '' })),
    };
  });

  return {
    tracks,
    syncs: syncs.map((s) => ({ t: s.t, color: s.color, label: s.label ?? '' })),
  };
}

/** Minute offset -> `H:mm`, the form `dateFormat H:mm` parses. */
export function minutesToClock(minutes) {
  if (!Number.isInteger(minutes) || minutes < 0) {
    throw new Error(`timeline offset must be a non-negative whole number of minutes, got ${minutes}`);
  }
  if (minutes >= MINUTES_PER_DAY) {
    throw new Error(`timeline offset ${minutes} min exceeds 24 h; \`dateFormat H:mm\` cannot express it`);
  }
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}

/**
 * Make a label safe to put before Mermaid's `:` separator.
 * Only the colon is dangerous, and it fails silently, so it is removed rather
 * than escaped — Mermaid gantt documents no escape for it.
 */
export function sanitizeLabel(label) {
  const text = String(label ?? '')
    .replace(/\s*:\s*/g, ' - ')  // "Off heat: coconut" -> "Off heat - coconut"
    .replace(/\s+/g, ' ')
    .trim();
  if (text.includes(':')) throw new Error(`label still contains a colon after sanitizing: ${label}`);
  return text || 'Step';
}

/** Lowercase hyphenated token, safe as a Mermaid task id. */
export function slug(text, maxLength = 28) {
  const base = String(text ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength)
    .replace(/-+$/, '');
  return base || 'step';
}

/** Aim for roughly 6-12 axis ticks so the gridlines stay readable. */
export function pickTickInterval(totalMinutes) {
  if (totalMinutes <= 90) return '15minute';
  if (totalMinutes <= 240) return '30minute';
  return '60minute';
}

/** Hand out unique ids, suffixing `-2`, `-3`, ... on a clash. */
function idFactory() {
  const used = new Set();
  return (...parts) => {
    let base = parts.map((p) => slug(p)).filter(Boolean).join('-') || 'step';
    if (RESERVED_IDS.has(base)) base = `${base}-step`;
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    return id;
  };
}

/**
 * Render tracks + syncs as a Mermaid gantt chart body (no code fence).
 *
 * Absolute start + duration is used rather than `after <id>` chains: the source
 * data is absolute minute offsets, so translating it directly keeps the schedule
 * exact and means one mistimed step cannot shift everything after it.
 *
 * Syncs become `milestone` tasks in a trailing section. Mermaid places a
 * milestone at start + duration/2, so the duration is 0m to pin it to its time.
 * (`vert`, which would draw a vertical line, throws in mermaid 11.4.1.)
 */
export function toMermaidGantt({ tracks, syncs = [], milestoneSection = 'Milestones' }) {
  const withSteps = tracks.filter((t) => t.steps.length > 0);
  if (withSteps.length === 0) throw new Error('timeline has no steps');

  const ends = [
    ...withSteps.flatMap((t) => t.steps.map((s) => s.end)),
    ...syncs.map((s) => s.t),
  ];
  const starts = withSteps.flatMap((t) => t.steps.map((s) => s.start));
  const span = Math.max(...ends) - Math.min(...starts, 0);

  const nextId = idFactory();
  const lines = [
    'gantt',
    '    dateFormat H:mm',
    '    axisFormat %H:%M',
    `    tickInterval ${pickTickInterval(span)}`,
  ];

  for (const track of withSteps) {
    lines.push(`    section ${sanitizeLabel(track.name)}`);
    for (const step of track.steps) {
      const duration = step.end - step.start;
      if (!Number.isInteger(duration) || duration <= 0) {
        throw new Error(
          `step "${step.label}" on track "${track.name}" has a non-positive duration ` +
          `(${step.start} -> ${step.end}); Mermaid would draw it as a zero-width bar`,
        );
      }
      const label = sanitizeLabel(step.label);
      lines.push(`    ${label} :${nextId(track.name, label)}, ${minutesToClock(step.start)}, ${duration}m`);
    }
  }

  if (syncs.length > 0) {
    lines.push(`    section ${sanitizeLabel(milestoneSection)}`);
    for (const sync of syncs) {
      const label = sanitizeLabel(sync.label);
      lines.push(`    ${label} :milestone, ${nextId('sync', label)}, ${minutesToClock(sync.t)}, 0m`);
    }
  }

  return lines.join('\n');
}

/** Convenience: URL in, fenced Mermaid block out. */
export function renderTimelineUrlToMermaid(url) {
  return ['```mermaid', toMermaidGantt(parseRenderTimelineUrl(url)), '```'].join('\n');
}
