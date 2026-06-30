# WANDER_SETU
A web based application that helps tourists find the shortest and most efficient route between tourist destinations using graph theory and algorithms. This system provide destination information, map visualization and journey planning through an interactive interface.
# 🌉 Wander Setu v2 — Uttarakhand Smart Tourism Route Planner

**Your Bridge to Better Travel** | Master's Project
Graph Theory · Flask · MongoDB · Leaflet.js · Dijkstra's Algorithm

---

## 🗺 Covered Locations (Real GPS Coordinates)

| Place | Area | Category |
|-------|------|----------|
| Graphic Era Hill University | Bhimtal | Education |
| Bhimtal Lake | Bhimtal | Nature |
| Sattal Lake | Bhimtal area | Nature |
| Naukuchiatal | Bhimtal area | Nature |
| Nainital Lake | Nainital | Scenic |
| Naini Devi Temple | Nainital | Temple |
| Mall Road Nainital | Nainital | Market |
| Snow View Point | Nainital | Viewpoint |
| Haldwani City Center | Haldwani | City |
| Kaladhungi | Kaladhungi | Heritage |
| Jim Corbett Museum | Kaladhungi | Museum |
| Mukteshwar Temple | Mukteshwar | Temple |

---

## 🚀 Setup & Run in VS Code

### Step 1 — Open folder in VS Code
```
File → Open Folder → select wander_setu_v2/
```

### Step 2 — Install MongoDB (optional but recommended)
- Download: https://www.mongodb.com/try/download/community
- Start MongoDB service (runs on port 27017)
- App works even WITHOUT MongoDB — routes just won't be saved

### Step 3 — Install Python packages
```bash
pip install -r requirements.txt
```

### Step 4 — Run Flask server
```bash
python app.py
```
Expected output:
```
✅ MongoDB connected   (or ⚠️ MongoDB not available — running without DB)
* Running on http://127.0.0.1:5000
```

### Step 5 — Open browser
```
http://127.0.0.1:5000
```

---

## 📁 Project Structure

```
wander_setu_v2/
├── app.py                    ← Flask + Dijkstra + MongoDB
├── requirements.txt
├── README.md
└── templates/
    └── index.html            ← Full frontend (Map + UI)
```

---

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Serve the web app |
| GET | `/api/places` | All tourist places + details |
| POST | `/api/find-route` | Find shortest path |
| GET | `/api/graph-edges` | All graph edges for visualization |
| GET | `/api/recent-routes` | Last 5 routes from MongoDB |
| GET | `/api/db-status` | MongoDB connection status |

### POST `/api/find-route` — Request Body
```json
{
  "start": "Graphic Era Hill University",
  "end": "Nainital Lake",
  "optimize": "distance",
  "user": "Tourist"
}
```

### Response
```json
{
  "success": true,
  "path": ["Graphic Era Hill University", "Bhimtal Lake", "Nainital Lake"],
  "total_km": 23.8,
  "total_min": 41,
  "stops": 3,
  "details": [...]
}
```

---

## 🧠 Algorithm

**Dijkstra's Shortest Path** (pure Python, `heapq`):
- Locations = **Nodes** in a weighted graph
- Roads = **Edges** with weights (km or minutes)
- Min-heap priority queue for O((V+E) log V) performance
- Two modes: Shortest Distance OR Fastest Time

---

## 🗄 MongoDB Schema

### Collection: `saved_routes`
```json
{
  "user": "Tourist",
  "start": "Bhimtal Lake",
  "end": "Nainital Lake",
  "optimize": "distance",
  "path": ["Bhimtal Lake", "Nainital Lake"],
  "total_km": 22.0,
  "total_min": 35,
  "timestamp": "2024-01-15T10:30:00"
}
```

---

## 💡 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Map | Leaflet.js + OpenStreetMap (CartoDB Voyager) |
| Backend | Python 3.x + Flask |
| Algorithm | Dijkstra's (heapq module) |
| Database | MongoDB (pymongo driver) |
| Fonts | Cormorant Garamond + Outfit |

---

*Wander Setu — Master's Project in Smart Tourism & Route Optimization*
