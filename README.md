# Saturday Atlas
**Your Saturdays, mapped.** An independent, map-first prototype for exploring a personal parkrun journey.

## Try it
This is a dependency-free static web application. Open the GitHub Pages site, or run `python -m http.server 8000` at the repository root and visit http://localhost:8000.

- Pan the map by dragging, zoom with the mouse wheel or controls, search for events, and select markers or clusters.
- Use the visited/unexplored filters and replay slider to explore the sample journey over time.
- Open the passport, progress and discovery tabs.
- Log an attendance record, or import your own CSV through **Manage data**. Export CSV for backups. All records stay in this browser's local storage.
- Share a text summary of your current journey.

## Data and privacy
The default attendance history is fictional. The curated sample event catalogue is not exhaustive and uses approximate locality coordinates: it cannot be used for course navigation. Discovery distances are straight-line estimates from the most frequently attended event (your home event). The replay and routes visualisation show first-visit sequence, not travelled routes. The app makes no API requests, requires no account and does not use your current GPS location.

CSV example:
```csv
event,date,time,role
South Bank,2026-01-03,28:15,finish
New Farm,2026-01-10,,volunteer
```
For a new event, add `latitude,longitude,region` columns. The time is optional; use MM:SS. Import replaces the current history.

## Attribution
- Basemap: [Natural Earth](https://www.naturalearthdata.com/) public-domain 1:110m and 1:50m country boundaries and Australian state outlines. Coordinates rounded for download size. This is a regional atlas, not a street map.
- Montserrat and Fraunces are bundled font subsets under the SIL Open Font License; see `fonts/`.
- Saturday Atlas is an independent prototype, not affiliated with or endorsed by parkrun. It does not use the official logo or identity.

## Hosting
Deploy as a GitHub Pages static site from the main branch, root folder. No build or secrets required.
