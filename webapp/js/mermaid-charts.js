// mermaid-charts.js — draw the ```mermaid blocks in a recipe.
//
// Recipe timelines are Mermaid gantt charts written into the markdown
// (docs/RECIPE_FORMAT.md -> Timeline). GitHub and Obsidian render those
// natively; this app has its own small markdown renderer, so it has to do the
// drawing itself.
//
// Mermaid is vendored at vendor/mermaid.min.js rather than loaded from a CDN,
// so the app keeps working with no network once installed. It is 2.5 MB, so it
// is fetched only when a recipe actually contains a chart — but it is in the
// service worker's precache list, so that first fetch succeeds offline too.
//
// markdown.js emits the chart source inside a <pre> within .mermaid-chart. That
// <pre> is the fallback: if the script cannot load or a chart fails to parse,
// the reader sees the schedule as text instead of an empty box.

const VENDOR_SRC = 'vendor/mermaid.min.js';

/** Original source per element — the element's text becomes the SVG after drawing. */
const sources = new WeakMap();

let loading = null;
let counter = 0;

function loadMermaid() {
  if (window.mermaid) return Promise.resolve(window.mermaid);
  if (loading) return loading;

  loading = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = VENDOR_SRC;
    script.onload = () => {
      if (window.mermaid) resolve(window.mermaid);
      else reject(new Error('mermaid.min.js loaded but did not define window.mermaid'));
    };
    script.onerror = () => {
      loading = null;  // let a later navigation try again
      reject(new Error(`could not load ${VENDOR_SRC}`));
    };
    document.head.appendChild(script);
  });
  return loading;
}

const darkQuery = window.matchMedia?.('(prefers-color-scheme: dark)') ?? null;

/**
 * Draw every .mermaid-chart under `root`.
 * Safe to call again on the same elements: the source is kept, so a redraw
 * after a colour-scheme change starts from the original text, not the SVG.
 */
export async function renderMermaidCharts(root = document) {
  const charts = [...root.querySelectorAll('.mermaid-chart')];
  if (charts.length === 0) return;

  let mermaid;
  try {
    mermaid = await loadMermaid();
  } catch (err) {
    // The <pre> fallback is already on screen, so the schedule is still readable.
    console.warn('[mermaid]', err.message, '— showing the chart source instead');
    return;
  }

  mermaid.initialize({
    startOnLoad: false,
    // Holger's call, 2026-12-11.
    // NOTE: this is not what makes %%{init}%% themeVariables work. Those are
    // honoured under 'strict' too - measured, see docs/RECIPE_FORMAT.md ->
    // Timeline. securityLevel governs HTML in labels and click/href handlers.
    securityLevel: 'loose',
    suppressErrorRendering: true,
    theme: darkQuery?.matches ? 'dark' : 'default',
    // Hands-off timeline bars are UNTAGGED and render grey from here; hands-on
    // bars carry :active and keep each theme's own accent. Holger's call,
    // 2026-12-11, replacing a :done tag that put the word "done" on steps that
    // had not started. These two values are the colours :done used to produce,
    // measured in both themes, so the rendered chart is unchanged.
    themeVariables: {
      taskBkgColor: '#d3d3d3',
      taskBorderColor: '#808080',
    },
  });

  for (const el of charts) {
    let source = sources.get(el);
    if (source === undefined) {
      source = el.textContent.trim();
      if (!source) continue;
      sources.set(el, source);
    }
    try {
      counter += 1;
      const { svg } = await mermaid.render(`mermaid-chart-${counter}`, source);
      el.innerHTML = svg;
      el.classList.add('is-drawn');
    } catch (err) {
      console.warn('[mermaid] chart failed to render:', err.message);
    }
  }
}

// Gantt bars and text are theme-coloured, so a light/dark switch needs a redraw.
darkQuery?.addEventListener?.('change', () => {
  renderMermaidCharts(document).catch(() => { /* fallback text stays on screen */ });
});
