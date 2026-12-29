# Profile design

**Intent.** Someone landing here should see real, working products straight away, want to touch them, and be able to open them.

## Approaches considered

- **Flat and editorial.** Clear, but felt too simple.
- **Abstract 3D shapes.** Attractive, but says nothing about the work.
- **Real products in a 3D world (chosen).** Every screen, page and pill is a real screenshot mounted on a solid object. Costs about 8 MB of animation.

## Rules

- Work comes first, and every picture leads somewhere when clicked.
- Anything that must be read is Markdown, not text inside an image.
- Every number appears in that project's own README, with its weak side next to it.
- Motion explains something or stays small. Each loop has a still version for `prefers-reduced-motion`.
- No third-party stats cards or badge services.

## Look

One world: chunky rounded blocks, soft light, solid colours. The name is coral `#ff4a22`. Each project has its own ground colour: peach, lilac, mustard, deep teal and blue. The four agents keep their colours everywhere: planner coral, searcher green, critic amber, writer blue.

Typefaces are Archivo and JetBrains Mono, both under the SIL Open Font License.

## Files

- `assets/*.webp`: looping renders, with `*-still.webp` versions. `header-*` and `key-*` have light and dark versions.
- `docs/`: the live scene, served by GitHub Pages. `docs/app.js` is built from `scene/`.
- `scene/`: source for the live scene and the renders (three.js, Chrome and ffmpeg).
- `mainframe-hero/` is a separate web app and isn't used by the README.
