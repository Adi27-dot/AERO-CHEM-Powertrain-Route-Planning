# AERO-CHEM — Powertrain & Route Planning Laboratory

An interdisciplinary **Engineering Chemistry & Automotive IT** project combining 3D WebGL vehicle powertrain visualization, combustion stoichiometry, fuel economics, and real-world route planning.

## Features

- **3D Model View & Powertrain X-Ray:** Interactive Three.js WebGL viewport with procedural aerodynamic vehicle models, soft shadow mapping, and an X-Ray powertrain view showing moving 4-stroke pistons, camshafts, and spark ignition flashes.
- **Real-World Geographic Route Planner:** Interactive Leaflet map with an offline gazetteer (80+ towns, talukas, and cities), draggable origin/destination markers, corridor presets, Haversine + highway road-sinuosity distance estimation, and a complete 726-tile offline map cache (`tiles/`).
- **Fuel Economics & Combustion Stoichiometry:** Route-level fuel requirement, operating cost (₹), and CO₂ emissions comparison across Petrol, Diesel, CNG, LPG, and E20 blends, paired with balanced chemical reaction and thermodynamics data.
- **Engineering Calculators & Academic Deck:** Built-in calculators (Mileage, Trip Cost, Cost Per Kilometer, Gross Chemical Energy Yield), Viva Voce defense notes, and a multi-phase Future Scope roadmap.

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **3D Graphics:** Three.js (v128, WebGL)
- **Mapping:** Leaflet.js (v1.9.4) with local Esri World Street Map tiles (`tiles/{z}/{x}/{y}.jpg`) and marker assets (`images/`)
- **Tooling (Optional):** Node.js (`download_offline_tiles.js` for harvesting/updating offline map tiles)

## How to Run

1. **Direct / Offline:** Open `index.html` in any modern web browser.
2. **Local Web Server (Recommended):** Serve the repository folder and open `http://localhost:8000`:
   ```bash
   python -m http.server 8000
   ```

> Vehicle telemetry, fuel economy, emissions, and route distances are educational estimates and simulations, not live measurements or turn-by-turn navigation.
