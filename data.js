/* =====================================================================
   Meghalaya Trip Planner — DATA  (focused 10-place edition)
   7 chosen spots + 3 logistics hubs that tie them together.
   Distances/times are approximate road figures — hill roads & weather vary.
   Photos: Wikimedia Commons (see README for credits).
   ===================================================================== */

const CATEGORIES = {
  hub:        { label: "Town / Base",        color: "#e11d48", emoji: "🏙️" },
  airport:    { label: "Airport",            color: "#1d4ed8", emoji: "✈️" },
  lake:       { label: "Lake",               color: "#0ea5e9", emoji: "🏞️" },
  waterfall:  { label: "Waterfall",          color: "#0891b2", emoji: "💧" },
  viewpoint:  { label: "Viewpoint",          color: "#db2777", emoji: "⛰️" },
  cave:       { label: "Cave",               color: "#7c3aed", emoji: "🕳️" },
  rootbridge: { label: "Living root bridge", color: "#16a34a", emoji: "🌿" },
  river:      { label: "River / boating",    color: "#06b6d4", emoji: "🚣" }
};

const REGIONS = [
  "Gateway (Assam)",
  "Shillong & around",
  "Cherrapunji (Sohra)",
  "Dawki & border",
  "Jaintia Hills"
];

/* Each place: id, name, cat, region, ll:[lat,lng], img, desc, tip?, gq?(google query) */
const PLACES = [
  // --- added hub: gateway ---
  { id:"guw_air", name:"Guwahati Airport (LGBI)", cat:"airport", region:"Gateway (Assam)", ll:[26.1061,91.5859],
    img:"img/guw_air.jpg", gq:"Lokpriya Gopinath Bordoloi International Airport",
    desc:"The gateway to Meghalaya. Fly in here, then drive ~3 hrs up to Shillong.", tip:"Pre-book a cab or shared Sumo at the airport exit." },

  // --- Shillong & around ---
  { id:"umiam", name:"Umiam Lake (Barapani)", cat:"lake", region:"Shillong & around", ll:[25.6560,91.8990],
    img:"img/umiam.png",
    desc:"A vast blue reservoir ringed by pine hills — the classic first glimpse of Meghalaya on the drive from Guwahati.", tip:"Great sunrise/sunset stop; kayaking and boating available." },
  { id:"shillong", name:"Shillong", cat:"hub", region:"Shillong & around", ll:[25.5788,91.8933],
    img:"img/shillong.jpg",
    desc:"The 'Scotland of the East' and state capital — the hub everyone bases out of, with cafés, music and markets.", tip:"Base 1–2 nights here; start drives early to beat town traffic." },
  { id:"elephant", name:"Elephant Falls", cat:"waterfall", region:"Shillong & around", ll:[25.5483,91.8060],
    img:"img/elephant.jpg",
    desc:"A pretty three-tier waterfall with easy stepped access, just outside Shillong." },
  { id:"laitlum", name:"Laitlum Canyons", cat:"viewpoint", region:"Shillong & around", ll:[25.4560,91.9370],
    img:"img/laitlum.jpg",
    desc:"Jaw-dropping 'end of the hills' canyon views where clouds spill over the grassy ridge. ~1 hr from Shillong.", tip:"Go on a clear morning before the mist rolls in." },

  // --- Cherrapunji (Sohra) ---
  { id:"sohra", name:"Cherrapunji (Sohra)", cat:"hub", region:"Cherrapunji (Sohra)", ll:[25.2700,91.7320],
    img:"img/sohra.jpg",
    desc:"The famous rain-town on a clifftop plateau — base for the caves and the Double Decker root-bridge trek.", tip:"Stay a night to catch the gorges before afternoon cloud sets in." },
  { id:"mawsmai", name:"Mawsmai Cave", cat:"cave", region:"Cherrapunji (Sohra)", ll:[25.2440,91.7320],
    img:"img/mawsmai.jpg",
    desc:"A short, lit, walk-through limestone cave with squeezes and stalactites — the easy, popular one near Sohra." },
  { id:"doubledecker", name:"Double Decker Living Root Bridge", cat:"rootbridge", region:"Cherrapunji (Sohra)", ll:[25.2487,91.7148],
    img:"img/doubledecker.jpg", gq:"Double Decker Living Root Bridge Nongriat",
    desc:"The iconic two-tier bridge of woven living roots at Nongriat — a tough ~3,500-step descent from Tyrna and back.", tip:"Allow a full day; a local guide is required in East Khasi Hills." },

  // --- Dawki & border ---
  { id:"dawki", name:"Dawki (Umngot River)", cat:"river", region:"Dawki & border", ll:[25.1830,92.0180],
    img:"img/dawki.jpg", gq:"Dawki Umngot River boating",
    desc:"Glass-clear Umngot River on the Bangladesh border, where boats seem to float on air. Boating is the must-do.", tip:"Water is clearest Nov–Mar; carry ID for the border area." },

  // --- Jaintia Hills ---
  { id:"krangsuri", name:"Krang Suri Falls", cat:"waterfall", region:"Jaintia Hills", ll:[25.4120,92.2470],
    img:"img/krangsuri.jpg", gq:"Krang Suri Falls Meghalaya",
    desc:"Meghalaya's most photogenic falls — electric-blue water in a gorge you can swim in.", tip:"Life jackets available; go on a sunny day for the blue." }
];

/* Weighted road network — the graph. km = road distance, hr = driving time.
   type: road (drive) · trek (on foot). Distances show on the map without clicking. */
const EDGES = [
  { a:"guw_air",  b:"umiam",        km:98, hr:2.8 },
  { a:"umiam",    b:"shillong",     km:17, hr:0.5 },
  { a:"shillong", b:"elephant",     km:12, hr:0.5 },
  { a:"shillong", b:"laitlum",      km:24, hr:1.0 },
  { a:"shillong", b:"sohra",        km:54, hr:1.8 },
  { a:"sohra",    b:"mawsmai",      km:6,  hr:0.25 },
  { a:"sohra",    b:"doubledecker", km:13, hr:2.5, type:"trek" },
  { a:"shillong", b:"dawki",        km:82, hr:2.8 },
  { a:"sohra",    b:"dawki",        km:84, hr:3.0 },
  { a:"shillong", b:"krangsuri",    km:94, hr:3.2 },
  { a:"dawki",    b:"krangsuri",    km:82, hr:2.8 }
];

/* Ready-made itineraries. stops = place ids in order (drawn as a route). */
const ITINERARIES = [
  {
    id:"core", title:"Essentials", days:"3 days / 2 nights", color:"#e11d48",
    summary:"The tight loop that still hits the icons: Shillong & its falls, the Sohra cave and root bridge, and the glass river at Dawki.",
    stops:["guw_air","umiam","shillong","elephant","laitlum","sohra","mawsmai","doubledecker","dawki"],
    plan:[
      { day:"Day 1", title:"Guwahati → Shillong", detail:"Drive up, stop at Umiam Lake, then Elephant Falls and the Laitlum Canyons viewpoint. Night: Shillong." },
      { day:"Day 2", title:"Shillong → Cherrapunji", detail:"Drive to Sohra; Mawsmai Cave, then the Double Decker root-bridge trek (or save it for day 3). Night: Sohra." },
      { day:"Day 3", title:"Dawki → back", detail:"Head to Dawki for Umngot River boating, then drive back to Guwahati for your flight." }
    ]
  },
  {
    id:"complete", title:"Complete loop", days:"5 days / 4 nights", color:"#7c3aed",
    summary:"A relaxed pace covering all ten points, adding the blue Krang Suri falls in the Jaintia Hills.",
    stops:["guw_air","umiam","shillong","elephant","laitlum","sohra","mawsmai","doubledecker","dawki","krangsuri","shillong"],
    plan:[
      { day:"Day 1", title:"Guwahati → Shillong", detail:"Umiam Lake on the way; settle into Shillong." },
      { day:"Day 2", title:"Around Shillong", detail:"Elephant Falls and Laitlum Canyons, café evening in town." },
      { day:"Day 3", title:"Cherrapunji", detail:"Sohra: Mawsmai Cave and the Double Decker root-bridge trek. Night: Sohra." },
      { day:"Day 4", title:"Dawki", detail:"Umngot River boating at Dawki; optional riverside camp." },
      { day:"Day 5", title:"Krang Suri → back", detail:"Swim at Krang Suri Falls in the Jaintia Hills, then return via Shillong to Guwahati." }
    ]
  }
];

/* Short planning guide shown in the Info tab. */
const GUIDE = [
  { h:"Best time to visit", p:"October–April for clear skies and blue water (Dawki & Krang Suri at their best). June–September is peak monsoon: waterfalls thunder, but cloud, leeches and road delays are common." },
  { h:"Getting there", p:"Fly or train to Guwahati (Assam), then drive ~3 hrs to Shillong. There is no rail inside Meghalaya — everything is by road, so hire a car + driver for a multi-day trip." },
  { h:"Distances on this map", p:"Every line shows the road distance in km (hover a line for the driving time). Use the Route tab to get the total distance & time between any two points." },
  { h:"Root-bridge trek", p:"The Double Decker (Nongriat) is a strenuous ~3,500-step descent and climb back from Tyrna — carry water, go early, and a local guide is required in East Khasi Hills." },
  { h:"Permits, money & signal", p:"No Inner Line Permit for Indian nationals; carry ID near the Dawki border. Carry cash — ATMs thin out beyond Shillong/Sohra — and download offline maps, as signal drops in the gorges." },
  { h:"Travel responsibly", p:"Villages and sacred groves are living communities — take only photos, carry your waste out, ask before photographing people, and pay the small local entry/guide fees." },
  { h:"Photo credits", p:"Place photos are from Wikimedia Commons, under their respective free licences (CC BY-SA / public domain). Tap a place, then 'Open in Google Maps' for many more images." }
];
