/**
 * Wander Setu — India Places Database
 * All 12 Jyotirlingas · 4 Original Char Dhams · 4 Chota Char Dhams (Uttarakhand)
 * Major cities and curated destinations across India
 */

const PLACES_DATA = {

  /* ─────────────── NORTH INDIA HUBS ─────────────── */
  "Delhi": {
    lat:28.6315, lng:77.2167, category:"Metro City", rating:4.3, emoji:"🏛️",
    desc:"Capital of India — gateway to the Himalayan region & pan-India pilgrimage hub",
    open:"All day", entry:"Free"
  },
  "Agra": {
    lat:27.1767, lng:78.0081, category:"Heritage City", rating:4.5, emoji:"🕌",
    desc:"City of the Taj Mahal — Mughal heritage on the banks of the Yamuna",
    open:"All day", entry:"Free"
  },
  "Jaipur": {
    lat:26.9124, lng:75.7873, category:"Heritage City", rating:4.6, emoji:"🏰",
    desc:"Pink City of Rajasthan — Amber Fort, Hawa Mahal & rich royal heritage",
    open:"All day", entry:"Free"
  },
  "Lucknow": {
    lat:26.8467, lng:80.9462, category:"City", rating:4.3, emoji:"🌙",
    desc:"City of Nawabs — cultural capital of Uttar Pradesh with exquisite cuisine",
    open:"All day", entry:"Free"
  },
  "Patna": {
    lat:25.5941, lng:85.1376, category:"City", rating:4.2, emoji:"🏙️",
    desc:"Ancient Pataliputra — capital of Bihar, on the sacred banks of the Ganges",
    open:"All day", entry:"Free"
  },

  /* ─────────────── UTTARAKHAND — CITIES ─────────────── */
  "Dehradun": {
    lat:30.3165, lng:78.0322, category:"City", rating:4.4, emoji:"🌆",
    desc:"Uttarakhand capital nestled in Doon Valley — gateway via the new Expressway",
    open:"All day", entry:"Free"
  },
  "Haridwar": {
    lat:29.9457, lng:78.1642, category:"Heritage", rating:4.7, emoji:"🕉️",
    desc:"Sacred city on the Ganga — Har Ki Pauri ghat & evening aarti",
    open:"All day", entry:"Free"
  },
  "Rishikesh": {
    lat:30.0869, lng:78.2676, category:"Spiritual", rating:4.8, emoji:"🧘",
    desc:"Yoga capital of the world — Laxman Jhula, Ram Jhula & Ganga Aarti",
    open:"All day", entry:"Free"
  },
  "Haldwani": {
    lat:29.2183, lng:79.5130, category:"City", rating:4.2, emoji:"🏙️",
    desc:"Gateway city to Kumaon hills — major transit hub for the region",
    open:"All day", entry:"Free"
  },

  /* ─────────────── UTTARAKHAND — SCENIC / NATURE ─────────────── */
  "Nainital Lake": {
    lat:29.3903, lng:79.4636, category:"Scenic", rating:4.9, emoji:"🌊",
    desc:"Famous pear-shaped lake surrounded by Himalayan peaks",
    open:"All day", entry:"Free"
  },
  "Mall Road Nainital": {
    lat:29.3847, lng:79.4575, category:"Market", rating:4.5, emoji:"🛍️",
    desc:"Iconic lakeside promenade — shopping, street food & stunning lake views",
    open:"9AM–9PM", entry:"Free"
  },
  "Bhimtal Lake": {
    lat:29.3469, lng:79.5650, category:"Nature", rating:4.7, emoji:"🏞️",
    desc:"Serene lake with an island aquarium at its centre — quieter than Nainital",
    open:"6AM–8PM", entry:"₹20"
  },
  "Sattal Lake": {
    lat:29.3667, lng:79.5167, category:"Nature", rating:4.8, emoji:"🌿",
    desc:"Seven interconnected lakes — a bird-watching paradise in the forests",
    open:"6AM–7PM", entry:"Free"
  },
  "Naukuchiatal": {
    lat:29.3333, lng:79.5500, category:"Nature", rating:4.6, emoji:"🦆",
    desc:"Nine-cornered lake — deepest lake in the Kumaon region",
    open:"6AM–8PM", entry:"₹20"
  },
  "Graphic Era Hill University": {
    lat:29.3590, lng:79.5388, category:"Education", rating:4.6, emoji:"🎓",
    desc:"Premier hill university in Bhimtal, Uttarakhand",
    open:"8AM–6PM", entry:"Free"
  },
  "Mukteshwar Temple": {
    lat:29.4700, lng:79.6490, category:"Temple", rating:4.7, emoji:"⛩️",
    desc:"Ancient Shiva temple at 2286m — stunning Himalayan panoramic vistas",
    open:"6AM–7PM", entry:"Free"
  },
  "Munsyari": {
    lat:29.0434, lng:80.2376, category:"Hill Station", rating:4.8, emoji:"❄️",
    desc:"Scenic hill station near Nepal border — sweeping Himalayan panorama",
    open:"All day", entry:"Free"
  },
  "Jim Corbett National Park": {
    lat:29.5300, lng:78.7747, category:"Wildlife", rating:4.8, emoji:"🐯",
    desc:"India's oldest national park & famous tiger reserve",
    open:"6AM–6PM", entry:"₹1500"
  },
  "Rudraprayag": {
    lat:30.2844, lng:78.9815, category:"Heritage", rating:4.5, emoji:"🏔️",
    desc:"Confluence of Alaknanda & Mandakini rivers — base for Char Dham Yatra",
    open:"All day", entry:"Free"
  },
  "Chopta": {
    lat:30.3962, lng:79.1617, category:"Nature", rating:4.8, emoji:"🌲",
    desc:"Mini Switzerland of India — base camp for the Tungnath–Chandrashila trek",
    open:"All day", entry:"Free"
  },
  "Tungnath": {
    lat:30.4897, lng:79.2176, category:"Temple", rating:4.9, emoji:"🏯",
    desc:"World's highest Shiva temple at 3680m — part of the Panch Kedars",
    open:"6AM–6PM", entry:"Free"
  },
  "Auli": {
    lat:30.5262, lng:79.5651, category:"Hill Station", rating:4.7, emoji:"⛷️",
    desc:"Finest ski resort in India with panoramic Nanda Devi glacier views",
    open:"All day", entry:"Free"
  },

  /* ─────────────── CHOTA CHAR DHAM — UTTARAKHAND ─────────────── */
  "Kedarnath": {
    lat:30.7352, lng:79.0669, category:"Jyotirlinga · Char Dham", rating:5.0, emoji:"🛕",
    desc:"Jyotirlinga #5 & Chota Char Dham — sacred Shiva shrine at 3583m",
    open:"5AM–8PM (May–Nov)", entry:"Free"
  },
  "Badrinath": {
    lat:30.7433, lng:79.4938, category:"Char Dham", rating:5.0, emoji:"🙏",
    desc:"Sacred Vishnu temple at 3133m — one of the four original Char Dhams",
    open:"4:30AM–9PM (May–Nov)", entry:"Free"
  },
  "Gangotri": {
    lat:30.9970, lng:78.9395, category:"Char Dham", rating:4.9, emoji:"🌊",
    desc:"Source of the holy Ganga at 3048m — Chota Char Dham pilgrim site",
    open:"6AM–7PM (May–Nov)", entry:"Free"
  },
  "Yamunotri": {
    lat:30.9905, lng:78.4534, category:"Char Dham", rating:4.9, emoji:"🌁",
    desc:"Source of the Yamuna at 3293m — first stop of the Chota Char Dham Yatra",
    open:"6AM–6PM (May–Nov)", entry:"Free"
  },

  /* ─────────────── EAST & CENTRAL INDIA HUBS ─────────────── */
  "Kolkata": {
    lat:22.5726, lng:88.3639, category:"Metro City", rating:4.4, emoji:"🌉",
    desc:"City of Joy — Howrah Bridge, Victoria Memorial & colonial heritage",
    open:"All day", entry:"Free"
  },
  "Bhopal": {
    lat:23.2599, lng:77.4126, category:"City", rating:4.2, emoji:"🏞️",
    desc:"City of Lakes — capital of Madhya Pradesh & gateway to Sanchi Stupa",
    open:"All day", entry:"Free"
  },
  "Nagpur": {
    lat:21.1458, lng:79.0882, category:"City", rating:4.1, emoji:"🍊",
    desc:"Orange City — geographic centre of India & gateway to Vidarbha",
    open:"All day", entry:"Free"
  },

  /* ─────────────── WEST INDIA HUBS ─────────────── */
  "Mumbai": {
    lat:19.0760, lng:72.8777, category:"Metro City", rating:4.5, emoji:"🌆",
    desc:"City of Dreams — financial capital of India & Bollywood hub",
    open:"All day", entry:"Free"
  },
  "Pune": {
    lat:18.5204, lng:73.8567, category:"City", rating:4.4, emoji:"🏛️",
    desc:"Oxford of the East — cultural, educational & IT hub of Maharashtra",
    open:"All day", entry:"Free"
  },
  "Ahmedabad": {
    lat:23.0225, lng:72.5714, category:"City", rating:4.3, emoji:"🏙️",
    desc:"Largest city of Gujarat — UNESCO heritage Pol district & Sabarmati Ashram",
    open:"All day", entry:"Free"
  },
  "Nashik": {
    lat:19.9975, lng:73.7898, category:"Heritage City", rating:4.4, emoji:"🍇",
    desc:"Wine capital of India — sacred city on the Godavari, hosts Kumbh Mela",
    open:"All day", entry:"Free"
  },
  "Aurangabad": {
    lat:19.8762, lng:75.3433, category:"Heritage City", rating:4.3, emoji:"🏛️",
    desc:"Gateway to Ajanta & Ellora Caves — historical Marathwada city",
    open:"All day", entry:"Free"
  },

  /* ─────────────── SOUTH INDIA HUBS ─────────────── */
  "Hyderabad": {
    lat:17.3850, lng:78.4867, category:"Metro City", rating:4.4, emoji:"🕌",
    desc:"City of Nizams — Charminar, Golconda Fort & Biryani capital",
    open:"All day", entry:"Free"
  },
  "Chennai": {
    lat:13.0827, lng:80.2707, category:"Metro City", rating:4.3, emoji:"🌊",
    desc:"Gateway to South India — Marina Beach & magnificent Dravidian temples",
    open:"All day", entry:"Free"
  },
  "Bangalore": {
    lat:12.9716, lng:77.5946, category:"Metro City", rating:4.4, emoji:"💻",
    desc:"Silicon Valley of India — garden city of Karnataka & tech capital",
    open:"All day", entry:"Free"
  },

  /* ─────────────── ALL 12 JYOTIRLINGAS ─────────────── */
  "Somnath": {
    lat:20.8880, lng:70.4012, category:"Jyotirlinga #1", rating:5.0, emoji:"🛕",
    desc:"First Jyotirlinga — magnificent golden temple on the Arabian Sea, Saurashtra, Gujarat",
    open:"6AM–9PM", entry:"Free"
  },
  "Mallikarjuna": {
    lat:16.0729, lng:78.8689, category:"Jyotirlinga #2", rating:4.9, emoji:"🛕",
    desc:"Second Jyotirlinga — Srisailam temple deep in the Eastern Ghats forest, Andhra Pradesh",
    open:"5AM–9PM", entry:"Free"
  },
  "Mahakaleshwar": {
    lat:23.1828, lng:75.7681, category:"Jyotirlinga #3", rating:5.0, emoji:"🛕",
    desc:"Third Jyotirlinga — only south-facing Jyotirlinga in holy Ujjain, Madhya Pradesh",
    open:"4AM–11PM", entry:"Free"
  },
  "Omkareshwar": {
    lat:22.2425, lng:76.1505, category:"Jyotirlinga #4", rating:4.9, emoji:"🛕",
    desc:"Fourth Jyotirlinga — island shaped like the Om symbol on the Narmada river, MP",
    open:"5AM–10PM", entry:"Free"
  },
  "Bhimashankar": {
    lat:19.0700, lng:73.5374, category:"Jyotirlinga #6", rating:4.8, emoji:"🛕",
    desc:"Sixth Jyotirlinga — deep within the Sahyadri forest near Pune, Maharashtra",
    open:"5AM–9PM", entry:"Free"
  },
  "Kashi Vishwanath": {
    lat:25.3109, lng:82.9987, category:"Jyotirlinga #7", rating:5.0, emoji:"🛕",
    desc:"Seventh Jyotirlinga — holiest Shiva temple in Varanasi on the sacred Ganges",
    open:"3AM–11PM", entry:"Free"
  },
  "Trimbakeshwar": {
    lat:19.9333, lng:73.5285, category:"Jyotirlinga #8", rating:4.9, emoji:"🛕",
    desc:"Eighth Jyotirlinga — three-faced Shivalingam near Nashik, source of the Godavari",
    open:"5:30AM–9PM", entry:"Free"
  },
  "Baidyanath Dham": {
    lat:24.4914, lng:86.6956, category:"Jyotirlinga #9", rating:4.9, emoji:"🛕",
    desc:"Ninth Jyotirlinga — Vaidyanath temple at Deoghar, Jharkhand",
    open:"4AM–9PM", entry:"Free"
  },
  "Nageshwar": {
    lat:22.2445, lng:68.9607, category:"Jyotirlinga #10", rating:4.9, emoji:"🛕",
    desc:"Tenth Jyotirlinga — ancient temple near Dwarka on the Gujarat coast",
    open:"5AM–9PM", entry:"Free"
  },
  "Rameshwaram": {
    lat:9.2876, lng:79.3129, category:"Jyotirlinga #11 · Char Dham", rating:5.0, emoji:"🛕",
    desc:"Eleventh Jyotirlinga & one of the four Char Dhams — Ramanathaswamy temple, Tamil Nadu",
    open:"5AM–9PM", entry:"Free"
  },
  "Grishneshwar": {
    lat:19.8744, lng:75.1743, category:"Jyotirlinga #12", rating:4.8, emoji:"🛕",
    desc:"Twelfth & last Jyotirlinga — near Ellora Caves, Aurangabad, Maharashtra",
    open:"5:30AM–9:30PM", entry:"Free"
  },

  /* ─────────────── ORIGINAL CHAR DHAM ─────────────── */
  "Dwarka": {
    lat:22.2394, lng:68.9678, category:"Char Dham", rating:5.0, emoji:"🌊",
    desc:"Dwarkadhish temple — Lord Krishna's city, one of the four sacred Char Dhams",
    open:"6AM–12:30PM · 5PM–9:30PM", entry:"Free"
  },
  "Puri": {
    lat:19.8135, lng:85.8312, category:"Char Dham", rating:5.0, emoji:"🌊",
    desc:"Jagannath Temple — one of the four Char Dhams on the Bay of Bengal, Odisha",
    open:"5AM–11PM", entry:"Free"
  }
};

/* ═══════════════════════════════════════════════════════
   GRAPH EDGES — Bidirectional road connections
   Key insight: Delhi→Haridwar (old NH-58, traffic) is
   SHORTER but SLOWER vs Delhi→Dehradun (new Expressway)
   which is LONGER but FASTER — creating genuine Dijkstra
   divergence between "Shortest Distance" and "Fastest Time"
   ═══════════════════════════════════════════════════════ */
const GRAPH_EDGES = [

  /* ── DELHI — UTTARAKHAND GATEWAY (DIVERGENCE ZONE) ── */
  // OLD NH-58 to Haridwar: shorter in km, slower due to city traffic & congestion
  { from:"Delhi",     to:"Haridwar",                   km:225, mins:285 },
  // NH-7 Delhi–Dehradun Expressway: longer in km, MUCH FASTER
  { from:"Delhi",     to:"Dehradun",                   km:302, mins:250 },
  // Delhi → Haldwani via Moradabad NH-9
  { from:"Delhi",     to:"Haldwani",                   km:290, mins:295 },
  // Delhi → Jim Corbett via Moradabad then hill road
  { from:"Delhi",     to:"Jim Corbett National Park",  km:235, mins:340 },
  // Delhi → Agra via Yamuna Expressway — very fast
  { from:"Delhi",     to:"Agra",                       km:210, mins:165 },
  // Delhi → Jaipur via NH-48 Expressway — very fast
  { from:"Delhi",     to:"Jaipur",                     km:268, mins:175 },
  // Delhi → Lucknow via Lucknow Expressway — fast
  { from:"Delhi",     to:"Lucknow",                    km:555, mins:400 },
  // Delhi → Bhopal via NH-44
  { from:"Delhi",     to:"Bhopal",                     km:780, mins:660 },

  /* ── UTTARAKHAND PLAINS CONNECTIONS ── */
  { from:"Dehradun",  to:"Haridwar",                   km:55,  mins:72  },
  { from:"Dehradun",  to:"Rishikesh",                  km:43,  mins:58  },
  { from:"Dehradun",  to:"Haldwani",                   km:210, mins:240 },
  // Dehradun → Char Dham (mountain roads, slow)
  { from:"Dehradun",  to:"Yamunotri",                  km:170, mins:300 },
  { from:"Dehradun",  to:"Gangotri",                   km:200, mins:330 },
  { from:"Haridwar",  to:"Rishikesh",                  km:24,  mins:40  },

  /* ── HALDWANI / KUMAON CLUSTER ── */
  { from:"Haldwani",  to:"Nainital Lake",              km:35,  mins:55  },
  { from:"Haldwani",  to:"Bhimtal Lake",               km:32,  mins:45  },
  { from:"Haldwani",  to:"Jim Corbett National Park",  km:80,  mins:100 },
  { from:"Haldwani",  to:"Munsyari",                   km:295, mins:540 },

  /* ── NAINITAL CLUSTER ── */
  { from:"Nainital Lake", to:"Mall Road Nainital",     km:0.5, mins:4   },
  { from:"Nainital Lake", to:"Bhimtal Lake",           km:22,  mins:45  },
  { from:"Nainital Lake", to:"Mukteshwar Temple",      km:51,  mins:110 },
  { from:"Nainital Lake", to:"Haldwani",               km:35,  mins:55  },
  { from:"Nainital Lake", to:"Rishikesh",              km:240, mins:290 },

  /* ── BHIMTAL / SATTAL / NAUKUCHIATAL ── */
  { from:"Bhimtal Lake",  to:"Sattal Lake",            km:4,   mins:12  },
  { from:"Bhimtal Lake",  to:"Naukuchiatal",           km:3.5, mins:10  },
  { from:"Bhimtal Lake",  to:"Graphic Era Hill University", km:2.5, mins:8 },
  { from:"Bhimtal Lake",  to:"Mukteshwar Temple",      km:29,  mins:70  },
  { from:"Sattal Lake",   to:"Naukuchiatal",           km:3,   mins:9   },
  { from:"Sattal Lake",   to:"Graphic Era Hill University", km:5.2, mins:15 },
  { from:"Graphic Era Hill University", to:"Naukuchiatal", km:4, mins:12 },

  /* ── RISHIKESH → GARHWAL ── */
  { from:"Rishikesh", to:"Rudraprayag",                km:155, mins:240 },
  { from:"Rishikesh", to:"Chopta",                     km:205, mins:360 },
  // Rishikesh → Char Dham (mountain roads, slow kph)
  { from:"Rishikesh", to:"Yamunotri",                  km:225, mins:390 },
  { from:"Rishikesh", to:"Gangotri",                   km:249, mins:420 },

  /* ── CHAR DHAM YATRA CIRCUIT ── */
  // Yamunotri ↔ Gangotri (via Uttarkashi)
  { from:"Yamunotri", to:"Gangotri",                   km:220, mins:360 },
  // Gangotri and Kedarnath have no direct road — route via Rishikesh→Rudraprayag in graph

  /* ── RUDRAPRAYAG CLUSTER ── */
  { from:"Rudraprayag", to:"Kedarnath",                km:86,  mins:300 },
  { from:"Rudraprayag", to:"Badrinath",                km:160, mins:300 },
  { from:"Rudraprayag", to:"Chopta",                   km:75,  mins:180 },
  { from:"Rudraprayag", to:"Haridwar",                 km:165, mins:255 },

  /* ── CHOPTA / TUNGNATH / AULI ── */
  { from:"Chopta",    to:"Tungnath",                   km:4,   mins:90  },
  { from:"Badrinath", to:"Auli",                       km:45,  mins:80  },

  /* ── MUNSYARI ── */
  { from:"Munsyari",  to:"Mukteshwar Temple",          km:200, mins:420 },
  { from:"Jim Corbett National Park", to:"Haldwani",   km:80,  mins:100 },

  /* ═══ NORTH INDIA ═══ */
  // Agra–Lucknow via dedicated Expressway — fast
  { from:"Agra",      to:"Lucknow",                    km:335, mins:295 },
  // Agra–Jaipur via NH-21
  { from:"Agra",      to:"Jaipur",                     km:240, mins:245 },
  // Agra–Varanasi via old NH (through Prayagraj) — shorter but slower
  { from:"Agra",      to:"Kashi Vishwanath",           km:545, mins:530 },
  // Lucknow–Varanasi via NH-19 — fast expressway (creates divergence: Via Lucknow
  // is longer km than Via Agra but faster in time for Delhi→Varanasi)
  { from:"Lucknow",   to:"Kashi Vishwanath",           km:320, mins:270 },
  // Kashi Vishwanath (Varanasi) connections
  { from:"Kashi Vishwanath", to:"Patna",               km:240, mins:240 },
  { from:"Kashi Vishwanath", to:"Baidyanath Dham",     km:360, mins:420 },
  { from:"Kashi Vishwanath", to:"Nagpur",              km:740, mins:720 },
  // Jaipur–Ahmedabad via NH-48
  { from:"Jaipur",    to:"Ahmedabad",                  km:670, mins:620 },
  // Agra–Bhopal via NH-44
  { from:"Agra",      to:"Bhopal",                     km:402, mins:390 },
  // Patna connections
  { from:"Patna",     to:"Kolkata",                    km:580, mins:540 },
  { from:"Patna",     to:"Baidyanath Dham",            km:280, mins:300 },
  // Kolkata connections
  { from:"Kolkata",   to:"Baidyanath Dham",            km:370, mins:360 },
  { from:"Kolkata",   to:"Puri",                       km:500, mins:480 },

  /* ═══ CENTRAL INDIA ═══ */
  { from:"Bhopal",    to:"Mahakaleshwar",              km:183, mins:185 },
  { from:"Bhopal",    to:"Omkareshwar",                km:130, mins:160 },
  { from:"Bhopal",    to:"Nagpur",                     km:350, mins:360 },
  { from:"Bhopal",    to:"Ahmedabad",                  km:490, mins:490 },
  { from:"Mahakaleshwar", to:"Omkareshwar",            km:84,  mins:105 },
  { from:"Nagpur",    to:"Hyderabad",                  km:500, mins:480 },
  { from:"Nagpur",    to:"Aurangabad",                 km:232, mins:240 },
  { from:"Aurangabad", to:"Grishneshwar",              km:30,  mins:50  },
  { from:"Aurangabad", to:"Nashik",                    km:195, mins:240 },
  // Aurangabad→Mumbai via NH-52 — moderate speed
  { from:"Aurangabad", to:"Mumbai",                    km:335, mins:350 },
  // Puri connections
  { from:"Puri",      to:"Hyderabad",                  km:750, mins:720 },

  /* ═══ WEST INDIA ═══ */
  // Mumbai–Pune via Expressway — very fast (creates divergence for Bhimashankar)
  { from:"Mumbai",    to:"Pune",                       km:150, mins:130 },
  // Mumbai–Nashik via NH-3 — moderate
  { from:"Mumbai",    to:"Nashik",                     km:165, mins:210 },
  // Mumbai–Ahmedabad via NH-48
  { from:"Mumbai",    to:"Ahmedabad",                  km:524, mins:480 },
  { from:"Pune",      to:"Nashik",                     km:210, mins:240 },
  { from:"Pune",      to:"Hyderabad",                  km:560, mins:540 },
  // Bhimashankar: shorter direct from Mumbai (mountain road, very slow)
  // vs longer via Pune (expressway then mountain — FASTER total)
  // Shortest = Mumbai direct (200km), Fastest = via Pune (310min) ✓
  { from:"Mumbai",    to:"Bhimashankar",               km:200, mins:330 },
  { from:"Pune",      to:"Bhimashankar",               km:110, mins:180 },
  // Trimbakeshwar: only accessible via Nashik
  { from:"Nashik",    to:"Trimbakeshwar",              km:28,  mins:55  },
  // Gujarat pilgrimage circuit
  { from:"Ahmedabad", to:"Somnath",                    km:400, mins:420 },
  { from:"Ahmedabad", to:"Dwarka",                     km:460, mins:450 },
  { from:"Dwarka",    to:"Somnath",                    km:235, mins:270 },
  // Nageshwar is right next to Dwarka
  { from:"Dwarka",    to:"Nageshwar",                  km:18,  mins:30  },
  { from:"Somnath",   to:"Nageshwar",                  km:220, mins:255 },

  /* ═══ SOUTH INDIA ═══ */
  // Mallikarjuna at Srisailam — deep forest roads, very slow (38kph avg)
  { from:"Hyderabad", to:"Mallikarjuna",               km:212, mins:335 },
  { from:"Hyderabad", to:"Bangalore",                  km:570, mins:540 },
  { from:"Hyderabad", to:"Chennai",                    km:625, mins:600 },
  { from:"Bangalore", to:"Chennai",                    km:345, mins:330 },
  // Rameshwaram connections
  { from:"Bangalore", to:"Rameshwaram",                km:615, mins:600 },
  { from:"Chennai",   to:"Rameshwaram",                km:572, mins:540 },
];
