from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from datetime import datetime
import heapq

app = Flask(__name__)
CORS(app)

# ─── MongoDB ───────────────────────────────────────────────────────────────────
try:
    client = MongoClient("mongodb://localhost:27017/", serverSelectionTimeoutMS=2000)
    client.server_info()
    db = client["wander_setu"]
    routes_col = db["saved_routes"]
    MONGO_CONNECTED = True
    print("✅ MongoDB connected")
except Exception as e:
    MONGO_CONNECTED = False
    print(f"⚠️  MongoDB not available ({e})")

# ─── Tourist Places ────────────────────────────────────────────────────────────
TOURIST_PLACES = {
    "Delhi":              {"lat":28.6315,"lng":77.2167,"category":"City",        "rating":4.3,"emoji":"🏛️","desc":"Capital city — gateway to the Himalayan region","open":"All day","entry":"Free"},
    "Haldwani":           {"lat":29.2183,"lng":79.5130,"category":"City",        "rating":4.2,"emoji":"🏙️","desc":"Gateway city to Kumaon hills — major transit hub","open":"All day","entry":"Free"},
    "Dehradun":           {"lat":30.3165,"lng":78.0322,"category":"City",        "rating":4.4,"emoji":"🌆","desc":"Uttarakhand capital, nestled in Doon Valley","open":"All day","entry":"Free"},
    "Haridwar":           {"lat":29.9457,"lng":78.1642,"category":"Heritage",    "rating":4.7,"emoji":"🕉️","desc":"Sacred city on the Ganga — Har Ki Pauri ghat","open":"All day","entry":"Free"},
    "Rishikesh":          {"lat":30.0869,"lng":78.2676,"category":"Spiritual",   "rating":4.8,"emoji":"🧘","desc":"Yoga capital of the world — Laxman Jhula & Ganga Aarti","open":"All day","entry":"Free"},
    "Nainital Lake":      {"lat":29.3903,"lng":79.4636,"category":"Scenic",      "rating":4.9,"emoji":"🌊","desc":"Famous pear-shaped lake surrounded by mountains","open":"All day","entry":"Free"},
    "Mall Road Nainital": {"lat":29.3847,"lng":79.4575,"category":"Market",      "rating":4.5,"emoji":"🛍️","desc":"Iconic promenade for shopping, food & lake views","open":"9AM–9PM","entry":"Free"},
    "Bhimtal Lake":       {"lat":29.3469,"lng":79.5650,"category":"Nature",      "rating":4.7,"emoji":"🏞️","desc":"Serene lake with an island aquarium at its center","open":"6AM–8PM","entry":"₹20"},
    "Sattal Lake":        {"lat":29.3667,"lng":79.5167,"category":"Nature",      "rating":4.8,"emoji":"🌿","desc":"Seven interconnected lakes — bird watching paradise","open":"6AM–7PM","entry":"Free"},
    "Naukuchiatal":       {"lat":29.3333,"lng":79.5500,"category":"Nature",      "rating":4.6,"emoji":"🦆","desc":"Nine-cornered lake — deepest lake in Kumaon region","open":"6AM–8PM","entry":"₹20"},
    "Graphic Era Hill University":{"lat":29.3590,"lng":79.5388,"category":"Education","rating":4.6,"emoji":"🎓","desc":"Premier university in Bhimtal, Uttarakhand","open":"8AM–6PM","entry":"Free"},
    "Mukteshwar Temple":  {"lat":29.4700,"lng":79.6490,"category":"Temple",      "rating":4.7,"emoji":"⛩️","desc":"Ancient Shiva temple at 2286m — stunning Himalayan vistas","open":"6AM–7PM","entry":"Free"},
    "Munsyari":           {"lat":29.0434,"lng":80.2376,"category":"Hill Station","rating":4.8,"emoji":"❄️","desc":"Scenic hill station near Nepal border — Himalayan panorama","open":"All day","entry":"Free"},
    "Jim Corbett National Park":{"lat":29.5300,"lng":78.7747,"category":"Wildlife","rating":4.8,"emoji":"🐯","desc":"Famous tiger reserve — India's oldest national park","open":"6AM–6PM","entry":"₹1500"},
    "Rudraprayag":        {"lat":30.2844,"lng":78.9815,"category":"Heritage",    "rating":4.5,"emoji":"🏔️","desc":"Confluence of Alaknanda & Mandakini — Char Dham base","open":"All day","entry":"Free"},
    "Kedarnath":          {"lat":30.7352,"lng":79.0669,"category":"Temple",      "rating":5.0,"emoji":"🛕","desc":"Sacred Shiva temple at 3583m — one of the 12 Jyotirlingas","open":"5AM–8PM","entry":"Free"},
    "Badrinath":          {"lat":30.7433,"lng":79.4938,"category":"Temple",      "rating":5.0,"emoji":"🙏","desc":"Sacred Vishnu temple at 3133m — one of the Char Dhams","open":"4:30AM–9PM","entry":"Free"},
    "Tungnath":           {"lat":30.4897,"lng":79.2176,"category":"Temple",      "rating":4.9,"emoji":"🏯","desc":"World's highest Shiva temple at 3680m — Panchakedars","open":"6AM–6PM","entry":"Free"},
    "Chopta":             {"lat":30.3962,"lng":79.1617,"category":"Nature",      "rating":4.8,"emoji":"🌲","desc":"Mini Switzerland of India — base for Tungnath trek","open":"All day","entry":"Free"},
    "Auli":               {"lat":30.5262,"lng":79.5651,"category":"Hill Station","rating":4.7,"emoji":"⛷️","desc":"Famous ski resort with panoramic Nanda Devi views","open":"All day","entry":"Free"},
}

# ─── Graph ────────────────────────────────────────────────────────────────────
# Key design: km and mins ratios differ significantly per edge so Dijkstra
# picks genuinely DIFFERENT intermediate nodes for distance vs time.
# Example: Delhi→Jim Corbett via hill road = 235km/340min (short, slow)
#          Delhi→Jim Corbett via Haldwani  = 370km/395min (long, fast highway)
# → Shortest mode picks hill road; Fastest mode picks Haldwani highway
GRAPH = {
    "Delhi": [
        ("Dehradun",                  302, 280),
        ("Haridwar",                  225, 210),
        ("Haldwani",                  290, 295),
        ("Jim Corbett National Park", 235, 340),
    ],
    "Dehradun": [
        ("Delhi",      302, 280),
        ("Haridwar",    55,  72),
        ("Rishikesh",   43,  60),
        ("Haldwani",   210, 240),
    ],
    "Haridwar": [
        ("Delhi",       225, 210),
        ("Dehradun",     55,  72),
        ("Rishikesh",    24,  40),
        ("Rudraprayag", 165, 255),
    ],
    "Rishikesh": [
        ("Dehradun",       43,  60),
        ("Haridwar",       24,  40),
        ("Rudraprayag",   155, 240),
        ("Nainital Lake", 240, 290),
        ("Chopta",        205, 360),
    ],
    "Haldwani": [
        ("Delhi",       290, 295),
        ("Dehradun",    210, 240),
        ("Nainital Lake", 35,  55),
        ("Bhimtal Lake",  32,  45),
        ("Jim Corbett National Park", 80, 100),
        ("Munsyari",    295, 540),
    ],
    "Nainital Lake": [
        ("Mall Road Nainital", 0.5,   4),
        ("Bhimtal Lake",        22,  45),
        ("Mukteshwar Temple",   51, 110),
        ("Haldwani",            35,  55),
        ("Rishikesh",          240, 290),
    ],
    "Mall Road Nainital": [
        ("Nainital Lake", 0.5, 4),
    ],
    "Bhimtal Lake": [
        ("Haldwani",        32,  45),
        ("Nainital Lake",   22,  45),
        ("Sattal Lake",      4,  12),
        ("Naukuchiatal",   3.5,  10),
        ("Graphic Era Hill University", 2.5, 8),
        ("Mukteshwar Temple", 29, 70),
    ],
    "Sattal Lake": [
        ("Bhimtal Lake",    4,  12),
        ("Naukuchiatal",    3,   9),
        ("Graphic Era Hill University", 5.2, 15),
    ],
    "Naukuchiatal": [
        ("Bhimtal Lake",  3.5, 10),
        ("Sattal Lake",     3,  9),
        ("Graphic Era Hill University", 4, 12),
    ],
    "Graphic Era Hill University": [
        ("Bhimtal Lake", 2.5,  8),
        ("Sattal Lake",  5.2, 15),
        ("Naukuchiatal",   4, 12),
    ],
    "Mukteshwar Temple": [
        ("Nainital Lake", 51, 110),
        ("Bhimtal Lake",  29,  70),
    ],
    "Munsyari": [
        ("Haldwani",         295, 540),
        ("Mukteshwar Temple",200, 420),
    ],
    "Jim Corbett National Park": [
        ("Delhi",    235, 340),
        ("Haldwani",  80, 100),
    ],
    "Rudraprayag": [
        ("Rishikesh",  155, 240),
        ("Haridwar",   165, 255),
        ("Kedarnath",   86, 300),
        ("Badrinath",  160, 300),
        ("Chopta",      75, 180),
    ],
    "Kedarnath": [
        ("Rudraprayag", 86, 300),
    ],
    "Badrinath": [
        ("Rudraprayag", 160, 300),
        ("Auli",         45,  80),
    ],
    "Chopta": [
        ("Rudraprayag", 75, 180),
        ("Rishikesh",  205, 360),
        ("Tungnath",     4,  90),
    ],
    "Tungnath": [
        ("Chopta", 4, 90),
    ],
    "Auli": [
        ("Badrinath", 45, 80),
    ],
}

# ─── Dijkstra ─────────────────────────────────────────────────────────────────
def dijkstra(graph, start, end, weight="distance"):
    dist = {n: float('inf') for n in graph}
    prev = {n: None for n in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, node = heapq.heappop(pq)
        if d > dist[node]:
            continue
        if node == end:
            break
        for nbr, km, mins in graph.get(node, []):
            w = km if weight == "distance" else mins
            nd = dist[node] + w
            if nd < dist[nbr]:
                dist[nbr] = nd
                prev[nbr] = node
                heapq.heappush(pq, (nd, nbr))
    path, node = [], end
    while node:
        path.append(node)
        node = prev[node]
    path.reverse()
    if not path or path[0] != start:
        return None, float('inf')
    return path, dist[end]


def path_details(path):
    details, total_km, total_min = [], 0, 0
    for i, place in enumerate(path):
        info = TOURIST_PLACES.get(place, {})
        leg_km = leg_min = 0
        if i > 0:
            for nbr, km, mins in GRAPH.get(path[i-1], []):
                if nbr == place:
                    leg_km, leg_min = km, mins
                    total_km += km
                    total_min += mins
                    break
        details.append({
            "name": place, "lat": info.get("lat"), "lng": info.get("lng"),
            "category": info.get("category",""), "rating": info.get("rating",0),
            "emoji": info.get("emoji","📍"), "desc": info.get("desc",""),
            "open": info.get("open",""), "entry": info.get("entry",""),
            "leg_km": leg_km, "leg_min": leg_min, "stop": i+1
        })
    return details, round(total_km, 1), total_min


# ─── API Routes ───────────────────────────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/places")
def get_places():
    return jsonify({"places": list(TOURIST_PLACES.keys()), "details": TOURIST_PLACES})


@app.route("/api/find-route", methods=["POST"])
def find_route():
    data = request.get_json()
    start    = data.get("start")
    end      = data.get("end")
    optimize = data.get("optimize", "distance")
    user     = data.get("user", "Anonymous")

    if not start or not end:
        return jsonify({"error": "Provide start and end."}), 400
    if start not in GRAPH or end not in GRAPH:
        return jsonify({"error": f"Location not found: '{start}' or '{end}'."}), 404
    if start == end:
        return jsonify({"error": "Start and destination cannot be the same."}), 400

    path, _ = dijkstra(GRAPH, start, end, weight=optimize)
    if path is None:
        return jsonify({"error": f"No route found between {start} and {end}."}), 404

    details, total_km, total_min = path_details(path)
    result = {
        "success": True, "path": path, "details": details,
        "total_km": total_km, "total_min": total_min,
        "optimize": optimize, "stops": len(path)
    }

    if MONGO_CONNECTED:
        try:
            routes_col.insert_one({
                "user": user, "start": start, "end": end,
                "optimize": optimize, "path": path,
                "total_km": total_km, "total_min": total_min,
                "timestamp": datetime.utcnow()
            })
        except Exception:
            pass

    return jsonify(result)


@app.route("/api/graph-edges")
def graph_edges():
    edges, seen = [], set()
    for place, nbrs in GRAPH.items():
        if place not in TOURIST_PLACES:
            continue
        for nbr, km, mins in nbrs:
            if nbr not in TOURIST_PLACES:
                continue
            key = tuple(sorted([place, nbr]))
            if key not in seen:
                seen.add(key)
                p1, p2 = TOURIST_PLACES[place], TOURIST_PLACES[nbr]
                edges.append({
                    "from": place, "to": nbr, "km": km, "mins": mins,
                    "from_lat": p1["lat"], "from_lng": p1["lng"],
                    "to_lat":   p2["lat"], "to_lng":   p2["lng"],
                })
    return jsonify({"edges": edges, "nodes": TOURIST_PLACES})


@app.route("/api/recent-routes")
def recent_routes():
    if not MONGO_CONNECTED:
        return jsonify({"routes": [], "db": False})
    routes = list(routes_col.find({}, {"_id": 0}).sort("timestamp", -1).limit(5))
    for r in routes:
        if "timestamp" in r:
            r["timestamp"] = r["timestamp"].strftime("%d %b %Y, %I:%M %p")
    return jsonify({"routes": routes, "db": True})


@app.route("/api/db-status")
def db_status():
    return jsonify({"connected": MONGO_CONNECTED})


if __name__ == "__main__":
    app.run(debug=True, port=5000)