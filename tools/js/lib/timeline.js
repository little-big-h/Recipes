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

/**
 * Appliances that run unattended, so a bar on one of these tracks is hands-off
 * whatever the verb says (CLAUDE.md: "an unattended appliance beats the verb").
 * Ninja and Instant Pot are deliberately absent — both have a saute mode, so
 * the track name does not settle it.
 *
 * Across the 58 hand-tagged charts this gets every one of the 79 bars on these
 * tracks right. Off these tracks there is no rule: 287 bars are `:active` and
 * 102 are `:done`, and nothing in a RenderTimeline URL distinguishes them.
 */
const UNATTENDED_APPLIANCE = /^(oven|grill|air[ -]?fryer|microwave|steamer)\b/i;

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
 * Decide which track each sync belongs to, and which syncs to drop.
 *
 * A milestone goes in the section whose step it COMPLETES, so the track that
 * owns it is the one with a step ending at the sync's own time. Two cases have
 * no mechanical answer and are reported through `onWarning` so a person can
 * move them: several tracks ending at that time, and no track ending there at
 * all (the recipe's steps were edited after the marker was placed). Both fall
 * back to the step that ends closest to the sync without ending after it.
 *
 * A sync labelled exactly "Ready" is dropped, because the chart already ends
 * where the cooking does. That is the only label dropped: a marker that names
 * what happens at the end ("Serve", "Ready to chill") still carries
 * information, and 8 of the hand-written charts keep one.
 */
function placeSyncs(withSteps, syncs, onWarning) {
  const byTrack = new Map(withSteps.map((t) => [t, []]));

  for (const sync of syncs) {
    const label = sanitizeLabel(sync.label);
    const at = minutesToClock(sync.t);

    if (label.toLowerCase() === 'ready') {
      onWarning(`dropped milestone "${label}" at ${at}: the chart already ends where the cooking does`);
      continue;
    }

    const endingHere = withSteps.filter((t) => t.steps.some((s) => s.end === sync.t));
    let owner = endingHere[0];

    if (endingHere.length > 1) {
      onWarning(
        `milestone "${label}" at ${at} put under "${owner.name}": steps on ` +
        `${endingHere.length} tracks (${endingHere.map((t) => t.name).join(', ')}) end at that time, ` +
        'so which step it completes is a judgement call — check it',
      );
    } else if (endingHere.length === 0) {
      let previousEnd = -1;
      for (const track of withSteps) {
        for (const step of track.steps) {
          if (step.end < sync.t && step.end > previousEnd) {
            previousEnd = step.end;
            owner = track;
          }
        }
      }
      owner ??= withSteps[0];
      onWarning(
        `milestone "${label}" at ${at} put under "${owner.name}": no step ends at that time` +
        (previousEnd >= 0 ? `, so the last step to finish before it (${minutesToClock(previousEnd)}) decided it` : '') +
        ' — check it',
      );
    }

    byTrack.get(owner).push(sync);
  }

  return byTrack;
}

/**
 * Render tracks + syncs as a Mermaid gantt chart body (no code fence).
 *
 * Absolute start + duration is used rather than `after <id>` chains: the source
 * data is absolute minute offsets, so translating it directly keeps the schedule
 * exact and means one mistimed step cannot shift everything after it.
 *
 * Syncs become `milestone` tasks inside the section whose step they complete,
 * ordered by time among that track's bars. Mermaid places a milestone at
 * start + duration/2, so the duration is 0m to pin it to its time. (`vert`,
 * which would draw a vertical line, throws in mermaid 11.4.1.)
 *
 * `onWarning` is called with a sentence per milestone the converter could not
 * place by rule, and per "Ready" milestone it dropped. Nothing is skipped
 * silently.
 */
export function toMermaidGantt({ tracks, syncs = [], onWarning = () => {} }) {
  const withSteps = tracks.filter((t) => t.steps.length > 0);
  if (withSteps.length === 0) throw new Error('timeline has no steps');

  for (const track of withSteps) {
    for (const step of track.steps) {
      const duration = step.end - step.start;
      if (!Number.isInteger(duration) || duration <= 0) {
        throw new Error(
          `step "${step.label}" on track "${track.name}" has a non-positive duration ` +
          `(${step.start} -> ${step.end}); Mermaid would draw it as a zero-width bar`,
        );
      }
    }
  }

  const lastEnd = Math.max(...withSteps.flatMap((t) => t.steps.map((s) => s.end)));
  const firstStart = Math.min(...withSteps.flatMap((t) => t.steps.map((s) => s.start)), 0);
  const milestones = placeSyncs(withSteps, syncs, onWarning);

  const nextId = idFactory();
  const lines = [
    'gantt',
    '    dateFormat H:mm',
    '    axisFormat %H:%M',
    `    tickInterval ${pickTickInterval(lastEnd - firstStart)}`,
  ];

  const guessed = [];

  for (const track of withSteps) {
    lines.push(`    section ${sanitizeLabel(track.name)}`);
    const unattended = UNATTENDED_APPLIANCE.test(track.name);

    // Bars and markers interleave by time. A marker shares its time with the
    // step it completes, so `isMilestone` breaks that tie and keeps the bar
    // above its own marker. Array#sort is stable, so equal keys hold input order.
    const entries = [
      ...track.steps.map((step) => ({ at: step.start, isMilestone: 0, step })),
      ...milestones.get(track).map((sync) => ({ at: sync.t, isMilestone: 1, sync })),
    ].sort((a, b) => a.at - b.at || a.isMilestone - b.isMilestone);

    for (const entry of entries) {
      if (entry.step) {
        const { start, end, label: raw } = entry.step;
        const label = sanitizeLabel(raw);
        // Hands-on bars carry `:active`. Hands-off bars carry NO tag and are
        // greyed by the webapp's themeVariables (taskBkgColor), so every tag
        // in the output means what it says. Earlier versions emitted `:done`
        // here, which labelled steps that had not started as finished.
        const tag = unattended ? '' : 'active, ';
        if (!unattended) guessed.push(`${sanitizeLabel(track.name)}: ${label}`);
        lines.push(`    ${label} :${tag}${nextId(track.name, label)}, ${minutesToClock(start)}, ${end - start}m`);
      } else {
        const label = sanitizeLabel(entry.sync.label);
        lines.push(`    ${label} :milestone, ${nextId('sync', label)}, ${minutesToClock(entry.sync.t)}, 0m`);
      }
    }
  }

  if (guessed.length > 0) {
    onWarning(
      `tagged ${guessed.length} bar${guessed.length === 1 ? '' : 's'} \`:active\` by default, because a ` +
      'RenderTimeline URL does not record whether the cook is occupied and the track name settles it only ' +
      'for an unattended appliance (Oven, Grill, Air fryer, Microwave, Steamer). Drop the tag from any of ' +
      'these that leaves the cook free — a pressure cook, simmer, steep, rest or chill does, and a Ninja or ' +
      `Instant Pot bar usually does: ${guessed.join('; ')}`,
    );
  }

  return lines.join('\n');
}

/** Convenience: URL in, fenced Mermaid block out. */
export function renderTimelineUrlToMermaid(url, onWarning) {
  const { tracks, syncs } = parseRenderTimelineUrl(url);
  return ['```mermaid', toMermaidGantt({ tracks, syncs, onWarning }), '```'].join('\n');
}
