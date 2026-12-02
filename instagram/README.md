# yaniv_builds Instagram kit: direction A (drawing set)

Templates for every yaniv_builds piece, drawn in the direction A language approved in APP-87. Edit the text, run one command, get PNGs at Instagram's exact size. Nothing here touches the site, and nothing is posted anywhere.

## How to review it

Pick one:

1. **In the browser, nothing to run:** open [`instagram/out/GALLERY.md`](out/GALLERY.md) on the PR branch on GitHub. Every example PNG is shown there. Click an image for full size.
2. **Contact sheet with the grid-crop toggle (Mac):** `pnpm install`, then `pnpm instagram:preview`. It opens `instagram/out/preview.html` in your browser. Tick **Show grid-crop box** in the bar at the top to show the 3:4 and Reel centre-band boxes. It needs a network connection for the fonts.
3. **Run the export yourself:** `pnpm instagram`, then look in `instagram/out/`.

## Export

```bash
pnpm install
pnpm instagram            # every example in examples.mjs -> instagram/out/*.png
```

Needs Google Chrome (or set `CHROME_PATH` to any Chrome/Chromium binary) and a network connection for the Google Fonts (Archivo, Public Sans, IBM Plex Mono).

| Flag | Effect |
|---|---|
| `--only a,b` | Export just those ids |
| `--guides` | Draw the grid-crop box (files get `.guides.png`). Off by default, so normal exports never contain it |
| `--out <dir>` | Output folder (default `instagram/out`) |
| `--spec <file.mjs>` | Use your own pieces instead of `examples.mjs` (same shape: `export const examples = [...]`) |

Every run also writes `instagram/out/preview.html`, a contact sheet with a checkbox that toggles the grid-crop box.

## Templates and sizes

| `template` | Export size | Notes |
|---|---|---|
| `post` | 1080×1350 | Single post. Guide: 3:4 profile-grid crop |
| `carousel` | 1080×1350 | Slide with an "n of N" counter in the title block. Same guide |
| `reel` | 1080×1920 | Reel cover. Guide: the centre band the grid shows |
| `highlight` | 1080×1080 | Bubble with a letter and a label. `dark: true` for the inverted one |
| `profile` | 1080×1080 | Ring with the A-101 bubble. Photo slot reads "Your photo" until you set `photo` |

## Writing a piece

Add an object to `examples.mjs` (or your own spec file):

```js
{
  id: 'A-201-handoff',          // output file name
  template: 'post',
  sheet: 'A-201',               // series letter + number: A product, B AI notes, C automation, P process
  num: '2',                     // top half of the bubble
  title: 'Section through the handoff',   // [[text]] draws a red revision cloud around it
  lead: 'Section A-A', note: 'cut through any product team',  // optional line under the title
  drawing: 'handoff',           // a key from drawings.mjs, or raw <svg>
  // or: body: '...'  |  code: '...'  |  placeholder: '[project to be supplied]'
  third: { label: 'Revision', value: 'No handoff', red: true }, // third title-block cell
  titleSize: 38,                // optional, design-size px
}
```

Fixed on every piece: the sheet frame, the title block ("Drawn and built by Y. Tsoref" plus sheet number and a third cell) and the bubble. Red is for revisions only (clouds, struck lines, a red cell value).

## Overflow

Text that does not fit is never clipped. The offending box gets a red outline and hatching (the whole sheet gets an `OVERFLOW` flag), and the export prints a warning naming the piece. Shorten the text or lower `titleSize`.

## Copy rule

Real work only: Parcela Já, the blog articles, yantso.com. Anything else is a labelled placeholder (`[project to be supplied]`, "Your photo"). The carousel and Reel examples reuse the canvas's illustrative button drawing; its caption says "Illustrative screen. Not a client project."

## Files

- `templates.mjs`: the five templates and the page/preview wrappers
- `drawings.mjs`: starting drawings and the revision-cloud generator, ported from the canvas
- `examples.mjs`: the 3 pinned sheets, 5 highlight covers, profile frame, a C-series placeholder, a 3-slide carousel and a Reel cover
- `export.mjs`: the exporter (puppeteer-core + system Chrome)
- `out/`: the exported examples
