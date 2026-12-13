import { app } from "../../scripts/app.js";

// Nodes 2.0: give the video preview the video's own shape, so the node grows to fit it.
function fitVideo({ target: video }) {
  if (!video.matches?.(".lg-node .video-preview video") || !video.videoWidth) return;
  video.parentElement.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
  video.parentElement.style.flex = "1 0 auto";
}

// Names in a left column, each value in its own box.
const NAME_WIDTH = "40%";
const combo = ".lg-node [data-part='widget-field']:has([data-part='widget-select-trigger'])";
const pick = ".lg-node [data-part='widget-field']:has([data-part='dropdown-trigger'])"; // image / file pickers
const text = ".lg-node [data-part='widget-field']:has([data-part='widget-text-input']:not(textarea))";
const num = ".lg-node [data-part='widget-number']";
const label = "[data-part='widget-label']";
const box = "background: color-mix(in srgb, currentColor 7%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 9%, transparent); border-radius: 6px;";

const ring = "0 0 0 1px var(--color-ring, #3b82f6)";

const advanced = "0 0 0 1px var(--color-primary, #3b82f6)";

const css = `
${combo} [data-part='widget-stepper'] { display: none !important; }
${combo} [data-part='widget-select-trigger']::after {
  content: ""; flex: none; width: 5px; height: 5px; margin: 0 9px 3px 2px;
  border: solid currentColor; border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg); opacity: .6;
}

${combo}, ${text} {
  display: grid; grid-template-columns: ${NAME_WIDTH} minmax(0, 1fr);
  background: transparent; border-color: transparent; padding-block: 0;
}
${combo}:hover, ${text}:hover { background: transparent; }
${combo} > ${label}, ${text} > ${label} {
  grid-area: 1 / 1; max-width: none; padding-left: 2px;
}
${combo} > [data-value], ${text} > [data-value] {
  grid-area: 1 / 2; position: relative; margin: 0; height: 100%; min-height: var(--node-widget-height); align-items: center; ${box}
}
${text} { min-height: var(--node-widget-height); }
${combo} [data-part='widget-value'] { text-align: left; }
${text} [data-part='widget-text-input'] { text-align: left; }

${num} {
  display: grid; grid-template-columns: ${NAME_WIDTH} auto auto minmax(0, 1fr) auto;
  background: transparent; border-color: transparent;
}
${num}::before { content: ""; grid-area: 1 / 2 / 2 / -1; align-self: stretch; z-index: -1; ${box} }
${num} > ${label} { grid-area: 1 / 1; max-width: none; padding-left: 2px; }
${num} > [data-direction='decrement'] { grid-area: 1 / 2; }
${num} > [data-testid='value-control'] { grid-area: 1 / 3; }
${num} > div[data-part='widget-value'] { grid-area: 1 / 4; margin-left: 0; }
${num} > [data-direction='increment'] { grid-area: 1 / 5; }
${num} input[data-part='widget-value'] { text-align: left; }

/* Image and file pickers: same two columns. The picker already draws its own box. */
${pick} {
  display: grid; grid-template-columns: ${NAME_WIDTH} minmax(0, 1fr);
  background: transparent; border-color: transparent; padding-block: 0; pointer-events: none;
}
${pick} > ${label} { grid-area: 1 / 1; max-width: none; padding-left: 2px; }
${pick} > div:last-child { grid-area: 1 / 2; margin: 0; border-radius: 6px; pointer-events: auto; }
${pick}:focus-within { box-shadow: none !important; }
${pick}:focus-within > div:last-child { box-shadow: ${ring}; }

/* Advanced-input outline: around the value box, not the whole row. */
${combo}.ring-primary, ${text}.ring-primary, ${pick}.ring-primary, ${num}.ring-primary { box-shadow: none !important; }
${combo}.ring-primary > [data-value], ${text}.ring-primary > [data-value],
${pick}.ring-primary > div:last-child, ${num}.ring-primary::before { box-shadow: ${advanced}; }

/* Value fill bar stays inside the value box. */
${num} > div.pointer-events-none { grid-area: 1 / 2 / 2 / -1; }

/* Only the value box reacts to the mouse, not the name. */
${combo}, ${text}, ${num} { pointer-events: none; }
${combo} > [data-value], ${text} > [data-value], ${num}::before,
${num} > :not(${label}, .pointer-events-none) { pointer-events: auto; }

/* Selection outline goes around the value box, not the whole row. */
${combo}:focus-within, ${text}:focus-within, ${num}:focus-within { box-shadow: none !important; }
${combo}:focus-within > [data-value], ${text}:focus-within > [data-value], ${num}:focus-within::before { box-shadow: ${ring}; }
`;

app.registerExtension({
  name: "local.classic-dropdowns",
  setup() {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.append(style);
    // Media events don't bubble, so listen in the capture phase.
    document.addEventListener("loadedmetadata", fitVideo, true);
  },
});
