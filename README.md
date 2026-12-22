# 🚗 AERO-CHEM — Powertrain & Route Planning Laboratory

An interdisciplinary **Engineering Chemistry + Information Technology** project combining 3D vehicle/powertrain visualization, fuel economics, combustion analysis, engineering calculators and geographic route estimation in an interactive browser application.

<p align="center">
  <a href="https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/">
    <img src="https://img.shields.io/badge/🌐_LIVE_DEMO-Open_Website-success?style=for-the-badge" alt="Open live website">
  </a>
  <a href="https://github.com/Adi27-dot/AERO-CHEM-Powertrain-Route-Planning">
    <img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github" alt="GitHub repository">
  </a>
</p>

---

## 🌐 Live application

**[Open AERO-CHEM](https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/)**

## ✨ Features

- **3D vehicle and powertrain visualization:** Interactive Three.js WebGL scene with procedural vehicle models, animated powertrain elements, camera modes and an X-Ray view.
- **Geographic route planner:** Leaflet map with selectable and draggable origin/destination markers, route presets and place search.
- **Hybrid map sources:** Regional local tile cache plus online Esri street and satellite layers.
- **Local and online place search:** Embedded local place dataset, with optional Photon geocoding when internet access is available.
- **Fuel economics and combustion analysis:** Educational estimates for Petrol, Diesel, CNG, LPG and E20, including fuel use, cost, energy and CO₂ calculations.
- **Engineering calculators:** Mileage, trip cost, cost per kilometre and gross chemical energy.
- **Academic material:** Chemistry information cards and viva-voce learning content.

## 🧰 Technologies and repository assets

| Area | Technology / asset |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| 3D visualization | Three.js r128, WebGL |
| Geographic mapping | Leaflet.js 1.9.4 |
| Online map layers | Esri World Street Map and World Imagery |
| Online geocoding | Photon |
| Local map cache | 726 JPEG files under `tiles/{z}/{x}/{y}.jpg` |
| Map UI assets | PNG files under `images/` |
| Local libraries | `three.min.js`, `leaflet.js`, `leaflet.css` |

## 🚀 Run locally

1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Start a local static server:

   ```bash
   python -m http.server 8000
   ```

4. Open [http://localhost:8000](http://localhost:8000).

A local server is recommended instead of opening `index.html` directly, because browser security restrictions can affect local asset loading.

## ⚠️ Important limitations

- This is an **educational browser simulation**, not a physical vehicle test bench or diagnostic tool. No real sensors, engine controller or vehicle are connected.
- Vehicle telemetry is simulated. Fuel economy, costs, energy and emissions are estimates based on application assumptions and user-entered values.
- The route line is a direct connection between the selected points. Distance is estimated using Haversine distance and an empirical road-sinuosity factor; it is **not road-network navigation**. Travel time uses an assumed average speed.
- Offline map coverage is limited to the geographic areas and zoom levels represented by the 726 cached tiles. Coverage is not complete at every location or zoom.
- Online Esri layers and Photon search require an internet connection.
- Embedded place data is a curated sample and is not a complete authoritative geographic database.

## 🗺️ Map data and licensing

The repository contains Esri-sourced map tiles. Before further downloading, expanding, redistributing or publicly hosting this dataset, verify the applicable Esri terms and obtain any permissions required for the intended use. **Attribution alone should not be assumed to grant redistribution rights.** Any future replacement or expansion should use data whose licensing terms permit the intended use.

## 🎓 Project information

| Detail | Description |
|---|---|
| Project | AERO-CHEM — Powertrain & Route Planning Laboratory |
| Domains | Engineering Chemistry and Information Technology |
| Platform | Browser-based web application |
| Purpose | Educational engineering simulation and analysis |

For architecture, limitations and validation guidance, see **[PROJECT_REPORT.md](PROJECT_REPORT.md)**.

---

**⚙️ Engineering • 🧪 Chemistry • 💻 Technology • 🚗 Automotive Innovation**
