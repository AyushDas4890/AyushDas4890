# Scene source

- `engine.js`: shared shapes, materials and the soft-light renderer
- `play.js`: the live scene in `docs/`
- `scenes.js`, `render.js`, `r3.html`: the looping README renders

Needs `three`, `esbuild` and `playwright-core` from npm, plus the Archivo and JetBrains Mono fonts. In `engine.js`, point the font paths at `Wide.ttf` and `Mono.ttf` before bundling for the web:

    npx esbuild play.js --bundle --minify --format=esm --outfile=../docs/app.js
