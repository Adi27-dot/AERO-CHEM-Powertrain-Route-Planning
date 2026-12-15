# 🚗 AERO-CHEM — Powertrain & Route Planning Laboratory

An interdisciplinary **Engineering Chemistry & Automotive IT** project integrating 3D vehicle powertrain visualization, combustion stoichiometry, fuel economics, engineering calculations, and geographic route planning in an interactive web application.

<p align="center">
  <a href="https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/">
    <img src="https://img.shields.io/badge/🌐_LIVE_DEMO-Open_Website-success?style=for-the-badge" alt="Open Live Website">
  </a>
  <a href="https://github.com/Adi27-dot/AERO-CHEM-Powertrain-Route-Planning">
    <img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github" alt="GitHub Repository">
  </a>
</p>

---

## 📑 Table of Contents

- [🌐 Live Website](#-live-website)
- [✨ Features](#-features)
- [💻 Technologies & Project Materials](#-technologies--project-materials)
- [🚀 How to Run](#-how-to-run)
- [⚠️ Limitations](#️-important-notes--limitations)
- [📜 Map Data & Licensing](#-map-data--licensing-notice)
- [🎓 Project Information](#-project-information)

---

## 🌐 Live Website

### Experience AERO-CHEM directly in your browser!

**[🚀 OPEN AERO-CHEM LIVE WEBSITE](https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/)**

No installation is required to explore the hosted application.

---

## ✨ Features

- **⚙️ 3D Vehicle Model & Powertrain Visualization:** Interactive Three.js WebGL viewport featuring procedural car and motorcycle models, animated components, and an X-Ray powertrain view demonstrating four-stroke engine operation.

- **🗺️ Geographic Route Planner:** Leaflet-based interactive map supporting origin and destination selection, draggable markers, route presets, and distance estimation using the Haversine formula with road-sinuosity factors. Includes an embedded offline gazetteer containing 80+ local places.

- **📍 Hybrid Offline & Online Maps:** Existing local cache of 726 JPEG map tiles covering zoom levels 0–12, with regional coverage limitations. Online Esri Streets and Satellite layers provide extended geographic coverage up to zoom level 19.

- **⛽ Fuel Economics & Combustion Analysis:** Estimates fuel requirements, operating costs (₹), and CO₂ emissions for Petrol, Diesel, CNG, LPG, and E20 fuel options. Includes balanced chemical reactions and thermodynamic information.

- **🧮 Engineering Calculators:** Includes mileage, trip cost, cost per kilometre, and gross chemical energy yield calculators.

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

### Option 1: Live Website

Open the hosted application:

**[🌐 AERO-CHEM Live Demo](https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/)**

### Option 2: Run Locally

1. Clone or download the repository.
2. Open the project folder in a terminal.
3. Ensure Python is installed.
4. Execute:

   ```bash
   python -m http.server 8000
   ```

5. Open your browser and visit:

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
