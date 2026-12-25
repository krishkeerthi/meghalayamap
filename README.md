# 🏔️ Meghalaya Trip Planner

An interactive, zoomable, draggable map of **Meghalaya** built as a single static website —
perfect for planning a team trip and understanding the geography at a glance.

![type: static site](https://img.shields.io/badge/type-static%20site-0e8f88) ![hosting: GitHub Pages ready](https://img.shields.io/badge/hosting-GitHub%20Pages%20ready-0b4a46)

## What it does

- **Real map, zoom & drag** — Leaflet + OpenStreetMap, with **Terrain** and **Satellite** base layers to read the plateau, cliffs and gorges.
- **Meghalaya outline + all 11 districts** drawn on top, so you see the geography and regions.
- **10 curated places** — 7 chosen spots (Umiam Lake, Elephant Falls, Laitlum Canyons, Mawsmai Cave, Double Decker root bridge, Dawki, Krang Suri Falls) + 3 logistics hubs that tie them together (Guwahati Airport, Shillong, Cherrapunji).
- **Hover a pin → its photo** pops up; **tap it → a card** with a photo, description and an **“Open in Google Maps (photos & directions)”** button.
- **Weighted distance network (the “graph”)** — places are joined by lines whose **weight = road distance in km**, shown **right on the map** (no clicking); hover a line for the driving time too. The root-bridge leg is marked as a trek.
- **Route finder** — pick any two places and it runs a shortest-path over the distance network and shows **total km + driving time, leg by leg**.
- **Ready-made itineraries** — Classic 4-day, Deep-dive 6-day, and a Garo Hills add-on; each draws its route on the map with a day-by-day plan.
- **Search & category filters**, a legend, and a **mobile-friendly** layout.
- **Info tab** — best time to visit, how to reach, permits, money/connectivity and responsible-travel notes.

> ⚠️ Distances and times are **approximate** road estimates for planning. Hill roads, weather and traffic vary — always reconfirm in Google Maps before you drive.

## Files

| File | What it is |
|---|---|
| `index.html` | The page + styling |
| `app.js` | Map logic (markers, graph, filters, route finder) |
| `data.js` | **Edit this** — all places, the distance edges, and itineraries |
| `geo.js` | Meghalaya district polygons + state outline (GeoJSON) |
| `img/` | Place photos (from Wikimedia Commons) |
| `README.md` | This file |

No build step, no framework, no API keys. Just static files.

## Run it locally

Because the browser loads a few local scripts, open it through a tiny local server (double-clicking `index.html` also works in most browsers):

```bash
cd meghalaya-trip-planner
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Host it on GitHub Pages

1. Create a new GitHub repository (e.g. `meghalaya-trip-planner`).
2. Put these files in the repository **root** and push:

```bash
git init
git add .
git commit -m "Meghalaya interactive trip-planner map"
git branch -M main
git remote add origin https://github.com/<your-username>/meghalaya-trip-planner.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Source = “Deploy from a branch”**, pick **`main`** and **`/root`**, Save.
4. Wait ~1 minute. Your site will be live at:

```
https://<your-username>.github.io/meghalaya-trip-planner/
```

Share that link — anyone in the world can open it. ✈️

## Customise

- **Add a place:** add an object to `PLACES` in `data.js` (give it an `id`, `cat`, `region`, `ll:[lat,lng]`, `desc`). To place it on the distance graph, add one or more links to `EDGES` (`{a,b,km,hr}`).
- **New category:** add it to `CATEGORIES` (label, colour, emoji).
- **New itinerary:** add to `ITINERARIES` with an ordered list of place `id`s in `stops`.

## Credits

- **Place photos:** [Wikimedia Commons](https://commons.wikimedia.org), under their respective free licences (CC BY-SA / public domain). Stored in `img/`.
- Map tiles: © OpenStreetMap contributors, © OpenTopoMap (CC-BY-SA), imagery © Esri.
- District/state geometry derived from the open `udit-001/india-maps-data` dataset, simplified.
- Map engine: [Leaflet](https://leafletjs.com).
