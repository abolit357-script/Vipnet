\# Ferrofluid Button — build prompt

<!--⁠‌​​​‌‌‌​​‌​‌‌​‌​​‌​​​‌‌​‌‌​​​​​​​​‌‌‌​​‌​‌​​​​‌​⁠ uberdesigner prompt format v1 · ferrofluid-button · v1.0.0 -->



\## Goal

You're building a motion UI piece: \*\*a call-to-action button made of glossy black liquid.\*\* On a light warm-grey

page, a 480 × 140 capsule holds a deep black pool that stands up from the page like a drop of ferrofluid: crisp studio

reflections along its rounded rim (a wide soft box, a thin strip light, one sharp highlight), a soft shadow under it,

and a slow swell moving across its surface. The label \*\*"Get access"\*\* floats on the liquid in near-white Geist

SemiBold 40 px.



\- \*\*Hover:\*\* the liquid rises in a soft bulge under the pointer (it trails the pointer a little). Moving the pointer

&#x20; leaves a wake of expanding, fading rings, like a finger drawn across water, and the label bends and refracts

&#x20; through them.

\- \*\*Click:\*\* the surface surges at the click point (a peak shoots up and the bulge flattens), then drops, sending

&#x20; three waves across the button. Under the waves "Get access" dissolves and \*\*"You're in"\*\* surfaces. About 3.3 s

&#x20; later "You're in" sinks and "Get access" comes back; a click plays for 4.4 s.



The page plays an \*\*8-second scripted demo\*\* with its own drawn pointer (rest → glide in from the lower right → sweep

left through the label → back → click → "You're in" → the pointer leaves), then loops. \*\*The moment the real

pointer moves anywhere on the page (or the button is clicked) the demo hands over for good:\*\* the drawn pointer

disappears and the real pointer drives the bulge, the wake and the clicks. The button is a real

`<button aria-label="Get access">`, so Tab / Enter / Space work too.



How it's made: the whole page is \*\*one WebGL2 fragment shader\*\* over a full-screen triangle. It ray-marches a height

field (the pool, the swell, the bulge, the wake, the click's waves), reflects a procedural studio environment off its

normal and lays the labels over it from a texture drawn once with the 2D canvas API, refracted by the normal. Every

frame of the demo is a pure function of time, so `window.\_\_render(t)` draws any moment for a frame-exact video export.

Match everything below exactly: every number, every expression, the shader character for character. There are no

images; the only asset is one font file. No brands, no people.



\## Stack and setup

\- Vite + React 19 + TypeScript (strict). Plain CSS (one CSS Module plus two global files), no other dependencies (no

&#x20; three.js: the WebGL is a few raw calls). Built and tested with create-vite 9.3.3, which gives React 19.3, Vite 8.3

&#x20; and TypeScript 7.0; if your scaffold gives other major versions, pin these.

\- Create and run:

&#x20; ```bash

&#x20; npm create vite@latest ferrofluid-button -- --template react-ts --no-interactive

&#x20; cd ferrofluid-button

&#x20; npm install

&#x20; npm run dev

&#x20; ```

\- Folder layout:

&#x20; ```

&#x20; index.html                              title, description, empty favicon (data:,), font preload

&#x20; vite.config.ts                          the React plugin

&#x20; src/main.tsx                            renders <App /> in <StrictMode>; imports tokens.css, then global.css

&#x20; src/App.tsx                             the page: one FerrofluidButton with its description

&#x20; src/content.ts                          the two labels and the description

&#x20; src/components/FerrofluidButton.tsx     the canvas and the stage: fits it, waits for the font, starts the scene

&#x20; src/components/FerrofluidButton.module.css

&#x20; src/styles/tokens.css                   page colour, stage and button box, the demo pointer

&#x20; src/styles/global.css                   the font, reset, page background

&#x20; src/lib/math.ts                         clamp, lerp, easings

&#x20; src/lib/geometry.ts                     the stage size, the button's centre, size and radius, inPill()

&#x20; src/lib/timeline.ts                     the 8-s demo: LOOP, the pointer's path, the click, demo(t)

&#x20; src/lib/shaders.ts                      the vertex and fragment shaders

&#x20; src/lib/scene.ts                        WebGL setup, the label texture, layout(fit), draw(state, t)

&#x20; src/lib/engine.ts                       the frame loop, the hand-over, live mode, clicks, reduced motion, \_\_render

&#x20; src/lib/fonts.ts                        waits for Geist 600 (3-s cap)

&#x20; ```

&#x20; \*\*Every file is given below in full: create each one exactly as given\*\* (copy the code blocks character for

&#x20; character; don't reformat, reorder or "simplify" expressions, and above all don't touch the shader: the same

&#x20; expressions in the same order give the same floating-point results, so the build matches the reference frame for

&#x20; frame). Where each one is: `main.tsx`, `vite.config.ts` at the end of this section; `tokens.css`, `global.css`

&#x20; under Design tokens; `App.tsx`, `content.ts`, `FerrofluidButton.tsx`, `FerrofluidButton.module.css` in layout

&#x20; section 1; `shaders.ts` in 2; `geometry.ts`, `scene.ts` in 3; `timeline.ts`, `engine.ts`, `fonts.ts`, `math.ts`

&#x20; under Motion.

\- Delete the scaffold's leftovers that aren't in this layout (`App.css`, `index.css`, `src/assets/`, the sample icons

&#x20; in `public/`, which then is empty and can go). Replace the scaffold's `App.tsx`, `main.tsx` and `vite.config.ts`

&#x20; wholesale (everything here uses named exports). Add `"strict": true` to `compilerOptions` in `tsconfig.app.json`

&#x20; (the scaffold leaves it out; e.g. under its "Linting" group); keep its other compiler settings, so type-only imports

&#x20; need `type` (as in the given files). Keep its README and lint config (`npm run lint` runs oxlint).

\- `index.html`: keep the scaffold's `<meta charset>` and `<meta name="viewport">`; `<html lang="en">`; title

&#x20; "Ferrofluid Button — a call to action made of liquid"; meta description "A WebGL Get access button of glossy black

&#x20; liquid: hover raises a bulge and a wake of ripples that bend the label, and a click sends three waves across it as

&#x20; Get access becomes You’re in."; `<link rel="icon" href="data:,">` in place of the scaffold's favicon link; and the

&#x20; font preload:

&#x20; ```html

&#x20; <link rel="preload" href="https://assets.uberdesigner.ai/ferrofluid-button/geist-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin />

&#x20; ```

\- Keep `<StrictMode>`. The effect cleans up after itself (StrictMode runs it twice in development): it cancels its

&#x20; pending start, removes its resize listener, stops the loop, removes the engine's listeners and deletes its WebGL

&#x20; program, shaders, buffer and texture (it doesn't lose the context: the second run gets the same canvas and context

&#x20; back and sets them up again).

\- \*\*How it renders.\*\* React renders once and never re-renders: the WebGL `<canvas>` (fixed, filling the window) and,

&#x20; over it, the 1080 × 1080 stage `<div>` with the real `<button>` over the pill and the demo pointer (an SVG arrow).

&#x20; One effect sets `--fit` (the stage's scale) and the canvas's size on resize, waits for Geist 600 (canvas text

&#x20; doesn't redraw when a font arrives, so the label texture must wait), creates the scene and starts the engine. Each

&#x20; frame the engine works out the scene's state (pointer, bulge, hover, the wake, the click) and `draw()` turns it into

&#x20; shader uniforms and draws one triangle. No React state per frame.



\*\*`src/main.tsx`\*\*:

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



\*\*`vite.config.ts`\*\*:

```ts

import { defineConfig } from "vite";

import react from "@vitejs/plugin-react";



export default defineConfig({

&#x20; plugins: \[react()],

});

```



\## Design tokens

\*\*Scale.\*\* Everything is in \*\*stage px\*\* on a fixed \*\*1080 × 1080\*\* artboard, centred in the window. It never grows,

and shrinks to fit windows smaller than 1080 (`--fit = min(1, innerWidth / 1080, innerHeight / 1080)`, set by

`FerrofluidButton.tsx` on load and on resize; phones show the button small). The canvas fills the whole window at

DPR (`devicePixelRatio`, capped at 2) pixels per CSS px; the shader converts every fragment to stage px with

`p = ((gl\_FragCoord.x, uRes.y − gl\_FragCoord.y) − uOff) / uDpr`, where `uOff` is the stage's top-left corner in

device px and `uDpr` = DPR × fit. So the page's gradient runs on past the square's edges with no seam on wide

windows, and the scene looks the same at any DPR.



| Colour | Value | Role |

|---|---|---|

| page | `#f1f0ee` = `vec3(.945, .941, .933)` | `html` / `body` before the first frame; the shader's page at the centre, darkening by .035 from r 250 to 800 px around (540, 540) (≈ `#e8e7e5` in the square's corners) |

| shadow | page × (1 − .2 exp(−d/26) − .12 exp(−d/5)) | a soft shadow 18 px below the pill (6 px inset) and a tight contact shadow at its edge |

| liquid | `vec3(.012, .012, .014)` + environment × `mix(.32, 1, Fresnel)` | the black pool (≈ `#040405` at its centre) |

| environment | room `.006 → 1` towards grazing angles, soft box 1.4, strip light .8, tint `(1, .99, .97)` | the reflections on the rim and the waves |

| highlight | white × .9, exponent 60, light from `(−.35, −.6, .7)` | one sharp specular glint |

| label | `vec3(.97)` at 94% | "Get access", "You're in" |

| focus ring | black 30%, 2 px | the button's `:focus-visible` |

| demo pointer | `#111` fill, white 1.2 stroke, `drop-shadow(0 2px 4px rgba(0,0,0,.25))` | the scripted pointer |



\*\*`src/styles/tokens.css`\*\*:

```css

/\* Page tokens. The scene itself (the page's gradient, the liquid, its reflections, every timing) is drawn in code: its

&#x20;  numbers live in src/lib/ (geometry.ts, timeline.ts, engine.ts, shaders.ts). \*/

:root {

&#x20; /\* The page before the first frame (and without WebGL): the colour at the centre of the scene's page \*/

&#x20; --page: #f1f0ee;

&#x20; /\* The stage is a fixed 1080 × 1080 artboard, centred; it shrinks to fit windows smaller than that (--fit is set in

&#x20;    FerrofluidButton.tsx) and never grows \*/

&#x20; --stage: 1080px;

&#x20; /\* The button's box, over the pill the shader draws (src/lib/geometry.ts: BX, BY, BW, BH, BR) \*/

&#x20; --btn-x: 300px;

&#x20; --btn-y: 470px;

&#x20; --btn-w: 480px;

&#x20; --btn-h: 140px;

&#x20; --btn-r: 70px;

&#x20; --btn-font: 600 40px "Geist", sans-serif;

&#x20; --focus-ring: 0 0 0 2px rgba(0, 0, 0, 0.3);

&#x20; /\* The demo pointer (a 26 px SVG arrow, its tip at (2, 2)): its soft shadow \*/

&#x20; --cursor-shadow: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));

}

```



\*\*`src/styles/global.css`\*\*:

```css

/\* Geist SemiBold (The Geist Project Authors, SIL Open Font License 1.1), Latin subset. The labels are drawn into a

&#x20;  canvas, so src/lib/fonts.ts waits for this face before the first frame. \*/

@font-face {

&#x20; font-family: "Geist";

&#x20; font-style: normal;

&#x20; font-weight: 600;

&#x20; font-display: block;

&#x20; src: url("https://assets.uberdesigner.ai/ferrofluid-button/geist-latin-600-normal.woff2") format("woff2");

}



\*,

\*::before,

\*::after {

&#x20; box-sizing: border-box;

&#x20; margin: 0;

&#x20; padding: 0;

}



html,

body {

&#x20; height: 100%;

&#x20; overflow: hidden;

&#x20; background: var(--page);

}

```



\*\*Typography.\*\* \*\*Geist\*\* (The Geist Project Authors / Vercel, SIL Open Font License 1.1; source: Google Fonts,

https://fonts.google.com/specimen/Geist), the static \*\*SemiBold (600)\*\* face, Latin subset, self-hosted (Assets). It

is the only text, drawn into the label texture with `600 40px 'Geist'`, `textAlign = "center"`,

`textBaseline = "middle"`, both labels at (540, 542) in stage px: "Get access" in the red channel, "You’re in" (with

a typographic apostrophe, U+2019) in the green one, added with `lighter` on black. The real `<button>` also says

"Get access" (its text is transparent: screen readers and the keyboard use it, the eye sees the shader's label).



\## Assets

| Asset | URL | Used in |

|---|---|---|

| Geist 600, Latin (woff2, 35.3 kB) | https://assets.uberdesigner.ai/ferrofluid-button/geist-latin-600-normal.woff2 | `@font-face` in `global.css`, the preload in `index.html` |

| Geist's licence (SIL OFL 1.1) | https://assets.uberdesigner.ai/ferrofluid-button/OFL-Geist.txt | keep it next to the font if you download it into your project |



Use these URLs as they are; don't substitute or regenerate them (Google's own Geist is a variable font and draws the

label a hair differently). The files allow cross-origin use (CORS), which a web font needs. To run fully offline,

download the two files into `public/fonts/` and point the two font URLs (the preload, the `@font-face`) at

`/fonts/geist-latin-600-normal.woff2`.



\## Layout — section by section



\### 1. The page (canvas, stage, button, demo pointer)

\- The page is `#f1f0ee`, no scroll bars. The canvas is `position: fixed; inset: 0` (100% × 100%, `display: block`,

&#x20; `role="img"` with the description). After it, the stage `<div>` (1080², centred with

&#x20; `translate(-50%, -50%) scale(var(--fit))`, `overflow: hidden`, transparent) holds the `<button>` and the pointer SVG.

\- \*\*The button\*\* is transparent and borderless, exactly over the pill: left 300, top 470, 480 × 140, radius 70

&#x20; (`--btn-\*`); `cursor: pointer`, `outline: none`, a 2-px black-30% `box-shadow` ring on `:focus-visible`.

\- \*\*The demo pointer\*\* is a 26 × 26 SVG (viewBox 0 0 22 22) arrow: `#111` fill, white 1.2 stroke, round joins,

&#x20; `drop-shadow(0 2px 4px rgba(0,0,0,.25))`, `z-index: 9`, `pointer-events: none`, `transform-origin: 2px 2px`. Its tip

&#x20; is at (2, 2), so the engine places it with `translate(x − 2, y − 2)` and presses it to 88% on the click. It is

&#x20; hidden (`display: none`) at the hand-over.



\*\*`src/App.tsx`\*\*:

```tsx

import { FerrofluidButton } from "./components/FerrofluidButton";

import { DESCRIPTION } from "./content";



export function App() {

&#x20; return <FerrofluidButton label={DESCRIPTION} />;

}

```



\*\*`src/content.ts`\*\*:

```ts

/\*\* Every word on the stage. The labels are drawn into the label texture (src/lib/scene.ts), not as DOM text. \*/

export const LABEL = "Get access";

export const DONE = "You’re in";



/\*\* For screen readers: the stage is one image, the button inside it is a real button. \*/

export const DESCRIPTION =

&#x20; "A Get access button made of glossy black liquid on a light grey page, reflecting a studio's lights. A pointer " +

&#x20; "moves over it and the liquid rises in a soft bulge under it, leaving a wake of ripples that bend the label; a " +

&#x20; "click makes the surface surge and send three waves across the button, and Get access dissolves into You're in.";

```



\*\*`src/components/FerrofluidButton.tsx`\*\*:

```tsx

import { useEffect, useRef } from "react";

import { LABEL } from "../content";

import { run } from "../lib/engine";

import { loadFonts } from "../lib/fonts";

import { STAGE } from "../lib/geometry";

import { createScene, type Scene } from "../lib/scene";

import styles from "./FerrofluidButton.module.css";



/\*\*

&#x20;\* The scene: a canvas that fills the window (the shader draws the page and the liquid button), and over it the

&#x20;\* 1080 × 1080 stage, centred, with the real button over the pill and the demo's pointer.

&#x20;\*/

export function FerrofluidButton({ label }: { label: string }) {

&#x20; const stage = useRef<HTMLDivElement>(null);

&#x20; const canvas = useRef<HTMLCanvasElement>(null);

&#x20; const button = useRef<HTMLButtonElement>(null);

&#x20; const cursor = useRef<SVGSVGElement>(null);



&#x20; useEffect(() => {

&#x20;   const life = new AbortController();

&#x20;   const live: { scene: Scene | null; stop: () => void } = { scene: null, stop: () => {} };

&#x20;   // the stage shrinks to fit windows smaller than 1080 × 1080 and never grows

&#x20;   const fit = () => Math.min(1, innerWidth / STAGE, innerHeight / STAGE);

&#x20;   const onResize = () => {

&#x20;     stage.current?.style.setProperty("--fit", String(fit()));

&#x20;     live.scene?.layout(fit());

&#x20;   };

&#x20;   onResize();

&#x20;   addEventListener("resize", onResize);



&#x20;   loadFonts().then(() => {

&#x20;     const \[st, cv, bt, cu] = \[stage.current, canvas.current, button.current, cursor.current];

&#x20;     if (life.signal.aborted || !st || !cv || !bt || !cu) return;

&#x20;     try {

&#x20;       live.scene = createScene(cv);

&#x20;     } catch (error) {

&#x20;       console.error("WebGL2 isn't available here: showing the empty page only.", error);

&#x20;       return;

&#x20;     }

&#x20;     live.scene.layout(fit());

&#x20;     live.stop = run(live.scene, { stage: st, button: bt, cursor: cu });

&#x20;   });



&#x20;   return () => {

&#x20;     life.abort();

&#x20;     removeEventListener("resize", onResize);

&#x20;     live.stop();

&#x20;     live.scene?.dispose();

&#x20;   };

&#x20; }, \[]);



&#x20; return (

&#x20;   <>

&#x20;     <canvas ref={canvas} className={styles.gl} role="img" aria-label={label} />

&#x20;     <div ref={stage} className={styles.stage}>

&#x20;       <button ref={button} className={styles.button} type="button" aria-label={LABEL}>

&#x20;         {LABEL}

&#x20;       </button>

&#x20;       <svg ref={cursor} className={styles.cursor} width="26" height="26" viewBox="0 0 22 22" aria-hidden="true">

&#x20;         <path

&#x20;           d="M2 1.5 L2 17.5 L6.4 13.4 L9.3 20 L12.1 18.8 L9.3 12.4 L15.3 12.2 Z"

&#x20;           fill="#111"

&#x20;           stroke="#fff"

&#x20;           strokeWidth="1.2"

&#x20;           strokeLinejoin="round"

&#x20;         />

&#x20;       </svg>

&#x20;     </div>

&#x20;   </>

&#x20; );

}

```



\*\*`src/components/FerrofluidButton.module.css`\*\*:

```css

/\* The scene fills the window; the shader centres the stage in it. \*/

.gl {

&#x20; position: fixed;

&#x20; inset: 0;

&#x20; width: 100%;

&#x20; height: 100%;

&#x20; display: block;

}



/\* The 1080 × 1080 stage the button and the demo pointer live on, centred like the shader's. \*/

.stage {

&#x20; position: absolute;

&#x20; left: 50%;

&#x20; top: 50%;

&#x20; width: var(--stage);

&#x20; height: var(--stage);

&#x20; overflow: hidden;

&#x20; transform: translate(-50%, -50%) scale(var(--fit, 1));

&#x20; font-family: "Geist", sans-serif;

}



/\* A real, focusable button over the pill the shader draws. Its own text is transparent: the label is in the scene. \*/

.button {

&#x20; position: absolute;

&#x20; left: var(--btn-x);

&#x20; top: var(--btn-y);

&#x20; width: var(--btn-w);

&#x20; height: var(--btn-h);

&#x20; border-radius: var(--btn-r);

&#x20; border: 0;

&#x20; background: transparent;

&#x20; cursor: pointer;

&#x20; outline: none;

&#x20; color: transparent;

&#x20; font: var(--btn-font);

}



.button:focus-visible {

&#x20; box-shadow: var(--focus-ring);

}



.cursor {

&#x20; position: absolute;

&#x20; left: 0;

&#x20; top: 0;

&#x20; z-index: 9;

&#x20; pointer-events: none;

&#x20; filter: var(--cursor-shadow);

&#x20; transform-origin: 2px 2px;

}

```



\### 2. The shader (`shaders.ts`)

One fragment shader draws everything, per pixel `p` in stage px. In reading order:

\- \*\*`H(p)`, the liquid's height\*\* (px): inside the pill (signed distance `d` to the rounded box, `m = max(−d, 0)`) the

&#x20; pool rises to 7 px, `7 (1 − exp(−m/9))`; `inner = smoothstep(2, 24, m)` keeps everything else off the very edge.

&#x20; Plus a slow swell (± .45 px, a product of two sines moving once per 8-s loop), the \*\*bulge\*\* (a 40-px Gaussian,

&#x20; 7 px × `uCur.z`, at `uCur.xy`), the \*\*wake\*\* (14 rings, each `uTr\[i] = (x, y, age)`: radius 150 × age, a 26-px

&#x20; Gaussian band times `cos(fr × .13)`, 1.5 px × `exp(−2.6 age)`; age < 0 = no ring), the click's \*\*surge\*\* (a 46-px

&#x20; Gaussian, 16 px × `uPulse.w`) and its \*\*three waves\*\* (from 0.25 s after the click, 0.16 s apart, radius 230 px/s,

&#x20; heights 4.2 / 3.1 / 2.0 px decaying as `exp(−1.3 a)`, 48-px Gaussian band times `cos(… × .1)`).

\- \*\*The page:\*\* the page colour with its radial darkening, the soft shadow and the contact shadow.

\- \*\*The liquid\*\* (only near the pill: its box grown 22 px upwards, so the raised liquid can overhang the top edge):

&#x20; a ray from slightly below (each height z is seen 0.7 z px higher on screen) marched down from 80 px in 22 steps

&#x20; until it hits the height field, refined by 5 bisection steps; at the hit `q`, the normal from two 0.8-px finite

&#x20; differences; the mirror direction `r` looks up the environment (`env()`: a dark room brightening towards grazing

&#x20; angles and towards the top, a wide soft box below-left, a thin strip light on the right); Fresnel

&#x20; `.05 + .95 (1 − n.z)^4`; slightly darker where the liquid is thin; one specular glint; then the labels from the

&#x20; texture at `q + 16 n.xy` (the refraction), mip bias .2, fading out where the liquid stands 25 – 41 px high (the

&#x20; surge's peak), mixed in at 94%. The liquid's edge is antialiased over ±1 px of the hit point's distance `dq`.

\- A ±0.5-level dither `h21(p + fract(uT × 7)) − .5` over everything.

\- The waves' Gaussian uses `sq(x) = x × x`, not `pow(x, 2.)` (`pow` of a negative base is undefined in GLSL ES and

&#x20; can go NaN on some GPUs).



\*\*`src/lib/shaders.ts`\*\*:

```ts

/\*\* A full-screen triangle. \*/

export const VS = `#version 300 es

in vec2 a;void main(){gl\_Position=vec4(a,0.,1.);}`;



/\*\*

&#x20;\* The whole scene in one fragment shader, in stage px (1080 × 1080, y down).

&#x20;\* H(p) is the liquid's height field: the pool inside the pill (it rises to 7 px a few px in from the edge), a slow

&#x20;\* swell, the bulge under the cursor, the wake of rings the cursor leaves and the click's surge and three waves.

&#x20;\* main() draws the page with the pool's soft shadow, then, near the pill, marches a ray through the height field

&#x20;\* (seen from slightly below, so the liquid stands up from the page), takes the normal there and reflects a studio

&#x20;\* environment (dark room, a wide soft box, a thin strip light), adds one specular highlight and lays the labels over

&#x20;\* it, refracted by the normal. A one-level noise dithers the page's gradient.

&#x20;\*

&#x20;\* uOff / uDpr place the stage in the canvas: the canvas fills the window, the stage is centred and scaled by fit

&#x20;\* (uDpr = device px per stage px). With the canvas exactly the stage (uOff 0, uDpr = DPR) this is the original's

&#x20;\* p = frag / uDpr.

&#x20;\*/

export const FS = `#version 300 es

precision highp float;

uniform vec2 uRes,uOff;uniform float uDpr,uT,uLoop;uniform vec4 uBtn;uniform float uRad;

uniform vec3 uCur;uniform vec3 uTr\[14];

uniform vec4 uPulse;    // click x,y, time since click (s), global spike amount

uniform vec2 uLab;      // label A height, label B height

uniform sampler2D uTex;

out vec4 o;

const float TAU=6.2831853;

float sq(float x){return x\*x;}

float h21(vec2 p){p=fract(p\*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x\*p.y);}

float sdBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}

float H(vec2 p){

&#x20;vec2 c=uBtn.xy,hb=uBtn.zw\*.5;

&#x20;float d=sdBox(p-c,hb,uRad);

&#x20;float m=max(-d,0.);

&#x20;float h=7.\*(1.-exp(-m/9.));

&#x20;float ph=TAU\*uT/uLoop;

&#x20;float inner=smoothstep(2.,24.,m);

&#x20;h+=.45\*sin(p.x\*.03+ph)\*sin(p.y\*.05-ph\*2.)\*inner;

&#x20;// magnet: one smooth liquid peak gathered under the cursor

&#x20;vec2 b=p-uCur.xy;

&#x20;h+=uCur.z\*7.\*exp(-dot(b,b)/(2.\*40.\*40.))\*inner;

&#x20;// wake: every recent cursor position keeps emitting a fading ring, like a finger drawn across water

&#x20;for(int i=0;i<14;i++){vec3 w=uTr\[i];if(w.z<0.)continue;

&#x20; float r=length(p-w.xy),fr=r-150.\*w.z;

&#x20; h+=1.5\*exp(-w.z\*2.6)\*exp(-fr\*fr/(2.\*26.\*26.))\*cos(fr\*.13)\*inner;}

&#x20;// click: the field surges, the peak shoots up and collapses into ripples

&#x20;vec2 k=p-uPulse.xy;float rc=length(k);

&#x20;h+=uPulse.w\*16.\*exp(-rc\*rc/(2.\*46.\*46.))\*inner;

&#x20;float a=uPulse.z-.25;

&#x20;if(a>0.){for(int j=0;j<3;j++){float aj=a-float(j)\*.16;if(aj<0.)break;float rr=230.\*aj;

&#x20; h+=(4.2-float(j)\*1.1)\*exp(-aj\*1.3)\*exp(-sq((rc-rr)/48.))\*cos((rc-rr)\*.1)\*inner;}}

&#x20;return h;}

vec3 env(vec3 r){

&#x20;float a=length(r.xy);

&#x20;float room=mix(.006,1.,pow(smoothstep(.35,1.,a),1.6))\*(.6+.4\*clamp(-r.y/max(a,1e-3),-1.,1.));

&#x20;float sb=smoothstep(.05,0.,sdBox(r.xy-vec2(-.18,-.4),vec2(.3,.07),.05))\*1.4;

&#x20;float st=smoothstep(.035,0.,sdBox(r.xy-vec2(.44,.06),vec2(.015,.22),.01))\*.8;

&#x20;return vec3(room+sb+st)\*vec3(1.,.99,.97);}

void main(){

&#x20;vec2 p=(vec2(gl\_FragCoord.x,uRes.y-gl\_FragCoord.y)-uOff)/uDpr;

&#x20;vec2 c=uBtn.xy,hb=uBtn.zw\*.5;

&#x20;float d=sdBox(p-c,hb,uRad);

&#x20;vec3 bg=vec3(.945,.941,.933)-.035\*smoothstep(250.,800.,length(p-vec2(540.)));

&#x20;float sd=sdBox(p-c-vec2(0.,18.),hb-vec2(6.),uRad-6.);

&#x20;bg\*=1.-.2\*exp(-max(sd,0.)/26.)-.12\*exp(-max(d,0.)/5.);

&#x20;vec3 col=bg;

&#x20;if(sdBox(p-c+vec2(0.,22.),hb+vec2(0.,22.),uRad)<2.){

&#x20; float e=.8;

&#x20; vec2 q=p;float zh=80.,zl=0.;bool hit=false;

&#x20; for(int i=1;i<=22;i++){float z=80.\*(1.-float(i)/22.);vec2 qq=p+vec2(0.,z\*.7);if(H(qq)>=z){zl=z;hit=true;break;}zh=z;}

&#x20; if(hit){for(int j=0;j<5;j++){float zm=.5\*(zh+zl);if(H(p+vec2(0.,zm\*.7))>=zm)zl=zm;else zh=zm;}}

&#x20; q=p+vec2(0.,zl\*.7);

&#x20; float dq=sdBox(q-c,hb,uRad);

&#x20; float h0=H(q),hx=H(q+vec2(e,0.)),hy=H(q+vec2(0.,e));

&#x20; vec3 n=normalize(vec3(-(hx-h0)/e,-(hy-h0)/e,1.));

&#x20; vec3 r=reflect(vec3(0.,0.,-1.),n);r.z=-r.z;

&#x20; float F=.05+.95\*pow(1.-n.z,4.);

&#x20; vec3 f=vec3(.012,.012,.014)+env(vec3(r.x,r.y,r.z))\*mix(.32,1.,F);

&#x20; f\*=.8+.2\*smoothstep(0.,7.,h0);

&#x20; vec3 L=normalize(vec3(-.35,-.6,.7));

&#x20; f+=vec3(1.)\*pow(max(dot(reflect(-L,n),vec3(0.,.42,.9)),0.),60.)\*.9;

&#x20; vec4 tx=textureLod(uTex,(q+n.xy\*16.)/1080.,.2);

&#x20; float ta=clamp(tx.r\*uLab.x+tx.g\*uLab.y,0.,1.)\*(1.-smoothstep(18.,34.,h0-7.));

&#x20; f=mix(f,vec3(.97),ta\*.94);

&#x20; col=mix(bg,f,smoothstep(1.,-1.,dq));

&#x20;}

&#x20;col+=(h21(p+fract(uT\*7.))-.5)/255.;

&#x20;o=vec4(col,1.);}`;

```



\### 3. Geometry, the label texture and the uniforms (`geometry.ts`, `scene.ts`)

\- The pill: centre (540, 540), 480 × 140, radius 70. `inPill(x, y)` is true over the pill or within 14 px of it

&#x20; (live hover, and where a wake ring may start).

\- `createScene(canvas)`: WebGL2 with `antialias: false, preserveDrawingBuffer: true` (the last frame stays readable

&#x20; for screenshots and export). The label texture is a 2160² canvas (2 texture px per stage px), mipmapped

&#x20; (`LINEAR\_MIPMAP\_LINEAR`), clamped.

\- `layout(fit)` sizes the canvas to the window × DPR and places the stage: `uOff = ((w − 1080 fit) / 2,

&#x20; (h − 1080 fit) / 2) × DPR`, `uDpr = DPR × fit`.

\- `draw(state, t)` sets the uniforms: the bulge `uCur = (sx, sy, hv × (1 − glob))` (it flattens while the click

&#x20; surges), the wake `uTr`, the click `uPulse = (px, py, pz, glob)`, the labels `uLab = (la, lb)`, and `uT = t`.



\*\*`src/lib/geometry.ts`\*\*:

```ts

/\*\* The stage is a fixed 1080 × 1080 artboard; every number in the scene is in its px. \*/

export const STAGE = 1080;



/\*\* The button: centre (BX, BY), width, height and corner radius (a full pill). \*/

export const BX = 540;

export const BY = 540;

export const BW = 480;

export const BH = 140;

export const BR = 70;



/\*\* Is a stage point over the pill, or within 14 px of it? (Hover, and where the wake may start.) \*/

export const inPill = (x: number, y: number) => {

&#x20; const dx = Math.max(Math.abs(x - BX) - (BW / 2 - BR), 0);

&#x20; const dy = Math.max(Math.abs(y - BY) - (BH / 2 - BR), 0);

&#x20; return Math.hypot(dx, dy) <= BR + 14;

};

```



\*\*`src/lib/scene.ts`\*\*:

```ts

import { DONE, LABEL } from "../content";

import { BH, BR, BW, BX, BY, STAGE } from "./geometry";

import { FS, VS } from "./shaders";

import { LOOP, type SceneState } from "./timeline";



const UNIFORMS = \[

&#x20; "uRes", "uOff", "uDpr", "uT", "uLoop", "uBtn", "uRad", "uCur", "uTr", "uPulse", "uLab", "uTex",

] as const;

type Uniform = (typeof UNIFORMS)\[number];



export type Scene = {

&#x20; /\*\* Draws one frame: the scene's state and the loop time t (drives the swell and the dither). \*/

&#x20; draw: (st: SceneState, t: number) => void;

&#x20; /\*\* Sizes the canvas to the window and places the stage in it (centred, scaled by fit). \*/

&#x20; layout: (fit: number) => void;

&#x20; dispose: () => void;

};



function compile(gl: WebGL2RenderingContext, type: number, src: string) {

&#x20; const s = gl.createShader(type);

&#x20; if (!s) throw new Error("createShader failed");

&#x20; gl.shaderSource(s, src);

&#x20; gl.compileShader(s);

&#x20; if (!gl.getShaderParameter(s, gl.COMPILE\_STATUS)) console.error(gl.getShaderInfoLog(s));

&#x20; return s;

}



/\*\*

&#x20;\* The label texture: a 2160² canvas (2 px per stage px), black, with both labels at the button's centre in

&#x20;\* Geist 600 40 px: "Get access" in the red channel, "You're in" in the green one. The shader mixes the two channels

&#x20;\* by uLab and samples them through the liquid's normal.

&#x20;\*/

function labelTexture(gl: WebGL2RenderingContext) {

&#x20; const c = document.createElement("canvas");

&#x20; c.width = c.height = STAGE \* 2;

&#x20; const x = c.getContext("2d");

&#x20; if (!x) throw new Error("no 2D canvas");

&#x20; x.fillStyle = "#000";

&#x20; x.fillRect(0, 0, STAGE \* 2, STAGE \* 2);

&#x20; x.scale(2, 2);

&#x20; x.font = "600 40px 'Geist'";

&#x20; x.textAlign = "center";

&#x20; x.textBaseline = "middle";

&#x20; x.globalCompositeOperation = "lighter";

&#x20; x.fillStyle = "#f00";

&#x20; x.fillText(LABEL, BX, BY + 2);

&#x20; x.fillStyle = "#0f0";

&#x20; x.fillText(DONE, BX, BY + 2);

&#x20; const t = gl.createTexture();

&#x20; gl.bindTexture(gl.TEXTURE\_2D, t);

&#x20; gl.texImage2D(gl.TEXTURE\_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED\_BYTE, c);

&#x20; gl.generateMipmap(gl.TEXTURE\_2D);

&#x20; gl.texParameteri(gl.TEXTURE\_2D, gl.TEXTURE\_MIN\_FILTER, gl.LINEAR\_MIPMAP\_LINEAR);

&#x20; gl.texParameteri(gl.TEXTURE\_2D, gl.TEXTURE\_MAG\_FILTER, gl.LINEAR);

&#x20; gl.texParameteri(gl.TEXTURE\_2D, gl.TEXTURE\_WRAP\_S, gl.CLAMP\_TO\_EDGE);

&#x20; gl.texParameteri(gl.TEXTURE\_2D, gl.TEXTURE\_WRAP\_T, gl.CLAMP\_TO\_EDGE);

&#x20; return t;

}



/\*\*

&#x20;\* Sets up WebGL2 on the canvas and returns the frame drawer. The canvas fills the window (DPR capped at 2); the

&#x20;\* shader works in stage px, so the page's gradient runs on past the square's edges with no seam.

&#x20;\*/

export function createScene(cv: HTMLCanvasElement): Scene {

&#x20; const DPR = Math.min(2, window.devicePixelRatio || 1);

&#x20; // preserveDrawingBuffer keeps the last frame readable for screenshots and frame export.

&#x20; const gl = cv.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true });

&#x20; if (!gl) throw new Error("WebGL2 isn't available");



&#x20; const vs = compile(gl, gl.VERTEX\_SHADER, VS);

&#x20; const fs = compile(gl, gl.FRAGMENT\_SHADER, FS);

&#x20; const pr = gl.createProgram();

&#x20; gl.attachShader(pr, vs);

&#x20; gl.attachShader(pr, fs);

&#x20; gl.linkProgram(pr);

&#x20; gl.useProgram(pr);

&#x20; const vb = gl.createBuffer();

&#x20; gl.bindBuffer(gl.ARRAY\_BUFFER, vb);

&#x20; gl.bufferData(gl.ARRAY\_BUFFER, new Float32Array(\[-1, -1, 3, -1, -1, 3]), gl.STATIC\_DRAW);

&#x20; const al = gl.getAttribLocation(pr, "a");

&#x20; gl.enableVertexAttribArray(al);

&#x20; gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);

&#x20; const U = {} as Record<Uniform, WebGLUniformLocation | null>;

&#x20; for (const n of UNIFORMS) U\[n] = gl.getUniformLocation(pr, n);

&#x20; const tex = labelTexture(gl);



&#x20; // where the stage sits in the canvas: its top-left corner in device px, and device px per stage px

&#x20; let off = \[0, 0];

&#x20; let scale = DPR;

&#x20; const layout = (fit: number) => {

&#x20;   const w = window.innerWidth;

&#x20;   const h = window.innerHeight;

&#x20;   cv.width = Math.round(w \* DPR);

&#x20;   cv.height = Math.round(h \* DPR);

&#x20;   off = \[((w - STAGE \* fit) / 2) \* DPR, ((h - STAGE \* fit) / 2) \* DPR];

&#x20;   scale = DPR \* fit;

&#x20; };



&#x20; const draw = (st: SceneState, t: number) => {

&#x20;   gl.viewport(0, 0, cv.width, cv.height);

&#x20;   gl.uniform2f(U.uRes, cv.width, cv.height);

&#x20;   gl.uniform2f(U.uOff, off\[0], off\[1]);

&#x20;   gl.uniform1f(U.uDpr, scale);

&#x20;   gl.uniform1f(U.uT, t);

&#x20;   gl.uniform1f(U.uLoop, LOOP);

&#x20;   gl.uniform4f(U.uBtn, BX, BY, BW, BH);

&#x20;   gl.uniform1f(U.uRad, BR);

&#x20;   // the bulge flattens while the click surges

&#x20;   gl.uniform3f(U.uCur, st.sx, st.sy, st.hv \* (1 - st.glob));

&#x20;   gl.uniform3fv(U.uTr, st.tr);

&#x20;   gl.uniform4f(U.uPulse, st.px, st.py, st.pz, st.glob);

&#x20;   gl.uniform2f(U.uLab, st.la, st.lb);

&#x20;   gl.uniform1i(U.uTex, 0);

&#x20;   gl.drawArrays(gl.TRIANGLES, 0, 3);

&#x20; };



&#x20; const dispose = () => {

&#x20;   gl.deleteTexture(tex);

&#x20;   gl.deleteBuffer(vb);

&#x20;   gl.deleteProgram(pr);

&#x20;   gl.deleteShader(vs);

&#x20;   gl.deleteShader(fs);

&#x20; };



&#x20; return { draw, layout, dispose };

}

```



\## Motion

\*\*The demo (8-s loop).\*\* The drawn pointer follows `KP` (time, x, y), cubic in-out between points:



| Time (s) | Pointer | What happens |

|---|---|---|

| 0 – 0.7 | rests at (860, 820), below right of the pill | the idle pool, swelling slowly |

| 0.7 – 1.6 | → (700, 560) | hover fades in over 1.35 – 1.8 s (quintic out): the bulge rises, trailing the pointer 0.16 s behind |

| 1.6 – 3.1 | → (400, 548) | the wake: a ring every 0.075 s along the path, the label bending through them |

| 3.1 – 3.5 | → (470, 540) | |

| 3.6 | click at (470, 540) | the pointer dips to 88% over 0.24 s (`sin`); the surge peaks at 0.18 s and falls over 0.55 s; hover fades out over 0.3 s |

| 3.85 – 4.5 | | three waves cross the button; "Get access" dissolves (0.3 – 0.65 s after the click) |

| 4.35 – 4.95 | | "You're in" surfaces (0.75 – 1.35 s after the click) |

| 4.9 – 6.2 | → (860, 820) | the pointer leaves |

| 6.9 – 7.4 | | "You're in" sinks (3.3 – 3.8 s after the click) |

| 7.2 – 7.8 | | "Get access" comes back (3.6 – 4.2 s) |

| 8 | rests at (860, 820) | the loop restarts at 0 (seamless: the swell repeats every 8 s, the click is over) |



In the demo the wake is a pure function of t: ring k's age is `k × .075 + frac(t / .075) × .075`, at the pointer's

position that long ago, shown only if the pointer was hovering, over the pill and moving more than 6 px per 50 ms.



\*\*Live mode (after the hand-over).\*\* The first `pointermove` on the window (or a click on the button) switches to

live mode for good and hides the drawn pointer; the bulge starts where the pointer is. Then, each frame (dt clamped

to 0 – 50 ms): hover eases towards 1 over the pill and 0 outside (`1 − exp(−6 dt)`); the bulge follows the pointer

(`1 − exp(−7 dt)`); every 0.075 s, if the pointer is over the pill and has moved more than 4 px since the last ring,

a ring is dropped there (at most 14; each lives 1.1 s). A click restarts the click from its first frame at the

pointer (a keyboard click, with no pointer, starts from the button's centre) and lasts 4.4 s with the demo's phases.

The swell and the dither keep the 8-s loop clock. The pointer is mapped to stage px through the stage's bounding box,

so it works at any `--fit`.



\*\*Modes.\*\*

\- `window.\_\_render(t)` draws the demo at t seconds (wrapping every `window.\_\_LOOP` = 8), pointer included.

\- `?rec` in the URL (or `window.\_\_RENDERING\_\_ = true` before load): no frame loop and no listeners; t = 0 is drawn

&#x20; and you call `\_\_render(t)` yourself. That's the frame-exact export mode.

\- Reduced motion: the t = 0 still (idle button, no drawn pointer) and no demo; moving the pointer or clicking the

&#x20; button starts live mode.



\*\*`src/lib/timeline.ts`\*\*:

```ts

import { inPill } from "./geometry";

import { clamp, eIO, eOut, lerp } from "./math";



/\*\* The scripted demo loops every 8 s; the surface swell repeats on the same period. \*/

export const LOOP = 8;



/\*\* The demo pointer's path: \[time s, x, y] in stage px, eased in-out between points. \*/

const KP: readonly (readonly \[number, number, number])\[] = \[

&#x20; \[0, 860, 820],

&#x20; \[0.7, 860, 820],

&#x20; \[1.6, 700, 560],

&#x20; \[3.1, 400, 548],

&#x20; \[3.5, 470, 540],

&#x20; \[4.9, 470, 540],

&#x20; \[6.2, 860, 820],

&#x20; \[8, 860, 820],

];



/\*\* The demo clicks at 3.6 s, at (470, 540). A click plays for 4.4 s. \*/

export const T\_CLICK = 3.6;

const CLICK\_AT = \[470, 540] as const;

export const CLICK\_LEN = 4.4;



/\*\* The wake: 14 rings, one dropped every 0.075 s while the pointer moves over the pill. \*/

export const WAKE = 14;

export const WAKE\_STEP = 0.075;



/\*\* Where the demo pointer is at time t (wraps around the loop). \*/

export function curAt(t: number): \[number, number] {

&#x20; t = ((t % LOOP) + LOOP) % LOOP;

&#x20; for (let i = 0; i < KP.length - 1; i++) {

&#x20;   const \[a, x0, y0] = KP\[i];

&#x20;   const \[b, x1, y1] = KP\[i + 1];

&#x20;   if (t <= b) {

&#x20;     const u = eIO((t - a) / (b - a));

&#x20;     return \[lerp(x0, x1, u), lerp(y0, y1, u)];

&#x20;   }

&#x20; }

&#x20; return \[KP\[0]\[1], KP\[0]\[2]];

}



/\*\*

&#x20;\* A click, a seconds after it (−1: none). pz: the waves' clock; glob: the surge (up in 0.18 s, down over 0.55 s);

&#x20;\* la, lb: how much of "Get access" / "You're in" shows. "Get access" dissolves from 0.3 s, "You're in" surfaces from

&#x20;\* 0.75 s, sinks from 3.3 s, and "Get access" comes back from 3.6 s.

&#x20;\*/

export function clickState(a: number) {

&#x20; if (a < 0 || a > CLICK\_LEN) return { pz: -1, glob: 0, la: 1, lb: 0 };

&#x20; const glob = a < 0.18 ? eOut(a / 0.18) : 1 - eIO((a - 0.18) / 0.55);

&#x20; const la = 1 - eOut((a - 0.3) / 0.35);

&#x20; const lb = eIO((a - 0.75) / 0.6) \* (1 - eIO((a - 3.3) / 0.5));

&#x20; const la2 = eIO((a - 3.6) / 0.6);

&#x20; return { pz: a, glob, la: Math.max(la, la2), lb };

}



/\*\* The demo's hover: in from 1.35 s, out from 3.6 s (the click). \*/

const hvAt = (t: number) => eOut(clamp((t - 1.35) / 0.45)) \* (1 - eIO(clamp((t - 3.6) / 0.3)));



/\*\*

&#x20;\* One moment of the scene's input, in stage px. cx, cy: the pointer; sx, sy: where the bulge is (it trails the

&#x20;\* pointer); hv: hover 0–1; tr: the wake, 14 × (x, y, age s; age −1 = no ring); px, py: the click point; pz, glob,

&#x20;\* la, lb: see clickState; press: the demo pointer's press (0–1).

&#x20;\*/

export type SceneState = {

&#x20; cx: number;

&#x20; cy: number;

&#x20; sx: number;

&#x20; sy: number;

&#x20; hv: number;

&#x20; tr: Float32Array;

&#x20; px: number;

&#x20; py: number;

&#x20; pz: number;

&#x20; glob: number;

&#x20; la: number;

&#x20; lb: number;

&#x20; press: number;

};



/\*\* The scripted demo at loop time t (0 ≤ t < LOOP). The bulge trails the pointer by 0.16 s. \*/

export function demo(t: number): SceneState {

&#x20; const \[cx, cy] = curAt(t);

&#x20; const \[sx, sy] = curAt(t - 0.16);

&#x20; const tr = new Float32Array(WAKE \* 3);

&#x20; for (let k = 0; k < WAKE; k++) {

&#x20;   const ag = k \* WAKE\_STEP + ((t / WAKE\_STEP) % 1) \* WAKE\_STEP;

&#x20;   const tt = t - ag;

&#x20;   const \[x, y] = curAt(tt);

&#x20;   const w = hvAt(tt);

&#x20;   const \[x2, y2] = curAt(tt - 0.05);

&#x20;   const mv = Math.min(Math.hypot(x - x2, y - y2) / 6, 1);

&#x20;   tr\[k \* 3] = x;

&#x20;   tr\[k \* 3 + 1] = y;

&#x20;   tr\[k \* 3 + 2] = w \* mv > 0.05 \&\& inPill(x, y) ? ag : -1;

&#x20; }

&#x20; const hv = hvAt(t);

&#x20; const a = t >= T\_CLICK ? t - T\_CLICK : -1;

&#x20; const cs = clickState(a);

&#x20; return {

&#x20;   cx,

&#x20;   cy,

&#x20;   sx,

&#x20;   sy,

&#x20;   hv,

&#x20;   tr,

&#x20;   px: CLICK\_AT\[0],

&#x20;   py: CLICK\_AT\[1],

&#x20;   ...cs,

&#x20;   press: a >= 0 \&\& a < 0.24 ? Math.sin((Math.PI \* a) / 0.24) : 0,

&#x20; };

}

```



\*\*`src/lib/engine.ts`\*\*:

```ts

import { BX, BY, STAGE, inPill } from "./geometry";

import { clamp } from "./math";

import type { Scene } from "./scene";

import { CLICK\_LEN, LOOP, WAKE, WAKE\_STEP, clickState, demo, type SceneState } from "./timeline";



declare global {

&#x20; interface Window {

&#x20;   /\*\* Draws the scripted demo at any moment: \_\_render(t), t in seconds (wraps every \_\_LOOP). Set once the font is in. \*/

&#x20;   \_\_render?: (t: number) => void;

&#x20;   /\*\* The demo's length in seconds (8). \*/

&#x20;   \_\_LOOP?: number;

&#x20;   /\*\* Set it before the page loads (or open the page with ?rec) to keep the page still and call \_\_render(t) yourself. \*/

&#x20;   \_\_RENDERING\_\_?: boolean;

&#x20; }

}



type Parts = { stage: HTMLElement; button: HTMLButtonElement; cursor: SVGSVGElement };



/\*\* Live-mode tuning: hover eases in and out at rate 6 /s, the bulge follows the pointer at rate 7 /s. \*/

const HOVER\_RATE = 6;

const FOLLOW\_RATE = 7;

/\*\* A ring of the wake lives 1.1 s; the pointer must have moved 4 px since the last one to drop a new one. \*/

const WAKE\_LIFE = 1.1;

const WAKE\_GAP = 4;



/\*\*

&#x20;\* Runs the button: the 8-s scripted demo with its own pointer until the real pointer moves (or the button is

&#x20;\* clicked), then the real pointer drives the bulge and the wake and clicks send the waves. Reduced motion: one still

&#x20;\* frame until the pointer takes over. Returns a function that stops everything.

&#x20;\*/

export function run(scene: Scene, { stage, button, cursor }: Parts): () => void {

&#x20; const wrap = (t: number) => ((t % LOOP) + LOOP) % LOOP;

&#x20; const pointer = (st: SceneState) => {

&#x20;   cursor.style.transform = `translate(${st.cx - 2}px,${st.cy - 2}px) scale(${1 - 0.12 \* st.press})`;

&#x20; };

&#x20; const still = (t: number) => {

&#x20;   const st = demo(wrap(t));

&#x20;   scene.draw(st, wrap(t));

&#x20;   pointer(st);

&#x20; };

&#x20; window.\_\_render = still;

&#x20; window.\_\_LOOP = LOOP;



&#x20; const rec = window.\_\_RENDERING\_\_ || new URLSearchParams(location.search).has("rec");

&#x20; if (rec) {

&#x20;   still(0);

&#x20;   return () => {

&#x20;     if (window.\_\_render === still) window.\_\_render = undefined;

&#x20;   };

&#x20; }



&#x20; const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

&#x20; let live = false;

&#x20; let lp = { x: STAGE / 2, y: 900 };

&#x20; let ls = { x: STAGE / 2, y: 900 };

&#x20; let lhv = 0;

&#x20; let clickT: number | null = null;

&#x20; let cpos = { x: BX, y: BY };

&#x20; const trail: { x: number; y: number; t: number }\[] = \[];

&#x20; let lastTr = 0;

&#x20; let lastNow: number | null = null;

&#x20; let raf = 0;

&#x20; const t0 = performance.now() / 1000;



&#x20; const frame = () => {

&#x20;   const now = performance.now() / 1000;

&#x20;   const t = wrap(now - t0);

&#x20;   if (!live) still(t);

&#x20;   else {

&#x20;     const dt = lastNow === null ? 1 / 60 : clamp(now - lastNow, 0, 0.05);

&#x20;     const over = inPill(lp.x, lp.y);

&#x20;     lhv += ((over ? 1 : 0) - lhv) \* (1 - Math.exp(-dt \* HOVER\_RATE));

&#x20;     ls.x += (lp.x - ls.x) \* (1 - Math.exp(-dt \* FOLLOW\_RATE));

&#x20;     ls.y += (lp.y - ls.y) \* (1 - Math.exp(-dt \* FOLLOW\_RATE));

&#x20;     const a = clickT === null ? -1 : now - clickT;

&#x20;     if (a > CLICK\_LEN) clickT = null;

&#x20;     if (now - lastTr > WAKE\_STEP) {

&#x20;       lastTr = now;

&#x20;       if (over \&\& (!trail.length || Math.hypot(lp.x - trail\[0].x, lp.y - trail\[0].y) > WAKE\_GAP))

&#x20;         trail.unshift({ x: lp.x, y: lp.y, t: now });

&#x20;       if (trail.length > WAKE) trail.pop();

&#x20;     }

&#x20;     const tr = new Float32Array(WAKE \* 3).fill(-1);

&#x20;     trail.forEach((q, k) => {

&#x20;       tr\[k \* 3] = q.x;

&#x20;       tr\[k \* 3 + 1] = q.y;

&#x20;       tr\[k \* 3 + 2] = now - q.t < WAKE\_LIFE ? now - q.t : -1;

&#x20;     });

&#x20;     scene.draw({ cx: lp.x, cy: lp.y, sx: ls.x, sy: ls.y, tr, hv: lhv, px: cpos.x, py: cpos.y, ...clickState(a), press: 0 }, t);

&#x20;   }

&#x20;   lastNow = now;

&#x20;   raf = requestAnimationFrame(frame);

&#x20; };



&#x20; const takeOver = () => {

&#x20;   if (live) return;

&#x20;   live = true;

&#x20;   cursor.style.display = "none";

&#x20;   if (reduce \&\& !raf) raf = requestAnimationFrame(frame);

&#x20; };

&#x20; const toStage = (e: PointerEvent) => {

&#x20;   const r = stage.getBoundingClientRect();

&#x20;   return { x: ((e.clientX - r.left) \* STAGE) / r.width, y: ((e.clientY - r.top) \* STAGE) / r.height };

&#x20; };

&#x20; const onMove = (e: PointerEvent) => {

&#x20;   if (!live) {

&#x20;     takeOver();

&#x20;     ls = toStage(e);

&#x20;   }

&#x20;   lp = toStage(e);

&#x20; };

&#x20; // Your action goes here too: this is the button's click (pointer, Enter or Space).

&#x20; const onClick = (e: MouseEvent) => {

&#x20;   takeOver();

&#x20;   clickT = performance.now() / 1000;

&#x20;   // a keyboard click has no pointer: the waves start from the button's centre

&#x20;   cpos = e.detail === 0 ? { x: BX, y: BY } : { ...lp };

&#x20; };

&#x20; window.addEventListener("pointermove", onMove);

&#x20; button.addEventListener("click", onClick);



&#x20; if (reduce) {

&#x20;   still(0);

&#x20;   cursor.style.display = "none";

&#x20; } else raf = requestAnimationFrame(frame);



&#x20; return () => {

&#x20;   cancelAnimationFrame(raf);

&#x20;   window.removeEventListener("pointermove", onMove);

&#x20;   button.removeEventListener("click", onClick);

&#x20;   if (window.\_\_render === still) window.\_\_render = undefined;

&#x20; };

}

```



\*\*`src/lib/fonts.ts`\*\*:

```ts

/\*\* Waits for Geist 600 (the labels are drawn into the label texture with it), at most 3 s. \*/

export function loadFonts(): Promise<void> {

&#x20; const font = document.fonts.load("600 40px 'Geist'").then(

&#x20;   () => undefined,

&#x20;   () => undefined,

&#x20; );

&#x20; const cap = new Promise<void>((r) => setTimeout(r, 3000));

&#x20; return Promise.race(\[font, cap]);

}

```



\*\*`src/lib/math.ts`\*\*:

```ts

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const lerp = (a: number, b: number, u: number) => a + (b - a) \* u;



/\*\* Quintic ease-out. \*/

export const eOut = (u: number) => 1 - Math.pow(1 - clamp(u), 5);

/\*\* Cubic ease-in-out. \*/

export const eIO = (u: number) => {

&#x20; u = clamp(u);

&#x20; return u < 0.5 ? 4 \* u \* u \* u : 1 - Math.pow(-2 \* u + 2, 3) / 2;

};

```



\## Build order

1\. Create the project, clean the scaffold, set `strict`.

2\. Add `tokens.css`, `global.css`, `vite.config.ts` and `index.html` (the scaffold's `main.tsx` and `App.tsx` still

&#x20;  import the deleted files, so the page only works again after step 3).

3\. Add `main.tsx`, `App`, `content.ts`, `FerrofluidButton` (+ its CSS module) and all of `src/lib/`: the light page

&#x20;  shows at once, the button a moment later (once the font has loaded) and the demo plays. Check still moments with

&#x20;  `?rec` in the URL and `\_\_render(0.5)`, `\_\_render(2.5)`, `\_\_render(3.9)`, `\_\_render(5.5)` in the console.

4\. Check the hand-over (move the mouse, hover, click, Tab + Enter), a few window sizes, reduced motion,

&#x20;  `npm run build` and `npm run lint`.

After each step: run the project and check it before going on.



\## Done when

\- \[ ] No added dependencies (React and React DOM only); `npm run build` and `npm run lint` pass; no console errors

&#x20;     or warnings.

\- \[ ] The label is Geist from the font file (in DevTools → Network the woff2 loads; not a system fallback).

\- \[ ] Colour checks are screenshot values in a 1080 × 1080 window with `?rec` and `\_\_render(t)`, ±3 levels (your GPU

&#x20;     may round the dither a little differently; positions ±2 px).

\- \[ ] t = 0.5: the pool at (540, 560) about `#040405`, the rim reflection at (540, 474) about `#151515`, the page at

&#x20;     (540, 200) `#f1f0ee` and in the corner (10, 10) about `#e8e7e5`, the shadow at (540, 640) about `#dad9d7`;

&#x20;     "Get access" spans about x 437 – 643, y 521 – 549 in near-white; the drawn pointer's tip at (860, 820).

\- \[ ] t = 2.5: a bulge and rings of the wake left of centre, the label bent through them.

\- \[ ] t = 3.9: the surge has dropped and waves spread from (470, 540); (540, 560) about `#3c3c3b`.

\- \[ ] t = 5.5: "You’re in" centred, spanning about x 459 – 618, y 521 – 549; a calm pool.

\- \[ ] t = 8 looks exactly like t = 0 (seamless loop).

\- \[ ] Move the real mouse: the drawn pointer disappears, the liquid bulges under your pointer over the pill and rings

&#x20;     trail it; click: the waves play, "You’re in" shows and "Get access" returns after about 4 s; Tab focuses the

&#x20;     button (dark ring), Enter plays the click from the centre.

\- \[ ] Windows smaller than 1080 show the whole square, scaled down; larger ones show it at 1080 px, and the page's

&#x20;     gradient continues to the window's edges with no visible square.

\- \[ ] Reduced motion shows the idle still and nothing moves until you move the pointer.

\- \[ ] In development (StrictMode) the loop runs once (one animation frame callback per frame, not two).



\## Make it yours

\- \*\*Labels:\*\* `LABEL` and `DONE` in `src/content.ts` (drawn into the texture in `labelTexture()`, `scene.ts`); keep

&#x20; them short enough to fit the pill at 40 px.

\- \*\*The action:\*\* `onClick` in `src/lib/engine.ts` plays the click; call your own code there (or listen for the

&#x20; button's `click`).

\- \*\*Size and position:\*\* `BX`, `BY`, `BW`, `BH`, `BR` in `src/lib/geometry.ts` and the same box in `tokens.css`

&#x20; (`--btn-\*`). The bulge (40 px), the rings (26 px, 150 px/s) and the waves (48 px, 230 px/s) are in stage px: scale

&#x20; them with the pill.

\- \*\*Feel:\*\* the wake loop and the click's waves inside `H()` (`shaders.ts`); `HOVER\_RATE`, `FOLLOW\_RATE`,

&#x20; `WAKE\_LIFE` in `engine.ts`; the click's phases in `clickState()` and the demo's path `KP`, `T\_CLICK` and `LOOP` in

&#x20; `timeline.ts`.

\- \*\*Look:\*\* the studio lights in `env()` and the glint `L` in `main()`; the liquid's base colour `vec3(.012, .012,

&#x20; .014)`; the page colour (`bg`, and `--page` in `tokens.css`).



