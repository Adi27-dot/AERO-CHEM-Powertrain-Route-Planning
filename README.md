# 🚗 AERO-CHEM — Powertrain & Route Planning Laboratory

An interdisciplinary **Engineering Chemistry & Automotive IT** project integrating 3D vehicle powertrain visualization, combustion stoichiometry, fuel economics, engineering calculations, and geographic route planning in an interactive web-based application.

---

## ✨ Features

- **⚙️ 3D Vehicle Model & Powertrain Visualization:** Interactive Three.js WebGL viewport featuring procedural car and motorcycle models, animated vehicle components, and an X-Ray powertrain view. Demonstrates four-stroke engine operation through animated pistons and ignition effects.

- **🗺️ Geographic Route Planner:** Leaflet-based interactive map supporting origin and destination selection, draggable markers, route corridor presets, and distance estimation using the Haversine formula with road-sinuosity factors. Includes an embedded offline gazetteer containing 80+ local places.

- **📍 Hybrid Offline & Online Maps:** Includes an existing local cache of 726 JPEG map tiles covering zoom levels 0–12, with regional coverage limitations. Online Esri Streets and Satellite map layers provide extended geographic coverage up to zoom level 19.

- **⛽ Fuel Economics & Combustion Analysis:** Estimates fuel requirements, trip operating costs (₹), and CO₂ emissions for Petrol, Diesel, CNG, LPG, and E20 fuel options. Includes balanced chemical reactions and related thermodynamic information.

- **🧮 Engineering Calculators:** Provides calculators for mileage, trip cost, cost per kilometre, and gross chemical energy yield.

- **📚 Academic Resources:** Includes project explanations, Viva Voce preparation material, and a multi-phase Future Scope roadmap.

---

## 💻 Technologies & Project Materials

| Category | Technologies / Resources |
|---|---|
| 🌐 Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| 🎮 3D Visualization | Three.js (r128), WebGL, HTML5 Canvas |
| 🗺️ Geographic Mapping | Leaflet.js (v1.9.4), Esri map services |
| 📂 Map Assets | 726 JPEG tiles in `tiles/` |
| 🖼️ Image Assets | 5 Leaflet marker and layer images in `images/` |
| 📦 JavaScript Libraries | `three.min.js`, `leaflet.js`, `leaflet.css` |
| 📊 Embedded Data | `LOCAL_PLACES` and `FUELS` datasets |
| 🛠️ Additional Utility | `download_offline_tiles.js` |

### 🔬 Physical Materials

No physical hardware, sensors, microcontrollers, or vehicle diagnostic devices are used in the current implementation. The project is a browser-based educational simulation.

---

## 🚀 How to Run

### Option 1: Direct Execution
1. Locate `index.html` in the project folder.
2. Open it using a modern web browser.

> ⚠️ Some browser restrictions may affect local map assets or application functionality when using the `file://` protocol.

### Option 2: Local Web Server (Recommended)

1. Ensure Python is installed.
2. Open a terminal in the project root directory.
3. Execute:

   ```bash
   python -m http.server 8000
   ```

4. Open your browser and visit:

   ```text
   http://localhost:8000
   ```

---

## ⚠️ Important Notes & Limitations

- 🗺️ Offline map availability is limited to the geographic areas covered by the existing 726 cached tiles and zoom levels 0–12.
- 🌐 Online Esri map layers require an active internet connection.
- 🔎 Offline place search uses the embedded local gazetteer; online search can use external geocoding services.
- 📏 Route distances are estimates based on straight-line Haversine distance and road-sinuosity factors, not live road-network navigation distances.
- 📊 Vehicle performance, fuel economy, combustion calculations, operating costs, and emissions are educational estimates, not live measurements.
- 🚫 The application does not connect to an actual vehicle, engine, fuel sensor, or diagnostic system.

---

## 📜 Map Data & Licensing Notice

The existing Esri-sourced map tiles are retained as a local educational artifact. Further harvesting, expansion, redistribution, or public hosting should not be undertaken without verifying the applicable Esri terms and obtaining any required permissions.

Attribution alone should not be assumed to grant redistribution rights. Any future replacement or expansion of the offline map dataset must use a source whose licensing terms permit the intended use.

---

## 🎓 Project Information

| Detail | Description |
|---|---|
| 🏷️ Project Name | AERO-CHEM — Powertrain & Route Planning Laboratory |
| 🧪 Domain | Engineering Chemistry |
| 💻 Technology Domain | Information Technology |
| 🌍 Platform | Browser-Based Web Application |
| 🎯 Purpose | Educational Engineering Simulation |

---

**⚙️ Engineering • 🧪 Chemistry • 💻 Technology • 🚗 Automotive Innovation**
