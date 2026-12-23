\# spotlight tabs (Dots) — build prompt

<!--⁠‌​​​‌‌‌​​‌​‌‌​‌​​‌​​​‌‌​‌‌​​​​​​​​‌‌‌​​‌​‌​​​​‌​⁠ uberdesigner prompt format v1 · spotlight-tabs · v1.0.0 · style dots -->



\## Goal

You're building a single full-screen interactive UI piece: \*\*a white tab bar whose active tab is an ink pill under a

beam made of dots\*\*. On a pale grey stage (`#e9e9eb`) with a white light at the top left, a faint coral glow at the

bottom right and fine grey grain lies a flat white pill-shaped bar (62 px tall, fully rounded, no border, one soft

shadow) with five tabs, each a Lucide icon and a label in Host Grotesk Medium: Overview, Projects, Library, Team,

Settings. The active tab sits in a solid ink pill (`#111111`) and is lit: its label white, its icon coral

(`#ff7a55`), no glow. Above it hangs a beam made of dots: a grid of 20 px points fixed to the stage, where the cone

over the active tab switches dots on (small and faint at the top, growing to full size at the bar, coloured coral

by row), nine rays that breathe at their own pace widen and narrow the cone's edges, dashed ghost rings mark the

grid points just outside the cone, unlit points stay as small grey dots in a field that fades out around the beam,

and 46 specks of dust drift up through it. The beam pools as a coral glow on the floor under the bar, runs as a thin

coral line along the bar's top edge, and falls into the pill from its top edge.

Hover a tab and a pale grey well with a dashed outline fades in under the pointer (and follows softly if you move to

another tab). Click a tab and the active pill travels there on springs: one spring per edge, the edge in front

stiffer, so the pill stretches as it goes and settles back. While the pill moves fast the beam focuses into a thin

thread of ink-coloured dots, and follows the pill with its own lag, leaning into it; when the pill slows the dots

turn coral and the beam blooms back into a cone with a flash of brighter coral, a swell of the dots and a pulse of

light on the pill and the floor. Labels turn white as the ink pill passes over them. Left alone for 4 s, a demo

cursor (an ink arrow with a white edge) takes over and plays a 10.6-second loop (Projects, Team, Library, Settings,

Overview); it also plays from the start.

The design is a 1080 × 1080 stage that scales to fit the window (it fills the window's shorter side) and stays

centred; the scene on it (bar, beam, floor, cursor) is drawn at 1.45× around the stage's centre, and the backdrop and

grain run on past the stage to the window's edges. No images: CSS, one canvas for the beam, inline SVG icons, Host

Grotesk from Google Fonts. Match everything below exactly: layout, colours, layers, every motion number and the order

of every calculation (the files below are given in full; copy them exactly).



\## Stack and setup

\- Vite + React 19 + TypeScript (strict). Plain CSS: one global tokens file plus CSS Modules per component. No CSS

&#x20; framework, no animation library, no icon package, no other dependencies. Written against create-vite 9.3 (Vite

&#x20; 8.3.5, React 19.3.1, TypeScript 7.0.2); later minor versions are fine.

\- Browsers: any current Chrome, Edge, Safari or Firefox (the CSS uses `min()`, `calc()` with custom properties,

&#x20; `mix-blend-mode` and `mask-composite`).

\- Create and run (create-vite 9 is interactive unless you pass `--no-interactive`):

&#x20; ```bash

&#x20; npm create vite@latest spotlight-tabs -- --template react-ts --no-interactive

&#x20; cd spotlight-tabs

&#x20; npm install

&#x20; npm run dev

&#x20; ```

&#x20; `npm run dev` serves on Vite's default port (5173) unless you pass another.

\- Folder layout:

&#x20; ```

&#x20; index.html                          title, description, empty favicon, Google Fonts link

&#x20; src/main.tsx                        renders <App /> in <StrictMode>, imports tokens.css then global.css

&#x20; src/App.tsx                         renders <SpotlightTabs />

&#x20; src/styles/tokens.css               every static design token                      (given below in full)

&#x20; src/styles/global.css               reset, base and button styles                  (given below in full)

&#x20; src/lib/math.ts                     clamp and lerp                                 (given below in full)

&#x20; src/lib/geometry.ts                 the scene's measurements the frame loop needs  (given below in full)

&#x20; src/lib/motion.ts                   every motion number                            (given below in full)

&#x20; src/lib/palette.ts                  the colours that change every frame             (given below in full)

&#x20; src/lib/tabs.ts                     the five tabs                                  (given below in full)

&#x20; src/lib/beam.ts                     the beam, drawn as dots on a canvas             (given below in full)

&#x20; src/lib/spotlight.ts                the state, stepped once per frame               (given below in full)

&#x20; src/lib/controller.ts               font wait, measuring, input, frame loop, writes (given below in full)

&#x20; src/components/SpotlightTabs.tsx    page, stage, scene, grain                      (given below in full, + .module.css)

&#x20; src/components/Beam.tsx             the beam's canvas and the floor light          (given below in full, + .module.css)

&#x20; src/components/TabBar.tsx           bar, rim light, pills, tabs, measuring copy    (given below in full, + .module.css)

&#x20; src/components/Cursor.tsx           the demo's arrow cursor                        (given below in full, + .module.css)

&#x20; src/components/icons.tsx            the five Lucide icons                          (given below in full)

&#x20; ```

&#x20; Every file in this layout is given below in full: copy them exactly.

\- Delete the scaffold's leftovers that aren't in this layout (`App.css`, `index.css`, `src/assets/`, the sample icons

&#x20; in `public/`, and `public/` itself once it's empty). Replace the scaffold's `App.tsx` and `main.tsx` wholesale

&#x20; (everything here uses named exports). Keep its `README.md`, `.gitignore`, `vite.config.ts` and lint config. The

&#x20; scaffold's `tsconfig.app.json` has no `strict`: add `"strict": true` anywhere in its `compilerOptions`, and keep its other

&#x20; settings (`verbatimModuleSyntax`, `noUnusedLocals`, `erasableSyntaxOnly`…; the given files already follow them).

\- Keep `<StrictMode>`. In development it mounts, unmounts and re-mounts the component: the controller below is

&#x20; created in an effect and its cleanup cancels the frame loop and removes every listener, so there is only ever one

&#x20; loop running.

\- \*\*How the animation reaches the page.\*\* React renders the structure once and never re-renders. `controller.ts`

&#x20; steps the state every animation frame and writes the result straight to the DOM: positions and sizes as unitless

&#x20; custom properties in design px (`--x`, `--w`) that the CSS multiplies by `--u`; opacity, `color`, `filter`,

&#x20; `background`, `transform` and `display` as style properties; `aria-selected`, `tabindex` and `data-ready` as

&#x20; attributes; and the beam on its canvas. Every style write is skipped when its value hasn't changed. Never set React

&#x20; state per frame. The controller finds the elements by their `data-part` attribute, so keep the `data-part` names

&#x20; exactly as given.



`index.html` (replace the scaffold's). Keep the font link exactly as it is: it asks for weights 400 \*\*and\*\* 500 and

`display=block`, so Google Fonts serves Host Grotesk's variable file and the text stays hidden until the face has

loaded; a request for 500 alone serves a static cut whose letter widths could differ slightly, which would move the

labels and the bar's width by fractions of a pixel. Only 500 is used.

```html

<!doctype html>

<html lang="en">

&#x20; <head>

&#x20;   <meta charset="UTF-8" />

&#x20;   <meta name="viewport" content="width=device-width, initial-scale=1.0" />

&#x20;   <title>Spotlight Tabs — Tab bar under a beam of dots</title>

&#x20;   <meta

&#x20;     name="description"

&#x20;     content="A white tab bar where the active tab is an ink pill under a beam of dots that thins as it travels and blooms coral on arrival."

&#x20;   />

&#x20;   <link rel="icon" href="data:," />

&#x20;   <link rel="preconnect" href="https://fonts.googleapis.com" />

&#x20;   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

&#x20;   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500\&display=block" />

&#x20; </head>

&#x20; <body>

&#x20;   <div id="root"></div>

&#x20;   <script type="module" src="/src/main.tsx"></script>

&#x20; </body>

</html>

```



`src/main.tsx`:

```tsx

import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { App } from "./App";

import "./styles/tokens.css";

import "./styles/global.css";



createRoot(document.getElementById("root")!).render(

&#x20; <StrictMode>

&#x20;   <App />

&#x20; </StrictMode>,

);

```



`src/App.tsx`:

```tsx

import { SpotlightTabs } from "./components/SpotlightTabs";



export function App() {

&#x20; return <SpotlightTabs />;

}

```



\## Design tokens

\*\*Scale.\*\* All sizes are design px of the 1080 × 1080 stage. One design px is `--u`:

`--u: calc(min(100vw, 100svh) / 1080)`, so the stage (`1080 × --u`) fills the window's shorter side. Every size in

the CSS is written `calc(N \* var(--u))`, except the measuring copy of the tabs (section 3), which is in plain px on

purpose. The scene (beam, floor, bar, cursor) sits inside an element scaled `1.45×` around the stage's centre

(`--scene-scale`), so its numbers are \*\*scene px\*\*: a point at scene x lands on the stage at `540 + (x − 540) × 1.45`

(same for y). The bar's top at scene y 510 is at stage y 496.5.

\*\*Colour syntax.\*\* Write colours exactly as given (`rgba(r, g, b, a)` with commas, hex where hex is given). The

per-frame colours the controller writes are legacy `rgb(…)` / `rgba(…)` strings without spaces;

keep them that way.



`src/styles/tokens.css` (copy exactly):

```css

:root {

&#x20; /\* Scale: one design px of the 1080 × 1080 stage. The stage fills the window's shorter side. \*/

&#x20; --u: calc(min(100vw, 100svh) / 1080);

&#x20; --stage: calc(1080 \* var(--u));

&#x20; /\* The scene (bar, beam, floor, cursor) is drawn at 1.45× around the stage's centre. \*/

&#x20; --scene-scale: 1.45;



&#x20; /\* Type: Host Grotesk, nothing heavier than 500 \*/

&#x20; --font-sans: "Host Grotesk", system-ui, sans-serif;

&#x20; --tab-size: calc(15.5 \* var(--u));

&#x20; --tab-weight: 500;

&#x20; --tab-tracking: -0.013em;

&#x20; --tab-ink: #77777c;



&#x20; /\* Page: pale grey with a white light top-left and a faint coral glow bottom-right (on the page only, so the

&#x20;    stage shows no edge) \*/

&#x20; --page: #e9e9eb;

&#x20; --backdrop: radial-gradient(46% 36% at 74% 58%, rgba(255, 120, 90, 0.16), rgba(255, 120, 90, 0) 70%),

&#x20;   radial-gradient(60% 50% at 20% 8%, #f7f7f8, rgba(247, 247, 248, 0) 70%), var(--page);



&#x20; /\* Film grain over everything: a grey noise tile, overlay at 6% \*/

&#x20; --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .7 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");

&#x20; --grain-tile: calc(200 \* var(--u));

&#x20; --grain-opacity: 0.06;



&#x20; /\* The bar: a flat white card pill, no border, one soft shadow \*/

&#x20; --bar-y: calc(510 \* var(--u));

&#x20; --bar-h: calc(62 \* var(--u));

&#x20; --bar-radius: calc(31 \* var(--u));

&#x20; --bar-glass: #ffffff;

&#x20; --bar-shadow: 0 var(--u) calc(2 \* var(--u)) rgba(20, 20, 30, 0.04),

&#x20;   0 calc(12 \* var(--u)) calc(32 \* var(--u)) calc(-18 \* var(--u)) rgba(20, 20, 30, 0.14);

&#x20; --bar-rim: none;

&#x20; --rim-width: var(--u);



&#x20; /\* The accent line on the bar's top edge, under the dots \*/

&#x20; --rimlight-y: calc(-1 \* var(--u));

&#x20; --rimlight-h: calc(2 \* var(--u));

&#x20; --rimlight-radius: calc(2 \* var(--u));

&#x20; --rimlight: radial-gradient(closest-side, rgba(242, 84, 45, 0.85), rgba(242, 84, 45, 0));



&#x20; /\* Pills: the ink pill on the active tab, and the grey well with a dashed ring under the pointer \*/

&#x20; --pill-y: calc(7 \* var(--u));

&#x20; --pill-h: calc(48 \* var(--u));

&#x20; --pill-radius: calc(24 \* var(--u));

&#x20; --active-glass: #111111;

&#x20; --active-shadow: 0 calc(12 \* var(--u)) calc(24 \* var(--u)) calc(-10 \* var(--u)) rgba(0, 0, 0, 0.4);

&#x20; --active-rim: none;

&#x20; --active-spark: none;

&#x20; --active-spark-inset: 18%;

&#x20; --active-spark-blur: 0;

&#x20; --hover-glass: #f3f3f4;

&#x20; --hover-ring: calc(1.2 \* var(--u)) dashed rgba(17, 17, 17, 0.26);



&#x20; /\* Tabs \*/

&#x20; --tab-pad: calc(21 \* var(--u));

&#x20; --tab-gap: calc(10 \* var(--u));

&#x20; --icon-size: calc(18 \* var(--u));



&#x20; /\* The beam (a 360 × 400 canvas of dots whose bottom edge sits 8 px inside the bar) and the coral glow on the floor \*/

&#x20; --beam-y: calc(118 \* var(--u));

&#x20; --beam-w: calc(360 \* var(--u));

&#x20; --beam-h: calc(400 \* var(--u));

&#x20; --beam-blur: 0;

&#x20; --floor-y: calc(556 \* var(--u));

&#x20; --floor-h: calc(60 \* var(--u));

&#x20; --floor-blur: calc(18 \* var(--u));



&#x20; /\* The demo cursor: an ink arrow with a white edge \*/

&#x20; --cursor-fill: #111;

&#x20; --cursor-ink: #fff;

&#x20; --cursor-w: calc(22 \* var(--u));

&#x20; --cursor-h: calc(24 \* var(--u));

&#x20; --cursor-shadow: drop-shadow(0 calc(2 \* var(--u)) calc(3 \* var(--u)) rgba(20, 20, 30, 0.22));



&#x20; /\* Keyboard focus: the ink ring \*/

&#x20; --focus: #111;

&#x20; --focus-width: calc(2 \* var(--u));

&#x20; --focus-inset: calc(3 \* var(--u)) calc(-4 \* var(--u));

&#x20; --focus-radius: calc(28 \* var(--u));

}

```



`src/styles/global.css` (copy exactly). The `button` rules strip the browser's button look so the tabs render exactly

like plain boxes:

```css

\*,

\*::before,

\*::after {

&#x20; margin: 0;

&#x20; padding: 0;

&#x20; box-sizing: border-box;

}



html,

body {

&#x20; height: 100%;

&#x20; overflow: hidden;

&#x20; background: var(--page);

}



body {

&#x20; font-family: var(--font-sans);

&#x20; -webkit-font-smoothing: antialiased;

}



button {

&#x20; appearance: none;

&#x20; border: 0;

&#x20; background: none;

&#x20; font: inherit;

&#x20; color: inherit;

&#x20; cursor: pointer;

&#x20; outline: none;

&#x20; -webkit-tap-highlight-color: transparent;

}

```



\## Assets

No images, videos or icon files. Every surface is a CSS colour, gradient or shadow; the beam is drawn on a canvas; the film

grain is an inline SVG (`feTurbulence` noise turned grey with an `feColorMatrix`, a 200-px tile, in `--grain`); the

five tab icons are Lucide's (lucide.dev, ISC License) as inline SVG in `icons.tsx`; the demo's arrow cursor is an

inline SVG in `Cursor.tsx`.

Font: Host Grotesk from Google Fonts (SIL Open Font License), linked in `index.html` (see the note there). The

controller waits for Host Grotesk Medium before it measures the tabs and starts (at most 3 s; after that it goes on

with the fallback font), and the scene stays hidden until its first frame. The tabs are measured once: if Host

Grotesk only arrives after those 3 s, the bar keeps the fallback font's widths until the page is reloaded.



\## Layout — section by section

Paint order, back to front: the page's backdrop (the stage paints nothing of its own); the scene: the beam's canvas,

the floor light, the bar (its rim light, the hover pill with its dashed outline, the active pill with its caustic

light, the tabs, and an invisible measuring copy of the tabs), the demo cursor; then the film grain over

everything. (The bar's rim, the active pill's rim and its top spark exist as elements but are switched off by their

tokens: `--bar-rim`, `--active-rim` and `--active-spark` are `none`.) Scene coordinates are scene px (before the 1.45× scale), and the bar's parts are measured from the bar's

own left edge. A position "at (x, y)" is a box's top-left corner.



\### 1. Page, stage, scene and grain (`SpotlightTabs.tsx`)

\- `<main>` (`.page`) is fixed over the whole window, isolated (its own blending group), and paints the backdrop in

&#x20; three layers, top to bottom: a white-grey light `radial-gradient(60% 50% at 20% 8%, #f7f7f8, rgba(247, 247, 248, 0)

&#x20; 70%)` at the top left; a coral glow `radial-gradient(46% 36% at 74% 58%, rgba(255, 120, 90, 0.16), rgba(255, 120,

&#x20; 90, 0) 70%)` at the lower right; and the flat page colour `#e9e9eb`. The sizes are percentages of the window, so

&#x20; the lights belong to the page and the page alone.

\- The \*\*stage\*\* is the 1080 × 1080 square centred in the window; it paints nothing and does \*\*not\*\* clip (on a tall

&#x20; window the beam's top, which starts above the stage, stays visible). It must not repeat the backdrop, or its edge

&#x20; would show on wide and tall windows.

\- The \*\*scene\*\* fills the stage and is scaled `1.45` around (540, 540). It is `visibility: hidden` until the

&#x20; controller has drawn its first frame (`data-ready`).

\- The \*\*grain\*\* covers the window: it's a child of the stage reaching 2000 design px past it on every side (2000 is

&#x20; a multiple of the 200-px tile, so the tiles stay lined up with the stage; that covers windows up to about 4.7:1),

&#x20; `opacity: 0.06`, `mix-blend-mode: overlay`. Its tile is grey noise (`feTurbulence`, base frequency .9, 2 octaves,

&#x20; recoloured by an `feColorMatrix` to mid-grey `.5` with alpha `.7 × noise`).

```tsx

import { useEffect, useRef } from "react";

import { mountSpotlightTabs } from "../lib/controller";

import { Beam } from "./Beam";

import { Cursor } from "./Cursor";

import { TabBar } from "./TabBar";

import styles from "./SpotlightTabs.module.css";



// The page: the backdrop, the 1080 × 1080 stage in the middle of it, the scene (beam, bar, demo cursor) drawn at

// 1.45× around the stage's centre, and the film grain over everything. The scene shows from its first frame.



export function SpotlightTabs() {

&#x20; const sceneRef = useRef<HTMLDivElement>(null);



&#x20; useEffect(() => {

&#x20;   const scene = sceneRef.current;

&#x20;   if (!scene) return;

&#x20;   return mountSpotlightTabs(scene);

&#x20; }, \[]);



&#x20; return (

&#x20;   <main className={styles.page}>

&#x20;     <div className={styles.stage}>

&#x20;       <div ref={sceneRef} className={styles.scene}>

&#x20;         <Beam />

&#x20;         <TabBar />

&#x20;         <Cursor />

&#x20;       </div>

&#x20;       <div className={styles.grain} />

&#x20;     </div>

&#x20;   </main>

&#x20; );

}

```

```css

.page {

&#x20; position: fixed;

&#x20; inset: 0;

&#x20; overflow: hidden;

&#x20; isolation: isolate;

&#x20; background: var(--backdrop);

}



.stage {

&#x20; position: absolute;

&#x20; left: calc(50% - var(--stage) / 2);

&#x20; top: calc(50% - var(--stage) / 2);

&#x20; width: var(--stage);

&#x20; height: var(--stage);

&#x20; /\* the lights live on the page only: their sizes are in % of the window, so the stage must not repeat them \*/

}



.scene {

&#x20; position: absolute;

&#x20; left: 0;

&#x20; top: 0;

&#x20; width: var(--stage);

&#x20; height: var(--stage);

&#x20; transform-origin: calc(540 \* var(--u)) calc(540 \* var(--u));

&#x20; transform: scale(var(--scene-scale));

&#x20; visibility: hidden;

}



.scene\[data-ready] {

&#x20; visibility: visible;

}



/\* The grain runs on past the stage to the window's edges; its 200-px tiles stay lined up with the stage. \*/

.grain {

&#x20; position: absolute;

&#x20; inset: calc(-2000 \* var(--u));

&#x20; background-image: var(--grain);

&#x20; background-size: var(--grain-tile) var(--grain-tile);

&#x20; opacity: var(--grain-opacity);

&#x20; mix-blend-mode: overlay;

&#x20; pointer-events: none;

}

```



\### 2. The beam and the floor light (`Beam.tsx`)

\- The \*\*beam\*\* is a 360 × 400 design-px canvas (its bitmap is 3× that, 1080 × 1200, so the dots stay sharp; the

&#x20; context is scaled by 3 at the start of every frame) at scene y 118, so its bottom edge (scene y 518) sits 8 px

&#x20; inside the bar's top. Its left edge is written every frame (`--x` = the beam's centre − 180). It has no blur and no

&#x20; blend mode, and the element itself stays upright and fully opaque: the controller still writes a `skewX` and an

&#x20; opacity to it, and the CSS overrides both with `transform: none !important` and `opacity: 1 !important`, because

&#x20; the lean and the dimming are drawn inside the canvas instead (the dots sit on a grid fixed to the stage).

\- The \*\*floor light\*\* is an ellipse at scene y 556, 60 tall, `blur(18px)`, normal blend (no `mix-blend-mode`), a coral

&#x20; glow; its left edge, width and colour are written every frame (centred under the beam, 1.2 × the pill's width).

\- What the canvas holds is in "The beam, frame by frame" under Motion.

```tsx

import { BEAM\_RES } from "../lib/beam";

import { BEAM\_H, BEAM\_W } from "../lib/geometry";

import styles from "./Beam.module.css";



// The beam of light over the active tab (a canvas, redrawn every frame) and the pool of light it makes on the floor

// under the bar. The controller places both every frame.



export function Beam() {

&#x20; return (

&#x20;   <>

&#x20;     <canvas data-part="beam" className={styles.beam} width={BEAM\_W \* BEAM\_RES} height={BEAM\_H \* BEAM\_RES} aria-hidden="true" />

&#x20;     <div data-part="floor" className={styles.floor} />

&#x20;   </>

&#x20; );

}

```

```css

.beam {

&#x20; /\* Written every frame (design px): the canvas's left edge; its opacity and tilt are written directly. \*/

&#x20; --x: 0;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: var(--beam-y);

&#x20; width: var(--beam-w);

&#x20; height: var(--beam-h);

&#x20; pointer-events: none;

&#x20; /\* The dots sit on a grid fixed to the stage: the lean and the dimming the controller writes are drawn inside the

&#x20;    canvas instead (lib/beam.ts), so the element itself stays upright and opaque. \*/

&#x20; transform: none !important;

&#x20; opacity: 1 !important;

}



.floor {

&#x20; /\* Written every frame (design px); its colour is written directly. \*/

&#x20; --x: 0;

&#x20; --w: 0;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: var(--floor-y);

&#x20; width: calc(var(--w) \* var(--u));

&#x20; height: var(--floor-h);

&#x20; border-radius: 50%;

&#x20; filter: blur(var(--floor-blur));

&#x20; pointer-events: none;

}

```



\### 3. The bar, the pills and the tabs (`TabBar.tsx`)

\- \*\*Layout from the labels.\*\* The tabs are laid out left to right from x 6 in the bar with a 2-px gap, each as wide

&#x20; as its content: 21 px padding, an 18-px icon, a 10-px gap, the label (Host Grotesk 500, 15.5 px, `-0.013em` tracking).

&#x20; The bar ends 6 px after the last tab (the 2-px gap after it, plus 4), as it starts 6 px before the first, and is

&#x20; centred on the stage (left = 540 − width / 2). The widths

&#x20; come from the \*\*measuring copy\*\*: the same tabs at the design's own size in plain px (`.probeTab`), invisible,

&#x20; read with `offsetWidth` (whole px) on the first frame. Because it's measured at design size, the layout is the same

&#x20; at every window size. With Host Grotesk loaded the bar comes out about 2% narrower than a bar set in a typical grotesque at the same size

&#x20; (around 630 px wide, centred on scene x 540); measure rather than assume (±1 px per tab is fine if your font

&#x20; rendering differs).

\- \*\*The bar\*\*: at scene y 510, 62 tall, radius 31; a flat white fill (`#ffffff`), no border and no rim, and one soft

&#x20; shadow made of two layers: `0 1 2`, `rgba(20, 20, 30, 0.04)` and `0 12 32 −18`, `rgba(20, 20, 30, 0.14)`.

\- \*\*The rim light\*\*: a 2-px line on the bar's top edge (from y −1), `radial-gradient(closest-side)` of

&#x20; `rgba(242, 84, 45, 0.85)` fading to `rgba(242, 84, 45, 0)`; centred under the beam; its width and opacity follow

&#x20; the beam's focus. The dots are drawn over it.

\- \*\*Pills\*\* (both 48 tall at y 7, radius 24, placed and sized every frame): the \*\*hover pill\*\* is a grey well

&#x20; `#f3f3f4` with a dashed outline all round, `1.2 px dashed rgba(17, 17, 17, 0.26)` (a plain border on the ring

&#x20; element, no gradient or mask), opacity 0 until hovered. The \*\*active pill\*\* is solid ink `#111111` with one drop

&#x20; shadow (`0 12 24 −10`, black 40%), no rim and no spark; and the \*\*caustic\*\*, a coral flash falling into it from its

&#x20; top centre, whose strength is written every frame.

\- \*\*Tabs\*\* are `<button role="tab">` in a `role="tablist"` (label "Sections"), 62 tall, label colour `#77777c` at

&#x20; rest; the controller writes their colour, their icon's colour, `aria-selected` and a roving `tabindex`

&#x20; (only the active tab is in the Tab order). Keyboard focus shows a 2-px ink (`#111`) ring 3 px inside the bar's top

&#x20; and bottom and 4 px outside the tab's sides, radius 28, on `:focus-visible` only.

```tsx

import { TABS } from "../lib/tabs";

import { Icon } from "./icons";

import styles from "./TabBar.module.css";



// The bar: the light line on its rim, its rim, the hover pill, the ink active pill (with the light

// that falls into it), and the five tabs. A hidden copy of the tabs at the design's own size is what the controller

// measures to lay them out, so the layout is the same at every window size.



export function TabBar() {

&#x20; return (

&#x20;   <div data-part="bar" className={styles.bar}>

&#x20;     <div data-part="rimlight" className={styles.rimlight} />

&#x20;     <div className={`${styles.rim} ${styles.barRim}`} />

&#x20;     <div data-part="hover" className={`${styles.pill} ${styles.hover}`}>

&#x20;       <div className={`${styles.rim} ${styles.hoverRim}`} />

&#x20;     </div>

&#x20;     <div data-part="active" className={`${styles.pill} ${styles.active}`}>

&#x20;       <div data-part="caustic" className={styles.caustic} />

&#x20;       <div className={`${styles.rim} ${styles.activeRim}`} />

&#x20;     </div>

&#x20;     <div data-part="tablist" role="tablist" aria-label="Sections">

&#x20;       {TABS.map(({ icon, label }, i) => (

&#x20;         <button

&#x20;           key={label}

&#x20;           type="button"

&#x20;           role="tab"

&#x20;           data-part="tab"

&#x20;           className={styles.tab}

&#x20;           aria-selected={i === 0}

&#x20;           tabIndex={i === 0 ? 0 : -1}

&#x20;         >

&#x20;           <Icon name={icon} className={styles.icon} />

&#x20;           <span>{label}</span>

&#x20;         </button>

&#x20;       ))}

&#x20;     </div>

&#x20;     <div className={styles.probe} aria-hidden="true">

&#x20;       {TABS.map(({ label }) => (

&#x20;         <div key={label} data-part="probe" className={styles.probeTab}>

&#x20;           <span className={styles.probeIcon} />

&#x20;           <span>{label}</span>

&#x20;         </div>

&#x20;       ))}

&#x20;     </div>

&#x20;   </div>

&#x20; );

}

```

```css

.bar {

&#x20; /\* Set once the tabs are measured (design px): the bar's left edge on the stage and its width. \*/

&#x20; --x: 0;

&#x20; --w: 0;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: var(--bar-y);

&#x20; width: calc(var(--w) \* var(--u));

&#x20; height: var(--bar-h);

&#x20; border-radius: var(--bar-radius);

&#x20; background: var(--bar-glass);

&#x20; box-shadow: var(--bar-shadow);

}



/\* A 1-px ring painted with a gradient: the background shows only in the padding, the content box is masked out. \*/

.rim {

&#x20; position: absolute;

&#x20; inset: 0;

&#x20; border-radius: inherit;

&#x20; padding: var(--rim-width);

&#x20; pointer-events: none;

&#x20; -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);

&#x20; -webkit-mask-composite: xor;

&#x20; mask-composite: exclude;

}



.barRim {

&#x20; background: var(--bar-rim);

}



.rimlight {

&#x20; /\* Written every frame (design px, along the bar); its opacity is written directly. \*/

&#x20; --x: 0;

&#x20; --w: 0;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: var(--rimlight-y);

&#x20; width: calc(var(--w) \* var(--u));

&#x20; height: var(--rimlight-h);

&#x20; border-radius: var(--rimlight-radius);

&#x20; pointer-events: none;

&#x20; background: var(--rimlight);

}



.pill {

&#x20; /\* Written every frame (design px, along the bar). \*/

&#x20; --x: 0;

&#x20; --w: 0;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: var(--pill-y);

&#x20; width: calc(var(--w) \* var(--u));

&#x20; height: var(--pill-h);

&#x20; border-radius: var(--pill-radius);

}



.active {

&#x20; background: var(--active-glass);

&#x20; box-shadow: var(--active-shadow);

}



/\* a spark on the active pill's top edge (off in this look: --active-spark is none) \*/

.active::before {

&#x20; content: "";

&#x20; position: absolute;

&#x20; left: var(--active-spark-inset);

&#x20; right: var(--active-spark-inset);

&#x20; top: var(--rimlight-y);

&#x20; height: var(--rimlight-h);

&#x20; border-radius: var(--rimlight-radius);

&#x20; background: var(--active-spark);

&#x20; filter: blur(var(--active-spark-blur));

}



.activeRim {

&#x20; background: var(--active-rim);

}



/\* the light that falls into the active pill from above (its colour is written every frame) \*/

.caustic {

&#x20; position: absolute;

&#x20; left: 0;

&#x20; right: 0;

&#x20; top: 0;

&#x20; height: 100%;

&#x20; border-radius: var(--pill-radius);

&#x20; pointer-events: none;

}



.hover {

&#x20; background: var(--hover-glass);

&#x20; opacity: 0;

}



/\* the dashed ring of the hover well, not a masked gradient rim \*/

.hoverRim {

&#x20; padding: 0;

&#x20; border: var(--hover-ring);

&#x20; -webkit-mask: none;

&#x20; mask: none;

}



.tab {

&#x20; /\* Set once the tabs are measured (design px, along the bar); the colour is written every frame. \*/

&#x20; --x: 0;

&#x20; --w: 0;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: 0;

&#x20; width: calc(var(--w) \* var(--u));

&#x20; height: var(--bar-h);

&#x20; display: flex;

&#x20; align-items: center;

&#x20; gap: var(--tab-gap);

&#x20; padding: 0 var(--tab-pad);

&#x20; font-size: var(--tab-size);

&#x20; font-weight: var(--tab-weight);

&#x20; letter-spacing: var(--tab-tracking);

&#x20; white-space: nowrap;

&#x20; color: var(--tab-ink);

}



.icon {

&#x20; width: var(--icon-size);

&#x20; height: var(--icon-size);

&#x20; flex: none;

&#x20; /\* no glows in this look: the controller's drop-shadow is switched off \*/

&#x20; filter: none !important;

}



.tab:focus-visible::after {

&#x20; content: "";

&#x20; position: absolute;

&#x20; inset: var(--focus-inset);

&#x20; border-radius: var(--focus-radius);

&#x20; outline: var(--focus-width) solid var(--focus);

&#x20; pointer-events: none;

}



/\* What the controller measures: the tabs at the design's own size (px, not --u), never shown. \*/

.probe {

&#x20; position: absolute;

&#x20; left: 0;

&#x20; top: 0;

&#x20; width: 1080px;

&#x20; visibility: hidden;

&#x20; pointer-events: none;

}



.probeTab {

&#x20; position: absolute;

&#x20; top: 0;

&#x20; display: flex;

&#x20; align-items: center;

&#x20; gap: 10px;

&#x20; padding: 0 21px;

&#x20; font-size: 15.5px;

&#x20; font-weight: 500;

&#x20; letter-spacing: -0.013em;

&#x20; white-space: nowrap;

}



.probeIcon {

&#x20; width: 18px;

&#x20; height: 18px;

&#x20; flex: none;

}

```

`src/components/icons.tsx` (Lucide's paths, verbatim):

```tsx

import type { ReactNode } from "react";

import type { IconName } from "../lib/tabs";



// The tab icons: Lucide (lucide.dev, ISC), 24-unit grid, drawn in the tab's colour.



const PATHS: Record<IconName, ReactNode> = {

&#x20; "layout-grid": (

&#x20;   <>

&#x20;     <rect width="7" height="7" x="3" y="3" rx="1" />

&#x20;     <rect width="7" height="7" x="14" y="3" rx="1" />

&#x20;     <rect width="7" height="7" x="14" y="14" rx="1" />

&#x20;     <rect width="7" height="7" x="3" y="14" rx="1" />

&#x20;   </>

&#x20; ),

&#x20; "folder-open": (

&#x20;   <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />

&#x20; ),

&#x20; library: (

&#x20;   <>

&#x20;     <path d="m16 6 4 14" />

&#x20;     <path d="M12 6v14" />

&#x20;     <path d="M8 8v12" />

&#x20;     <path d="M4 4v16" />

&#x20;   </>

&#x20; ),

&#x20; users: (

&#x20;   <>

&#x20;     <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />

&#x20;     <circle cx="9" cy="7" r="4" />

&#x20;     <path d="M22 21v-2a4 4 0 0 0-3-3.87" />

&#x20;     <path d="M16 3.13a4 4 0 0 1 0 7.75" />

&#x20;   </>

&#x20; ),

&#x20; "settings-2": (

&#x20;   <>

&#x20;     <path d="M20 7h-9" />

&#x20;     <path d="M14 17H5" />

&#x20;     <circle cx="17" cy="17" r="3" />

&#x20;     <circle cx="7" cy="7" r="3" />

&#x20;   </>

&#x20; ),

};



export function Icon({ name, className }: { name: IconName; className?: string }) {

&#x20; return (

&#x20;   <svg

&#x20;     data-part="icon"

&#x20;     className={className}

&#x20;     viewBox="0 0 24 24"

&#x20;     fill="none"

&#x20;     stroke="currentColor"

&#x20;     strokeWidth="1.5"

&#x20;     strokeLinecap="round"

&#x20;     strokeLinejoin="round"

&#x20;     aria-hidden="true"

&#x20;   >

&#x20;     {PATHS\[name]}

&#x20;   </svg>

&#x20; );

}

```



\### 4. The demo cursor (`Cursor.tsx`)

A 22 × 24 arrow: ink fill (`#111`) with a white (`#fff`) 1.6-px edge, round joins, and a soft drop shadow (`0 2 3`,

`rgba(20, 20, 30, 0.22)`). The arrow's path is a 32-unit drawing placed at 0.75× with `translate(3.5 1.375)`, so its

tip lands on the point the cursor aims with (its hotspot): 8 px right and 4 px down from the drawing's top-left

corner. It's in the scene (so it's drawn at 1.45× too). It shows only while the demo plays, and shrinks to 90% while it "clicks".

```tsx

import styles from "./Cursor.module.css";



// The demo's cursor: an ink arrow with a white edge. It shows only while the demo plays; the controller moves and presses it.



export function Cursor() {

&#x20; return (

&#x20;   <svg data-part="cursor" className={styles.cursor} viewBox="0 0 22 24" aria-hidden="true">

&#x20;     {/\* an arrow (32-unit drawing) at 0.75×, its tip on the old fingertip (8, 4) \*/}

&#x20;     <path

&#x20;       className={styles.hand}

&#x20;       transform="translate(3.5 1.375) scale(0.75)"

&#x20;       d="M6 3.5v21l5.6-5.2 3.6 8.2 3.6-1.6-3.6-8h7.6z"

&#x20;       strokeWidth="1.6"

&#x20;       strokeLinejoin="round"

&#x20;     />

&#x20;   </svg>

&#x20; );

}

```

```css

.cursor {

&#x20; /\* Written every frame (design px): the drawing's top-left corner; its press (scale) is written directly. \*/

&#x20; --x: 760;

&#x20; --y: 700;



&#x20; position: absolute;

&#x20; left: calc(var(--x) \* var(--u));

&#x20; top: calc(var(--y) \* var(--u));

&#x20; width: var(--cursor-w);

&#x20; height: var(--cursor-h);

&#x20; pointer-events: none;

&#x20; filter: var(--cursor-shadow);

}



.hand {

&#x20; fill: var(--cursor-fill);

&#x20; stroke: var(--cursor-ink);

}

```



\### 5. Phones and other screens

Nothing changes but the scale. On a phone in portrait the stage is the screen's width (390 × 390 on a 390 × 844

phone, centred vertically), so the bar is about 338 px wide; the backdrop and grain run on above and below, and the

top of the beam rises above the stage into the backdrop. On a wide desktop the stage is the window's height, centred.

No scrolling at any size. Taps work like clicks (a tap also counts as a hover for the moment the finger is down).



\## Motion

\### What moves, and what drives it

The state (`spotlight.ts`) is stepped once per animation frame with `T` = the frame timestamp in seconds

(`now / 1000`, straight from `requestAnimationFrame`); the demo loop counts from the first frame. The frame step is

the time since the last frame, capped at 0.04 s (1/60 s on the first frame). Springs are stepped with semi-implicit

Euler (velocity first, then position), once per frame, so they are frame-rate dependent: that's intended.

| Behaviour | Trigger | What happens |

|---|---|---|

| Demo | from the start, and whenever nobody has hovered, clicked or pressed a key for 4 s | loop phase `t = (T − start) % 10.6`. The cursor rests at scene (760, 700) until 0.6 s, then glides to a tab (62% along it, y 548) and clicks it: Projects 0.6 → click 1.3, Team 2.6 → 3.2, Library 4.6 → 5.1, Settings 6.5 → 7.0, Overview 8.6 → 9.1. It eases at rate 5.5/s (`cx += (target − cx) × min(1, dt × 5.5)`), so it glides past other tabs on the way (they show the hover pill too). A click fires once within 0.2 s of its time and the cursor shows pressed for 0.16 s; clicks re-arm in the loop's first 0.05 s. While the demo plays, the hovered tab is the one under its fingertip (scene y between 512 and 570) |

| Hand-back | 4 s after the last hover, click or key | the demo resumes at its own phase (it may glide or click at once). Only entering a tab counts as a hover: a pointer resting on a tab for 4 s is taken over by the demo too (its cursor and hover replace yours), and moving the pointer off a tab doesn't count as input. Keep this behaviour |

| Hover | the pointer enters a tab (`pointerenter`) | that tab is hovered (and the demo holds off); leaving it (`pointerleave`) un-hovers. The hover pill shows only on a hovered tab that isn't active |

| Select | click (or Enter / Space) on a tab; ←/→ (wrapping), Home, End in the tab list | the active tab changes (and focus follows the arrow keys); the pill's leading edge is the side it moves towards |

| Active pill | the active tab | two springs, left and right edge. Stiffness eases (rate 6/s) towards 230 for the leading edge and 150 for the trailing one (both start at 300), damping stays critical (`c = 2√k`, set every frame before the step). Overview → Projects: the pill is within 2 px by about 0.5 s, narrowing a little in motion (137 → 126 px) and settling at 130 |

| Hover pill | the hovered tab | springs k 420 / c 36 per edge (only stepped while a non-active tab is hovered, so it slides from where it last was), opacity spring k 200 / c 26 towards 1 or 0 |

| Beam focus | the pill's edge speed | `speed = |vL| + |vR|` (design px/s). Above 35 the focus springs (k 90, c 17) to 0.12, else to 1; clamped to 0 … 1.25. Overview → Projects: down to about 0.15 at 0.47 s after the click, back over 0.75 at 0.72 s (the bloom), 0.95 by 0.9 s |

| Bloom | the focus rises past 0.75 | a pulse of 1 that decays to 12% per second (`pulse × 0.12^dt`); it can fire again once the focus has dropped below 0.4 |

| Beam position | the pill's centre | follows at rate 9/s; its lean eases at 6/s towards −0.05° per px of lag, clamped to ±10° (about −1.4° at most on a one-tab move). The canvas element is not skewed: its centre `BM` and its lean are passed to `drawBeam`, which draws the cone leaning over the fixed grid |

| Beam opacity | focus `f` (clamped 0 … 1) | the controller still writes 0.45 + 0.55 f to the canvas, but the CSS pins it at 1 (`!important`); the dimming is not used. The thread reads through its ink colour and narrow width instead |

| Rim light | focus, pulse | width = pill width × (0.3 + 0.6 f), opacity 0.35 + 0.65 f, centred on the beam |

| Floor light | focus, pulse | 1.2 × the pill's width, coral `rgba(255,120,90, a)`, alpha 0.12 + 0.14 f + 0.2 pulse (3 decimals) |

| Caustic | focus, pulse | `radial-gradient(60% 90% at 50% 0%, rgba(255,122,85, 0.1 f + 0.18 pulse), transparent 70%)`: a coral flash in the ink pill |

| Tab light | each frame | `lit` eases at 9/s to 1 on the active tab, 0 elsewhere. A tab is covered by `clamp(1 − |its centre − pill centre| / (0.7 × its width))`. A label turns white only once the ink pill really covers the tab (the bar is white): `over` = the share of the tab's width under the pill, `gate = clamp((over − 0.55) / 0.4)`. Label: `v = max(max(0.6 × cover, lit) × gate, 0.35 if hovered and not active)` mixes `119,119,124` → `255,255,255`; when the hover term wins it mixes `119,119,124` → `17,17,17` (ink) instead. Icon: above lit 0.02 it mixes `119,119,124` → `255,122,85` by `lit × gate` (else it takes the label's colour). The icon's drop-shadow is written but the CSS switches it off (`filter: none !important`): no glows |



\### The beam, frame by frame (`beam.ts`)

The canvas is cleared and redrawn every frame from `T`, the pill's width `w`, the focus `f` (clamped to 0 … 1), the

pulse, the beam's centre on the stage `bm` and its lean `tilt` (deg). The context is scaled by 3 first (`BEAM\_RES`).

The cone's top width is `4 + 6f` and its foot width `lerp(14, 0.95 w, f)`, so at `f` = 1 it spans 95% of the pill

and at low `f` it's a 14-px sliver; it leans by `tan(tilt)` per px of height from the bar upward.

\*\*The grid.\*\* Dots sit on a 20-px grid fixed to the stage (columns at stage x = 540 + k × 20, so they stay put while

the canvas travels), in rows every 20 px up from y 378 of the canvas (14 px above the bar's top edge). A grid point

is \*lit\* by how far inside the cone it is: `clamp((half-width − |dx| ) / 9)`, where the half-width is the cone's

half-width at that height (plus half a pitch), widened or narrowed by the rays: nine \*\*rays\*\* spread across 36% of

the foot, each with a random strength, phase and breathing speed (`0.55 + 0.45 sin(T s + p)`), weight the cone's edge

by their closeness to the point (`1 / (1 + distance / 14)`), mixing the width factor between 1 and `0.82 + 0.36 ×

breath` by `f`.

\*\*Lit dots\*\* (lit ≥ 0.45) are filled circles whose radius grows from 1.9 at the top to 6.1 at the foot

(`lerp(1.9, 6.1, (y/400)^1.5)`), scaled 0.72 → 1 by how lit they are and swollen 12% by the pulse. Their colour is ink

`17,17,17` while the beam is thin and coral once it is focused: `hot = smoothstep((f − 0.5) / 0.3)`; the coral runs

from `248,120,84` at the top to `232,70,34` at the foot by height, and goes to `255,122,85` on the arrival pulse.

Their alpha is `lerp(0.25, 1, rise) × side`, where `rise = smoothstep((y/400 − 0.08) / 0.4)` fades the top and

`side = smoothstep((180 − 8 − |x − 180|) / 60)` fades the field towards the canvas's sides.

\*\*Unlit points\*\* are small grey dots, radius 1.5, `rgba(200,200,206, rise × side)`. At the cone's edge (lit between

0.02 and 0.45, where the row's dot is bigger than 3.2 px) a \*\*ghost ring\*\* surrounds the point: radius equal to the

lit dot's, 1.2 px wide, dashed 2 / 2.4, colour `rgba(17,17,17, 0.34 × smoothstep(lit / 0.45 + 0.35) × rise × side ×

hot)`.

\*\*Dust\*\*: 46 specks rise through the cone (`y = (y0 − T v) mod 1`), drifting ±3 px sideways and following the lean,

brighter towards the foot, twinkling at `sin(2T + p)` and scaled by `f`; they take the ink-to-coral colour (ink →

`232,70,34` by `hot`). The rays' widths, strengths, phases and speeds and the dust's positions, sizes, speeds and

phases are random, picked once per page load with `Math.random()` in the order the code gives (dust first, then

rays). Several alpha strings are written at full precision and some with `toFixed(3)`: keep each as given.



\### `src/lib/math.ts` (copy exactly)

```ts

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const lerp = (a: number, b: number, u: number) => a + (b - a) \* u;

```



\### `src/lib/geometry.ts` (copy exactly)

```ts

// The scene's measurements in design px (the 1080 × 1080 stage, before the scene's 1.45× scale). The CSS side of

// these is in tokens.css; these are the ones the frame loop needs.



/\*\* The stage's centre, on both axes. The bar is centred on it. \*/

export const CENTER = 540;



/\*\* Where the first tab starts inside the bar, the gap after each tab, and what the bar adds after the last tab's gap

&#x20;\*  (so the bar ends 6 px after the last tab, as it starts 6 px before the first). \*/

export const TAB\_START = 6;

export const TAB\_GAP = 2;

export const BAR\_END = 4;



/\*\* The beam's canvas: its bitmap size (also its size in design px). \*/

export const BEAM\_W = 360;

export const BEAM\_H = 400;



/\*\* The demo cursor: where it rests, the height it points at on the bar, how far along a tab it points (0–1), and

&#x20;\*  the band (top and bottom, in stage y) in which it counts as over the bar. \*/

export const CURSOR\_REST\_X = 760;

export const CURSOR\_REST\_Y = 700;

export const CURSOR\_ON\_BAR\_Y = 548;

export const CURSOR\_ON\_TAB = 0.62;

export const CURSOR\_HIT\_TOP = 512;

export const CURSOR\_HIT\_BOTTOM = 570;

/\*\* The fingertip inside the 22 × 24 cursor drawing. \*/

export const CURSOR\_TIP\_X = 8;

export const CURSOR\_TIP\_Y = 4;

```



\### `src/lib/motion.ts` (copy exactly)

```ts

// Every motion number. Times in seconds, springs as stiffness k and damping c (per unit mass), stepped once per

// animation frame with semi-implicit Euler.



/\*\* The first frame's step, and the longest step a slow frame may take. \*/

export const DT\_FIRST = 1 / 60;

export const DT\_MAX = 0.04;



/\*\* The demo: \[time in the loop, tab, click]. The cursor glides to a tab, then clicks it. \*/

export const DEMO: readonly (readonly \[number, number, 0 | 1])\[] = \[

&#x20; \[0.6, 1, 0],

&#x20; \[1.3, 1, 1],

&#x20; \[2.6, 3, 0],

&#x20; \[3.2, 3, 1],

&#x20; \[4.6, 2, 0],

&#x20; \[5.1, 2, 1],

&#x20; \[6.5, 4, 0],

&#x20; \[7.0, 4, 1],

&#x20; \[8.6, 0, 0],

&#x20; \[9.1, 0, 1],

];

export const LOOP = 10.6;

/\*\* The loop's clicks re-arm in its first 0.05 s; a click fires within 0.2 s of its time; the press shows 0.16 s. \*/

export const LOOP\_REARM = 0.05;

export const CLICK\_WINDOW = 0.2;

export const PRESS = 0.16;

export const CURSOR\_PRESSED = 0.9;

/\*\* The cursor eases towards its target at this rate (per s). \*/

export const CURSOR\_RATE = 5.5;

/\*\* A hover, click or key press holds the demo off this long. \*/

export const HAND\_BACK = 4;



/\*\* The active pill: one spring per edge. The edge in front (the one the pill is moving towards) is stiffer, so it

&#x20;\*  runs ahead and the pill stretches, then the trailing edge catches up. Both start at stiffness PILL\_K0 and ease

&#x20;\*  to their values at PILL\_K\_RATE, and stay critically damped (c = 2√k × PILL\_DAMPING) all the way. \*/

export const PILL\_K0 = 300;

export const PILL\_K\_LEAD = 230;

export const PILL\_K\_TRAIL = 150;

export const PILL\_K\_RATE = 6;

export const PILL\_DAMPING = 1.0;



/\*\* The hover pill's edges, and its fade in and out. \*/

export const HOVER\_K = 420;

export const HOVER\_C = 36;

export const FADE\_K = 200;

export const FADE\_C = 26;



/\*\* The beam's focus (1 = an open cone, lower = a thin thread): when the pill's edges move faster than SPEED\_THIN

&#x20;\*  together (design px/s), it springs to FOCUS\_THIN, otherwise back to 1, and may overshoot to FOCUS\_MAX. \*/

export const SPEED\_THIN = 35;

export const FOCUS\_THIN = 0.12;

export const FOCUS\_K = 90;

export const FOCUS\_C = 17;

export const FOCUS\_MAX = 1.25;

/\*\* On the way back up past BLOOM the beam blooms (a pulse of light that decays to PULSE\_DECAY per second); it can

&#x20;\*  bloom again once it has dropped under REARM. \*/

export const BLOOM = 0.75;

export const REARM = 0.4;

export const PULSE\_DECAY = 0.12;



/\*\* The beam follows the pill's centre at this rate, and leans into its own lag (deg per design px, up to TILT\_MAX). \*/

export const FOLLOW\_RATE = 9;

export const TILT\_RATE = 6;

export const TILT = -0.05;

export const TILT\_MAX = 10;



/\*\* What the focus does to the beam's opacity, the rim light's width (× the pill's width) and its opacity. \*/

export const BEAM\_OPACITY: readonly \[number, number] = \[0.45, 1];

export const RIM\_WIDTH: readonly \[number, number] = \[0.3, 0.9];

export const RIM\_OPACITY = 0.35;

export const RIM\_OPACITY\_GAIN = 0.65;

/\*\* The pool of light on the floor: × the pill's width, and its alpha from the focus and the pulse. \*/

export const FLOOR\_LEFT = 0.6;

export const FLOOR\_WIDTH = 1.2;

export const FLOOR\_ALPHA = 0.12;

export const FLOOR\_FOCUS = 0.14;

export const FLOOR\_PULSE = 0.2;

/\*\* The light inside the active pill, from its top edge. \*/

export const CAUSTIC\_FOCUS = 0.1;

export const CAUSTIC\_PULSE = 0.18;



/\*\* Tabs light up as the pill passes over them and stay lit while active (rate per s). A tab is covered when the

&#x20;\*  pill's centre is within COVER\_SPAN of its width from its own centre; covering lights it to COVER at most, a hover

&#x20;\*  to HOVER\_LIT. The icon takes its own colour above ICON\_ON and glows above GLOW\_ON (GLOW px, GLOW\_ALPHA). \*/

export const LIT\_RATE = 9;

export const COVER\_SPAN = 0.7;

export const COVER = 0.6;

export const HOVER\_LIT = 0.35;

export const ICON\_ON = 0.02;

export const GLOW\_ON = 0.05;

export const GLOW = 7;

export const GLOW\_ALPHA = 0.55;

```



\### `src/lib/palette.ts` (copy exactly)

```ts

// The colours written every frame (the static ones are in tokens.css), as RGB channels.



export type RGB = readonly \[number, number, number];



/\*\* A tab's label from grey to white on the ink pill, to ink under the pointer, and its icon to the soft accent once

&#x20;\*  the tab is active. \*/

export const TAB\_DIM: RGB = \[119, 119, 124];

export const TAB\_LIT: RGB = \[255, 255, 255];

export const TAB\_HOVER: RGB = \[17, 17, 17];

export const ICON\_LIT: RGB = \[255, 122, 85];

/\*\* The icon's glow (switched off in CSS: this look has no glows). \*/

export const ICON\_GLOW = "255,122,85";

/\*\* The coral glow on the floor, and the accent flash in the ink pill. \*/

export const FLOOR = "255,120,90";

export const CAUSTIC = "255,122,85";



/\*\* The beam's dots: ink while the pill travels, the accent by row once it rests, a brighter accent on arrival; the

&#x20;\*  unlit grid dot and the dashed ghost ring. \*/

export const DOT\_INK: RGB = \[17, 17, 17];

export const DOT\_HOT\_TOP: RGB = \[248, 120, 84];

export const DOT\_HOT\_FOOT: RGB = \[232, 70, 34];

export const DOT\_FLASH: RGB = \[255, 122, 85];

export const DOT\_UNLIT = "200,200,206";

export const DOT\_GHOST = "17,17,17";

```



\### `src/lib/tabs.ts` (copy exactly)

```ts

// The tabs, left to right. Icons are Lucide's (ISC), drawn in components/icons.tsx.



export type IconName = "layout-grid" | "folder-open" | "library" | "users" | "settings-2";



export const TABS: readonly { icon: IconName; label: string }\[] = \[

&#x20; { icon: "layout-grid", label: "Overview" },

&#x20; { icon: "folder-open", label: "Projects" },

&#x20; { icon: "library", label: "Library" },

&#x20; { icon: "users", label: "Team" },

&#x20; { icon: "settings-2", label: "Settings" },

];

```



\### `src/lib/beam.ts` (copy exactly)

```ts

import { BEAM\_H, BEAM\_W, CENTER } from "./geometry";

import { clamp, lerp } from "./math";

import { DOT\_FLASH, DOT\_GHOST, DOT\_HOT\_FOOT, DOT\_HOT\_TOP, DOT\_INK, DOT\_UNLIT, type RGB } from "./palette";



// The beam, drawn on a 360 × 400 canvas every frame as dots on a grid that is fixed to the stage: the cone switches

// dots on (small at the top, full size at the bar), nine rays breathe at its edges, a dashed ghost ring waits above

// each lit column and 46 motes of dust drift up through it. `focus` 1 is the open cone that sits over a resting pill;

// as it drops towards 0 the cone narrows to the thread (what stays while the pill travels). `pulse` is the flash

// on arrival. The rays and the dust are random, picked once per page load.



interface Mote {

&#x20; x: number;

&#x20; y: number;

&#x20; s: number;

&#x20; v: number;

&#x20; p: number;

}



interface Ray {

&#x20; o: number;

&#x20; w: number;

&#x20; a: number;

&#x20; p: number;

&#x20; s: number;

}



/\*\* Dust: position across and up the cone (0–1), radius (px), rise speed (cone heights per s) and phase. \*/

const DUST: Mote\[] = Array.from({ length: 46 }, () => ({

&#x20; x: Math.random(),

&#x20; y: Math.random(),

&#x20; s: 0.4 + Math.random() \* 1.3,

&#x20; v: 0.03 + Math.random() \* 0.08,

&#x20; p: Math.random() \* 6,

}));



/\*\* Rays: offset across the cone (−1 to 1), width (× the cone's foot), strength, phase and breathing speed. \*/

const RAYS: Ray\[] = Array.from({ length: 9 }, (\_, i) => ({

&#x20; o: (i - 4) / 4,

&#x20; w: 0.08 + Math.random() \* 0.12,

&#x20; a: 0.25 + Math.random() \* 0.5,

&#x20; p: Math.random() \* 6,

&#x20; s: 0.6 + Math.random() \* 0.8,

}));



/\*\* The canvas's bitmap is this many times its design size, so the dots stay round and sharp. \*/

export const BEAM\_RES = 3;



/\*\* The dot grid (design px): pitch, the lowest row's height in the canvas (14 px above the bar's top edge), the lit

&#x20;\*  dot's radius at the top and at the foot, the unlit dot, and the ghost ring. \*/

const PITCH = 20;

const ROW\_FOOT = 378;

const R\_TOP = 1.9;

const R\_FOOT = 6.1;

const R\_UNLIT = 1.5;

const RING\_WIDTH = 1.2;

const RING\_DASH = \[2, 2.4];

const RING\_ALPHA = 0.34;

/\*\* A grid point is switched on from this much cover; under it, at the edge, it shows as a ghost ring (when the

&#x20;\*  row's dot is at least RING\_MIN px). \*/

const EDGE = 0.45;

const RING\_MIN = 3.2;



const rgb = (a: RGB, b: RGB, u: number) =>

&#x20; `${Math.round(lerp(a\[0], b\[0], u))},${Math.round(lerp(a\[1], b\[1], u))},${Math.round(lerp(a\[2], b\[2], u))}`;

const smooth = (u: number) => {

&#x20; const v = clamp(u);

&#x20; return v \* v \* (3 - 2 \* v);

};



/\*\*

&#x20;\* Draws one frame of the beam.

&#x20;\* @param T the clock in seconds (the rays and dust move with it)

&#x20;\* @param w the active pill's width (design px): the open cone's foot is 95% of it

&#x20;\* @param focus the beam's focus (clamped to 0–1 here)

&#x20;\* @param pulse the arrival flash, 1 → 0

&#x20;\* @param bm the beam's centre on the stage (design px): the grid stays put while the canvas travels

&#x20;\* @param tilt the beam's lean (deg), drawn as a leaning cone rather than a skewed canvas

&#x20;\*/

export function drawBeam(

&#x20; g: CanvasRenderingContext2D,

&#x20; T: number,

&#x20; w: number,

&#x20; focus: number,

&#x20; pulse: number,

&#x20; bm: number,

&#x20; tilt: number,

) {

&#x20; const W = BEAM\_W,

&#x20;   H = BEAM\_H;

&#x20; g.setTransform(BEAM\_RES, 0, 0, BEAM\_RES, 0, 0);

&#x20; g.clearRect(0, 0, W, H);

&#x20; const f = clamp(focus);

&#x20; const top = 4 + 6 \* f,

&#x20;   bot = lerp(14, w \* 0.95, f);

&#x20; const lean = Math.tan((tilt \* Math.PI) / 180);

&#x20; // each ray breathes at its own pace: it widens or narrows the cone where it stands

&#x20; const rays = RAYS.map((r) => ({ cx: r.o \* bot \* 0.36, br: 0.55 + 0.45 \* Math.sin(T \* r.s + r.p), a: r.a }));

&#x20; /\*\* How lit the grid point (x, y) is, 0–1: inside the leaning cone, a little wider where a ray is bright. \*/

&#x20; const lit = (x: number, y: number) => {

&#x20;   if (y > ROW\_FOOT + 1) return 0;

&#x20;   const yy = y / H;

&#x20;   const dx = x - (W / 2 + (y - H) \* lean);

&#x20;   let breath = 0,

&#x20;     sum = 0;

&#x20;   rays.forEach((r) => {

&#x20;     const k = 1 / (1 + Math.abs(dx - r.cx \* yy) / 14);

&#x20;     breath += k \* r.a \* r.br;

&#x20;     sum += k \* r.a;

&#x20;   });

&#x20;   const half = (lerp(top, bot, yy) / 2) \* lerp(1, 0.82 + 0.36 \* (breath / sum), f) + PITCH / 2;

&#x20;   return clamp((half - Math.abs(dx)) / (PITCH \* 0.45));

&#x20; };

&#x20; // ink while the pill travels, the accent once it rests, a brighter accent on arrival

&#x20; const hot = smooth((f - 0.5) / 0.3);

&#x20; const first = Math.ceil((bm - W / 2 - CENTER) / PITCH);

&#x20; for (let k = first; ; k++) {

&#x20;   const x = CENTER + k \* PITCH - bm + W / 2;

&#x20;   if (x > W) break;

&#x20;   // the field shows around the beam and fades towards the canvas's sides and top

&#x20;   const side = smooth((W / 2 - 8 - Math.abs(x - W / 2)) / 60);

&#x20;   for (let y = ROW\_FOOT; y > 0; y -= PITCH) {

&#x20;     const yy = y / H;

&#x20;     const rise = smooth((yy - 0.08) / 0.4);

&#x20;     const on = lit(x, y);

&#x20;     const size = lerp(R\_TOP, R\_FOOT, Math.pow(yy, 1.5));

&#x20;     if (on >= EDGE) {

&#x20;       const r = size \* lerp(0.72, 1, (on - EDGE) / (1 - EDGE)) \* (1 + 0.12 \* pulse);

&#x20;       const accent: RGB = \[

&#x20;         lerp(lerp(DOT\_HOT\_TOP\[0], DOT\_HOT\_FOOT\[0], yy), DOT\_FLASH\[0], clamp(pulse)),

&#x20;         lerp(lerp(DOT\_HOT\_TOP\[1], DOT\_HOT\_FOOT\[1], yy), DOT\_FLASH\[1], clamp(pulse)),

&#x20;         lerp(lerp(DOT\_HOT\_TOP\[2], DOT\_HOT\_FOOT\[2], yy), DOT\_FLASH\[2], clamp(pulse)),

&#x20;       ];

&#x20;       g.fillStyle = `rgba(${rgb(DOT\_INK, accent, hot)},${(lerp(0.25, 1, rise) \* side).toFixed(3)})`;

&#x20;       g.beginPath();

&#x20;       g.arc(x, y, r, 0, Math.PI \* 2);

&#x20;       g.fill();

&#x20;       continue;

&#x20;     }

&#x20;     // unlit: a small grid dot; at the cone's edge, a dashed ghost ring around it

&#x20;     g.fillStyle = `rgba(${DOT\_UNLIT},${(rise \* side).toFixed(3)})`;

&#x20;     g.beginPath();

&#x20;     g.arc(x, y, R\_UNLIT, 0, Math.PI \* 2);

&#x20;     g.fill();

&#x20;     if (on > 0.02 \&\& size > RING\_MIN) {

&#x20;       g.strokeStyle = `rgba(${DOT\_GHOST},${(RING\_ALPHA \* smooth(on / EDGE + 0.35) \* rise \* side \* hot).toFixed(3)})`;

&#x20;       g.lineWidth = RING\_WIDTH;

&#x20;       g.setLineDash(RING\_DASH);

&#x20;       g.beginPath();

&#x20;       g.arc(x, y, size, 0, Math.PI \* 2);

&#x20;       g.stroke();

&#x20;       g.setLineDash(\[]);

&#x20;     }

&#x20;   }

&#x20; }

&#x20; // dust: small free dots rising through the cone

&#x20; DUST.forEach((d) => {

&#x20;   const yy = (((d.y - T \* d.v) % 1) + 1) % 1,

&#x20;     half = lerp(top, bot, yy) / 2,

&#x20;     xx = W / 2 + (yy \* H - H) \* lean + (d.x - 0.5) \* 2 \* half \* 0.9 + Math.sin(T + d.p) \* 3;

&#x20;   g.fillStyle = `rgba(${rgb(DOT\_INK, DOT\_HOT\_FOOT, hot)},${((0.12 + 0.45 \* yy) \* (0.5 + 0.5 \* Math.sin(T \* 2 + d.p)) \* f).toFixed(3)})`;

&#x20;   g.beginPath();

&#x20;   g.arc(xx, yy \* H, d.s, 0, Math.PI \* 2);

&#x20;   g.fill();

&#x20; });

}

```



\### `src/lib/spotlight.ts` (copy exactly)

The state and its step, every expression in the order given (the order matters: the pill moves first, then the

hover pill, then the focus from the pill's speed, then the beam follows the pill's new centre, then the tabs' light).

```ts

import {

&#x20; BAR\_END,

&#x20; CENTER,

&#x20; CURSOR\_HIT\_BOTTOM,

&#x20; CURSOR\_HIT\_TOP,

&#x20; CURSOR\_ON\_BAR\_Y,

&#x20; CURSOR\_ON\_TAB,

&#x20; CURSOR\_REST\_X,

&#x20; CURSOR\_REST\_Y,

&#x20; TAB\_GAP,

&#x20; TAB\_START,

} from "./geometry";

import { clamp } from "./math";

import {

&#x20; BLOOM,

&#x20; CLICK\_WINDOW,

&#x20; CURSOR\_RATE,

&#x20; DEMO,

&#x20; DT\_FIRST,

&#x20; DT\_MAX,

&#x20; FADE\_C,

&#x20; FADE\_K,

&#x20; FOCUS\_C,

&#x20; FOCUS\_K,

&#x20; FOCUS\_MAX,

&#x20; FOCUS\_THIN,

&#x20; FOLLOW\_RATE,

&#x20; HAND\_BACK,

&#x20; HOVER\_C,

&#x20; HOVER\_K,

&#x20; LIT\_RATE,

&#x20; LOOP,

&#x20; LOOP\_REARM,

&#x20; PILL\_DAMPING,

&#x20; PILL\_K0,

&#x20; PILL\_K\_LEAD,

&#x20; PILL\_K\_RATE,

&#x20; PILL\_K\_TRAIL,

&#x20; PRESS,

&#x20; PULSE\_DECAY,

&#x20; REARM,

&#x20; SPEED\_THIN,

&#x20; TILT,

&#x20; TILT\_RATE,

} from "./motion";



// The tab bar's state, stepped once per animation frame. Positions are design px: tab and pill x along the bar,

// the beam and the cursor in stage x. The controller measures the tabs, feeds in clicks and hovers, and writes the

// result to the DOM.



export interface Spring {

&#x20; x: number;

&#x20; v: number;

&#x20; k: number;

&#x20; c: number;

}



const spring = (k: number, c: number): Spring => ({ x: 0, v: 0, k, c });



/\*\* One semi-implicit Euler step towards `target`. \*/

function pull(s: Spring, target: number, dt: number) {

&#x20; s.v += (s.k \* (target - s.x) - s.c \* s.v) \* dt;

&#x20; s.x += s.v \* dt;

}



export interface Spotlight {

&#x20; /\*\* Each tab's left edge and width along the bar, and the bar's width (set by `layout`). \*/

&#x20; X: number\[];

&#x20; Wd: number\[];

&#x20; BW: number;

&#x20; /\*\* The active pill's two edges, the hover pill's two edges and its opacity. \*/

&#x20; L: Spring;

&#x20; R: Spring;

&#x20; HL: Spring;

&#x20; HR: Spring;

&#x20; HO: Spring;

&#x20; /\*\* The beam's focus (x, v), its x on the stage, its tilt (deg), and the arrival pulse. \*/

&#x20; FO: { x: number; v: number };

&#x20; BM: number;

&#x20; SK: number;

&#x20; bloomed: boolean;

&#x20; pulse: number;

&#x20; /\*\* Active tab, hovered tab (−1 for none), which way the pill last set off (1 right, −1 left, 0 not yet), and how

&#x20;  \*  lit each tab is. \*/

&#x20; act: number;

&#x20; hov: number;

&#x20; dirK: number;

&#x20; lit: number\[];

&#x20; /\*\* Input: whether someone is using it, and when they last did (s, performance.now() clock). \*/

&#x20; user: boolean;

&#x20; lastUser: number;

&#x20; /\*\* The clock: the first frame's time and the last frame's (s); the time the beam is drawn at. \*/

&#x20; start: number | null;

&#x20; last: number | null;

&#x20; beamT: number;

&#x20; /\*\* The demo: the last click it fired, its cursor (stage x, y), whether the cursor shows and is pressed. \*/

&#x20; demoK: number;

&#x20; cx: number;

&#x20; cy: number;

&#x20; demo: boolean;

&#x20; down: boolean;

}



export function createSpotlight(): Spotlight {

&#x20; return {

&#x20;   X: \[],

&#x20;   Wd: \[],

&#x20;   BW: 0,

&#x20;   // the pill's damping is set from its stiffness every frame

&#x20;   L: spring(PILL\_K0, 0),

&#x20;   R: spring(PILL\_K0, 0),

&#x20;   HL: spring(HOVER\_K, HOVER\_C),

&#x20;   HR: spring(HOVER\_K, HOVER\_C),

&#x20;   HO: spring(FADE\_K, FADE\_C),

&#x20;   FO: { x: 1, v: 0 },

&#x20;   BM: 0,

&#x20;   SK: 0,

&#x20;   bloomed: true,

&#x20;   pulse: 0,

&#x20;   act: 0,

&#x20;   hov: -1,

&#x20;   dirK: 0,

&#x20;   lit: \[],

&#x20;   user: false,

&#x20;   lastUser: -9,

&#x20;   start: null,

&#x20;   last: null,

&#x20;   beamT: 0,

&#x20;   demoK: -1,

&#x20;   cx: CURSOR\_REST\_X,

&#x20;   cy: CURSOR\_REST\_Y,

&#x20;   demo: true,

&#x20;   down: false,

&#x20; };

}



/\*\* Lays the tabs out from their widths (design px), left to right with a 2-px gap. \*/

export function layout(s: Spotlight, widths: number\[]) {

&#x20; let x = TAB\_START;

&#x20; s.X = \[];

&#x20; s.Wd = \[];

&#x20; widths.forEach((w) => {

&#x20;   s.X.push(x);

&#x20;   s.Wd.push(w);

&#x20;   x += w + TAB\_GAP;

&#x20; });

&#x20; s.BW = x + BAR\_END;

&#x20; s.lit = widths.map((\_, i) => (i === s.act ? 1 : 0));

}



/\*\* The bar's left edge on the stage. \*/

export const barLeft = (s: Spotlight) => CENTER - s.BW / 2;



export function select(s: Spotlight, i: number) {

&#x20; if (i === s.act) return;

&#x20; s.dirK = i > s.act ? 1 : -1;

&#x20; s.act = i;

}



/\*\* Someone hovered, clicked or pressed a key: the demo holds off for HAND\_BACK seconds. \*/

export function touch(s: Spotlight, now: number) {

&#x20; s.user = true;

&#x20; s.lastUser = now / 1000;

}



/\*\* One frame at time `now` (ms, the animation frame's timestamp). \*/

export function step(s: Spotlight, now: number, reduced: boolean) {

&#x20; const T = now / 1000;

&#x20; if (s.start === null) {

&#x20;   s.start = T;

&#x20;   s.beamT = T;

&#x20;   s.L.x = s.X\[0];

&#x20;   s.R.x = s.X\[0] + s.Wd\[0];

&#x20;   s.BM = barLeft(s) + s.X\[0] + s.Wd\[0] / 2;

&#x20;   s.HL.x = s.L.x;

&#x20;   s.HR.x = s.R.x;

&#x20; }

&#x20; const dt = s.last === null ? DT\_FIRST : Math.min(DT\_MAX, T - s.last);

&#x20; s.last = T;

&#x20; // with reduced motion the rays and the dust hold still

&#x20; if (!reduced) s.beamT = T;



&#x20; // the demo: when nobody has touched it for HAND\_BACK seconds, its cursor glides to each tab and clicks it

&#x20; let tx = s.cx,

&#x20;   ty = s.cy;

&#x20; s.down = false;

&#x20; s.demo = !reduced \&\& (!s.user || T - s.lastUser > HAND\_BACK);

&#x20; if (s.demo) {

&#x20;   s.user = false;

&#x20;   const t = (T - s.start) % LOOP;

&#x20;   let target: number | null = null;

&#x20;   for (let k = 0; k < DEMO.length; k++) {

&#x20;     const \[tt, i, c] = DEMO\[k];

&#x20;     if (t >= tt) {

&#x20;       target = i;

&#x20;       if (c \&\& s.demoK !== k \&\& t < tt + CLICK\_WINDOW) {

&#x20;         s.demoK = k;

&#x20;         select(s, i);

&#x20;       }

&#x20;     }

&#x20;   }

&#x20;   if (t < LOOP\_REARM) s.demoK = -1;

&#x20;   if (target !== null) {

&#x20;     tx = barLeft(s) + s.X\[target] + s.Wd\[target] \* CURSOR\_ON\_TAB;

&#x20;     ty = CURSOR\_ON\_BAR\_Y;

&#x20;   } else {

&#x20;     tx = CURSOR\_REST\_X;

&#x20;     ty = CURSOR\_REST\_Y;

&#x20;   }

&#x20;   s.down = DEMO.some((d) => d\[2] \&\& t >= d\[0] \&\& t < d\[0] + PRESS);

&#x20;   s.cx += (tx - s.cx) \* Math.min(1, dt \* CURSOR\_RATE);

&#x20;   s.cy += (ty - s.cy) \* Math.min(1, dt \* CURSOR\_RATE);

&#x20;   const bx = s.cx - barLeft(s);

&#x20;   s.hov = -1;

&#x20;   if (s.cy > CURSOR\_HIT\_TOP \&\& s.cy < CURSOR\_HIT\_BOTTOM)

&#x20;     s.X.forEach((x, i) => {

&#x20;       if (bx >= x \&\& bx <= x + s.Wd\[i]) s.hov = i;

&#x20;     });

&#x20; }



&#x20; // the active pill: the edge in front is stiffer, so it runs ahead and the pill stretches

&#x20; const { L, R, HL, HR, HO, FO } = s;

&#x20; const lead = s.dirK > 0 ? "R" : "L";

&#x20; const kL = lead === "L" ? PILL\_K\_LEAD : PILL\_K\_TRAIL,

&#x20;   kR = lead === "R" ? PILL\_K\_LEAD : PILL\_K\_TRAIL;

&#x20; L.k += (kL - L.k) \* Math.min(1, dt \* PILL\_K\_RATE);

&#x20; R.k += (kR - R.k) \* Math.min(1, dt \* PILL\_K\_RATE);

&#x20; L.c = 2 \* Math.sqrt(L.k) \* PILL\_DAMPING;

&#x20; R.c = 2 \* Math.sqrt(R.k) \* PILL\_DAMPING;

&#x20; pull(L, s.X\[s.act], dt);

&#x20; pull(R, s.X\[s.act] + s.Wd\[s.act], dt);

&#x20; if (reduced) {

&#x20;   snap(L, s.X\[s.act]);

&#x20;   snap(R, s.X\[s.act] + s.Wd\[s.act]);

&#x20; }



&#x20; // the hover pill: only on a tab that isn't active; it follows softly and fades in and out

&#x20; const hv = s.hov >= 0 \&\& s.hov !== s.act;

&#x20; if (hv) {

&#x20;   pull(HL, s.X\[s.hov], dt);

&#x20;   pull(HR, s.X\[s.hov] + s.Wd\[s.hov], dt);

&#x20;   if (reduced) {

&#x20;     snap(HL, s.X\[s.hov]);

&#x20;     snap(HR, s.X\[s.hov] + s.Wd\[s.hov]);

&#x20;   }

&#x20; }

&#x20; pull(HO, hv ? 1 : 0, dt);



&#x20; // the beam focuses into a thread while the pill moves fast, and blooms with a pulse when it opens up again

&#x20; const speed = Math.abs(L.v) + Math.abs(R.v);

&#x20; const fT = speed > SPEED\_THIN ? FOCUS\_THIN : 1;

&#x20; FO.v += (FOCUS\_K \* (fT - FO.x) - FOCUS\_C \* FO.v) \* dt;

&#x20; FO.x += FO.v \* dt;

&#x20; const fo = clamp(FO.x, 0, FOCUS\_MAX);

&#x20; if (fo > BLOOM \&\& !s.bloomed) {

&#x20;   s.bloomed = true;

&#x20;   s.pulse = 1;

&#x20; }

&#x20; if (fo < REARM) s.bloomed = false;

&#x20; s.pulse \*= Math.pow(PULSE\_DECAY, dt);



&#x20; // it follows the pill's centre with its own lag, leaning into the lag

&#x20; const w = R.x - L.x;

&#x20; const midT = barLeft(s) + L.x + w / 2;

&#x20; s.BM += (midT - s.BM) \* Math.min(1, dt \* FOLLOW\_RATE);

&#x20; s.SK += ((midT - s.BM) \* TILT - s.SK) \* Math.min(1, dt \* TILT\_RATE);

&#x20; if (reduced) {

&#x20;   s.BM = midT;

&#x20;   s.SK = 0;

&#x20; }



&#x20; // tabs light up while active, and fade back when the pill leaves

&#x20; s.lit.forEach((l, i) => {

&#x20;   s.lit\[i] = l + ((i === s.act ? 1 : 0) - l) \* Math.min(1, dt \* LIT\_RATE);

&#x20; });

&#x20; return { w, fo };

}



function snap(s: Spring, x: number) {

&#x20; s.x = x;

&#x20; s.v = 0;

}

```



\### `src/lib/controller.ts` (copy exactly)

```ts

import { drawBeam } from "./beam";

import { BEAM\_W, CURSOR\_TIP\_X, CURSOR\_TIP\_Y } from "./geometry";

import { clamp, lerp } from "./math";

import {

&#x20; BEAM\_OPACITY,

&#x20; CAUSTIC\_FOCUS,

&#x20; CAUSTIC\_PULSE,

&#x20; COVER,

&#x20; COVER\_SPAN,

&#x20; CURSOR\_PRESSED,

&#x20; FLOOR\_ALPHA,

&#x20; FLOOR\_FOCUS,

&#x20; FLOOR\_LEFT,

&#x20; FLOOR\_PULSE,

&#x20; FLOOR\_WIDTH,

&#x20; GLOW,

&#x20; GLOW\_ALPHA,

&#x20; GLOW\_ON,

&#x20; HOVER\_LIT,

&#x20; ICON\_ON,

&#x20; RIM\_OPACITY,

&#x20; RIM\_OPACITY\_GAIN,

&#x20; RIM\_WIDTH,

&#x20; TILT\_MAX,

} from "./motion";

import { CAUSTIC, FLOOR, ICON\_GLOW, ICON\_LIT, TAB\_DIM, TAB\_HOVER, TAB\_LIT, type RGB } from "./palette";

import { barLeft, createSpotlight, layout, select, step, touch } from "./spotlight";



// Runs the tab bar on the rendered scene: waits for the font, measures the tabs, steps the state every animation

// frame and writes the frame to the DOM. Positions and sizes go out as unitless custom properties in design px (the

// CSS multiplies them by --u); opacity, colours, the beam's tilt and the canvas are written directly. Every write is

// skipped when the value hasn't changed. Returns a cleanup.



const REDUCED = "(prefers-reduced-motion: reduce)";

/\*\* The face the tabs are set in; the bar is measured once it has loaded (or after FONT\_WAIT ms without it). \*/

const FONT = '500 15.5px "Host Grotesk"';

const FONT\_WAIT = 3000;



function part<T extends Element>(root: Element, name: string): T {

&#x20; const el = root.querySelector<T>(`\[data-part="${name}"]`);

&#x20; if (!el) throw new Error(`spotlight-tabs: missing \[data-part="${name}"]`);

&#x20; return el;

}



function parts<T extends Element>(root: Element, name: string): T\[] {

&#x20; return \[...root.querySelectorAll<T>(`\[data-part="${name}"]`)];

}



/\*\* A colour between two, channels rounded. \*/

const mix = (a: RGB, b: RGB, u: number) =>

&#x20; `rgb(${Math.round(lerp(a\[0], b\[0], u))},${Math.round(lerp(a\[1], b\[1], u))},${Math.round(lerp(a\[2], b\[2], u))})`;



export function mountSpotlightTabs(scene: HTMLElement): () => void {

&#x20; const beam = part<HTMLCanvasElement>(scene, "beam");

&#x20; const floor = part<HTMLElement>(scene, "floor");

&#x20; const bar = part<HTMLElement>(scene, "bar");

&#x20; const rimlight = part<HTMLElement>(scene, "rimlight");

&#x20; const hover = part<HTMLElement>(scene, "hover");

&#x20; const active = part<HTMLElement>(scene, "active");

&#x20; const caustic = part<HTMLElement>(scene, "caustic");

&#x20; const tablist = part<HTMLElement>(scene, "tablist");

&#x20; const tabs = parts<HTMLButtonElement>(scene, "tab");

&#x20; const icons = tabs.map((tab) => part<SVGSVGElement>(tab, "icon"));

&#x20; const probes = parts<HTMLElement>(scene, "probe");

&#x20; const cursor = part<SVGSVGElement>(scene, "cursor");

&#x20; const g = beam.getContext("2d");

&#x20; if (!g) return () => {};



&#x20; const query = window.matchMedia(REDUCED);

&#x20; const s = createSpotlight();

&#x20; let raf = 0;

&#x20; let disposed = false;



&#x20; const last = new WeakMap<Element, Map<string, string>>();

&#x20; /\*\* A style property or a custom property ('' removes it). \*/

&#x20; const css = (el: HTMLElement | SVGElement, prop: string, value: string | number) => {

&#x20;   const v = String(value);

&#x20;   let seen = last.get(el);

&#x20;   if (!seen) last.set(el, (seen = new Map()));

&#x20;   if (seen.get(prop) === v) return;

&#x20;   seen.set(prop, v);

&#x20;   if (v === "") el.style.removeProperty(prop);

&#x20;   else el.style.setProperty(prop, v);

&#x20; };

&#x20; const attr = (el: Element, name: string, value: string) => {

&#x20;   if (el.getAttribute(name) !== value) el.setAttribute(name, value);

&#x20; };



&#x20; // input: a hover or click on a tab, or any key, holds the demo off; arrow keys, Home and End move between tabs

&#x20; const enter = (i: number) => () => {

&#x20;   s.hov = i;

&#x20;   touch(s, performance.now());

&#x20; };

&#x20; const leave = () => {

&#x20;   s.hov = -1;

&#x20; };

&#x20; const click = (i: number) => () => {

&#x20;   select(s, i);

&#x20;   touch(s, performance.now());

&#x20; };

&#x20; const onKey = () => {

&#x20;   // the demo's hover goes with its cursor

&#x20;   if (s.demo) s.hov = -1;

&#x20;   touch(s, performance.now());

&#x20; };

&#x20; const onTabKey = (e: KeyboardEvent) => {

&#x20;   const n = tabs.length;

&#x20;   const from = tabs.indexOf(document.activeElement as HTMLButtonElement);

&#x20;   const at = from < 0 ? s.act : from;

&#x20;   const to =

&#x20;     e.key === "ArrowRight" ? (at + 1) % n

&#x20;     : e.key === "ArrowLeft" ? (at + n - 1) % n

&#x20;     : e.key === "Home" ? 0

&#x20;     : e.key === "End" ? n - 1

&#x20;     : -1;

&#x20;   if (to < 0 || e.altKey || e.ctrlKey || e.metaKey) return;

&#x20;   e.preventDefault();

&#x20;   select(s, to);

&#x20;   tabs\[to].focus();

&#x20; };

&#x20; const listeners = tabs.map((tab, i) => {

&#x20;   const on = { enter: enter(i), click: click(i) };

&#x20;   tab.addEventListener("pointerenter", on.enter);

&#x20;   tab.addEventListener("pointerleave", leave);

&#x20;   tab.addEventListener("click", on.click);

&#x20;   return on;

&#x20; });

&#x20; tablist.addEventListener("keydown", onTabKey);

&#x20; window.addEventListener("keydown", onKey);



&#x20; const frame = (now: number) => {

&#x20;   if (s.start === null) {

&#x20;     layout(

&#x20;       s,

&#x20;       probes.map((p) => p.offsetWidth),

&#x20;     );

&#x20;     css(bar, "--x", barLeft(s));

&#x20;     css(bar, "--w", s.BW);

&#x20;     tabs.forEach((tab, i) => {

&#x20;       css(tab, "--x", s.X\[i]);

&#x20;       css(tab, "--w", s.Wd\[i]);

&#x20;     });

&#x20;   }

&#x20;   const reduced = query.matches;

&#x20;   const { w, fo } = step(s, now, reduced);

&#x20;   const f = clamp(fo);



&#x20;   // the demo cursor

&#x20;   if (s.demo) {

&#x20;     css(cursor, "display", "");

&#x20;     css(cursor, "--x", s.cx - CURSOR\_TIP\_X);

&#x20;     css(cursor, "--y", s.cy - CURSOR\_TIP\_Y);

&#x20;     css(cursor, "transform", `scale(${s.down ? CURSOR\_PRESSED : 1})`);

&#x20;   } else css(cursor, "display", "none");



&#x20;   // the pills

&#x20;   css(active, "--x", s.L.x);

&#x20;   css(active, "--w", w);

&#x20;   css(hover, "--x", s.HL.x);

&#x20;   css(hover, "--w", s.HR.x - s.HL.x);

&#x20;   css(hover, "opacity", clamp(s.HO.x));



&#x20;   // the beam, the pool of light under it, the light line on the rim and the light in the pill

&#x20;   css(beam, "--x", s.BM - BEAM\_W / 2);

&#x20;   css(beam, "opacity", lerp(BEAM\_OPACITY\[0], BEAM\_OPACITY\[1], f));

&#x20;   css(beam, "transform", `skewX(${clamp(s.SK, -TILT\_MAX, TILT\_MAX).toFixed(2)}deg)`);

&#x20;   drawBeam(g, s.beamT, w, fo, s.pulse, s.BM, clamp(s.SK, -TILT\_MAX, TILT\_MAX));

&#x20;   css(floor, "--x", s.BM - w \* FLOOR\_LEFT);

&#x20;   css(floor, "--w", w \* FLOOR\_WIDTH);

&#x20;   css(

&#x20;     floor,

&#x20;     "background",

&#x20;     `radial-gradient(closest-side,rgba(${FLOOR},${(FLOOR\_ALPHA + FLOOR\_FOCUS \* f + FLOOR\_PULSE \* s.pulse).toFixed(3)}),transparent)`,

&#x20;   );

&#x20;   const rw = w \* lerp(RIM\_WIDTH\[0], RIM\_WIDTH\[1], f);

&#x20;   css(rimlight, "--x", s.BM - barLeft(s) - rw / 2);

&#x20;   css(rimlight, "--w", rw);

&#x20;   css(rimlight, "opacity", (RIM\_OPACITY + RIM\_OPACITY\_GAIN \* f).toFixed(3));

&#x20;   css(

&#x20;     caustic,

&#x20;     "background",

&#x20;     `radial-gradient(60% 90% at 50% 0%,rgba(${CAUSTIC},${(CAUSTIC\_FOCUS \* f + CAUSTIC\_PULSE \* s.pulse).toFixed(3)}),transparent 70%)`,

&#x20;   );



&#x20;   // labels and icons light up as the pill covers them

&#x20;   tabs.forEach((tab, i) => {

&#x20;     const c = s.X\[i] + s.Wd\[i] / 2,

&#x20;       cov = clamp(1 - Math.abs(c - (s.L.x + w / 2)) / (s.Wd\[i] \* COVER\_SPAN));

&#x20;     const lit = s.lit\[i];

&#x20;     // white only once the ink pill is really under the tab (the bar is white): how much of the tab it covers

&#x20;     const over = clamp((Math.min(s.L.x + w, s.X\[i] + s.Wd\[i]) - Math.max(s.L.x, s.X\[i])) / s.Wd\[i]);

&#x20;     const gate = clamp((over - 0.55) / 0.4);

&#x20;     const k = Math.max(cov \* COVER, lit) \* gate,

&#x20;       hk = s.hov === i \&\& i !== s.act ? HOVER\_LIT : 0,

&#x20;       v = Math.max(k, hk);

&#x20;     // white on the ink pill; under the pointer the label goes to ink instead (the bar is white)

&#x20;     css(tab, "color", hk > k ? mix(TAB\_DIM, TAB\_HOVER, v) : mix(TAB\_DIM, TAB\_LIT, v));

&#x20;     css(icons\[i], "color", lit > ICON\_ON ? mix(TAB\_DIM, ICON\_LIT, lit \* gate) : "");

&#x20;     css(

&#x20;       icons\[i],

&#x20;       "filter",

&#x20;       lit > GLOW\_ON ? `drop-shadow(0 0 calc(${GLOW \* lit} \* var(--u)) rgba(${ICON\_GLOW},${GLOW\_ALPHA \* lit}))` : "none",

&#x20;     );

&#x20;     attr(tab, "aria-selected", String(i === s.act));

&#x20;     attr(tab, "tabindex", i === s.act ? "0" : "-1");

&#x20;   });

&#x20;   attr(scene, "data-ready", "");

&#x20;   raf = requestAnimationFrame(frame);

&#x20; };



&#x20; const fontReady = document.fonts

&#x20;   ? Promise.race(\[document.fonts.load(FONT), new Promise((r) => setTimeout(r, FONT\_WAIT))])

&#x20;   : Promise.resolve();

&#x20; fontReady

&#x20;   .catch(() => {})

&#x20;   .then(() => {

&#x20;     if (!disposed) raf = requestAnimationFrame(frame);

&#x20;   });



&#x20; return () => {

&#x20;   disposed = true;

&#x20;   cancelAnimationFrame(raf);

&#x20;   tabs.forEach((tab, i) => {

&#x20;     tab.removeEventListener("pointerenter", listeners\[i].enter);

&#x20;     tab.removeEventListener("pointerleave", leave);

&#x20;     tab.removeEventListener("click", listeners\[i].click);

&#x20;   });

&#x20;   tablist.removeEventListener("keydown", onTabKey);

&#x20;   window.removeEventListener("keydown", onKey);

&#x20; };

}

```



\### Reduced motion

Under `prefers-reduced-motion: reduce` (read every frame, so switching it live takes effect at once): no demo (the

cursor never shows; the bar waits for the user), the active pill, the hover pill and the beam jump to the chosen tab

instead of travelling, so the beam never thins or blooms, and the rays and dust hold still where they were. The

labels' and icons' colour and the hover pill's opacity still fade.



\## Build order

1\. Set up the project, delete the leftovers, add `strict`, then `index.html`, `tokens.css` and `global.css`.

2\. Add `math.ts`, `geometry.ts`, `tabs.ts` and the components with their CSS, leaving the `useEffect` (and the

&#x20;  `useEffect` / `mountSpotlightTabs` imports) out of `SpotlightTabs.tsx` for now (keep `useRef` and the scene's

&#x20;  `ref`). The scene is hidden until the controller runs, so only the backdrop and grain show: a pale grey page

&#x20;  with a white light at the top left, a faint coral glow at the lower right and fine grain.

3\. Add `motion.ts`, `palette.ts`, `beam.ts`, `spotlight.ts`, `controller.ts` and the `useEffect`; check the first

&#x20;  frame (Overview active in the ink pill under the dot beam, the cursor resting below right), then the demo loop, then hover, clicks and

&#x20;  the keyboard.

4\. Check the other window sizes, touch and reduced motion.

5\. Compare with this description section by section and fix the differences.

After each step: run the project and check it before going on.



\## Done when

\- \[ ] At a 1080 × 1080 window (u = 1), on the first frame: the bar spans stage x about 72–1008 and y 496.5–586.4

&#x20;     (scene x about 217–863, y 510–572), the five tabs laid out from the measured widths in section 3; Overview is in

&#x20;     the ink pill with a white label and a coral icon (`#ff7a55`), no glow; the others are grey (`#77777c`); the

&#x20;     beam rises from Overview's pill past the top of the window, a cone of 20-px-grid dots growing from 1.9 to 6.1 px

&#x20;     in radius and shading from `248,120,84` to `232,70,34`, with dashed ghost rings at its edge, grey grid dots

&#x20;     fading out around it and drifting specks, 95% of the pill's width at its foot; a coral glow under the pill; a

&#x20;     coral line on the bar's top edge; the arrow cursor rests below right of the bar (its top-left at scene

&#x20;     (752, 696)).

\- \[ ] The demo, timed from the first frame: at 0.6 s the cursor glides to Projects, a grey well with a dashed outline fades in under it;

&#x20;     at 1.3 s it clicks (the arrow shrinks for a moment) and the pill travels there, stretching ahead and settling

&#x20;     within about 0.5 s while the beam thins to a thread of ink dots, follows with a slight lean and blooms back, the

&#x20;     dots turning coral with a brighter flash, at about 2.0 s. Then Team (click 3.2 s), Library (5.1), Settings (7.0), Overview (9.1); the cursor drifts back

&#x20;     towards its rest spot at 10.6 s and the loop repeats.

\- \[ ] Hovering a tab with the mouse hides the demo cursor and shows the dashed grey well under that tab; clicking a tab

&#x20;     moves the light there (also mid-travel, reversing); 4 s after the last hover, click or key the demo cursor

&#x20;     reappears and the loop carries on at its own phase.

\- \[ ] Keyboard: Tab focuses the active tab (ink ring); ←/→ move focus and selection (wrapping), Home / End go to

&#x20;     the first / last tab; Enter and Space select the focused tab; the demo cursor hides while you use the keys. A

&#x20;     mouse click never shows a ring.

\- \[ ] On a wide window (1920 × 1080, 2560 × 1080) the stage is centred at full height and the backdrop and grain

&#x20;     continue past its sides; on a 390 × 844 phone the bar is about 338 px wide in the middle and the beam rises above

&#x20;     the stage; no visible edge where the stage ends.

\- \[ ] The bar, the tabs and the cursor are never cut off, and nothing scrolls, at 1280 × 720, 1440 × 900, 1920 × 1080,

&#x20;     2560 × 1080, 768 × 1024, 375 × 667 and 667 × 375. (The beam's faint top runs past the window's top edge on

&#x20;     landscape windows: that's the design.)

\- \[ ] Reduced motion: no demo cursor; clicking a tab moves the pill and the beam there at once (no thread, no bloom);

&#x20;     the rays and dust are still.

\- \[ ] One animation-frame loop (about 60 calls a second, also in development under StrictMode); no console errors.

\- \[ ] `npm run build` passes, and so does the scaffold's `npm run lint` (oxlint prints nothing when clean).



\## Make it yours

\- \*\*Tabs:\*\* `TABS` in `tabs.ts` (labels and icons; add an icon's paths to `icons.tsx`). The bar sizes itself to the

&#x20; labels. The tabs only move the light: hook your content into `select()` in `spotlight.ts` or the tabs' click

&#x20; handler in `controller.ts`. The tab list's label ("Sections") is in `TabBar.tsx`.

\- \*\*Colours and surfaces:\*\* `tokens.css` (page and lights, bar, pills, hover ring, grain, focus ring, cursor); the

&#x20; colours that animate (labels, icons, floor, caustic, and the beam's dots) are in `palette.ts`; the dot grid's pitch

&#x20; and sizes are at the top of `beam.ts`.

\- \*\*Timing and feel:\*\* `motion.ts`: the demo (`DEMO`, `LOOP`, `HAND\_BACK`), the pill's springs (`PILL\_K\_LEAD`,

&#x20; `PILL\_K\_TRAIL`), when the beam thins (`SPEED\_THIN`, `FOCUS\_THIN`, `FOCUS\_K/C`), the bloom and pulse, how it follows

&#x20; and leans.

\- \*\*No demo:\*\* in `step()` in `spotlight.ts`, set `s.demo = false` instead of its condition.

\- \*\*Size:\*\* the stage is 1080 × 1080 design px and fills the window's shorter side (`--u` in `tokens.css`); the scene

&#x20; is drawn at 1.45× (`--scene-scale`).



