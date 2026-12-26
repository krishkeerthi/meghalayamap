# 🏔️ Sikkim Trip Planner

An interactive, zoomable, draggable map of **Sikkim** — a single static website for planning
a team trip across all four districts, with the top 15 places, road distances and two 4-day itineraries.

![type: static site](https://img.shields.io/badge/type-static%20site-0e8f88) ![hosting: GitHub Pages ready](https://img.shields.io/badge/hosting-GitHub%20Pages%20ready-0b4a46)

## What it does

- **Real map, zoom & drag** — Leaflet + OpenStreetMap, with **Terrain** and **Satellite** layers to read Sikkim's dramatic Himalayan relief.
- **Sikkim outline + all 4 districts** (East / North / South / West) drawn on top.
- **15 top places** colour-coded by type: Gangtok, the Tsomgo–Baba–Nathula border run, Rumtek, North Sikkim (Lachung, Yumthang, Zero Point, Lachen, Gurudongmar), South (Ravangla's Buddha Park, Namchi's Char Dham) and West (Pelling, Khecheopalri) — plus **Bagdogra Airport**.
- **Hover a pin → its photo**; **tap it → a card** with a photo, a tip and an **“Open in Google Maps (photos & directions)”** button.
- **Weighted distance network (the “graph”)** — places are joined by lines whose **weight = road distance in km**, shown **right on the map** (no clicking); hover a line for the driving time too.
- **Route finder** — shortest driving route + total time between any two points.
- **Two 4-day itineraries** — *Gangtok & North Sikkim* and *Gangtok, South & West* — each draws its route with a day-by-day plan.
- **Info tab** — best time, how to reach, **permits** (PAP/ILP, Nathula & North Sikkim), altitude safety, and responsible-travel notes.

> ⚠️ Distances/times are **approximate** mountain-road estimates and change with weather, permits and landslides. Several places need **permits** and are **very high altitude** — see the Info tab.

## Files

| File | What it is |
|---|---|
| `index.html` | The page + styling |
| `app.js` | Map logic (markers, graph, filters, route finder) |
| `data.js` | **Edit this** — places, distance edges, itineraries |
| `geo.js` | Sikkim district polygons + state outline (GeoJSON) |
| `img/` | Place photos (from Wikimedia Commons) |
| `README.md` | This file |

No build step, no framework, no API keys.

## Run locally

```bash
cd sikkim-trip-planner
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Host on GitHub Pages

1. Create a new GitHub repository and push these files to its **root**.
2. **Settings → Pages → Deploy from a branch → `main` / `/root` → Save.**
3. In ~1 minute it's live at `https://<your-username>.github.io/<repo>/` — share it with anyone.

## Credits

- **Place photos:** [Wikimedia Commons](https://commons.wikimedia.org), under their respective free licences (CC BY-SA / public domain). Stored in `img/`.
- Map tiles: © OpenStreetMap contributors, © OpenTopoMap (CC-BY-SA), imagery © Esri.
- District/state geometry derived from the open `udit-001/india-maps-data` dataset, simplified.
- Map engine: [Leaflet](https://leafletjs.com).
