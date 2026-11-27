# Three kinds of school: who goes where in Australia

FIT3179 Data Visualisation 2, Monash University. Author: Khin Myat Noee. 27 November 2026.

An interactive, scrollable page about Australian government, Catholic and independent schools
(where they are, how big they are, how the mix has changed), written for Malaysian students at Monash.

## Folder guide

| Path | What it is |
|---|---|
| `index.html` | The page (open this one) |
| `css/style.css`, `js/main.js` | Styling and the small script that loads the charts |
| `specs/*.json` | The Vega-Lite / Vega JSON for each of the 13 charts (human-readable) |
| `data/*.csv`, `data/*.geojson` | Cleaned data used by the charts |
| `lib/` | Vega, Vega-Lite and Vega-Embed (so the page does not depend on a CDN) |

## Data sources

- ABS, Schools 2025, Tables 35b, 36a, 42b, 46a: https://www.abs.gov.au/statistics/people/education/schools/2025
- ACARA School Profile 2025 and School Location 2025: https://acara.edu.au/contact-us/acara-data-access
- State boundaries: https://github.com/tonywr71/GeoJson-Data (simplified)

## Publish on GitHub Pages

1. Create a **public** repository and upload everything in this folder (keep the folder structure).
2. Add your sketch as `sketch.pdf` in the same repository.
3. Settings -> Pages -> Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` -> Save.
4. After a minute the page is at `https://<your-username>.github.io/<repo-name>/`.
5. Open that address, the chart JSON links and the sketch PDF in an incognito window to check they all work.
