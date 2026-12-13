# ComfyUI Classic Dropdowns

A small, frontend-only add-on for ComfyUI's **Nodes 2.0** interface. It restores the look of the classic node widgets: names in a left column, values in their own boxes on the right, and real dropdown arrows on combo boxes.

It adds no nodes and runs no Python code. It only injects a stylesheet into the ComfyUI frontend.

> **Compatible with ComfyUI 0.48.2.** Version 0.48.2 changed how widget boxes are drawn in Nodes 2.0. This extension puts the look back the way it was, and is tested on 0.48.2. See the [screenshot](#screenshot) below.

## What it changes

- **Combo boxes look like dropdowns again.** The left/right stepper arrows are hidden and a down-arrow is shown instead.
- **Two-column layout.** Every widget (combo, text, number, image/file picker) shows its name in a left column (40% of the width) and its value in a box on the right.
- **Left-aligned values.** Text, numbers and selections line up on the left edge of their box.
- **Focus and "advanced input" outlines go around the value box** rather than the whole row.
- **Only the value box takes mouse input.** Clicking or dragging over the name does nothing, which makes it easier to grab and move the node.
- **Video previews fit the video.** The preview takes the video's own aspect ratio, so the node grows to fit instead of letterboxing.

## Installation

### ComfyUI Manager / git

```bash
cd ComfyUI/custom_nodes
git clone https://github.com/kindnuguz/comfyui-classic-dropdowns.git
```

### Manual

1. Download this repository as a ZIP and extract it.
2. Put the `comfyui-classic-dropdowns` folder in `ComfyUI/custom_nodes/`.

Then restart ComfyUI and refresh the browser tab.

## Requirements

- ComfyUI 0.48.2 or later (tested on 0.48.2), with the **Nodes 2.0** (Vue) node interface switched on. With the classic LiteGraph interface the styles simply don't match anything and have no effect.

## Customizing

All settings are at the top of [`web/dropdowns.js`](web/dropdowns.js):

| Setting | Default | What it does |
| --- | --- | --- |
| `NAME_WIDTH` | `"40%"` | Width of the name column |
| `box` | 7% tint, 6px radius | Background, border and corner radius of each value box |
| `ring` | `--color-ring` | Outline shown on the focused value box |
| `advanced` | `--color-primary` | Outline shown on advanced inputs |

Refresh the browser after editing; no restart is needed for JS-only changes.

## How it works

`__init__.py` sets `WEB_DIRECTORY = "./web"`, which tells ComfyUI to serve `web/dropdowns.js` to the browser. That script registers an extension that adds one `<style>` element to the page, using the `data-part` attributes of the Nodes 2.0 widgets as selectors, and listens for `loadedmetadata` to size video previews.

Because it depends on those internal attribute names, a future ComfyUI frontend update could change them and break the styling. If that happens, please open an issue.

## Uninstall

Delete the `comfyui-classic-dropdowns` folder from `custom_nodes` and restart ComfyUI.

## Screenshot

ComfyUI 0.48.2 with Classic Dropdowns installed:

![Nodes in ComfyUI 0.48.2 with Classic Dropdowns: names in a left column, each value in its own box, dropdown arrows on combo boxes](docs/screenshot.png)

## License

[MIT](LICENSE)
