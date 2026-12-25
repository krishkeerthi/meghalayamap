/* =====================================================================
   Meghalaya Trip Planner — APP
   ===================================================================== */
"use strict";

const byId = {};
PLACES.forEach(p => byId[p.id] = p);
const $ = s => document.querySelector(s);

/* ---------- Map & base layers ---------- */
const map = L.map("map", { zoomControl: true, minZoom: 6, maxZoom: 18, scrollWheelZoom: true });

const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' });
const topo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
  maxZoom: 17, subdomains: "abc",
  attribution: 'Map data: &copy; OpenStreetMap, SRTM | &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)' });
const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 19, attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics" });
osm.addTo(map);

/* ---------- Geography: districts + state outline ---------- */
map.createPane("land");                 // below the vector overlay pane
map.getPane("land").style.zIndex = 350;
const districtLayer = L.geoJSON(MEGHALAYA_DISTRICTS, {
  pane: "land",
  style: { color: "#2f8f86", weight: 1, fill: true, fillColor: "#2f8f86", fillOpacity: 0.04, dashArray: "3 3" }
});
const districtLabels = L.layerGroup();
MEGHALAYA_DISTRICTS.features.forEach(f => {
  const b = L.geoJSON(f).getBounds();
  L.marker(b.getCenter(), {
    interactive: false,
    icon: L.divIcon({ className: "district-label", html: (f.properties.district || "").replace(" Hills", " Hills"), iconSize: [90, 14] })
  }).addTo(districtLabels);
});

const outlineLayer = L.geoJSON(MEGHALAYA_OUTLINE, {
  style: { color: "#0b4a46", weight: 3, fill: false, opacity: 0.85 }
}).addTo(map);

/* ---------- Distance network (the weighted graph) ---------- */
const networkLayer = L.layerGroup().addTo(map);
const labelLayer = L.layerGroup();                 // permanent km labels (toggle)
const edgeStyle = {
  road:     { color: "#0e8f88", weight: 3.2, opacity: 0.85 },
  trek:     { color: "#4d7c0f", weight: 2.5, opacity: 0.85, dashArray: "2 6" },
  longhaul: { color: "#8a97a0", weight: 2, opacity: 0.6, dashArray: "7 7" }
};
EDGES.forEach(e => {
  const A = byId[e.a], B = byId[e.b];
  if (!A || !B) return;
  const type = e.type || "road";
  const line = L.polyline([A.ll, B.ll], Object.assign({}, edgeStyle[type]));
  const foot = type === "trek";
  line.bindTooltip(
    `<b>${A.name.split("(")[0].trim()} ↔ ${B.name.split("(")[0].trim()}</b><br>${e.km} km · ${fmtHr(e.hr)} ${foot ? "on foot" : "drive"}`,
    { sticky: true, direction: "top", className: "dist" });
  line.on("mouseover", () => line.setStyle({ weight: edgeStyle[type].weight + 2 }));
  line.on("mouseout",  () => line.setStyle({ weight: edgeStyle[type].weight }));
  networkLayer.addLayer(line);

  const mid = [(A.ll[0] + B.ll[0]) / 2, (A.ll[1] + B.ll[1]) / 2];
  L.marker(mid, { interactive: false,
    icon: L.divIcon({ className: "edge-label" + (e.km < 35 ? " short" : ""), html: e.km + " km" + (foot ? " 🥾" : ""), iconSize: [56, 18] })
  }).addTo(labelLayer);
});
labelLayer.addTo(map);   // show distances on the map without clicking

/* ---------- Place markers ---------- */
const markerLayer = L.layerGroup().addTo(map);
const markers = {};
function pinIcon(cat, big) {
  const c = CATEGORIES[cat];
  return L.divIcon({
    className: "", iconSize: [26, 26], iconAnchor: [13, 26], popupAnchor: [0, -26],
    html: `<div class="pin ${big ? "big" : ""}" data-cat="${cat}"><div class="body" style="background:${c.color}"><span class="em">${c.emoji}</span></div></div>`
  });
}
function gmapUrl(p) {
  const q = encodeURIComponent(p.gq || (p.name + ", Meghalaya"));
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
function popupHtml(p) {
  const c = CATEGORIES[p.cat];
  return `<div class="pp">
    ${p.img ? `<img class="pimg" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.remove()">` : ""}
    <div class="hd" style="background:${c.color}">
      <div class="cat">${c.emoji} ${c.label} · ${p.region}</div>
      <div class="nm">${p.name}</div>
    </div>
    <div class="bd">
      <div class="desc">${p.desc}</div>
      ${p.tip ? `<div class="tip">💡 ${p.tip}</div>` : ""}
      <a class="gmap" href="${gmapUrl(p)}" target="_blank" rel="noopener">
        🖼️ Open in Google Maps (photos &amp; directions)</a>
      <div class="coord">${p.ll[0].toFixed(4)}, ${p.ll[1].toFixed(4)}</div>
    </div></div>`;
}
const bigCats = new Set(["hub", "airport", "rail"]);
PLACES.forEach(p => {
  const m = L.marker(p.ll, { icon: pinIcon(p.cat, bigCats.has(p.cat)), title: p.name, riseOnHover: true });
  m.bindPopup(popupHtml(p), { maxWidth: 260 });
  const c = CATEGORIES[p.cat];
  m.bindTooltip(
    `<div class="tipcard">${p.img ? `<img src="${p.img}" alt="" loading="lazy" onerror="this.style.display='none'">` : ""}<span><b>${c.emoji} ${p.name}</b><br>${c.label} · ${p.region}</span></div>`,
    { direction: "top", offset: [0, -24], opacity: 1, className: "img-tip" });
  m.addTo(markerLayer);
  markers[p.id] = m;
});

/* ---------- Layer control ---------- */
L.control.layers(
  { "Street (OSM)": osm, "Terrain": topo, "Satellite": sat },
  {
    "📍 Tourist spots": markerLayer,
    "📏 Distance network": networkLayer,
    "🔢 Distance labels": labelLayer,
    "🗺️ Districts": districtLayer,
    "🏷️ District names": districtLabels,
    "▭ State outline": outlineLayer
  },
  { position: "topright", collapsed: window.innerWidth < 820 }
).addTo(map);
L.control.scale({ imperial: false, position: "bottomright" }).addTo(map);

/* ---------- Schematic fallback ----------
   Some sandboxes (e.g. a shared-link preview) block remote tile images.
   If no tile loads shortly after start, fill the land so the map still reads. */
let anyTile = false, schematic = false;
[osm, topo, sat].forEach(l => l.on("tileload", () => { anyTile = true; }));
function goSchematic() {
  if (schematic || anyTile) return;
  schematic = true;
  document.body.classList.add("schematic");
  districtLayer.setStyle({ color: "#6aa79b", weight: 1, fillColor: "#eaf3ea", fillOpacity: 1, dashArray: null });
  districtLayer.addTo(map);
  districtLabels.addTo(map);
  outlineLayer.bringToFront();
  networkLayer.eachLayer(l => l.bringToFront && l.bringToFront());
  const n = document.createElement("div");
  n.className = "schematic-note";
  n.innerHTML = '🗺️ <div><b>Schematic preview.</b> Street / terrain / satellite tiles don\u2019t load in this sandbox \u2014 they appear when you host the files on GitHub Pages. Pins, distances, routes and itineraries are fully live here.</div><span class="x" title="Dismiss">\u2715</span>';
  n.querySelector(".x").onclick = () => n.remove();
  document.getElementById("mapwrap").appendChild(n);
}
setTimeout(goSchematic, 3500);

/* ---------- Fit bounds ---------- */
const allBounds = L.latLngBounds(PLACES.map(p => p.ll)).extend(outlineLayer.getBounds());
const coreBounds = L.latLngBounds(PLACES.filter(p => p.id !== "guw_air").map(p => p.ll));
function fitAll() { map.fitBounds(allBounds, { padding: [30, 30] }); }   // whole region incl. airport
map.fitBounds(coreBounds, { padding: [50, 50] });                        // default: the circuit area
$("#fitBtn").onclick = fitAll;

// Keep the map clean when zoomed out: short intra-cluster distances
// appear once you zoom in; the long backbone distances always show.
function updZoom() { document.body.classList.toggle("zout", map.getZoom() < 11); }
map.on("zoomend", updZoom); updZoom();

/* ---------- Legend ---------- */
const legend = L.control({ position: "bottomleft" });
legend.onAdd = function () {
  const d = L.DomUtil.create("div", "leaflet-control legend min");  // start collapsed to keep the map clear
  const rows = Object.values(CATEGORIES).map(c =>
    `<div class="row"><span class="sw" style="background:${c.color}"></span>${c.label}</div>`).join("");
  d.innerHTML =
    `<h4 id="legToggle">Legend <span>▾</span></h4>
     <div class="rows">${rows}</div>
     <div class="edges">
       <div><span class="ln" style="border-top:3px solid #0e8f88"></span>Road (km)</div>
       <div><span class="ln" style="border-top:3px dotted #4d7c0f"></span>Trek / on foot</div>
       <div><span class="ln" style="border-top:3px dashed #8a97a0"></span>Long drive</div>
     </div>`;
  L.DomEvent.disableClickPropagation(d);
  d.querySelector("#legToggle").onclick = () => d.classList.toggle("min");
  return d;
};
legend.addTo(map);

/* ---------- Sidebar tabs ---------- */
document.querySelectorAll(".tabs button").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".tabs button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    document.querySelectorAll(".pane").forEach(p => p.hidden = true);
    $("#pane-" + b.dataset.tab).hidden = false;
  };
});

/* ---------- Mobile menu ---------- */
const sidebar = $("#sidebar");
$("#menuBtn").onclick = () => sidebar.classList.toggle("open");
function closeSidebarMobile() { if (window.innerWidth < 820) sidebar.classList.remove("open"); }

/* ---------- Category chips + search + list ---------- */
const activeCats = new Set(Object.keys(CATEGORIES));
let searchTerm = "";

const chipsEl = $("#chips");
chipsEl.innerHTML =
  `<span class="chip allbtn" data-all="1">All</span>` +
  Object.entries(CATEGORIES).map(([k, c]) =>
    `<span class="chip" data-cat="${k}"><span class="dot" style="background:${c.color}"></span>${c.emoji} ${c.label}</span>`).join("");
chipsEl.querySelectorAll(".chip").forEach(ch => {
  ch.onclick = () => {
    if (ch.dataset.all) {              // reset to all
      activeCats.clear(); Object.keys(CATEGORIES).forEach(k => activeCats.add(k));
      chipsEl.querySelectorAll(".chip[data-cat]").forEach(x => x.classList.remove("off"));
    } else {
      const k = ch.dataset.cat;
      if (activeCats.has(k)) { activeCats.delete(k); ch.classList.add("off"); }
      else { activeCats.add(k); ch.classList.remove("off"); }
    }
    renderList(); applyFilterToMap();
  };
});

$("#search").addEventListener("input", e => { searchTerm = e.target.value.trim().toLowerCase(); renderList(); applyFilterToMap(); });

function visible(p) {
  if (!activeCats.has(p.cat)) return false;
  if (searchTerm && !(p.name + " " + p.region + " " + p.desc).toLowerCase().includes(searchTerm)) return false;
  return true;
}
function applyFilterToMap() {
  PLACES.forEach(p => {
    const el = markers[p.id].getElement();
    if (el) { const pin = el.querySelector(".pin"); if (pin) pin.classList.toggle("dim", !visible(p)); }
  });
}
function renderList() {
  const host = $("#placelist");
  const vis = PLACES.filter(visible);
  $("#count").textContent = `${vis.length} of ${PLACES.length} places shown`;
  let html = "";
  REGIONS.forEach(region => {
    const items = vis.filter(p => p.region === region);
    if (!items.length) return;
    html += `<div class="region-h">${region}</div>`;
    items.forEach(p => {
      const c = CATEGORIES[p.cat];
      html += `<div class="place" data-id="${p.id}">
        <div class="ico" style="background:${c.color}">${c.emoji}</div>
        <div><div class="nm">${p.name}</div><div class="ct">${c.label}</div></div></div>`;
    });
  });
  host.innerHTML = html || `<div class="hint" style="padding:20px 4px">No places match your filters.</div>`;
  host.querySelectorAll(".place").forEach(el => el.onclick = () => focusPlace(el.dataset.id));
}
function focusPlace(id) {
  const p = byId[id];
  map.flyTo(p.ll, Math.max(map.getZoom(), 12), { duration: 0.6 });
  const m = markers[id];
  setTimeout(() => {
    m.openPopup();
    const el = m.getElement(); if (el) { el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 650); }
  }, 350);
  closeSidebarMobile();
}
renderList();

/* ---------- Trips / itineraries ---------- */
let tripLayer = null;
function clearTrip() { if (tripLayer) { map.removeLayer(tripLayer); tripLayer = null; } }
function showTrip(t) {
  clearTrip();
  const pts = t.stops.map(id => byId[id].ll);
  tripLayer = L.layerGroup();
  L.polyline(pts, { color: t.color, weight: 5, opacity: 0.9, lineJoin: "round" }).addTo(tripLayer);
  // numbered dots at each unique stop in order
  const seen = new Set(); let n = 0;
  t.stops.forEach(id => {
    if (seen.has(id)) return; seen.add(id); n++;
    const p = byId[id];
    L.marker(p.ll, { interactive: false, icon: L.divIcon({
      className: "", iconSize: [22, 22], iconAnchor: [11, 11],
      html: `<div style="width:22px;height:22px;border-radius:50%;background:${t.color};color:#fff;border:2px solid #fff;
             display:grid;place-items:center;font-size:11px;font-weight:800;box-shadow:0 2px 5px rgba(0,0,0,.4)">${n}</div>` }) }).addTo(tripLayer);
  });
  tripLayer.addTo(map);
  map.fitBounds(L.latLngBounds(pts), { padding: [50, 50] });
  closeSidebarMobile();
}
$("#trips").innerHTML = ITINERARIES.map(t => `
  <div class="trip" style="border-left-color:${t.color}">
    <h3>${t.title}</h3><div class="days">${t.days}</div>
    <p>${t.summary}</p>
    <div class="acts">
      <button class="btn" data-show="${t.id}" style="background:${t.color}">Show route on map</button>
      <button class="btn sec" data-plan="${t.id}">Day-by-day ▾</button>
    </div>
    <div class="plan" id="plan-${t.id}">
      ${t.plan.map(d => `<div class="day"><span class="d">${d.day}</span><span><span class="t">${d.title}</span><br>${d.detail}</span></div>`).join("")}
    </div>
  </div>`).join("");
$("#trips").querySelectorAll("[data-show]").forEach(b => b.onclick = () => showTrip(ITINERARIES.find(t => t.id === b.dataset.show)));
$("#trips").querySelectorAll("[data-plan]").forEach(b => b.onclick = () => $("#plan-" + b.dataset.plan).classList.toggle("open"));
$("#clearTrip").onclick = clearTrip;

/* ---------- Route finder (Dijkstra over EDGES) ---------- */
const adj = {};
PLACES.forEach(p => adj[p.id] = []);
EDGES.forEach(e => {
  if (!byId[e.a] || !byId[e.b]) return;
  adj[e.a].push({ to: e.b, km: e.km, hr: e.hr, type: e.type || "road" });
  adj[e.b].push({ to: e.a, km: e.km, hr: e.hr, type: e.type || "road" });
});
function dijkstra(src, dst) {
  const dist = {}, prev = {}, done = {};
  PLACES.forEach(p => dist[p.id] = Infinity);
  dist[src] = 0;
  while (true) {
    let u = null, best = Infinity;
    for (const id in dist) if (!done[id] && dist[id] < best) { best = dist[id]; u = id; }
    if (u === null || u === dst) break;
    done[u] = true;
    adj[u].forEach(e => { const nd = dist[u] + e.km; if (nd < dist[e.to]) { dist[e.to] = nd; prev[e.to] = { from: u, e }; } });
  }
  if (dist[dst] === Infinity) return null;
  const path = []; let cur = dst;
  while (cur !== src) { const pv = prev[cur]; path.unshift({ from: pv.from, to: cur, e: pv.e }); cur = pv.from; }
  return path;
}
const optsHtml = REGIONS.map(r =>
  `<optgroup label="${r}">` +
  PLACES.filter(p => p.region === r).map(p => `<option value="${p.id}">${p.name.split("(")[0].trim()}</option>`).join("") +
  `</optgroup>`).join("");
$("#fromSel").innerHTML = optsHtml; $("#toSel").innerHTML = optsHtml;
$("#fromSel").value = "guw_air"; $("#toSel").value = "dawki";

let routeLayer = null;
function clearRoute() { if (routeLayer) { map.removeLayer(routeLayer); routeLayer = null; } }
$("#findBtn").onclick = () => {
  const a = $("#fromSel").value, b = $("#toSel").value;
  const out = $("#routeOut");
  if (a === b) { out.innerHTML = `<div class="route-sum">Pick two different places.</div>`; return; }
  const path = dijkstra(a, b);
  if (!path) { out.innerHTML = `<div class="route-sum">No road route in the network between these two.</div>`; return; }
  clearRoute(); clearTrip();
  const km = path.reduce((s, h) => s + h.e.km, 0);
  const hr = path.reduce((s, h) => s + h.e.hr, 0);
  const pts = [byId[a].ll, ...path.map(h => byId[h.to].ll)];
  routeLayer = L.layerGroup();
  L.polyline(pts, { color: "#e11d48", weight: 5, opacity: 0.95 }).addTo(routeLayer);
  [a, b].forEach(id => markers[id] && markers[id].addTo(map));
  routeLayer.addTo(map);
  map.fitBounds(L.latLngBounds(pts), { padding: [50, 50] });
  const hops = path.map(h =>
    `<div class="hop"><span>${byId[h.from].name.split("(")[0].trim()} → <b>${byId[h.to].name.split("(")[0].trim()}</b>
      ${h.e.type === "trek" ? "🥾" : h.e.type === "longhaul" ? "🛣️" : ""}</span>
      <span class="leg">${h.e.km} km · ${fmtHr(h.e.hr)}</span></div>`).join("");
  out.innerHTML = `<div class="route-sum">
      <div class="big">${km} km <small>· about ${fmtHr(hr)} total</small></div>
      <div style="font-size:11.5px;color:#5b6b70;margin:6px 0 2px">${path.length} leg${path.length > 1 ? "s" : ""} · driving estimate, excludes stops</div>
      ${hops}
    </div>`;
  closeSidebarMobile();
};

/* ---------- helpers ---------- */
function fmtHr(h) {
  if (h < 0.1) return "a few min";
  const m = Math.round(h * 60);
  if (m < 60) return m + " min";
  const H = Math.floor(m / 60), M = m % 60;
  return M ? `${H} hr ${M} min` : `${H} hr`;
}

/* ---------- Info tab ---------- */
$("#guide").innerHTML = GUIDE.map(g => `<h3>${g.h}</h3><p>${g.p}</p>`).join("");
$("#disc").innerHTML = `⚠️ <b>Distances &amp; times are approximate</b> road estimates for trip-planning and can change with weather, roadworks and traffic. Always reconfirm locally and in Google Maps before you drive. Place pins are indicative — tap “Open in Google Maps” for exact navigation.`;
