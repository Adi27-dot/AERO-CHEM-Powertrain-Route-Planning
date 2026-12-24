<div align="center">

<img src="./logo.svg" alt="AERO-CHEM logo" width="150" />

# AERO-CHEM
### Powertrain & Route Planning Laboratory

**An Interactive Engineering Chemistry × Information Technology Project**

[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-Launch_AERO--CHEM-00bcd4?style=for-the-badge)](https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/Adi27-dot/AERO-CHEM-Powertrain-Route-Planning)
[![License](https://img.shields.io/badge/License-See_repository-64748b?style=for-the-badge)](./)

*Explore vehicle systems, fuel behaviour, combustion calculations and route estimation — all in one browser-based engineering lab.*

</div>

---

## 🧭 Project Overview

AERO-CHEM brings together **automotive engineering concepts, engineering chemistry and web technologies** in an interactive educational application. It combines a 3D vehicle/powertrain visualization with fuel and combustion analysis, engineering calculators, and a geographic route-planning interface.

The application is designed for learning and demonstration. It does not connect to a physical vehicle or provide real-world vehicle diagnostics.

## ✨ Key Features

| Module | What it offers |
|---|---|
| 🚗 **3D Vehicle Laboratory** | Interactive Three.js vehicle visualization, animated powertrain elements, camera modes and X-Ray view. |
| 🗺️ **Route Planning** | Leaflet-based map, selectable origin and destination, draggable markers, route presets and place search. |
| 🌍 **Hybrid Map Display** | Local tile cache for supported areas, with online Esri street and satellite layers. |
| 🔎 **Place Search** | Curated local place data and optional online Photon geocoding. |
| 🧪 **Fuel & Combustion Analysis** | Educational comparisons for Petrol, Diesel, CNG, LPG and E20. |
| 📊 **Engineering Calculators** | Mileage, trip cost, cost per kilometre, energy and emissions estimates. |
| 🎓 **Learning Resources** | Chemistry information cards and viva-voce learning content. |

## 🧰 Technology Stack

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript- ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Three.js-r128-black?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet" />
</p>

| Layer | Tools / Resources |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| 3D rendering | Three.js r128 and WebGL |
| Mapping | Leaflet.js 1.9.4 |
| Online map layers | Esri World Street Map and World Imagery |
| Online place search | Photon geocoding |
| Local libraries | `three.min.js`, `leaflet.js`, `leaflet.css` |
| Map assets | `images/` and local `tiles/{z}/{x}/{y}.jpg` structure |

## 🖥️ Run the Project Locally

**Requirements:** A modern web browser and Python (for the simple local server).

1. Clone this repository:

   ```bash
   git clone https://github.com/Adi27-dot/AERO-CHEM-Powertrain-Route-Planning.git
   ```

2. Open the project folder:

   ```bash
   cd AERO-CHEM-Powertrain-Route-Planning
   ```

3. Start a local server:

   ```bash
   python -m http.server 8000
   ```

4. Visit **http://localhost:8000** in your browser.

> 💡 Use a local server rather than opening `index.html` directly. Browser security restrictions can affect local asset loading when using a `file://` URL.

## 📁 Repository Structure

```text
AERO-CHEM-Powertrain-Route-Planning/
├── index.html             # Main browser application
├── logo.svg               # Project identity / README logo
├── README.md              # Project guide
├── PROJECT_REPORT.md      # Detailed project report
├── leaflet.js             # Local Leaflet library
├── leaflet.css            # Local Leaflet styles
├── three.min.js           # Local Three.js library
├── images/                # Map control and marker assets
└── tiles/                 # Regional offline map tile cache
```


## 👥 Contributors

Thanks to the contributors associated with this project:

- [ashishnagare](https://github.com/ashishnagare)
- [parvatsanskruti](https://github.com/parvatsanskruti)
- [shindeakanksha158-lgtm](https://github.com/shindeakanksha158-lgtm)

## ♿ Accessibility & Performance Notes

The 3D viewport offers preset camera angles plus a **Custom Orbit** mode that is selected automatically when the user drags to rotate the view. The simulation speed control advertises its cycle, and the theme toggle keeps its pressed state and accessible label synchronized with the active theme.

The interface includes accessible names for its primary form controls and route selectors, visible keyboard-focus indicators, and reduced-motion styling for CSS-driven effects. The animation loop also stops updating while the browser tab is hidden and resumes when the tab becomes visible again.

These measures improve usability and avoid unnecessary background work. They do not replace testing with screen readers, keyboard-only navigation, browser performance tools or real mobile devices. The 3D scene still uses WebGL and should be checked on lower-powered devices.

## ⚠️ Scope & Important Limitations

- **Educational simulation:** This project is not a physical vehicle test bench, certified engineering instrument or diagnostic tool.
- **Simulated telemetry:** Vehicle telemetry is generated by the application; no real sensors, ECU or vehicle are connected.
- **Estimated calculations:** Fuel use, cost, energy and CO₂ outputs depend on application assumptions and user-entered values. They are educational estimates, not certified measurements.
- **Route estimation:** The route line connects selected points directly. Distance is estimated using Haversine distance with an empirical road-sinuosity factor; it is not turn-by-turn road-network navigation. Travel time uses an assumed average speed.
- **Offline coverage:** Cached map tiles cover only selected geographic areas and zoom levels. Offline coverage is not global or complete.
- **Online services:** Esri online layers and Photon search need an internet connection.
- **Place data:** Embedded local place data is a curated sample, not a complete authoritative geographic database.

## 🗺️ Map Data & Attribution

This repository includes Esri-sourced map tiles. Before downloading, expanding, redistributing or publicly hosting additional tiles, review the applicable Esri terms and confirm that the intended use is permitted. **Attribution by itself should not be treated as permission to redistribute map data.** Any future map-data replacement or expansion should use sources whose licensing terms allow the intended use.

## 📚 Project Documentation

For the detailed architecture, project scope, limitations and validation notes, read:

➡️ **[PROJECT_REPORT.md](./PROJECT_REPORT.md)**

## 🎓 Project Identity

- **Project:** AERO-CHEM — Powertrain & Route Planning Laboratory
- **Domains:** Engineering Chemistry and Information Technology
- **Platform:** Browser-based web application
- **Purpose:** Educational engineering simulation, visualization and analysis

---

<div align="center">

### ⚙️ ENGINEERING · 🧪 CHEMISTRY · 💻 TECHNOLOGY · 🚘 INNOVATION

**[🌐 Open Live Application](https://adi27-dot.github.io/AERO-CHEM-Powertrain-Route-Planning/)**

*Built to connect engineering concepts with interactive technology.*

</div>

## 📖 Reference Basis

- [IPCC 2006 Guidelines, Volume 2, Chapter 3 — Mobile Combustion](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf): road-transport default CO₂ emission factors in Table 3.2.1. The application converts the energy-based factors to fuel-unit factors using its stated LHV assumptions.
- [Investigation on Blending Effects of Gasoline Fuel with Ethanol (E20) and Other Oxygenates](https://www.mdpi.com/1996-1073/12/10/1845): representative E20 density, LHV and stoichiometric air–fuel ratio values.

These references provide model inputs, not a claim that every retail fuel or vehicle has identical properties.

## 🔬 Calculation & Chemistry Notes

The performance matrix distinguishes fuel quantity units (litres for liquid fuels and kilograms for CNG); it does not rank unlike mass and volume quantities as a single winner. Cost-per-kilometre and specific tailpipe CO₂ comparisons are evaluated independently, with ties shown when values are equal. Single-vehicle X-Ray mode presents a baseline rather than declaring a fleet winner.

Fuel chemical energy input is estimated as fuel consumed multiplied by the configured lower heating value (LHV). This is an input-energy estimate, not measured useful mechanical output. Petrol, diesel, LPG and CNG tailpipe CO₂ factors are based on the IPCC 2006 road-transport default factors (Table 3.2.1), converted from kg/TJ to the configured fuel unit using the selected LHV. E20 uses a representative published LHV and stoichiometric AFR; its total tailpipe CO₂ estimate includes ethanol-derived biogenic carbon, which is reported separately from fossil CO₂ in GHG inventories. Fuel properties vary by composition and supply; thermal-efficiency figures and default pump prices remain illustrative assumptions. These outputs are educational estimates, not certified emissions measurements.

The chemistry cards show model-derived tailpipe CO₂ intensity per unit of LHV energy and atomic H/C ratios. E20 is described as a nominal 20% v/v ethanol–petrol blend; its displayed balanced reaction is a simplified molar surrogate, not a recipe for commercial volume blending. Its representative LHV (30.6 MJ/L) and stoichiometric AFR (13.3:1) are literature-based values and vary with base gasoline and blend specification. Stoichiometric AFR figures are mass ratios, while reaction equations show pure oxygen for balancing. The E20 tailpipe CO₂ estimate includes biogenic ethanol carbon; this should not be interpreted as fossil-only inventory CO₂.

Route initialization synchronizes the trip-distance input with the map planner's estimated distance. The route remains a straight-line Haversine estimate with an empirical circuity multiplier, not road-network navigation. Telemetry remains simulated; flow-rate displays convert the model's per-second fuel use into mL/s for liquid fuels or g/s for CNG.

The place selectors are alphabetically grouped into Maharashtra and other Indian cities. The embedded list uses the current display names **Ahilyanagar** and **Chhatrapati Sambhajinagar**; former names are retained only as explanatory context where useful. Delhi–Agra and Bengaluru–Mysuru are available as quick route presets. Custom map pins can be placed by selecting the custom-pin option and clicking the map; in the offline canvas fallback, clicks alternate between origin A and destination B.

The future roadmap describes proposed work only. ISO 14064-aligned draft reporting is not equivalent to an independently audited or certified GHG inventory or carbon credit.

Fleet presets now restore the inactive third and fourth vehicle slots when a two-vehicle preset is selected, so switching back to a four-vehicle deployment does not expose stale hidden values. The fleet panel includes a **Reset Fleet Defaults** control, and vehicle fields identify Vehicle 1–4 with mileage and fuel-price units. Selecting or editing a custom fleet marks the preset selector as **Custom Fleet Configuration**.

The standalone engineering calculators now select an active vehicle from the current fleet. Mileage, trip-cost and cost-per-kilometre fields use that vehicle's fuel unit (km/L or km/kg and ₹/L or ₹/kg); the energy calculator reads the selected fuel's LHV directly from the same fuel-property database, preventing liquid-volume and CNG-mass units from being mixed. Calculator outputs remain independent estimates based on the entered values.

Fleet calculations validate numeric inputs as finite values before using them, applying documented safe defaults to invalid or out-of-range mileage, price, distance and trip-count entries. The route fuel matrix is a separate illustrative comparison: it uses fixed reference mileage values for each fuel and configured default prices, rather than the editable fleet vehicles. Its displayed CO₂ values are estimated tailpipe totals.
