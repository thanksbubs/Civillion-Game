# Fonts

Both fonts are under the SIL Open Font License 1.1 (see `OFL.txt`) and are served from this folder.

| File | Family | Axes kept | Used for |
| --- | --- | --- | --- |
| `archivo.woff2` | Archivo | wght 500–900, wdth 75–100 | headings and prompts (75% width), numbers (85% width, tabular) |
| `atkinson-hyperlegible-next.woff2` | Atkinson Hyperlegible Next | wght 400–800 | all body and UI text |

Both are Latin subsets made with fontTools from the Google Fonts releases:
`fonttools varLib.instancer` to limit the axes, then `pyftsubset` with Basic Latin, Latin-1, general punctuation, primes and the euro sign, keeping `kern`, `liga`, `tnum`, `lnum` and `case`.

`src/styles/tokens.css` declares matching local fallbacks (`size-adjust`, `ascent-override`, `descent-override`) computed against Arial / Liberation Sans, so text barely moves when the web font arrives.
