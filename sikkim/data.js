/* =====================================================================
   Sikkim Trip Planner — DATA
   Top 15 places across all four districts + the gateway, with a
   weighted road-distance network and two 4-day itineraries.
   Distances/times are approximate mountain-road figures — they vary a lot
   with weather, permits and landslides. Photos: Wikimedia Commons.
   ===================================================================== */

const CATEGORIES = {
  hub:       { label: "Town / Base",       color: "#e11d48", emoji: "🏙️" },
  airport:   { label: "Airport",           color: "#1d4ed8", emoji: "✈️" },
  lake:      { label: "Lake",              color: "#0ea5e9", emoji: "🏞️" },
  valley:    { label: "Valley",            color: "#16a34a", emoji: "🌸" },
  viewpoint: { label: "Viewpoint",         color: "#db2777", emoji: "🔭" },
  pass:      { label: "High pass / border",color: "#4f46e5", emoji: "🏔️" },
  culture:   { label: "Monastery / temple",color: "#b45309", emoji: "🛕" }
};

const REGIONS = [
  "Gateway (West Bengal)",
  "East Sikkim (Gangtok)",
  "North Sikkim",
  "South Sikkim",
  "West Sikkim"
];

/* Each place: id, name, cat, region, ll:[lat,lng], img, desc, tip?, gq?(google query) */
const PLACES = [
  // ---------- Gateway ----------
  { id:"bagdogra", name:"Bagdogra Airport (IXB)", cat:"airport", region:"Gateway (West Bengal)", ll:[26.6812,88.3286],
    img:"img/bagdogra.jpg", gq:"Bagdogra Airport",
    desc:"The gateway to Sikkim, near Siliguri. From here (or NJP railway) it's a ~4–5 hr drive up to Gangtok.", tip:"Pre-book a shared or reserved cab; set off early to reach Gangtok before dark." },

  // ---------- East Sikkim ----------
  { id:"gangtok", name:"Gangtok", cat:"hub", region:"East Sikkim (Gangtok)", ll:[27.3314,88.6138],
    img:"img/gangtok.jpg",
    desc:"Sikkim's lively capital and the hub for everything — the pedestrian MG Marg, cafés, monasteries and permit offices.", tip:"Base 1–2 nights; arrange North Sikkim & Nathula permits through a registered operator here." },
  { id:"tsomgo", name:"Tsomgo (Changu) Lake", cat:"lake", region:"East Sikkim (Gangtok)", ll:[27.3749,88.7606],
    img:"img/tsomgo.jpg", gq:"Tsomgo Lake Sikkim",
    desc:"A glacial lake at ~3,750 m that freezes in winter and mirrors the peaks in spring. Yak rides on the shore.", tip:"Needs a permit; usually combined with Baba Mandir & Nathula in one day." },
  { id:"baba", name:"Baba Harbhajan Singh Mandir", cat:"culture", region:"East Sikkim (Gangtok)", ll:[27.3450,88.8150],
    img:"img/baba.jpg", gq:"Baba Harbhajan Singh Mandir Sikkim",
    desc:"A revered shrine to an Indian Army soldier, high on the road toward Nathula — a moving, only-in-Sikkim stop.", tip:"On the Tsomgo–Nathula route; carry warm clothes, it's cold and high." },
  { id:"nathula", name:"Nathula Pass", cat:"pass", region:"East Sikkim (Gangtok)", ll:[27.3866,88.8306],
    img:"img/nathula.jpg", gq:"Nathula Pass Sikkim",
    desc:"The India–China border pass at ~4,310 m on the old Silk Route, with the fenced frontier and trade gate.", tip:"Indian nationals only, special permit, often shut Mon/Tue — confirm before booking. No photos at the border line." },
  { id:"rumtek", name:"Rumtek Monastery", cat:"culture", region:"East Sikkim (Gangtok)", ll:[27.2886,88.5612],
    img:"img/rumtek.jpg", gq:"Rumtek Monastery Sikkim",
    desc:"Sikkim's largest monastery and seat of the Karmapa — a grand Tibetan-Buddhist complex above Gangtok.", tip:"Carry ID; dress modestly and walk clockwise inside." },

  // ---------- North Sikkim ----------
  { id:"lachung", name:"Lachung", cat:"hub", region:"North Sikkim", ll:[27.6906,88.7430],
    img:"img/lachung.jpg", gq:"Lachung Sikkim",
    desc:"A pretty alpine village (~2,700 m) on the Lachung Chu, the overnight base for Yumthang & Zero Point.", tip:"Reached only on a permit in a shared jeep from Gangtok; a long but spectacular drive." },
  { id:"yumthang", name:"Yumthang Valley", cat:"valley", region:"North Sikkim", ll:[27.8237,88.6980],
    img:"img/yumthang.jpg", gq:"Yumthang Valley of Flowers Sikkim",
    desc:"The 'Valley of Flowers' — a wide meadow valley framed by snow peaks, ablaze with rhododendrons in spring.", tip:"Best Apr–May for flowers; there's a hot spring near the river." },
  { id:"zeropoint", name:"Zero Point (Yumesamdong)", cat:"viewpoint", region:"North Sikkim", ll:[27.8900,88.6700],
    img:"img/zeropoint.jpg", gq:"Zero Point Yumesamdong Sikkim",
    desc:"The last civilian point at ~4,800 m where the road ends in snow and three rivers meet — raw high Himalaya.", tip:"Very high and cold; go only if acclimatised, and hire snow boots locally." },
  { id:"lachen", name:"Lachen", cat:"hub", region:"North Sikkim", ll:[27.7170,88.5560],
    img:"img/lachen.jpg", gq:"Lachen Sikkim",
    desc:"A high village (~2,750 m) and the base for the pre-dawn run to Gurudongmar Lake.", tip:"Early night here — departures for Gurudongmar are around 4–5 am to beat the wind." },
  { id:"gurudongmar", name:"Gurudongmar Lake", cat:"lake", region:"North Sikkim", ll:[28.0256,88.7097],
    img:"img/gurudongmar.jpg", gq:"Gurudongmar Lake Sikkim",
    desc:"One of the world's highest lakes (~5,430 m), sacred and startlingly blue below snow peaks near the Tibet border.", tip:"Extreme altitude — acclimatise, keep the visit short, and skip if you have any heart/breathing issues." },

  // ---------- South Sikkim ----------
  { id:"ravangla", name:"Ravangla (Buddha Park)", cat:"culture", region:"South Sikkim", ll:[27.3080,88.3620],
    img:"img/ravangla.jpg", gq:"Buddha Park Ravangla Tathagata Tsal",
    desc:"A calm hill town whose Tathagata Tsal (Buddha Park) centres on a serene 40 m Buddha with Kanchenjunga behind.", tip:"Great clear-day views; combine with Namchi on the South loop." },
  { id:"namchi", name:"Namchi (Char Dham)", cat:"culture", region:"South Sikkim", ll:[27.1675,88.3637],
    img:"img/namchi.jpg", gq:"Char Dham Siddhesvara Dham Namchi",
    desc:"South Sikkim's hub, famous for giant hilltop statues — the Char Dham (Siddhesvara Dham) and Guru Padmasambhava at Samdruptse.", tip:"Half a day covers both statue complexes." },

  // ---------- West Sikkim ----------
  { id:"pelling", name:"Pelling", cat:"hub", region:"West Sikkim", ll:[27.3167,88.2394],
    img:"img/pelling.jpg", gq:"Pelling Sikkim Kanchenjunga",
    desc:"A ridge town with front-row sunrise views of Kanchenjunga, plus Pemayangtse Monastery, the Skywalk and Rabdentse ruins.", tip:"Wake early for the dawn alpenglow on the peaks — the main reason to be here." },
  { id:"khecheopalri", name:"Khecheopalri Lake", cat:"lake", region:"West Sikkim", ll:[27.3480,88.1960],
    img:"img/khecheopalri.jpg", gq:"Khecheopalri Lake Sikkim",
    desc:"A sacred, forest-ringed 'wish-fulfilling' lake where birds are said to keep the surface free of fallen leaves.", tip:"Keep it quiet and clean — it's holy to both Buddhists and Hindus." }
];

/* Weighted road network — the graph. km = road distance, hr = driving time.
   Mountain roads are slow; distances show on the map without clicking. */
const EDGES = [
  // Gateway
  { a:"bagdogra", b:"gangtok",    km:124, hr:4.5 },
  { a:"namchi",   b:"bagdogra",   km:95,  hr:3.5 },
  // East
  { a:"gangtok",  b:"tsomgo",     km:40,  hr:2.0 },
  { a:"tsomgo",   b:"baba",       km:15,  hr:0.7 },
  { a:"baba",     b:"nathula",    km:9,   hr:0.5 },
  { a:"gangtok",  b:"rumtek",     km:24,  hr:1.2 },
  // North
  { a:"gangtok",  b:"lachung",    km:117, hr:6.0 },
  { a:"gangtok",  b:"lachen",     km:107, hr:6.0 },
  { a:"lachung",  b:"lachen",     km:47,  hr:2.5 },
  { a:"lachung",  b:"yumthang",   km:24,  hr:1.5 },
  { a:"yumthang", b:"zeropoint",  km:23,  hr:1.5 },
  { a:"lachen",   b:"gurudongmar",km:67,  hr:3.5 },
  // South & West
  { a:"gangtok",  b:"ravangla",   km:65,  hr:2.8 },
  { a:"ravangla", b:"namchi",     km:28,  hr:1.3 },
  { a:"ravangla", b:"pelling",    km:60,  hr:2.8 },
  { a:"namchi",   b:"pelling",    km:55,  hr:2.5 },
  { a:"pelling",  b:"khecheopalri",km:28, hr:1.3 }
];

/* Two ready-made 4-day itineraries. stops = place ids in order (drawn as a route). */
const ITINERARIES = [
  {
    id:"north", title:"Gangtok & North Sikkim", days:"4 days / 3 nights", color:"#e11d48",
    summary:"The classic first-timer loop — Gangtok, the Tsomgo–Baba–Nathula day, and the stunning drive to Lachung for Yumthang Valley & Zero Point.",
    stops:["bagdogra","gangtok","tsomgo","baba","nathula","lachung","yumthang","zeropoint"],
    plan:[
      { day:"Day 1", title:"Bagdogra → Gangtok", detail:"Fly/arrive at Bagdogra (or NJP), drive up (~4.5 hr). Evening stroll on MG Marg. Night: Gangtok." },
      { day:"Day 2", title:"Tsomgo · Baba · Nathula", detail:"Permit day-trip to Tsomgo Lake, Baba Mandir and Nathula Pass, back to Gangtok by evening. Night: Gangtok." },
      { day:"Day 3", title:"Gangtok → Lachung", detail:"Long, scenic permit drive into North Sikkim via Chungthang. Night: Lachung." },
      { day:"Day 4", title:"Yumthang & Zero Point → return", detail:"Early run to Yumthang Valley and Zero Point, then drive back toward Gangtok/Bagdogra. (Add a day for Lachen + Gurudongmar if you can.)" }
    ]
  },
  {
    id:"southwest", title:"Gangtok, South & West", days:"4 days / 3 nights", color:"#7c3aed",
    summary:"Monasteries, giant Buddhas and front-row Kanchenjunga — Gangtok, Rumtek, Ravangla's Buddha Park, Namchi's Char Dham and Pelling.",
    stops:["bagdogra","gangtok","tsomgo","rumtek","ravangla","namchi","pelling","khecheopalri"],
    plan:[
      { day:"Day 1", title:"Bagdogra → Gangtok", detail:"Drive up to Gangtok, settle in, MG Marg in the evening. Night: Gangtok." },
      { day:"Day 2", title:"Gangtok sights", detail:"Tsomgo Lake (permit) in the morning, Rumtek Monastery in the afternoon. Night: Gangtok." },
      { day:"Day 3", title:"Ravangla & Namchi → Pelling", detail:"Buddha Park at Ravangla and the Char Dham statues at Namchi, then on to Pelling. Night: Pelling." },
      { day:"Day 4", title:"Pelling → Bagdogra", detail:"Dawn Kanchenjunga views, Khecheopalri Lake, then the long drive down to Bagdogra for your flight." }
    ]
  }
];

/* Short planning guide shown in the Info tab. */
const GUIDE = [
  { h:"Best time to visit", p:"Mar–May for rhododendrons and Yumthang's flowers; Oct–mid-Dec for the clearest Kanchenjunga views. Winter snow can close Nathula, Gurudongmar and North roads; the monsoon (Jun–Sep) brings landslides." },
  { h:"Getting there", p:"Fly to Bagdogra (IXB) or train to New Jalpaiguri (NJP) near Siliguri, then drive ~4–5 hrs to Gangtok. Pakyong Airport near Gangtok has limited flights. Travel is all by road — hire a car + driver." },
  { h:"Permits (important)", p:"Indian nationals need a Protected Area Permit for Tsomgo, Baba Mandir, Nathula (Indian-nationals-only, often shut Mon/Tue) and all of North Sikkim (Lachung, Lachen, Yumthang, Gurudongmar, Zero Point). Foreign nationals need an Inner Line Permit to enter Sikkim and cannot visit Nathula; carry passport photos & ID copies." },
  { h:"High altitude — go slow", p:"Gurudongmar (~5,430 m), Zero Point (~4,800 m) and Nathula (~4,310 m) are very high. Spend a night at Lachen/Lachung to acclimatise, keep visits short, stay hydrated, and skip them if you have heart or breathing issues — AMS is real." },
  { h:"Getting around", p:"North Sikkim and Nathula are done only in shared jeeps arranged by registered Gangtok operators with permits — book a day or two ahead. Roads are slow, winding and weather-dependent, so keep buffers in your plan." },
  { h:"Money, signal & respect", p:"Carry cash (ATMs thin out past Gangtok); BSNL/Jio work best and signal drops in the north. Tsomgo, Gurudongmar and Khecheopalri are sacred — don't litter or swim; respect monasteries and army zones, and don't photograph the border line at Nathula." },
  { h:"Photo credits", p:"Place photos are from Wikimedia Commons under their respective free licences (CC BY-SA / public domain). Tap a place, then 'Open in Google Maps' for many more images." }
];
