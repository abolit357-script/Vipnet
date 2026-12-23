\# lens-switch — build prompt (AI chat)

<!--⁠‌​​​‌‌‌​​‌​‌‌​‌​​‌​​​‌‌​‌‌​​​​​​​​‌‌‌​​‌​‌​​​​‌​⁠ uberdesigner prompt format v1 · lens-switch · v1.1.0 · chat -->



\## How to answer (read this first)

This prompt is for an AI chat, such as Claude, ChatGPT or Gemini. The person reading your answer may not code, and

they should see the finished page as a live preview right in the chat.

\- \*\*Answer with the page itself: one complete, self-contained HTML file.\*\* There is no project, no folder, no npm, no

&#x20; build step and no zip. Write the file yourself, in your reply. Don't use a code-running, sandbox or file tool to

&#x20; write, test or package it.

&#x20; - \*\*In Claude:\*\* put it in one HTML artifact (`text/html`, not React).

&#x20; - \*\*In ChatGPT:\*\* put it in one `html` code block, so the reader can press \*\*Preview\*\*. The whole file goes in that

&#x20;   one block. Don't split it across blocks.

&#x20; - \*\*Anywhere else:\*\* put it in one `html` code block.

\- The file is about 36 kB, which fits in one reply. Write all of it. Don't shorten it, skip parts, or write "rest

&#x20; unchanged" or "same as above".

\- Before the file, write one short sentence about what you're building. After it, add this line for the reader, as

&#x20; written:

&#x20; - "Open the preview full screen to see the switch at full size, then click anywhere (or press Space) to switch it on and off, and move the pointer to tilt it; left alone, it switches itself on and off."

\- Use every value below as written. If you can render the page, check it against "Done when"; don't tune anything by

&#x20; eye.



\## Goal

You're building a single full-screen interactive UI piece: \*\*a light switch made of glass\*\*, on a dark stage. A

frosted glass track (a 560 × 220 pill) has a row of 25 engraved ticks along its middle. Its knob is a solid glass

sphere (196 px) that works as a real magnifying lens: the ticks under it are drawn magnified in its middle and

squeezed towards its rim, continuous with the track at the edge and never flipped. Where the knob rests, a pixel

glyph is engraved on the track: a moon at the off end, a sun at the on end (17 × 17 grid, 3.2 px squares every 4 px;

only one glyph exists at a time). The sphere magnifies the glyph under it with the same barrel distortion, drawn on

a canvas inside the knob. On every switch the glyph's pixels lift off, stream along the track into the lens and

re-form as the other glyph (a pixel morph with a burst and a shrink at mid-flight). Switched on, the knob springs to

the right and stretches up to 14 % wider at speed, a thin warm filament flickers on inside the track from the left

end up to the knob's centre and glows through the frost, the ticks left of the knob catch the light and fade with

distance, the track's top rim warms, a warm halo slides behind the switch, a thin caustic crescent lights the sphere's

lower rim, and the room itself (the page and the stage's backdrop) lifts from black to a dim warm grey with the light,

flicker included. A rim light (an SVG arc just outside the sphere) orbits it: half a turn anticlockwise per switch,

at the top when on and at the bottom when off, a faint cool trace when off and warm when on; it also lights the glass

from its side. The whole switch is enlarged 1.32× and tilted in 3D: the pointer tilts it and moves the sphere's

highlights, and it sways slowly by itself. Click anywhere (or press Space or Enter) to toggle; left alone, it switches

itself on and off in a 5.2-second loop, and takes the loop back 4 s after the last click.

The design is a 1080 × 1080 stage that scales to fit the window (it fills the window's shorter side) and stays

centred; the backdrop runs on past the stage to the window's edges. There is no text, no image and no font:

everything is CSS plus two small SVGs and two canvases, and one script writes numbers into them every frame. Match

everything below exactly: layout, colours, layers, every motion number and the order of every calculation.



\## Build target

\- One HTML file: `<!doctype html>`, the `<head>`, one inline `<style>`, the markup, one inline `<script>` at the end of

&#x20; `<body>`. Plain HTML, CSS and JavaScript: no React, no TypeScript, no `import`, no modules, no libraries, no CSS

&#x20; framework.

\- There are \*\*no outside files\*\* at all: no fonts, no libraries, no images, no icons, no other hosts. The page is the

&#x20; one file.

\- Most of the file is given below as exact blocks. Copy each block character for character, comments included: don't

&#x20; reformat it, re-indent it, rename anything or add anything.

\- Order inside the file, blank lines included. Each bracketed line stands for a block given below; every block starts

&#x20; on its own line, right after the line before it:

&#x20; ```

&#x20; <!doctype html>

&#x20; <html lang="en">

&#x20; <head>

&#x20; \[the head tags, below]

&#x20; <style>

&#x20; \[the tokens block, under Design tokens]



&#x20; \[the style block, under Layout]

&#x20; </style>

&#x20; </head>

&#x20; <body>



&#x20; \[the markup, under Layout]



&#x20; <script>

&#x20; \[script part 1, under Motion]



&#x20; \[script part 2, written from the Motion spec]

&#x20; </script>

&#x20; </body>

&#x20; </html>

&#x20; ```

\- Page title "Lens Switch — Glass light switch". The head tags (inside `<head>`, before `<style>`):

```html

<meta charset="utf-8">

<meta name="viewport" content="width=device-width, initial-scale=1">

<title>Lens Switch — Glass light switch</title>

<meta name="description" content="A light switch made of glass: a frosted track with a warm filament and a glass sphere that magnifies like a lens, turning a pixel moon into a pixel sun. Click to toggle, move to tilt.">

<link rel="icon" href="data:,">

```

\- Visual values live as CSS variables on `:root` (the tokens block). Motion numbers live as named constants at the top

&#x20; of the script (they're in part 1). Per-frame updates write straight to the DOM; there is no framework and no state

&#x20; object besides the switch's own.



\## Design tokens

\*\*Scale.\*\* The design is a \*\*1080 × 1080 stage\*\*. One design px is `--u` = `min(100vw, 100svh) / 1080`, defined on

`:root`, so the stage fills the window's shorter side and every length below is `calc(N \* var(--u))` ("N" in the

text). There is no phone layout and no media query: the same page scales from a phone to a wide window. These stay

as they are, because they live in other spaces: `--rig-scale`, `--squash-y`, `--spark-opacity` (plain numbers), the

tilt angles (degrees), the plain-number alphas (`--pixel-glow-alpha`, `--lit-wash`, `--lit-wash-cold`,

`--lit-edge-alpha`, `--rim-cold-alpha`), the bare rgb channels (`--tick-warm`, `--pixel-glow`, `--lit-warm`, `--lit-cold`),

`--lit-reach` (a percentage), and the SVG stroke widths `--refraction-glow-width`, `--rim-glow-width`,

`--rim-core-width` (literal `px` of the knob's own 196-unit SVG space, which scales with the knob).



\*\*Colours.\*\* The page is near-black (`--page` `#060607`); the backdrop is a soft spot of light just above the stage's

centre (`#161618` → `#0a0a0b` → the page colour), painted on the window and again on the stage so the halo blends onto

it; with the light on, `--backdrop-lit` (the same spot as a dim warm grey, `#3a3631` → `#26231f` → `#191714`) fades in

over it. The glass is white at very low alpha (track `--track-glass`, ticks `--tick-cold`). The light is

warm: `--tick-warm` is bare rgb channels (`255, 238, 218`) so a tick can take an alpha, the filament is `#fff6ea` →

`#fffaf2`, and the washes and shadows are `rgba(255, 2xx, 1xx, …)`. The sphere is near-black glass lightening to a

cool grey rim (`--knob-glass`).



\*\*Typography.\*\* None: there is no text on the page, so no font is loaded.



The tokens block, `:root` and every design value of the page. Put it first in `<style>`, exactly as given:

```css

/\* Design tokens. Every design value of the page. Lengths are design px of the 1080 x 1080 stage times --u. \*/

:root {

&#x20; /\* Scale: one design px of the 1080 x 1080 stage. The stage fills the window's shorter side. \*/

&#x20; --u: calc(min(100vw, 100svh) / 1080);

&#x20; --stage: calc(1080 \* var(--u));



&#x20; /\* Page and backdrop: a soft spot of light just above the stage's centre, running on to the window's edges \*/

&#x20; --page: #060607;

&#x20; --backdrop: radial-gradient(

&#x20;   calc(756 \* var(--u)) calc(648 \* var(--u)) at 50% calc(50% - 43.2 \* var(--u)),

&#x20;   #161618 0%,

&#x20;   #0a0a0b 62%,

&#x20;   var(--page) 100%

&#x20; );



&#x20; /\* The room with the light on: the same spot, lifted to a dim warm grey \*/

&#x20; --backdrop-lit: radial-gradient(

&#x20;   calc(756 \* var(--u)) calc(648 \* var(--u)) at 50% calc(50% - 43.2 \* var(--u)),

&#x20;   #3a3631 0%,

&#x20;   #26231f 62%,

&#x20;   #191714 100%

&#x20; );



&#x20; /\* The warm halo on the stage behind the switch, sliding with the knob \*/

&#x20; --halo-x: calc(190 \* var(--u));

&#x20; --halo-y: calc(340 \* var(--u));

&#x20; --halo-w: calc(700 \* var(--u));

&#x20; --halo-h: calc(400 \* var(--u));

&#x20; --halo-travel: calc(120 \* var(--u));

&#x20; --halo: radial-gradient(closest-side, rgba(255, 214, 170, 0.09), rgba(255, 214, 170, 0));



&#x20; /\* The rig: the switch, enlarged and tilted in 3D \*/

&#x20; --perspective: calc(1400 \* var(--u));

&#x20; --rig-scale: 1.32;

&#x20; --tilt-rest: 10deg;

&#x20; --tilt-x: 6deg;

&#x20; --tilt-y: 8deg;



&#x20; /\* Track: frosted glass \*/

&#x20; --track-x: calc(260 \* var(--u));

&#x20; --track-y: calc(430 \* var(--u));

&#x20; --track-w: calc(560 \* var(--u));

&#x20; --track-h: calc(220 \* var(--u));

&#x20; --track-radius: calc(110 \* var(--u));

&#x20; --track-glass: linear-gradient(

&#x20;   180deg,

&#x20;   rgba(255, 255, 255, 0.07),

&#x20;   rgba(255, 255, 255, 0.015) 55%,

&#x20;   rgba(255, 255, 255, 0.035)

&#x20; );

&#x20; --track-shade: inset 0 calc(24 \* var(--u)) calc(46 \* var(--u)) calc(-26 \* var(--u)) rgba(0, 0, 0, 0.85);



&#x20; /\* The warm wash of light inside the track, up to just past the knob's centre \*/

&#x20; --wash-reach: calc(40 \* var(--u));

&#x20; --wash: radial-gradient(

&#x20;   60% 70% at 78% 50%,

&#x20;   rgba(255, 222, 186, 0.16),

&#x20;   rgba(255, 222, 186, 0.04) 55%,

&#x20;   rgba(255, 222, 186, 0) 80%

&#x20; );



&#x20; /\* Filament: a thin warm line up to the knob's centre, and its diffuse glow in the frost \*/

&#x20; --filament-x: calc(64 \* var(--u));

&#x20; --filament-y: calc(109 \* var(--u));

&#x20; --filament-h: calc(2 \* var(--u));

&#x20; --filament-radius: var(--u);

&#x20; --filament: linear-gradient(90deg, rgba(255, 243, 226, 0), #fff6ea 18%, #fffaf2);

&#x20; --filament-shine: 0 0 calc(4 \* var(--u)) 0 rgba(255, 246, 232, 0.95),

&#x20;   0 0 calc(14 \* var(--u)) calc(2 \* var(--u)) rgba(255, 214, 170, 0.55),

&#x20;   0 0 calc(34 \* var(--u)) calc(6 \* var(--u)) rgba(255, 190, 140, 0.22);

&#x20; --filament-glow-y: calc(96 \* var(--u));

&#x20; --filament-glow-h: calc(28 \* var(--u));

&#x20; --filament-glow-radius: calc(14 \* var(--u));

&#x20; --filament-glow: radial-gradient(100% 50% at 70% 50%, rgba(255, 226, 190, 0.22), rgba(255, 226, 190, 0));



&#x20; /\* Engraved ticks: short and tall, crossing the filament's line \*/

&#x20; --tick-w: calc(1.5 \* var(--u));

&#x20; --tick-radius: var(--u);

&#x20; --tick-y: calc(100 \* var(--u));

&#x20; --tick-h: calc(20 \* var(--u));

&#x20; --tick-tall-y: calc(92 \* var(--u));

&#x20; --tick-tall-h: calc(36 \* var(--u));

&#x20; --tick-cold: rgba(255, 255, 255, 0.09);

&#x20; --tick-warm: 255, 238, 218;



&#x20; /\* Knob: a solid glass sphere \*/

&#x20; --knob-y: calc(442 \* var(--u));

&#x20; --knob-d: calc(196 \* var(--u));

&#x20; --knob-glass: linear-gradient(

&#x20;     180deg,

&#x20;     rgba(255, 255, 255, 0) 36%,

&#x20;     rgba(255, 255, 255, 0.035) 50%,

&#x20;     rgba(255, 255, 255, 0) 64%

&#x20;   ),

&#x20;   radial-gradient(

&#x20;     circle at 50% 46%,

&#x20;     #0e0e10 0%,

&#x20;     #101012 52%,

&#x20;     #18181b 78%,

&#x20;     #2c2c30 93%,

&#x20;     #4a4a50 100%

&#x20;   );

&#x20; --squash-y: 0.35;



&#x20; /\* Highlights on the sphere, shifting against the tilt \*/

&#x20; --spec-x: calc(48 \* var(--u));

&#x20; --spec-y: calc(28 \* var(--u));

&#x20; --spec-w: calc(46 \* var(--u));

&#x20; --spec-h: calc(20 \* var(--u));

&#x20; --spec: radial-gradient(closest-side, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0));

&#x20; --spec-shift-x: calc(-9 \* var(--u));

&#x20; --spec-shift-y: calc(-7 \* var(--u));

&#x20; --spark-x: calc(58 \* var(--u));

&#x20; --spark-y: calc(40 \* var(--u));

&#x20; --spark-w: calc(14 \* var(--u));

&#x20; --spark-h: calc(8 \* var(--u));

&#x20; --spark: #fff;

&#x20; --spark-opacity: 0.9;

&#x20; --spark-shift-x: calc(-11 \* var(--u));

&#x20; --spark-shift-y: calc(-8 \* var(--u));

&#x20; --highlight-angle: -26deg;



&#x20; /\* What the lens shows (in the sphere's own 196-unit SVG space) \*/

&#x20; --lens-tick-cold: rgba(255, 255, 255, 0.2);

&#x20; --refraction-glow: #ffcf9e;

&#x20; --refraction-glow-width: 12px;

&#x20; --refraction-glow-opacity: 0.55;

&#x20; --refraction-core: #fff7ee;



&#x20; /\* The glyph seen through the lens glows once the light is on \*/

&#x20; --pixel-glow-blur: calc(3 \* var(--u));

&#x20; --pixel-glow: 255, 214, 170;

&#x20; --pixel-glow-alpha: 0.85;



&#x20; /\* The rim light shining into the sphere from its side (warm with the light on, a cold trace with it off) \*/

&#x20; --lit-reach: 50%;

&#x20; --lit-warm: 255, 214, 170;

&#x20; --lit-cold: 190, 205, 255;

&#x20; --lit-wash: 0.3;

&#x20; --lit-wash-cold: 0.07;

&#x20; --lit-edge: calc(2 \* var(--u));

&#x20; --lit-edge-blur: calc(5 \* var(--u));

&#x20; --lit-edge-alpha: 0.6;



&#x20; /\* The rim light round the sphere (SVG, in the sphere's 196-unit space) \*/

&#x20; --rim-glow-width: 9px;

&#x20; --rim-core-width: 2px;

&#x20; --rim-warm-glow: #ffb877;

&#x20; --rim-warm-core: #fff6ea;

&#x20; --rim-cold-glow: #7d8cff;

&#x20; --rim-cold-core: #dfe4ff;

&#x20; --rim-cold-alpha: 0.45;



&#x20; /\* Keyboard focus: a ring around the track \*/

&#x20; --focus: rgba(255, 255, 255, 0.55);

&#x20; --focus-width: calc(2 \* var(--u));

&#x20; --focus-offset: calc(10 \* var(--u));

}

```



\## Assets

There is nothing to load. The track, the knob and the highlights are CSS; the lens and the rim light are inline SVG;

the glyphs are drawn by the script on two `<canvas>` elements; the 25 track ticks and the 25 lens ticks are created by

the script (Motion, part 1). No photos, no videos, no textures, so there are no stand-ins to draw.



\## Layout — section by section

\*\*Markup.\*\* Write the body exactly like this, after the blank line that follows `<body>`. The class names and ids are

what the style and the script use:

```html

<main class="page">

&#x20; <div class="stage" role="switch" aria-checked="false" aria-label="Light" tabindex="0">

&#x20;   <div class="halo"></div>

&#x20;   <div class="rig">

&#x20;     <div class="track">

&#x20;       <div class="wash"></div>

&#x20;       <div class="ticks"></div>

&#x20;       <canvas class="track-pixels"></canvas>

&#x20;       <div class="filament-glow"></div>

&#x20;       <div class="filament"></div>

&#x20;       <div class="trim"></div>

&#x20;     </div>

&#x20;     <div class="knob">

&#x20;       <div class="inner"></div>

&#x20;       <svg class="lens" viewBox="0 0 196 196" aria-hidden="true">

&#x20;         <defs>

&#x20;           <filter id="lens-blur" filterUnits="userSpaceOnUse" x="-20" y="60" width="240" height="80"><feGaussianBlur stdDeviation="5"/></filter>

&#x20;           <clipPath id="lens-clip"><circle cx="98" cy="98" r="97"/></clipPath>

&#x20;         </defs>

&#x20;         <g clip-path="url(#lens-clip)" class="lens-ticks"></g>

&#x20;         <g class="refraction" clip-path="url(#lens-clip)">

&#x20;           <path class="glow" filter="url(#lens-blur)"/>

&#x20;           <path class="core"/>

&#x20;         </g>

&#x20;       </svg>

&#x20;       <canvas class="lens-pixels"></canvas>

&#x20;       <div class="caustic"></div>

&#x20;       <div class="lit"></div>

&#x20;       <div class="edge"></div>

&#x20;       <div class="spec"></div>

&#x20;       <div class="spark"></div>

&#x20;     </div>

&#x20;     <div class="rim">

&#x20;       <svg class="arc" viewBox="0 0 196 196" aria-hidden="true">

&#x20;         <defs>

&#x20;           <filter id="rim-blur" filterUnits="userSpaceOnUse" x="-60" y="-60" width="316" height="316"><feGaussianBlur stdDeviation="7"/></filter>

&#x20;         </defs>

&#x20;         <g class="cold">

&#x20;           <path class="rim-glow" d="M143.22015400625483 1.0250667870784582 A107 107 0 0 1 143.22015400625483 194.97493321292154" filter="url(#rim-blur)"/>

&#x20;           <path class="rim-core" d="M143.22015400625483 1.0250667870784582 A107 107 0 0 1 143.22015400625483 194.97493321292154"/>

&#x20;         </g>

&#x20;         <g class="warm">

&#x20;           <path class="rim-glow" d="M143.22015400625483 1.0250667870784582 A107 107 0 0 1 143.22015400625483 194.97493321292154" filter="url(#rim-blur)"/>

&#x20;           <path class="rim-core" d="M143.22015400625483 1.0250667870784582 A107 107 0 0 1 143.22015400625483 194.97493321292154"/>

&#x20;         </g>

&#x20;       </svg>

&#x20;     </div>

&#x20;   </div>

&#x20; </div>

</main>

```

`.ticks` (in the track) and `.lens-ticks` (in the lens) stay empty in the markup: the script fills each with its 25

ticks. The two `<canvas>` elements (`.track-pixels`, `.lens-pixels`) are sized and drawn by the script. The `.stage` is

the `role="switch"`; the script keeps its `aria-checked` up to date. The rim light's path appears four times, as

written: don't compute or merge it.



\*\*Style.\*\* Put this after the tokens block, with one blank line between them, exactly as given. Every rule is here:

don't add declarations (no `line-height`, `flex`, `display`, `will-change` or `z-index` that the block doesn't have):

```css

/\* Base \*/

\*, \*::before, \*::after { margin: 0; padding: 0; box-sizing: border-box; }

html, body { height: 100%; overflow: hidden; background: var(--page); cursor: pointer; }



/\* Page, stage, halo and rig \*/

.page {

&#x20; /\* Written every frame by the script; these are the switch at rest, off. \*/

&#x20; --fl: 0; --pos: 0; --kx: 272; --kc: 110; --sq: 0; --ix: 0; --iy: 0; --ra: 90; --gx: 0; --gy: 1;

&#x20; position: fixed; inset: 0; overflow: hidden; background: var(--backdrop); touch-action: none;

}

.stage {

&#x20; position: absolute; left: calc(50% - var(--stage) / 2); top: calc(50% - var(--stage) / 2);

&#x20; width: var(--stage); height: var(--stage); overflow: hidden;

&#x20; /\* the same backdrop again, so the halo blends onto it exactly as on the page \*/

&#x20; background: var(--backdrop); perspective: var(--perspective); outline: none;

}

/\* The room lifts to a dim warm grey with the light, flicker and all; on the page and again on the stage, like the backdrop \*/

.page::before, .stage::before { content: ""; position: absolute; inset: 0; background: var(--backdrop-lit); opacity: var(--fl); pointer-events: none; }

.stage:focus-visible { --focus-style: solid; }

.halo {

&#x20; position: absolute; left: var(--halo-x); top: var(--halo-y); width: var(--halo-w); height: var(--halo-h);

&#x20; border-radius: 50%; background: var(--halo); opacity: var(--fl);

&#x20; transform: translateX(calc((var(--pos) - 0.5) \* var(--halo-travel)));

}

.rig {

&#x20; position: absolute; left: 0; top: 0; width: var(--stage); height: var(--stage);

&#x20; transform-style: preserve-3d; transform-origin: 50% 50%;

&#x20; transform: scale(var(--rig-scale)) rotateX(calc(var(--tilt-rest) - var(--iy) \* var(--tilt-x))) rotateY(calc(var(--ix) \* var(--tilt-y)));

}



/\* Track \*/

.track {

&#x20; --filament-w: max(0px, var(--kc) \* var(--u) - var(--filament-x));

&#x20; position: absolute; left: var(--track-x); top: var(--track-y); width: var(--track-w); height: var(--track-h);

&#x20; border-radius: var(--track-radius); overflow: hidden; background: var(--track-glass);

&#x20; outline: var(--focus-width) var(--focus-style, none) var(--focus); outline-offset: var(--focus-offset);

}

.wash {

&#x20; position: absolute; left: 0; top: 0; width: calc(var(--kc) \* var(--u) + var(--wash-reach)); height: var(--track-h);

&#x20; background: var(--wash); opacity: var(--fl);

}

.tick {

&#x20; position: absolute; left: calc(var(--x) \* var(--u)); top: var(--tick-y); width: var(--tick-w); height: var(--tick-h);

&#x20; border-radius: var(--tick-radius); background: var(--tick-cold);

}

.tick\[data-tall] { top: var(--tick-tall-y); height: var(--tick-tall-h); }

/\* --a is written per tick while it's lit \*/

.tick\[data-lit] { background: rgba(var(--tick-warm), var(--a)); }

/\* The glyph's pixels, engraved; the script draws them \*/

.track-pixels { position: absolute; inset: 0; width: 100%; height: 100%; }

.filament-glow {

&#x20; position: absolute; left: var(--filament-x); top: var(--filament-glow-y); width: var(--filament-w); height: var(--filament-glow-h);

&#x20; border-radius: var(--filament-glow-radius); background: var(--filament-glow); opacity: var(--fl);

}

.filament {

&#x20; position: absolute; left: var(--filament-x); top: var(--filament-y); width: var(--filament-w); height: var(--filament-h);

&#x20; border-radius: var(--filament-radius); background: var(--filament); box-shadow: var(--filament-shine); opacity: var(--fl);

}

/\* The glass edge: its top rim warms up and every edge brightens with the light \*/

.trim {

&#x20; position: absolute; inset: 0; border-radius: var(--track-radius); pointer-events: none;

&#x20; box-shadow:

&#x20;   inset 0 calc(1.5 \* var(--u)) 0 rgba(255, calc(255 - 30 \* var(--fl)), calc(255 - 60 \* var(--fl)), calc(0.26 + 0.22 \* var(--fl))),

&#x20;   inset 0 calc(-1 \* var(--u)) 0 rgba(255, 255, 255, calc(0.07 + 0.12 \* var(--fl))),

&#x20;   inset 0 0 0 var(--u) rgba(255, 255, 255, calc(0.07 + 0.05 \* var(--fl))),

&#x20;   var(--track-shade);

}



/\* Knob \*/

.knob {

&#x20; position: absolute; left: calc(var(--kx) \* var(--u)); top: var(--knob-y); width: var(--knob-d); height: var(--knob-d);

&#x20; border-radius: 50%; overflow: hidden; background: var(--knob-glass);

&#x20; transform: scale(calc(1 + var(--sq)), calc(1 - var(--sq) \* var(--squash-y)));

}

/\* Faint light trapped in the glass \*/

.inner {

&#x20; position: absolute; inset: 0; border-radius: 50%;

&#x20; background: radial-gradient(circle at 60% 52%, rgba(255, 240, 222, calc(0.1 \* var(--fl))), rgba(255, 240, 222, 0) 60%);

}

/\* The glyph seen through the lens; it glows once the light is on \*/

.lens-pixels {

&#x20; position: absolute; left: 0; top: 0; width: var(--knob-d); height: var(--knob-d);

&#x20; filter: drop-shadow(0 0 var(--pixel-glow-blur) rgba(var(--pixel-glow), calc(var(--pixel-glow-alpha) \* var(--fl))));

}

/\* The light focused into a thin caustic crescent on the sphere's lower rim; it drifts against the tilt \*/

.caustic {

&#x20; position: absolute; inset: 0; border-radius: 50%;

&#x20; background: radial-gradient(

&#x20;   22% 6% at calc(66% - var(--ix) \* 4%) calc(88% - var(--iy) \* 2%),

&#x20;   rgba(255, 246, 232, calc(0.42 \* var(--fl))),

&#x20;   rgba(255, 214, 170, calc(0.1 \* var(--fl))) 55%,

&#x20;   rgba(255, 214, 170, 0) 100%

&#x20; );

}

/\* The rim light shining into the glass from its side: a wash, and a bright line along that edge \*/

.lit {

&#x20; --at: calc(50% + var(--gx) \* var(--lit-reach)) calc(50% + var(--gy) \* var(--lit-reach));

&#x20; position: absolute; inset: 0; border-radius: 50%;

&#x20; background: radial-gradient(70% 60% at var(--at), rgba(var(--lit-warm), calc(var(--lit-wash) \* var(--fl))), transparent 72%),

&#x20;   radial-gradient(70% 60% at var(--at), rgba(var(--lit-cold), calc(var(--lit-wash-cold) \* (1 - var(--fl)))), transparent 72%);

&#x20; box-shadow: inset calc(var(--gx) \* -1 \* var(--lit-edge)) calc(var(--gy) \* -1 \* var(--lit-edge)) var(--lit-edge-blur)

&#x20;   rgba(var(--lit-warm), calc(var(--lit-edge-alpha) \* var(--fl)));

}

/\* The sphere's rim: cool on the left, warming on the right with the light, shaded at the bottom \*/

.edge {

&#x20; position: absolute; inset: 0; border-radius: 50%;

&#x20; box-shadow:

&#x20;   inset 0 0 0 var(--u) rgba(255, 255, 255, calc(0.2 + 0.1 \* var(--fl))),

&#x20;   inset calc(1.5 \* var(--u)) 0 0 rgba(150, 190, 255, 0.18),

&#x20;   inset calc(-1.5 \* var(--u)) 0 0 rgba(255, 190, 140, calc(0.18 + 0.3 \* var(--fl))),

&#x20;   inset calc(-10 \* var(--u)) calc(-8 \* var(--u)) calc(18 \* var(--u)) calc(-10 \* var(--u)) rgba(255, 236, 214, calc(0.55 \* var(--fl))),

&#x20;   inset 0 calc(-12 \* var(--u)) calc(28 \* var(--u)) rgba(0, 0, 0, 0.28);

}

.spec {

&#x20; position: absolute; left: var(--spec-x); top: var(--spec-y); width: var(--spec-w); height: var(--spec-h);

&#x20; border-radius: 50%; background: var(--spec);

&#x20; transform: translate(calc(var(--ix) \* var(--spec-shift-x)), calc(var(--iy) \* var(--spec-shift-y))) rotate(var(--highlight-angle));

}

.spark {

&#x20; position: absolute; left: var(--spark-x); top: var(--spark-y); width: var(--spark-w); height: var(--spark-h);

&#x20; border-radius: 50%; background: var(--spark); opacity: var(--spark-opacity);

&#x20; transform: translate(calc(var(--ix) \* var(--spark-shift-x)), calc(var(--iy) \* var(--spark-shift-y))) rotate(var(--highlight-angle));

}



/\* Lens \*/

.lens { position: absolute; left: 0; top: 0; width: var(--knob-d); height: var(--knob-d); overflow: visible; }

.lens-tick { fill: var(--lens-tick-cold); }

.lens-tick\[data-lit] { fill: rgba(var(--tick-warm), var(--a)); }

.refraction { opacity: var(--fl); }

.glow { fill: none; stroke: var(--refraction-glow); stroke-width: var(--refraction-glow-width); stroke-linecap: round; opacity: var(--refraction-glow-opacity); }

/\* its stroke-width (2 x the lens power) is written every frame \*/

.core { fill: none; stroke: var(--refraction-core); stroke-linecap: round; }



/\* Rim light: sits on the knob's box and stretches with it; the arc is turned round the sphere by --ra \*/

.rim {

&#x20; position: absolute; left: calc(var(--kx) \* var(--u)); top: var(--knob-y); width: var(--knob-d); height: var(--knob-d);

&#x20; pointer-events: none; transform: scale(calc(1 + var(--sq)), calc(1 - var(--sq) \* var(--squash-y)));

}

.arc { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; rotate: calc(var(--ra) \* 1deg); }

.cold { opacity: calc((1 - var(--fl)) \* var(--rim-cold-alpha)); }

.warm { opacity: var(--fl); }

.rim-glow, .rim-core { fill: none; stroke-linecap: round; }

/\* stroke widths are in the sphere's 196-unit space \*/

.rim-glow { stroke-width: var(--rim-glow-width); }

.rim-core { stroke-width: var(--rim-core-width); }

.cold .rim-glow { stroke: var(--rim-cold-glow); }

.cold .rim-core { stroke: var(--rim-cold-core); }

.warm .rim-glow { stroke: var(--rim-warm-glow); }

.warm .rim-core { stroke: var(--rim-warm-core); }

```



What the page is, back to front (the layers are `position: absolute` inside the 1080 stage, and the stacking is the

markup order, with no z-index):

1\. `.page` (the `<main>`): fixed, the whole window, with the backdrop; its `::before` is the lit backdrop, faded in by

&#x20;  `--fl`. `touch-action: none` so a touch doesn't scroll. It is the element the script writes its custom properties

&#x20;  to: `--fl` (the light, 0 … 1), `--pos` (the knob's spring position), `--kx` (the knob's left edge on the stage, in

&#x20;  design px), `--kc` (its centre, in track px), `--sq` (stretch), `--ix` and `--iy` (the tilt, about −1 … 1), `--ra`

&#x20;  (the rim light's angle in degrees, 0 right, 90 down) and `--gx`, `--gy` (its cosine and sine: the direction it

&#x20;  shines in from). The block gives their values at rest, switch off.

2\. `.stage`: the 1080 square, centred, `overflow: hidden`, with the backdrop again (and its own lit `::before`) and the

&#x20;  3D `perspective`.

3\. `.halo`: a warm oval behind the switch. Its opacity follows the light and it slides ±60 px with the knob.

4\. `.rig`: the switch, enlarged by `--rig-scale` and turned in 3D by the tilt (`--tilt-rest` 10° forward at rest,

&#x20;  `--tilt-x` and `--tilt-y` per unit of tilt). It holds the track, the knob and the rim.

5\. `.track`: the frosted pill, `overflow: hidden`, with its own layers: `.wash` (a warm glow that reaches 40 px past

&#x20;  the knob's centre), the 25 `.tick`s (cold white; `.tick\[data-lit]` warm, with the script's alpha in `--a`; every

&#x20;  fourth is `data-tall`), `.track-pixels` (the canvas the glyph is engraved on, filling the track),

&#x20;  `.filament-glow` and `.filament` (from `--filament-x` to the knob's centre, so they grow as it moves; both fade

&#x20;  with the light), and `.trim`, the glass edge on top: its top rim warms and every edge brightens with the light.

&#x20;  Keyboard focus draws a ring around the track.

6\. `.knob`: the sphere, 196 px, `overflow: hidden`, stretched by `--sq` (wider by `1 + sq`, shorter by

&#x20;  `1 − 0.35 × sq` around its centre). Inside, in this order: `.inner` (a faint warm glow trapped in the glass), the

&#x20;  lens SVG, `.lens-pixels` (the canvas with the magnified glyph; it glows with the light), `.caustic` (a thin warm

&#x20;  crescent on the lower rim that drifts against the tilt), `.lit` (the rim light shining into the glass: a wash and a

&#x20;  bright inner edge on the side `--gx`, `--gy` points to, warm with the light on, a faint cool one with it off),

&#x20;  `.edge` (the rim: cool on the left, warming on the right with the light, shaded at the bottom), `.spec` (a soft

&#x20;  white oval) and `.spark` (a small solid white oval). The two highlights move against the tilt, so they seem to stay

&#x20;  put while the sphere turns.

7\. `.lens`, the SVG inside the knob, `viewBox="0 0 196 196"`, clipped to a circle of radius 97 around its centre

&#x20;  (98, 98). It draws what the sphere magnifies: one rect per tick (25, in the same order as the track's) and the

&#x20;  filament seen through the glass (a blurred warm stroke under a thin bright one, from where the filament enters the

&#x20;  lens to its centre). The script writes all their geometry every frame; a tick whose source is outside the sphere

&#x20;  gets `opacity="0"` and keeps its last geometry. Lens ticks are white at 20%, or warm (`rgba(255, 238, 218, a)`,

&#x20;  from the script) when lit.

8\. `.rim`: a box on the knob's position and size that stretches with it, holding the rim light's SVG (`.arc`, the same

&#x20;  196-unit space, `overflow: visible`), turned round the sphere's centre by `--ra`. The arc runs 130° round a circle 9

&#x20;  units outside the sphere's edge, drawn pointing right before it is turned; it is a blurred glow under a bright core,

&#x20;  once cold (opacity `(1 − --fl) × --rim-cold-alpha`) and once warm (opacity `--fl`).



\## Motion

All times in seconds; sizes in design px of the stage.



\*\*Script part 1.\*\* Constants, the lens maths, the glyphs, the morph, the switch's simulation, and the per-frame

drawing. This is the whole behaviour: the order of every expression matters, because the numbers must come out the same

frame for frame, and the morph's `Math.random` calls must happen in this order. Use it exactly as given, comments

included. It has six sections, each opening with a `// ----` comment:

\- \*\*Constants\*\*: the switch's geometry (track, knob, filament, glyph grid, rim light, ticks) and every motion number

&#x20; (the loop, the spring, the glow and its flicker, the tilt and the idle sway, the stretch, the lens power, the rim

&#x20; light's spring, the morph, the light on the ticks and on the glyph's pixels).

\- \*\*The lens\*\*: `warp`, `stretch`, `swell` and `rimFade` (the barrel distortion).

\- \*\*The glyphs\*\*: the cold and warm pixel colours, `SUN\_PIXELS` from its 17 rows of text and `MOON\_PIXELS` from two

&#x20; discs, a star and two specks.

\- \*\*The morph\*\*: `createMorph`, `sample`, `retarget` (pixels flying from one glyph to the other).

\- \*\*The switch\*\*: the state object `s`, `press(now)`, `aim(fx, fy)` and `step(t, reduced)`, which returns the frame to

&#x20; draw.

\- \*\*Drawing\*\*: finds the stage and the page, builds the 25 ticks and the 25 lens ticks, and defines the two canvas

&#x20; drawers and `draw(f)`, which writes a frame to the page.

```js

// ---- Constants ----

// The switch's geometry in design px of the 1080 x 1080 stage (the tokens hold the same numbers for the CSS side).

const TRACK\_X = 260;

const TRACK\_W = 560;

// The knob, a glass sphere: its diameter and its gap to the ends of the track.

const KNOB\_D = 196;

const KNOB\_GAP = 12;

// The knob's left edge on the stage, off and on.

const KNOB\_X\_OFF = TRACK\_X + KNOB\_GAP;

const KNOB\_X\_ON = TRACK\_X + TRACK\_W - KNOB\_GAP - KNOB\_D;

// The sphere's radius: the lens shows the track from LENS\_R left to LENS\_R right of the knob's centre.

const LENS\_R = KNOB\_D / 2;

// Where the filament starts (track px from the track's left edge).

const FILAMENT\_X = 64;

// The track's height and the line the filament, the ticks and the glyphs sit on (track px).

const TRACK\_H = 220;

const MID\_Y = TRACK\_H / 2;

// The rig's enlargement (tokens --rig-scale): the canvases are drawn at this many device px per CSS px more.

const RIG\_SCALE = 1.32;

// The engraved pixel glyphs sit where the knob rests: the moon at the off end, the sun at the on end (track px).

// Each is a 17 x 17 grid of 3.2 px squares every 4 px.

const MOON\_X = KNOB\_GAP + LENS\_R;

const SUN\_X = TRACK\_W - KNOB\_GAP - LENS\_R;

const GRID = 17;

const CELL = 4;

const DOT = 3.2;

const DOT\_RADIUS = 0.6;

// The rim light: an arc this far outside the sphere's edge, sweeping this many degrees round it (the markup draws it).

const RIM\_OFFSET = 9;

const RIM\_SWEEP = 130;

// Engraved ticks, every 9 px from 172 to 388 (track px), between the glyphs; every fourth one is tall.

const TICK\_H = 20;

const TICK\_TALL\_H = 36;

const TICKS = Array.from({ length: 25 }, (\_, i) => ({ x: 172 + 9 \* i, tall: i % 4 === 0 }));



// Every motion number. Times in seconds, rates per second.

// Left alone, the switch plays a loop: on from LOOP\_ON to LOOP\_OFF of every LOOP seconds.

const LOOP = 5.2;

const LOOP\_ON = 1.2;

const LOOP\_OFF = 3.8;

// After a click or a key press, the loop takes over again once there has been none for this long.

const HAND\_BACK = 4;

// The knob's spring (position 0 = off, 1 = on): stiffness and damping. MAX\_DT is the longest step per frame.

const SPRING\_K = 170;

const SPRING\_C = 17;

const MAX\_DT = 0.05;

// The filament's glow follows the switch at these rates: warming up, cooling down.

const WARM\_RATE = 3.2;

const COOL\_RATE = 5.5;

// The warm-up flicker: its depth, its speed, and how soon it dies (gone once the glow passes 1 / FLICKER\_END).

const FLICKER = 0.06;

const FLICKER\_SPEED = 37;

const FLICKER\_END = 1.4;

// How fast the tilt follows the pointer, and the idle sway added to it: amplitude and speed on each axis.

const FOLLOW\_RATE = 4;

const SWAY\_X = 0.25;

const SWAY\_X\_SPEED = 0.5;

const SWAY\_Y = 0.2;

const SWAY\_Y\_SPEED = 0.4;

// Stretch at speed: the knob's speed (positions per second) divided by SQUASH\_SPEED, at most SQUASH\_MAX wider; it

// thins by --squash-y of that (tokens).

const SQUASH\_SPEED = 9;

const SQUASH\_MAX = 0.14;

// The lens's power (1 is flat glass).

const LENS\_POWER = 1.65;

// The rim light orbits the sphere: at the top when on, at the bottom when off (degrees, 0 right, 90 down). Every

// switch turns it half a turn anticlockwise, on a slower spring than the knob's.

const RIM\_ON = -90;

const RIM\_TURN = -180;

const RIM\_K = 40;

const RIM\_C = 11;

// The glyph's pixels flying to the other glyph: each flies for MORPH seconds, starting up to MORPH\_STAGGER late,

// bursting up to SCATTER px off its path at mid-flight and shrinking to 1 - SHRINK there.

const MORPH = 0.62;

const MORPH\_STAGGER = 0.16;

const SCATTER = 26;

const SHRINK = 0.35;

// Light on the ticks left of the knob: base alpha + gain x light x falloff with distance from the knob (px).

const TICK\_LIT = 0.12;

const TICK\_GAIN = 0.5;

const LENS\_TICK\_LIT = 0.25;

const LENS\_TICK\_GAIN = 0.6;

const LIGHT\_FALLOFF = 260;

// The glyph's pixels: alpha engraved on the track and seen through the lens, cold and fully lit.

const PIXEL\_TRACK = 0.3;

const PIXEL\_TRACK\_LIT = 0.7;

const PIXEL\_LENS = 0.6;

const PIXEL\_LENS\_LIT = 1;

// Below this light level the ticks stay cold.

const LIT\_MIN = 0.01;



// ---- The lens ----

// The glass sphere as a magnifying lens. u runs from -1 to 1 across the sphere (0 = its centre); p is the lens

// power (1 = flat glass, LENS\_POWER at rest). Barrel distortion: magnified in the middle, squeezed towards the rim

// and continuous with the track at the edge, never flipped.

// Where a point at u lands in the lens, -1 ... 1.

const warp = (u, p) => Math.sign(u) \* (1 - Math.pow(1 - Math.min(1, Math.abs(u)), p));

// How much wider a thin line at u looks (the slope of warp).

const stretch = (u, p) => p \* Math.pow(1 - Math.min(0.999, Math.abs(u)), p - 1);

// How much taller a line at u looks: magnified in the middle, foreshortened towards the rim.

const swell = (u, p) => (1 + (p - 1) \* (1 - u \* u)) \* (0.72 + 0.28 \* Math.sqrt(Math.max(0, 1 - u \* u)));

// Lines fade out over the outer 12% of the lens.

const RIM\_FADE = 0.12;

const rimFade = (u) => Math.min(1, Math.max(0, (1 - Math.abs(u)) / RIM\_FADE));



// ---- The glyphs ----

// The two pixel glyphs on the 17 x 17 grid. Each pixel has a cell (x, y) and an alpha a.

// The glyphs' colours: cold (r, g, b) while the light is off, warm once it's on.

const PIXEL\_COLD = \[214, 222, 255];

const PIXEL\_WARM = \[255, 238, 218];



// The sun: a 7 x 7 disc with clipped corners and eight rays, two cells off it. # is the disc, + a ray.

const SUN = \[

&#x20; "........+........",

&#x20; "........+........",

&#x20; "........+........",

&#x20; "...+.........+...",

&#x20; "....+.......+....",

&#x20; "......#####......",

&#x20; ".....#######.....",

&#x20; ".....#######.....",

&#x20; "+++..#######..+++",

&#x20; ".....#######.....",

&#x20; ".....#######.....",

&#x20; "......#####......",

&#x20; "....+.......+....",

&#x20; "...+.........+...",

&#x20; "........+........",

&#x20; "........+........",

&#x20; "........+........",

];

const SUN\_PIXELS = \[];

SUN.forEach((row, y) => {

&#x20; \[...row].forEach((ch, x) => {

&#x20;   if (ch === "#") SUN\_PIXELS.push({ x, y, a: 1 });

&#x20;   if (ch === "+") SUN\_PIXELS.push({ x, y, a: 0.72 });

&#x20; });

});



// The moon: a disc of radius 6.3 with a disc of radius 5.4 cut from its upper right; the cut part shows as a dim

// checkerboard. A four-point star and two specks sit up and to the right.

const MOON\_PIXELS = \[];

for (let y = 0; y < GRID; y++) {

&#x20; for (let x = 0; x < GRID; x++) {

&#x20;   if (Math.hypot(x - 7, y - 9) > 6.3) continue;

&#x20;   if (Math.hypot(x - 10.4, y - 6.2) > 5.4) MOON\_PIXELS.push({ x, y, a: 1 });

&#x20;   else if ((x + y) % 2 === 0) MOON\_PIXELS.push({ x, y, a: 0.22 });

&#x20; }

}

for (const \[x, y, a] of \[\[14, 1, 0.95], \[13, 1, 0.55], \[15, 1, 0.55], \[14, 0, 0.55], \[14, 2, 0.55], \[11, 0, 0.6], \[16, 5, 0.45]]) {

&#x20; MOON\_PIXELS.push({ x, y, a });

}



// ---- The morph ----

// The glyph's pixels flying to the other glyph. Every pixel of the old glyph is paired at random with a pixel of the

// new one and flies to it on an eased path that bursts outwards at mid-flight; leftovers fade in or out in place.

// A switch during a flight starts the next one from wherever the pixels are. Positions are track px.

// A pixel as drawn: its centre x, y, alpha a and size s (1 = DOT). A flight: from, to, delay, and the burst dx, dy.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const lerp = (a, b, u) => a + (b - a) \* u;

const ease = (u) => (u < 0.5 ? 4 \* u \* u \* u : 1 - (-2 \* u + 2) \*\* 3 / 2);

// Below this alpha a pixel is gone and isn't carried into the next flight.

const GONE = 0.01;



const place = (p, cx) => ({

&#x20; x: cx + (p.x - (GRID - 1) / 2) \* CELL,

&#x20; y: MID\_Y + (p.y - (GRID - 1) / 2) \* CELL,

&#x20; a: p.a,

&#x20; s: 1,

});



const pick = (list) => list\[Math.floor(Math.random() \* list.length)];



function shuffle(list) {

&#x20; const out = \[...list];

&#x20; for (let i = out.length - 1; i > 0; i--) {

&#x20;   const j = Math.floor(Math.random() \* (i + 1));

&#x20;   \[out\[i], out\[j]] = \[out\[j], out\[i]];

&#x20; }

&#x20; return out;

}



// A glyph at rest, centred at cx: { flights, start }.

function createMorph(glyph, cx) {

&#x20; const flights = glyph.map((p) => place(p, cx)).map((d) => ({ from: d, to: d, delay: 0, dx: 0, dy: 0 }));

&#x20; return { flights, start: -Infinity };

}



// The pixels at time `now` (seconds). With `reduced`, they fade out and the new glyph fades in, without moving.

function sample(m, now, reduced) {

&#x20; return m.flights.map((f) => {

&#x20;   const k = clamp((now - m.start - f.delay) / MORPH);

&#x20;   if (reduced) return k < 0.5 ? { ...f.from, a: f.from.a \* (1 - 2 \* k) } : { ...f.to, a: f.to.a \* (2 \* k - 1) };

&#x20;   const e = ease(k);

&#x20;   const burst = Math.sin(Math.PI \* k);

&#x20;   return {

&#x20;     x: lerp(f.from.x, f.to.x, e) + f.dx \* burst,

&#x20;     y: lerp(f.from.y, f.to.y, e) + f.dy \* burst,

&#x20;     a: lerp(f.from.a, f.to.a, e),

&#x20;     s: 1 - SHRINK \* burst,

&#x20;   };

&#x20; });

}



// Start a flight from wherever the pixels are at `now` to `glyph`, centred at cx.

function retarget(m, glyph, cx, now, reduced) {

&#x20; const current = shuffle(sample(m, now, reduced).filter((d) => d.a > GONE));

&#x20; const targets = glyph.map((p) => place(p, cx));

&#x20; const n = Math.max(current.length, targets.length);

&#x20; const flights = \[];

&#x20; for (let i = 0; i < n; i++) {

&#x20;   const from = i < current.length ? current\[i] : { ...pick(current), a: 0 };

&#x20;   const to = i < targets.length ? targets\[i] : { ...pick(targets), a: 0 };

&#x20;   // burst up or down, away from the track's middle line, give or take a quarter turn

&#x20;   const side = (from.y + to.y) / 2 - MID\_Y;

&#x20;   const angle = (side < 0 ? -Math.PI / 2 : Math.PI / 2) + (Math.random() - 0.5) \* Math.PI \* 0.9;

&#x20;   const reach = SCATTER \* (0.35 + 0.65 \* Math.random());

&#x20;   flights.push({ from, to, delay: Math.random() \* MORPH\_STAGGER, dx: Math.cos(angle) \* reach, dy: Math.sin(angle) \* reach });

&#x20; }

&#x20; return { flights, start: now };

}



// ---- The switch ----

// The switch as a small simulation, stepped once per animation frame. t is the frame timestamp in seconds.

// Keep the order of every expression: the numbers must come out the same, frame for frame.

// on: where the switch is going (1 on, 0 off). pos, vel: the knob's spring (pos 0 off ... 1 on, overshoots a little).

// glow: the filament's glow, 0 ... 1, before the flicker. mx, my: the tilt input, eased towards the pointer's target

// (tmx, tmy), each -1 ... 1 across the window. user: true from a click or key press until HAND\_BACK seconds without

// one; lastUser is when it was. start, last: the first and the last frame's time, null before the first frame.

// angle, spin, rimTarget: the rim light's angle round the sphere (degrees, 0 right, 90 down), its speed and where

// it's going. morph: the glyph's pixels. shown: the state they last flew to.

const s = {

&#x20; on: 0, pos: 0, vel: 0, glow: 0, mx: 0, my: 0, tmx: 0, tmy: 0, user: false, lastUser: -9, start: null, last: null,

&#x20; angle: RIM\_ON - RIM\_TURN, spin: 0, rimTarget: RIM\_ON - RIM\_TURN, morph: createMorph(MOON\_PIXELS, MOON\_X), shown: 0,

};



// A click or key press at time `now` (seconds): flip the switch and hold off the loop.

function press(now) {

&#x20; s.user = true;

&#x20; s.lastUser = now;

&#x20; s.on = s.on ? 0 : 1;

}



// The pointer's position as a fraction of the window (0 ... 1 on each axis).

function aim(fx, fy) {

&#x20; s.tmx = (fx - 0.5) \* 2;

&#x20; s.tmy = (fy - 0.5) \* 2;

}



// One frame at time t. With `reduced` (prefers-reduced-motion) there's no loop, sway, flicker or pointer tilt, the

// knob and the rim light jump instead of springing and the glyphs cross-fade; the light still fades. Returns the

// frame to draw.

function step(t, reduced) {

&#x20; if (s.start === null) s.start = t;

&#x20; const dt = s.last === null ? 1 / 60 : Math.min(MAX\_DT, t - s.last);

&#x20; s.last = t;



&#x20; if (!reduced \&\& (!s.user || t - s.lastUser > HAND\_BACK)) {

&#x20;   s.user = false;

&#x20;   const k = (t - s.start) % LOOP;

&#x20;   s.on = k > LOOP\_ON \&\& k < LOOP\_OFF ? 1 : 0;

&#x20; }



&#x20; // a new state: the rim light turns half a turn and the glyph's pixels fly to the other glyph

&#x20; if (s.on !== s.shown) {

&#x20;   s.shown = s.on;

&#x20;   s.rimTarget += RIM\_TURN;

&#x20;   s.morph = retarget(s.morph, s.on ? SUN\_PIXELS : MOON\_PIXELS, s.on ? SUN\_X : MOON\_X, t, reduced);

&#x20; }



&#x20; if (reduced) {

&#x20;   s.pos = s.on;

&#x20;   s.vel = 0;

&#x20;   s.angle = s.rimTarget;

&#x20;   s.spin = 0;

&#x20; } else {

&#x20;   s.spin += (RIM\_K \* (s.rimTarget - s.angle) - RIM\_C \* s.spin) \* dt;

&#x20;   s.angle += s.spin \* dt;

&#x20;   const a = SPRING\_K \* (s.on - s.pos) - SPRING\_C \* s.vel;

&#x20;   s.vel += a \* dt;

&#x20;   s.pos += s.vel \* dt;

&#x20; }

&#x20; s.glow += ((s.on ? 1 : 0) - s.glow) \* Math.min(1, dt \* (s.on ? WARM\_RATE : COOL\_RATE));

&#x20; const fl = reduced

&#x20;   ? s.glow

&#x20;   : s.glow \* (1 - FLICKER \* Math.max(0, Math.sin(t \* FLICKER\_SPEED)) \* Math.max(0, 1 - s.glow \* FLICKER\_END));



&#x20; if (reduced) {

&#x20;   s.tmx = 0;

&#x20;   s.tmy = 0;

&#x20; }

&#x20; s.mx += (s.tmx - s.mx) \* Math.min(1, dt \* FOLLOW\_RATE);

&#x20; s.my += (s.tmy - s.my) \* Math.min(1, dt \* FOLLOW\_RATE);

&#x20; const ix = reduced ? s.mx : s.mx + Math.sin(t \* SWAY\_X\_SPEED) \* SWAY\_X;

&#x20; const iy = reduced ? s.my : s.my + Math.cos(t \* SWAY\_Y\_SPEED) \* SWAY\_Y;



&#x20; // kx: the knob's left edge on the stage; kc: its centre in track px; sq: stretch.

&#x20; const kx = lerp(KNOB\_X\_OFF, KNOB\_X\_ON, s.pos);

&#x20; const kc = kx - TRACK\_X + KNOB\_D / 2;

&#x20; const sq = clamp(Math.abs(s.vel) / SQUASH\_SPEED, 0, SQUASH\_MAX);



&#x20; return { on: s.on, pos: s.pos, fl, kx, kc, sq, angle: s.angle, dots: sample(s.morph, t, reduced), ix, iy };

}



// ---- Drawing ----

// Runs on the rendered page: writes a frame to the DOM. CSS custom properties on the page drive every layer that

// follows the light, the knob, the rim light or the tilt; the lens's SVG shapes get their geometry as attributes, and

// the glyph's pixels are drawn on two canvases: engraved on the track and magnified in the lens.

const stage = document.querySelector(".stage");

const page = stage.parentElement;

const $ = (q) => stage.querySelector(q);

$(".ticks").innerHTML = TICKS.map((t) => `<div class="tick"${t.tall ? " data-tall" : ""} style="--x:${t.x}"></div>`).join("");

$(".lens-ticks").innerHTML = TICKS.map(() => '<rect class="lens-tick" width="2" rx="1"/>').join("");

const ticks = \[...$(".ticks").children].map((el, i) => ({ el, ...TICKS\[i] }));

const lensTicks = \[...$(".lens-ticks").children].map((el, i) => ({ el, ...TICKS\[i] }));

const trackPixels = $(".track-pixels");

const lensPixels = $(".lens-pixels");

const refractionGlow = $(".glow");

const refractionCore = $(".core");

const query = matchMedia("(prefers-reduced-motion: reduce)");

let checked = -1;



// Size a canvas for its CSS box (enlarged by the rig) and return its context with one track px = one unit.

function prepare(canvas, width, height) {

&#x20; const ctx = canvas.getContext("2d");

&#x20; if (!ctx || canvas.clientWidth === 0) return null;

&#x20; const k = (canvas.clientWidth \* (devicePixelRatio || 1) \* RIG\_SCALE) / width;

&#x20; const w = Math.round(width \* k);

&#x20; const h = Math.round(height \* k);

&#x20; if (canvas.width !== w || canvas.height !== h) {

&#x20;   canvas.width = w;

&#x20;   canvas.height = h;

&#x20; }

&#x20; ctx.setTransform(k, 0, 0, k, 0, 0);

&#x20; ctx.clearRect(0, 0, width, height);

&#x20; return ctx;

}



function pixel(ctx, x, y, side, a, fl) {

&#x20; const c = PIXEL\_COLD.map((v, i) => Math.round(v + (PIXEL\_WARM\[i] - v) \* fl));

&#x20; ctx.fillStyle = `rgba(${c\[0]}, ${c\[1]}, ${c\[2]}, ${a})`;

&#x20; ctx.beginPath();

&#x20; ctx.roundRect(x - side / 2, y - side / 2, side, side, DOT\_RADIUS \* (side / DOT));

&#x20; ctx.fill();

}



// the glyph engraved on the track: the knob hides the pixels under it

function drawTrackPixels(dots, fl) {

&#x20; const ctx = prepare(trackPixels, TRACK\_W, TRACK\_H);

&#x20; if (!ctx) return;

&#x20; const shade = PIXEL\_TRACK + (PIXEL\_TRACK\_LIT - PIXEL\_TRACK) \* fl;

&#x20; for (const d of dots) if (d.a > 0) pixel(ctx, d.x, d.y, DOT \* d.s, d.a \* shade, fl);

}



// the glyph seen through the sphere: pushed out from its centre and enlarged like everything under it

function drawLensPixels(dots, kc, fl) {

&#x20; const size = 2 \* LENS\_R;

&#x20; const ctx = prepare(lensPixels, size, size);

&#x20; if (!ctx) return;

&#x20; const shade = PIXEL\_LENS + (PIXEL\_LENS\_LIT - PIXEL\_LENS) \* fl;

&#x20; for (const d of dots) {

&#x20;   if (d.a <= 0) continue;

&#x20;   const u = (d.x - kc) / LENS\_R;

&#x20;   const v = (d.y - MID\_Y) / LENS\_R;

&#x20;   const r = Math.hypot(u, v);

&#x20;   if (r >= 1) continue;

&#x20;   const out = r < 1e-6 ? LENS\_POWER : warp(r, LENS\_POWER) / r;

&#x20;   pixel(ctx, LENS\_R + u \* out \* LENS\_R, LENS\_R + v \* out \* LENS\_R, DOT \* d.s \* swell(r, LENS\_POWER), d.a \* shade \* rimFade(r), fl);

&#x20; }

}



function draw(f) {

&#x20; const set = (name, value) => page.style.setProperty(name, String(value));

&#x20; set("--fl", f.fl);

&#x20; set("--pos", f.pos);

&#x20; set("--kx", f.kx);

&#x20; set("--kc", f.kc);

&#x20; set("--sq", f.sq);

&#x20; set("--ix", f.ix);

&#x20; set("--iy", f.iy);

&#x20; set("--ra", f.angle);

&#x20; set("--gx", Math.cos((f.angle \* Math.PI) / 180));

&#x20; set("--gy", Math.sin((f.angle \* Math.PI) / 180));

&#x20; if (f.on !== checked) {

&#x20;   checked = f.on;

&#x20;   stage.setAttribute("aria-checked", f.on ? "true" : "false");

&#x20; }



&#x20; // engraved ticks left of the knob catch the light, fading with distance

&#x20; for (const tick of ticks) {

&#x20;   const lit = tick.x < f.kc \&\& f.fl > LIT\_MIN;

&#x20;   tick.el.toggleAttribute("data-lit", lit);

&#x20;   if (lit) tick.el.style.setProperty("--a", String(TICK\_LIT + TICK\_GAIN \* f.fl \* Math.exp(-(f.kc - tick.x) / LIGHT\_FALLOFF)));

&#x20; }



&#x20; // the sphere magnifies what's under it

&#x20; const p = LENS\_POWER;

&#x20; for (const tick of lensTicks) {

&#x20;   const u = (tick.x - f.kc) / LENS\_R;

&#x20;   if (Math.abs(u) >= 1) {

&#x20;     tick.el.setAttribute("opacity", "0");

&#x20;     continue;

&#x20;   }

&#x20;   const lx = LENS\_R + LENS\_R \* warp(u, p);

&#x20;   const h = (tick.tall ? TICK\_TALL\_H : TICK\_H) \* swell(u, p);

&#x20;   const w = Math.max(0.8, 2 \* Math.min(1.6, stretch(u, p)));

&#x20;   tick.el.setAttribute("x", String(lx - w / 2));

&#x20;   tick.el.setAttribute("width", String(w));

&#x20;   tick.el.setAttribute("y", String(LENS\_R - h / 2));

&#x20;   tick.el.setAttribute("height", String(h));

&#x20;   const lit = tick.x < f.kc \&\& f.fl > LIT\_MIN;

&#x20;   tick.el.toggleAttribute("data-lit", lit);

&#x20;   if (lit) tick.el.style.setProperty("--a", String(LENS\_TICK\_LIT + LENS\_TICK\_GAIN \* f.fl \* Math.exp(-(f.kc - tick.x) / LIGHT\_FALLOFF)));

&#x20;   tick.el.setAttribute("opacity", String(rimFade(u)));

&#x20; }



&#x20; // the filament seen through the sphere: from where it enters the lens to the centre

&#x20; const fs = Math.max(0, Math.min(1, (f.kc - FILAMENT\_X) / LENS\_R));

&#x20; const ex = LENS\_R + LENS\_R \* warp(-fs, p);

&#x20; const d = `M${ex} ${LENS\_R} L${LENS\_R} ${LENS\_R}`;

&#x20; refractionGlow.setAttribute("d", d);

&#x20; refractionCore.setAttribute("d", d);

&#x20; refractionCore.setAttribute("stroke-width", String(2 \* p));



&#x20; drawTrackPixels(f.dots, f.fl);

&#x20; drawLensPixels(f.dots, f.kc, f.fl);

}

```



\*\*Script part 2.\*\* Write it directly below part 1; its first line is the comment `// ---- Wiring ----`. It is short:

it uses `s`, `press`, `aim`, `step`, `draw` and `query` from part 1, and nothing else.



\### M1 · Input

Three listeners on `window` (not on the stage: a click anywhere toggles), added with `addEventListener` and no

options, in this order:

1\. `pointerdown`: if `e.button === 0`, `press(performance.now() / 1000)`.

2\. `pointermove`: `aim(e.clientX / innerWidth, e.clientY / innerHeight)`.

3\. `keydown`: return if `e.repeat`, `e.altKey`, `e.ctrlKey` or `e.metaKey`; return if `e.key` isn't `" "` or

&#x20;  `"Enter"`; otherwise `e.preventDefault()` and `press(performance.now() / 1000)`.



\### M2 · The frame loop

`const loop = (now) => {…}` runs `draw(step(now / 1000, query.matches))` (`now` is the millisecond timestamp

`requestAnimationFrame` passes; the simulation wants seconds) and then asks for the next frame with

`requestAnimationFrame(loop)`. The last line of the script is `requestAnimationFrame(loop);`. There is no `start()`,

no waiting for fonts (there are none), no resize handler (the CSS scales the stage and the canvases size themselves

each frame) and no cleanup.



\### M3 · Reduced motion

Handled inside `step` by `query.matches` (`prefers-reduced-motion: reduce`), which part 2 reads every frame: no loop

(the switch stays where it is until a press), no sway, no flicker, no pointer tilt; the knob and the rim light jump to

their new places instead of springing, and the glyphs cross-fade in place (the old one fades out over the first half

of `MORPH`, the new one in over the second) instead of flying; the light still fades. Nothing to add in part 2.



\### What it looks like (loop time from the page's first frame, no pointer)

\- \*\*0 – 1.2:\*\* off. The knob rests at the left end (`--kx` 272, `--kc` 110), the ticks are cold, there's no light. The

&#x20; moon is engraved under the knob, so it shows only through the lens, as a cold blue-white pixel moon with a star

&#x20; (100 pixels, 66 of them full strength); the rim light is a faint cool arc at the sphere's bottom (`--ra` 90).

\- \*\*1.2:\*\* on. The knob springs right: half way (`--pos` 0.5) at about 1.3, overshoots the right end by about 4.4% of

&#x20; its travel at about 1.5, and has settled at `--kx` 612 / `--kc` 450 by about 1.8. It is stretched (`--sq` at its

&#x20; cap, 0.14, so up to 14 % wider and 4.9 % shorter) from about 1.22 to 1.43. The light rises with `WARM\_RATE`: 0.28 at

&#x20; 1.3, 0.63 at 1.5, 0.9 at 1.9, 0.99 at 2.6, with the warm-up flicker visible until about 1.5. The room lifts with

&#x20; `--fl`. The moon's pixels leave in a staggered rush (each lifts off within the first 0.16, flies for 0.62, with an

&#x20; eased path, a burst of up to 26 px away from the track's middle line at mid-flight, shrinking to 65 % there) along

&#x20; the track into the sphere and have re-formed as the sun (65 pixels) by about 2.0. The rim light turns half a turn

&#x20; anticlockwise on its own slower spring (`--ra` 59.9 at 1.3, −25 at 1.5, −88 at 2.0) and rests at the top (−90).

\- \*\*3.8:\*\* off. The knob springs back, undershooting the left end by about 4.5%; the light drops with `COOL\_RATE`

&#x20; (0.5 at 3.9, 0.16 at 4.1, gone by about 5); the sun's pixels fly back to form the moon, and the rim light turns on

&#x20; to the bottom (`--ra` −270 ≡ 90 by about 4.7).

\- \*\*5.2:\*\* the loop starts again. A click or key press flips the switch right away and holds the loop off until 4 s

&#x20; have passed with no press; a press during a flight starts the next flight from wherever the pixels are.



\## Done when

\- \[ ] The reply is one sentence, the whole page as one HTML artifact (Claude) or one `html` code block (ChatGPT and

&#x20;     others), then the one line for the reader. No zip, no project, no files written with tools.

\- \[ ] At 1440 × 900 the stage is 900 × 900 at x 270, y 0 (`--u` = 0.8333), and the page has no horizontal scroll.

&#x20;     With no pointer movement, the track's box is about 624 × 240 at (407, 331) and the knob's about 219 × 213: at

&#x20;     x 422 when off and x 798 when on, y about 345 (give or take 6 px for the sway and the perspective). At 390 × 844

&#x20;     the stage is 390 × 390 at y 227, the knob about 95 × 92. The two canvases are 616 × 242 (the track's) and

&#x20;     215 × 215 (the knob's) device pixels at 1440 × 900 at 1× pixel density, sized by the script.

\- \[ ] Off, the sphere is dark glass with two small highlights at its upper left and a faint cool rim, and a faint cool

&#x20;     arc along its bottom outside the glass; the track's 25 ticks run from x 172 to x 388 (track px), a tall one

&#x20;     every fourth, with nothing else on the track (no bar, no ring). Inside the sphere the ticks under it are

&#x20;     magnified and squeezed: the nearest tick (the tall one at x 172) is about 47 tall and 1.7 wide in the lens's own

&#x20;     196 units at 177 from its left, the next ones about 24, 21.5 and 19 tall and fade out at the rim. The moon is

&#x20;     seen through the sphere: its pixels are about 5.3 wide (3.2 × 1.65) and 6.6 apart at the centre and squeeze

&#x20;     towards the rim.

\- \[ ] On, a thin bright filament runs from the track's left end to the knob's centre with a soft glow around it, the

&#x20;     ticks left of the knob are warm and fade with distance, the track's top rim and the sphere's right rim are warm,

&#x20;     the rim light is a warm arc at the top of the sphere that also lights the glass at its top, and a caustic

&#x20;     crescent lies on the sphere's lower right. The room is lighter: a dim warm grey at the centre (about

&#x20;     `#3a3631`) against `#191714` at the window's corners. Through the sphere the filament is magnified and meets the

&#x20;     one outside it without a break, and the sun's warm pixels are magnified under it.

\- \[ ] Left alone it loops: off until 1.2 s, on from 1.2 s to 3.8 s, off again, repeating every 5.2 s, with the

&#x20;     spring overshoot, stretch, flicker, pixel morph and rim-light turn described above. A click anywhere, or Space or

&#x20;     Enter, toggles at once and pauses the loop for 4 s; `aria-checked` follows the switch.

\- \[ ] Moving the pointer tilts the whole switch in 3D: across the window's width it turns by up to 8° (`--tilt-y`) and

&#x20;     from the top to the bottom edge it leans by up to 6° (`--tilt-x`) around the resting 10° forward lean, eased

&#x20;     at 4 per second; the two highlights move the opposite way. With no pointer it still sways slowly.

\- \[ ] With `prefers-reduced-motion`, the switch stays off until the first press, then the knob and the rim light jump

&#x20;     to their new places, the glyphs cross-fade and the light fades in and out; no loop, sway, flicker or tilt.

\- \[ ] No console output at all (the page loads nothing), and no horizontal scroll at any size.



\## Make it yours

\- \*\*Colours:\*\* every colour is a token on `:root`. The warm light is `--tick-warm` (rgb channels), `--filament`, the

&#x20; lit room `--backdrop-lit`, the rim light `--rim-warm-\*` and `--rim-cold-\*`, and the `rgba(255, 2xx, 1xx, …)` values

&#x20; of the washes and shadows; the glass is white at low alpha. The glyphs' colours are `PIXEL\_COLD` and `PIXEL\_WARM` in

&#x20; the script. A cooler light needs those few edited together.

\- \*\*Shape:\*\* the track is `--track-\*` and the knob `--knob-\*`, with the same numbers repeated in the script's

&#x20; geometry constants (`TRACK\_X`, `TRACK\_W`, `KNOB\_D`, `KNOB\_GAP`, `FILAMENT\_X`): change a pair together. The ticks are

&#x20; `TICKS` (25, every 9 px from 172); `TICK\_H` and `TICK\_TALL\_H` are their heights.

\- \*\*Glyphs:\*\* the `SUN` rows and the moon's discs and star in the script; `GRID`, `CELL` and `DOT` set the pixel grid.

&#x20; How the morph feels: `MORPH`, `MORPH\_STAGGER`, `SCATTER`, `SHRINK`.

\- \*\*Feel:\*\* the loop (`LOOP`, `LOOP\_ON`, `LOOP\_OFF`, `HAND\_BACK`), the spring (`SPRING\_K`, `SPRING\_C`), how fast the

&#x20; light comes and goes (`WARM\_RATE`, `COOL\_RATE`) and how much it flickers (`FLICKER`), the stretch (`SQUASH\_MAX`),

&#x20; the rim light's spring (`RIM\_K`, `RIM\_C`) and how strong the lens is (`LENS\_POWER`, 1.65; 1 is flat glass).

\- \*\*Tilt:\*\* `--tilt-rest`, `--tilt-x`, `--tilt-y` and `--rig-scale` in the tokens; `FOLLOW\_RATE`, `SWAY\_X` and

&#x20; `SWAY\_Y` in the script.

\- \*\*Label:\*\* the switch's `aria-label` ("Light") is in the markup.



