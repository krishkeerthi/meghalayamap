/* =====================================================================
   Meghalaya Trip Planner — DATA
   Places, the weighted-graph road network, and ready-made itineraries.
   Distances/times are approximate road figures — hill roads & weather vary.
   Edit freely: add a place to PLACES, link it in EDGES, done.
   ===================================================================== */

const CATEGORIES = {
  hub:        { label: "Town / Base",         color: "#e11d48", emoji: "🏙️" },
  airport:    { label: "Airport",             color: "#1d4ed8", emoji: "✈️" },
  rail:       { label: "Railway",             color: "#1d4ed8", emoji: "🚉" },
  waterfall:  { label: "Waterfall",           color: "#0891b2", emoji: "💧" },
  rootbridge: { label: "Living root bridge",  color: "#16a34a", emoji: "🌿" },
  cave:       { label: "Cave",                color: "#7c3aed", emoji: "🕳️" },
  lake:       { label: "Lake",                color: "#0ea5e9", emoji: "🏞️" },
  river:      { label: "River / boating",     color: "#06b6d4", emoji: "🚣" },
  village:    { label: "Village",             color: "#f59e0b", emoji: "🏡" },
  viewpoint:  { label: "Viewpoint",           color: "#db2777", emoji: "⛰️" },
  trek:       { label: "Trek / trail",        color: "#4d7c0f", emoji: "🥾" },
  nature:     { label: "Nature / park",       color: "#15803d", emoji: "🌲" },
  culture:    { label: "Culture / heritage",  color: "#b45309", emoji: "🗿" },
  wettest:    { label: "Record spot",         color: "#4f46e5", emoji: "☔" }
};

// Region order used for grouping in the sidebar list.
const REGIONS = [
  "Gateway (Assam)",
  "Shillong & around",
  "Cherrapunji (Sohra)",
  "Mawlynnong & Dawki",
  "Mawsynram",
  "Jaintia Hills",
  "West Khasi Hills",
  "Garo Hills"
];

/* Each place: id, name, cat, region, ll:[lat,lng], desc, tip?, gq?(google query) */
const PLACES = [
  // ---------- Gateway (Assam) ----------
  { id:"guw_air", name:"Guwahati Airport (LGBI)", cat:"airport", region:"Gateway (Assam)", ll:[26.1061,91.5859],
    desc:"The main gateway for Meghalaya. Most trips start here, then drive ~3–3.5 hrs to Shillong.", tip:"Pre-book a cab or shared Sumo at the airport exit.", gq:"Lokpriya Gopinath Bordoloi International Airport Guwahati" },
  { id:"guw_rail", name:"Guwahati Railway Station", cat:"rail", region:"Gateway (Assam)", ll:[26.1828,91.7686],
    desc:"Nearest major railhead. Well connected to the rest of India; drive on to Shillong from here.", gq:"Guwahati Railway Station Assam" },
  { id:"guw_city", name:"Guwahati City", cat:"hub", region:"Gateway (Assam)", ll:[26.1445,91.7362],
    desc:"Assam's largest city and the launch point. Kamakhya Temple & the Brahmaputra are worth a half-day if you have time.", gq:"Guwahati Assam" },

  // ---------- Shillong & around ----------
  { id:"shillong", name:"Shillong", cat:"hub", region:"Shillong & around", ll:[25.5788,91.8933],
    desc:"The 'Scotland of the East' and capital — the hub everyone bases out of. Cafés, live music, markets.", tip:"Base 1–2 nights here; traffic in town is slow, plan drives early." },
  { id:"umiam", name:"Umiam Lake (Barapani)", cat:"lake", region:"Shillong & around", ll:[25.6560,91.8990],
    desc:"A vast blue reservoir ringed by pine hills, ~17 km before Shillong. Kayaking, boating and the classic first-glimpse viewpoint.", tip:"Great first stop on the drive in from Guwahati." },
  { id:"wards", name:"Ward's Lake", cat:"lake", region:"Shillong & around", ll:[25.5735,91.8870],
    desc:"A pretty horseshoe lake and garden in the heart of Shillong with a wooden arch bridge." },
  { id:"elephant", name:"Elephant Falls", cat:"waterfall", region:"Shillong & around", ll:[25.5483,91.8060],
    desc:"A three-tier waterfall with easy stepped access, just outside Shillong." },
  { id:"peak", name:"Shillong Peak", cat:"viewpoint", region:"Shillong & around", ll:[25.5557,91.8647],
    desc:"The highest point around Shillong (~1,965 m) with sweeping city & valley views on a clear day.", tip:"Inside an Air Force area — carry a photo ID." },
  { id:"donbosco", name:"Don Bosco Museum", cat:"culture", region:"Shillong & around", ll:[25.5870,91.8790],
    desc:"Seven storeys on the cultures of all of Northeast India, with a rooftop skywalk." },
  { id:"laitlum", name:"Laitlum Canyons", cat:"viewpoint", region:"Shillong & around", ll:[25.4560,91.9370],
    desc:"Jaw-dropping 'end of the hills' canyon views where clouds pour over the ridge. ~1 hr from Shillong.", tip:"Go on a clear morning before the mist sets in." },
  { id:"mawphlang", name:"Mawphlang Sacred Forest", cat:"nature", region:"Shillong & around", ll:[25.4447,91.7520],
    desc:"An ancient Khasi sacred grove — a living museum of moss, orchids & monoliths you can only enter with a guide.", tip:"Nothing may be taken out of the forest, not even a leaf." },
  { id:"davidscott", name:"David Scott Trail", cat:"trek", region:"Shillong & around", ll:[25.4350,91.7450],
    desc:"A gentle ~16 km historic bridle-path trek (Mawphlang → Ladmawphlang) through meadows, streams and villages.", tip:"Mostly downhill if walked east→west; allow 4–5 hrs." },
  { id:"mawkdok", name:"Mawkdok Dympep Viewpoint", cat:"viewpoint", region:"Shillong & around", ll:[25.3860,91.7680],
    desc:"Deep green valley viewpoint on the Shillong→Sohra road, with a popular zipline across the gorge." },

  // ---------- Cherrapunji (Sohra) ----------
  { id:"sohra", name:"Cherrapunji (Sohra)", cat:"hub", region:"Cherrapunji (Sohra)", ll:[25.2700,91.7320],
    desc:"The famous rain-town on a clifftop plateau — base for waterfalls, caves and root-bridge treks.", tip:"Stay a night here to catch the falls at sunrise before cloud rolls in." },
  { id:"nohkalikai", name:"Nohkalikai Falls", cat:"waterfall", region:"Cherrapunji (Sohra)", ll:[25.2769,91.6856],
    desc:"India's tallest plunge waterfall (~340 m) dropping into a turquoise pool. The signature Sohra view.", tip:"Best light in the morning; it hides in cloud by afternoon." },
  { id:"sevensisters", name:"Seven Sisters Falls (Nohsngithiang)", cat:"waterfall", region:"Cherrapunji (Sohra)", ll:[25.2500,91.7120],
    desc:"A seven-segment curtain falls over the cliff face — thunderous in monsoon, delicate in winter." },
  { id:"mawsmai", name:"Mawsmai Cave", cat:"cave", region:"Cherrapunji (Sohra)", ll:[25.2440,91.7320],
    desc:"A short, lit, walk-through limestone cave with squeezes and stalactites — the easy, popular one." },
  { id:"arwah", name:"Arwah (Lumshynna) Cave", cat:"cave", region:"Cherrapunji (Sohra)", ll:[25.2560,91.7230],
    desc:"A longer cave with fossils in the walls, reached by a scenic forest walkway." },
  { id:"ecopark", name:"Eco Park (Sohra)", cat:"nature", region:"Cherrapunji (Sohra)", ll:[25.2470,91.7180],
    desc:"Clifftop gardens looking out toward Bangladesh plains and the Seven Sisters falls." },
  { id:"dainthlen", name:"Dainthlen Falls", cat:"waterfall", region:"Cherrapunji (Sohra)", ll:[25.2960,91.7080],
    desc:"A wide falls over flat rock with local legend of a giant serpent; carvings nearby." },
  { id:"weisawdong", name:"Wei Sawdong Falls", cat:"waterfall", region:"Cherrapunji (Sohra)", ll:[25.2850,91.7450],
    desc:"A stunning three-tier turquoise falls reached by a steep bamboo-ladder descent.", tip:"The climb down is slippery — sturdy shoes needed." },
  { id:"gardencaves", name:"Garden of Caves", cat:"cave", region:"Cherrapunji (Sohra)", ll:[25.2800,91.7500],
    desc:"A pretty privately-run maze of small caves, streams and mini-falls — good for families." },
  { id:"kynrem", name:"Kynrem Falls", cat:"waterfall", region:"Cherrapunji (Sohra)", ll:[25.2300,91.7600],
    desc:"A three-tier falls inside Thangkharang area — one of India's tallest." },
  { id:"thangkharang", name:"Thangkharang Park", cat:"nature", region:"Cherrapunji (Sohra)", ll:[25.2170,91.6970],
    desc:"Cliff-edge park with the Kynrem viewpoint and views over the plains." },
  { id:"tyrna", name:"Tyrna (trek base)", cat:"trek", region:"Cherrapunji (Sohra)", ll:[25.2620,91.7030],
    desc:"The trailhead village for the Double Decker root bridge — where the ~3,500 steps begin.", tip:"A local guide is required in East Khasi Hills; arrange at the start." },
  { id:"doubledecker", name:"Double Decker Living Root Bridge (Nongriat)", cat:"rootbridge", region:"Cherrapunji (Sohra)", ll:[25.2487,91.7148],
    desc:"The iconic two-tier bridge of woven living roots at Nongriat — a tough ~3 km / 3,500-step descent and back.", tip:"Allow a full day; many stay overnight at Nongriat to add the blue Rainbow Falls." },

  // ---------- Mawlynnong & Dawki ----------
  { id:"mawlynnong", name:"Mawlynnong", cat:"village", region:"Mawlynnong & Dawki", ll:[25.2020,91.9170],
    desc:"'Asia's cleanest village' — spotless lanes, flower gardens, bamboo sky-view towers and warm Khasi hospitality.", tip:"Stay a night in a village homestay for the real experience." },
  { id:"riwai", name:"Riwai Single-Decker Root Bridge", cat:"rootbridge", region:"Mawlynnong & Dawki", ll:[25.2070,91.9100],
    desc:"A beautiful, easy-to-reach living root bridge next to Mawlynnong — no hard trek required." },
  { id:"dawki", name:"Dawki (Umngot River)", cat:"river", region:"Mawlynnong & Dawki", ll:[25.1830,92.0180],
    desc:"Glass-clear Umngot River on the Bangladesh border where boats appear to float on air. Boating is the must-do.", tip:"Water is clearest Nov–Mar; monsoon makes it muddy." },
  { id:"shnongpdeng", name:"Shnongpdeng", cat:"river", region:"Mawlynnong & Dawki", ll:[25.2060,92.0090],
    desc:"Quieter upriver stretch of the Umngot — riverside camping, kayaking, cliff-jumping and snorkelling.", tip:"Nicer and less crowded than Dawki town for an overnight." },

  // ---------- Mawsynram ----------
  { id:"mawsynram", name:"Mawsynram", cat:"wettest", region:"Mawsynram", ll:[25.2970,91.5820],
    desc:"Officially the wettest inhabited place on Earth. Misty, green and gloriously off the usual trail." },
  { id:"mawjymbuin", name:"Mawjymbuin Cave", cat:"cave", region:"Mawsynram", ll:[25.2980,91.5800],
    desc:"A cave at Mawsynram with a naturally formed Shiva-linga stalagmite fed by dripping water." },

  // ---------- Jaintia Hills ----------
  { id:"jowai", name:"Jowai", cat:"hub", region:"Jaintia Hills", ll:[25.4510,92.2070],
    desc:"Capital of the Jaintia Hills and base for Krang Suri falls, Nartiang and the Jaintia heartland." },
  { id:"krangsuri", name:"Krang Suri Falls", cat:"waterfall", region:"Jaintia Hills", ll:[25.4120,92.2470],
    desc:"Possibly Meghalaya's most photogenic falls — electric-blue water in a gorge you can swim in.", tip:"Life jackets available; go on a sunny day for the blue." },
  { id:"nartiang", name:"Nartiang Monoliths", cat:"culture", region:"Jaintia Hills", ll:[25.5870,92.2190],
    desc:"The tallest cluster of megalithic standing stones in Meghalaya, erected by Jaintia kings." },
  { id:"thadlaskein", name:"Thadlaskein Lake", cat:"lake", region:"Jaintia Hills", ll:[25.5000,92.2600],
    desc:"A calm man-made lake steeped in local legend, pleasant for a short stop near Jowai." },

  // ---------- West Khasi Hills ----------
  { id:"nongkhnum", name:"Nongkhnum Island", cat:"nature", region:"West Khasi Hills", ll:[25.5460,91.2690],
    desc:"Meghalaya's largest river island (and India's second-largest) — sandy banks, falls and big skies. Offbeat." },
  { id:"mawphanlur", name:"Mawphanlur", cat:"nature", region:"West Khasi Hills", ll:[25.5050,91.3300],
    desc:"A serene highland village among many small lakes and rolling grassy hills — kayaking and quiet walks." },

  // ---------- Garo Hills ----------
  { id:"tura", name:"Tura", cat:"hub", region:"Garo Hills", ll:[25.5140,90.2030],
    desc:"The main town of the far-west Garo Hills and base for Nokrek & Balpakram. A trip of its own — far from Shillong.", tip:"Reach via Guwahati (~6 hrs), not via Shillong (8–9 hrs)." },
  { id:"nokrek", name:"Nokrek Peak / Tura Peak", cat:"nature", region:"Garo Hills", ll:[25.4500,90.3300],
    desc:"Garo Hills' highest range and a biosphere reserve — home of the rare citrus 'memang narang' and hornbills." },
  { id:"balpakram", name:"Balpakram National Park", cat:"nature", region:"Garo Hills", ll:[25.2000,90.8800],
    desc:"A dramatic canyon-and-plateau 'land of spirits' national park with rich wildlife, deep in the south Garo Hills." },
  { id:"siju", name:"Siju Cave", cat:"cave", region:"Garo Hills", ll:[25.3600,90.6900],
    desc:"One of India's longest limestone caves, with river passages and a famous bat chamber." }
];

/* Weighted road network — the 'graph'. km = road distance, hr = driving time.
   type: road (drive) · trek (on foot) · longhaul (long inter-region drive). */
const EDGES = [
  // Gateway
  { a:"guw_air", b:"guw_city", km:24,  hr:0.8 },
  { a:"guw_city", b:"guw_rail", km:6,  hr:0.3 },
  { a:"guw_city", b:"umiam",   km:83,  hr:2.3 },
  { a:"umiam",    b:"shillong",km:17,  hr:0.5 },
  { a:"shillong", b:"umroi_placeholder", km:0, hr:0, skip:true }, // (no Umroi node by default)

  // Shillong local
  { a:"shillong", b:"wards",    km:1,  hr:0.1 },
  { a:"shillong", b:"donbosco", km:3,  hr:0.2 },
  { a:"shillong", b:"elephant", km:12, hr:0.5 },
  { a:"shillong", b:"peak",     km:12, hr:0.5 },
  { a:"shillong", b:"laitlum",  km:24, hr:1.0 },
  { a:"shillong", b:"mawphlang",km:24, hr:1.0 },
  { a:"mawphlang",b:"davidscott",km:2, hr:0.2 },

  // Shillong → Sohra corridor
  { a:"shillong", b:"mawkdok",  km:32, hr:1.1 },
  { a:"mawkdok",  b:"sohra",    km:22, hr:0.7 },

  // Sohra local
  { a:"sohra", b:"nohkalikai",  km:7,  hr:0.3 },
  { a:"sohra", b:"sevensisters",km:3,  hr:0.2 },
  { a:"sohra", b:"mawsmai",     km:6,  hr:0.3 },
  { a:"sohra", b:"arwah",       km:5,  hr:0.2 },
  { a:"sohra", b:"ecopark",     km:4,  hr:0.2 },
  { a:"sohra", b:"dainthlen",   km:5,  hr:0.2 },
  { a:"sohra", b:"weisawdong",  km:9,  hr:0.4 },
  { a:"sohra", b:"gardencaves", km:10, hr:0.4 },
  { a:"sohra", b:"kynrem",      km:12, hr:0.4 },
  { a:"sohra", b:"thangkharang",km:11, hr:0.4 },
  { a:"sohra", b:"tyrna",       km:13, hr:0.5 },
  { a:"tyrna", b:"doubledecker",km:3,  hr:2.0, type:"trek" },

  // Mawsynram
  { a:"shillong", b:"mawsynram",km:60, hr:2.0 },
  { a:"sohra",    b:"mawsynram",km:55, hr:2.0 },
  { a:"mawsynram",b:"mawjymbuin",km:1, hr:0.1 },

  // Mawlynnong & Dawki
  { a:"shillong",  b:"mawlynnong", km:78, hr:2.5 },
  { a:"sohra",     b:"mawlynnong", km:78, hr:2.6 },
  { a:"mawlynnong",b:"riwai",      km:2,  hr:0.1 },
  { a:"mawlynnong",b:"dawki",      km:30, hr:1.0 },
  { a:"dawki",     b:"shnongpdeng",km:8,  hr:0.3 },
  { a:"shillong",  b:"dawki",      km:82, hr:2.8 },

  // Jaintia Hills
  { a:"shillong", b:"jowai",      km:64, hr:2.0 },
  { a:"jowai",    b:"krangsuri",  km:30, hr:1.0 },
  { a:"jowai",    b:"nartiang",   km:24, hr:0.8 },
  { a:"jowai",    b:"thadlaskein",km:10, hr:0.4 },
  { a:"dawki",    b:"jowai",      km:55, hr:1.8 },

  // West Khasi Hills
  { a:"shillong",  b:"nongkhnum", km:92, hr:3.0 },
  { a:"shillong",  b:"mawphanlur",km:95, hr:3.2 },
  { a:"nongkhnum", b:"mawphanlur",km:22, hr:0.9 },

  // Garo Hills (far west — long drives)
  { a:"guw_city", b:"tura",      km:220, hr:6.0, type:"longhaul" },
  { a:"shillong", b:"tura",      km:300, hr:8.5, type:"longhaul" },
  { a:"tura",     b:"nokrek",    km:15,  hr:0.8 },
  { a:"tura",     b:"siju",      km:110, hr:3.5, type:"longhaul" },
  { a:"tura",     b:"balpakram", km:160, hr:5.0, type:"longhaul" },
  { a:"siju",     b:"balpakram", km:60,  hr:2.0 }
].filter(e => !e.skip);

/* Ready-made itineraries. stops = place ids in order (drawn as a route). */
const ITINERARIES = [
  {
    id:"classic", title:"Classic Meghalaya", days:"4 days / 3 nights", color:"#e11d48",
    summary:"The essential first-timer loop: Shillong, the Sohra waterfalls & caves, cleanest village and the glass river at Dawki.",
    stops:["guw_air","umiam","shillong","mawkdok","sohra","nohkalikai","mawsmai","mawlynnong","riwai","dawki","shillong"],
    plan:[
      { day:"Day 1", title:"Guwahati → Shillong", detail:"Fly/arrive Guwahati, drive up stopping at Umiam Lake. Evening at Ward's Lake, Police Bazaar cafés. Night: Shillong." },
      { day:"Day 2", title:"Shillong → Cherrapunji (Sohra)", detail:"Mawkdok viewpoint en route; Nohkalikai Falls, Seven Sisters, Mawsmai Cave, Eco Park. Night: Sohra (or back to Shillong)." },
      { day:"Day 3", title:"Mawlynnong & Dawki", detail:"Drive via Pynursla to Mawlynnong (cleanest village) & Riwai root bridge, then Dawki/Shnongpdeng for Umngot boating. Night: Shnongpdeng camp or Shillong." },
      { day:"Day 4", title:"Back to Guwahati", detail:"Easy morning, drive back to Guwahati for your flight/train out." }
    ]
  },
  {
    id:"extended", title:"Deep-dive Meghalaya", days:"6 days / 5 nights", color:"#7c3aed",
    summary:"Everything in the classic loop plus the Double Decker root-bridge trek, Mawsynram and the blue falls of the Jaintia Hills.",
    stops:["guw_air","umiam","shillong","mawphlang","mawkdok","sohra","nohkalikai","tyrna","doubledecker","mawlynnong","dawki","shnongpdeng","jowai","krangsuri","shillong"],
    plan:[
      { day:"Day 1", title:"Guwahati → Shillong", detail:"Arrive, Umiam Lake, settle in Shillong. Optional: Mawphlang Sacred Forest / David Scott Trail." },
      { day:"Day 2", title:"Sohra waterfalls & caves", detail:"Nohkalikai, Seven Sisters, Mawsmai, Arwah, Wei Sawdong, Eco Park. Night: Sohra." },
      { day:"Day 3", title:"Double Decker trek", detail:"Drive to Tyrna, trek ~3,500 steps to the Double Decker root bridge (and Rainbow Falls if staying over). Night: Nongriat or Sohra." },
      { day:"Day 4", title:"Mawlynnong & Dawki", detail:"Cleanest village, Riwai bridge, Umngot River boating. Night: Shnongpdeng camp." },
      { day:"Day 5", title:"Jaintia Hills", detail:"Cross to Jowai, swim at Krang Suri Falls, see Nartiang Monoliths. Night: Shillong." },
      { day:"Day 6", title:"Mawsynram or depart", detail:"Optional Mawsynram (wettest place) half-day, then drive to Guwahati to fly out." }
    ]
  },
  {
    id:"garo", title:"Garo Hills add-on", days:"3–4 days", color:"#15803d",
    summary:"A separate western loop for the adventurous — Tura, Nokrek biosphere, Siju Cave and the wild Balpakram canyons. Best reached from Guwahati, not Shillong.",
    stops:["guw_city","tura","nokrek","siju","balpakram","tura"],
    plan:[
      { day:"Day 1", title:"Guwahati → Tura", detail:"Long drive west (~6 hrs) to Tura, gateway to the Garo Hills." },
      { day:"Day 2", title:"Nokrek & around", detail:"Explore Nokrek biosphere / Tura Peak and Garo culture." },
      { day:"Day 3", title:"Siju & Balpakram", detail:"Siju limestone cave and the canyon landscapes of Balpakram National Park." },
      { day:"Day 4", title:"Return", detail:"Drive back toward Guwahati (break the journey as needed)." }
    ]
  }
];

/* Short planning guide shown in the Info tab. */
const GUIDE = [
  { h:"Best time to visit", p:"October–April for clear skies, blue rivers (Dawki/Krang Suri at their best) and comfortable treks. June–September is peak monsoon: waterfalls thunder but roads, leeches and clouds can disrupt plans." },
  { h:"Getting there", p:"Fly or train to Guwahati (Assam), then drive ~3–3.5 hrs to Shillong. Shillong's own Umroi Airport has limited flights. Shared Sumos and private cabs are the norm; self-drive is possible but roads are winding." },
  { h:"Permits", p:"No Inner Line Permit is needed for Indian nationals in Meghalaya. Foreign nationals don't need a special permit but should carry a passport & may register at some checkpoints. Dawki is a border area — carry ID." },
  { h:"Getting around", p:"There's no metro/rail inside Meghalaya — everything is by road. Distances look short but hill roads are slow; this map's numbers are driving estimates. Hire a car+driver for multi-day trips." },
  { h:"Root-bridge treks", p:"The Double Decker (Nongriat) is a strenuous ~3,500-step descent and climb back — carry water, go early, and a local guide is required in East Khasi Hills. Riwai (near Mawlynnong) is the easy alternative." },
  { h:"Money & connectivity", p:"Carry cash — ATMs thin out beyond Shillong/Sohra and many homestays are cash-only. Mobile signal is patchy in gorges and villages; download offline maps before you set off." },
  { h:"Travel responsibly", p:"Villages like Mawlynnong and the sacred forests are living communities and groves — take only photos, carry your waste out, ask before photographing people, and pay the small local entry/guide fees that fund conservation." }
];
