# Profile design

**Intent.** Someone landing here should see real, working products within one scroll, and be able to open them.

## Approaches considered

- **Restyle the old diagram page.** Quick, but the work stayed below two essays and every panel looked alike.
- **Text only.** Fast and readable, but hides the strongest evidence: the products themselves.
- **Work first, with real screenshots (chosen).** Matches the portfolio site and needs new images when a product changes.

## Rules

- Work comes first. No essay above the first project.
- Pictures are real product screenshots, cropped until they read at half width.
- Anything that must be read is Markdown, not text inside an image. The header is the exception, and its alt text says the same thing.
- Every number appears in that project's own README. A flattering number is shown with its weak side (MetroSched, C4Future).
- The header is the only thing that moves, and it stops for `prefers-reduced-motion`.
- No third-party stats cards or badge services. They fail visibly when rate limited.

## Look

Taken from the portfolio site: Archivo Expanded Black for the name, Instrument Serif for the line under it, JetBrains Mono for cursor labels. All three are under the SIL Open Font License and are converted to outlines, since GitHub blocks web fonts in SVGs.

| Role | Light | Dark |
|:--|:--|:--|
| Ink | `#070708` | `#f1f0ec` |
| Accent | `#ff5a36` | `#ff5a36` |
| Rule | `#d1d1cd` | `#30343b` |

The four agent colours (`#ff5a36`, `#2fbf7a`, `#f5b417`, `#7aa2ff`) belong to the cursors only.

## Files

- `assets/header-light.svg`, `assets/header-dark.svg`: 1280 wide, transparent, swapped with `<picture>`.
- `assets/relay.jpg`: 1600 x 822, from the live site, December 2026.
- `assets/{dynamic-island,pocketforge,metrosched,research-assistant}.jpg`: 1200 x 750, from each repo's own screenshots.
- `mainframe-hero/` is a separate web app and isn't used by the README.
