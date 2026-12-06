# Comprehensive Project Report: Advanced Powertrain, Combustion & Real-World Route Planning Lab (AERO-CHEM)
**Domain:** Interdisciplinary Engineering Chemistry & Automotive Information Technology (EC + IT)  
**Location:** [EC Project Folder](file:///d:/Ashish%20nagare(chem)/EC)  
**System Status:** Educational prototype • Online map by default • Limited offline tile cache • Simulated vehicle telemetry  
**Updated:** November 2026  

> **Repository status note (December 2026):** This report describes the full local project folder in EC.zip, which contains 726 map tiles. The GitHub repository currently contains 9 JPEG tiles (zoom levels 0–2), so its offline map coverage is limited. The app now defaults to online Esri streets; map tiles and Photon place search need an internet connection. Offline map coverage described below applies to the ZIP folder only, not the GitHub checkout.


---

## 1. Executive Overview

The **AERO-CHEM Powertrain & Route Planning Laboratory** is an industrial-grade simulation and analytical workbench residing in [d:/Ashish nagare(chem)/EC](file:///d:/Ashish%20nagare(chem)/EC). Built with an engineering CAD and automotive telemetry design philosophy, it bridges real-world geographic route planning with fundamental chemical thermodynamics and vehicular mechanics.

```mermaid
flowchart LR
    A["1. Spatial Map & Route Planning<br/>(100% Offline Local Tiles)"] --> B["2. Fuel Economics & Stoichiometry<br/>(Petrol, Diesel, CNG, LPG, E20)"]
    B --> C["3. 3D WebGL Powertrain Lab<br/>(X-Ray Engine & PBR Vehicles)"]
    C --> D["4. Telemetry & Analytics Ribbon<br/>(Real-Time Speed, Flow, RPM, CO2)"]
```

### Key Technical Achievements:
1. **100% Offline Real-World Map & Local Tile Repository (Zero-API, Zero Network Dependency):**
   - **OpenStreetMap Policy Block Resolution:** OpenStreetMap (`tile.openstreetmap.org`) blocks direct browser file usage (`file:///`) with HTTP 403 Forbidden.
   - **CartoDB API Key Issue Resolution:** CartoDB basemaps recently enforced API key requirements, stamping *"API key is required"* across tiles when called without authentication.
   - **Local Disk Tile Pyramid:** Successfully built and permanently downloaded **726 genuine high-resolution Esri World Street Map tiles** (13.4 MB total) directly into `./tiles/{z}/{x}/{y}.jpg`.
   - **Zero API Key Requirement:** The entire map runs natively from the local disk using the file system, requiring zero API keys, zero authentication tokens, and zero internet connection.
   - **Seamless Visual Upscaling:** Configured with `maxNativeZoom: 12` and `maxZoom: 18`, allowing Leaflet to automatically and smoothly interpolate street-level views beyond level 12 without generating 404 tile errors.

2. **Local Standalone Libraries:**
   - **Leaflet.js & CSS:** Stored locally in [leaflet.js](file:///d:/Ashish%20nagare(chem)/EC/leaflet.js) (147.5 KB) and [leaflet.css](file:///d:/Ashish%20nagare(chem)/EC/leaflet.css) (14.8 KB) with complete offline UI marker assets in [images/](file:///d:/Ashish%20nagare(chem)/EC/images/).
   - **Three.js Engine:** Stored locally in [three.min.js](file:///d:/Ashish%20nagare(chem)/EC/three.min.js) (603.4 KB) for high-performance WebGL 3D rendering.
   - **External CDN Dependency Elimination:** All `unpkg.com` and remote CDN scripts have been removed from the primary load path.

3. **Universal Village, Taluka & City Search Engine:**
   - **Embedded Local Gazetteer Database:** Pre-indexes over 80+ towns, talukas, and rural villages across Maharashtra (Pune district, Satara, Ahmednagar, Solapur, Nashik, Raigad, Thane, Konkan, etc.) and India for instant offline autocomplete.
   - **Zero-Latency Offline Matching:** Local matching runs synchronously on keystroke without network calls.
   - **Direct Waypoint Binding:** Search results provide direct `[Set A (Origin)]` and `[Set B (Destination)]` buttons, automatically repositioning markers, calculating distances, and plotting routes.

4. **Geographic Highway Distance & Route Fuel Matrix:**
   - Calculates Great-Circle Haversine distances and real-world highway driving network distances with empirical road sinuosity factors ($1.28\times$).
   - Displays an instant fuel consumption matrix showing exact required fuel (Litres or Kilograms), operating expense (₹), and $CO_2$ carbon footprint across Petrol, Diesel, CNG, LPG, and E20 blends.

5. **One-Click Route-to-Simulation Integration:**
   - Transferring calculated highway distances directly into the 3D physics engine allows users to simulate multi-vehicle races over their planned routes.

6. **Physically-Based 3D Powertrain Visualization (Three.js):**
   - Procedural aerodynamic vehicles, physical lighting with soft shadow mapping (`THREE.PCFSoftShadowMap`), and an interactive **X-Ray powertrain view** displaying moving 4-stroke pistons, camshafts, and power-stroke spark ignition flashes.

---

## 2. Directory Architecture & File Inventory

```
d:\Ashish nagare(chem)\EC\
│
├── index.html                  # Main Industrial Workbench (Map, 3D Physics, Chemistry Deck)
├── three.min.js                # Three.js 3D WebGL Engine (Release 128 - Local Offline Build)
├── leaflet.js                  # Leaflet Map Engine (v1.9.4 - Local Offline Build)
├── leaflet.css                 # Leaflet Map Styling (v1.9.4 - Local Offline Build)
├── download_offline_tiles.js   # Automated Offline Tile Harvesting Script (Esri MapServer)
├── PROJECT_REPORT.md           # Comprehensive Engineering, Chemical & Spatial Documentation
│
├── images/                     # Local Leaflet UI & Marker Assets
│   ├── layers.png
│   ├── layers-2x.png
│   ├── marker-icon.png
│   ├── marker-icon-2x.png
│   └── marker-shadow.png
│
└── tiles/                      # Local Offline Map Tile Pyramid (726 JPEGs, 13.4 MB)
    ├── 0/                      # Global World Base (Zoom 0)
    ├── 1/                      # Global World Base (Zoom 1)
    ├── 2/                      # Global World Base (Zoom 2)
    ├── 3/                      # Global World Base (Zoom 3)
    ├── 4/                      # Indian Subcontinent (Zoom 4)
    ├── 5/                      # Regional Subcontinent (Zoom 5)
    ├── 6/                      # Western & Central India (Zoom 6)
    ├── 7/                      # Maharashtra Regional (Zoom 7)
    ├── 8/                      # Maharashtra Regional (Zoom 8)
    ├── 9/                      # Western Maharashtra Corridor (Zoom 9)
    ├── 10/                     # District Level (Mumbai-Pune-Satara-Shirdi-Baramati)
    ├── 11/                     # Taluka Level (Mumbai-Pune-Baramati-Wai)
    └── 12/                     # Village & Street Level (Full Road & Settlement Detail)
```

| File / Folder | Size | Primary Function | Technical Stack |
| :--- | :---: | :--- | :--- |
| **[`index.html`](file:///d:/Ashish%20nagare(chem)/EC/index.html)** | ~125 KB | Dual-mode cockpit (3D Powertrain Viewport + Real-World Map Route Planner), telemetry ribbon, chemistry engine, and viva deck. | HTML5, CSS3 Glassmorphism, Leaflet.js, Local Esri Tiles, JavaScript ES6+, WebGL 2.0 |
| **[`three.min.js`](file:///d:/Ashish%20nagare(chem)/EC/three.min.js)** | 603.4 KB | Local rendering engine providing PBR materials (`MeshPhysicalMaterial`), soft shadows, and procedural geometry. | Three.js v128 (MIT License) |
| **[`leaflet.js`](file:///d:/Ashish%20nagare(chem)/EC/leaflet.js)** | 147.5 KB | Local cartographic mapping engine for pan, zoom, markers, and polylines. | Leaflet v1.9.4 (BSD-2-Clause) |
| **[`leaflet.css`](file:///d:/Ashish%20nagare(chem)/EC/leaflet.css)** | 14.8 KB | Local Leaflet styling and control positioning. | CSS3 |
| **[`images/`](file:///d:/Ashish%20nagare(chem)/EC/images/)** | ~75 KB | Offline marker icons and layer picker controls. | PNG image assets |
| **[`tiles/`](file:///d:/Ashish%20nagare(chem)/EC/tiles/)** | 13.4 MB | Permanent offline map tiles organized in standard `{z}/{x}/{y}.jpg` directory hierarchy. | 726 JPEG image tiles |
| **[`download_offline_tiles.js`](file:///d:/Ashish%20nagare(chem)/EC/download_offline_tiles.js)** | 4.1 KB | Node.js asynchronous multi-threaded tile downloader with coordinate bounding boxes. | Node.js https / fs |
| **[`PROJECT_REPORT.md`](file:///d:/Ashish%20nagare(chem)/EC/PROJECT_REPORT.md)** | — | Comprehensive architectural, chemical, and mathematical documentation. | Markdown / KaTeX |

---

## 3. Real-World Geographic Route Planner (Zero-API Integration)

```mermaid
flowchart TD
    subgraph Map_Input ["1. User Search & Spatial Selection"]
        P1["Search Bar (Instant Local Gazetteer: 80+ Towns/Villages)"]
        P2["Popular Corridor Chips (Mumbai-Pune, Pune-Shirdi, etc.)"]
        P3["Draggable Marker Pins (Green 🚩 A, Red 🏁 B)"]
        P4["Local Disk Tiles (./tiles/{z}/{x}/{y}.jpg)"]
    end

    subgraph Spatial_Engine ["2. Spatial Mathematics Engine"]
        S1["Haversine Great-Circle Geodesic Distance"]
        S2["Highway Road Network Sinuosity Factor (1.28x)"]
        S3["Estimated Driving Time (@ 65 km/h Average)"]
    end

    subgraph Fuel_Economics ["3. Route Fuel & Emissions Breakdown"]
        F1["Petrol: Litres Required + Total Cost + CO2"]
        F2["Diesel: Litres Required + Total Cost + CO2"]
        F3["CNG: Kilograms Required + Total Cost + CO2"]
        F4["LPG: Litres Required + Total Cost + CO2"]
        F5["E20: Litres Required + Total Cost + CO2"]
    end

    subgraph Sim_Bridge ["4. 3D Simulation Execution"]
        B1["Load Calculated Route Distance into Simulation Engine"]
        B2["Launch 3D Fleet Race over Actual Planned Distance"]
    end

    Map_Input --> Spatial_Engine
    Spatial_Engine --> Fuel_Economics
    Fuel_Economics --> Sim_Bridge
```

### 3.1 Resolving Tile Policy Blocks & API Key Enforcements
- **OpenStreetMap Policy Block:** OSM enforces strict user-agent and referer headers, blocking local browser files (`file:///`) with HTTP 403 Forbidden.
- **CartoDB API Enforcements:** CartoDB has deprecated anonymous raster tile access, causing visual watermark stampings (*"API key is required"*).
- **The Solution: Local High-Resolution Esri World Street Map Tiles:**
  - Tiles are stored permanently on disk under `./tiles/{z}/{x}/{y}.jpg`.
  - Loading occurs instantly via local file I/O with zero latency.
  - Requires **NO API KEY**, no token registration, and no network connection.
  - Configured with `maxNativeZoom: 12` and `maxZoom: 18`, so Leaflet scales the zoom-12 tiles visually when the user zooms into specific village roads.

### 3.2 Tile Pyramid Coverage & Geometry

The 726 downloaded tiles span 5 distinct geographic layers:

| Layer Level | Geographic Scope | Bounding Coordinates | Zoom Range | Tile Count |
| :--- | :--- | :--- | :---: | :---: |
| **Layer 1: Global Base** | Entire World | Longitude -180° to +180°, Latitude -85° to +85° | Zoom 0 – 3 | 85 tiles |
| **Layer 2: National** | India & Subcontinent | Longitude 68°E to 90°E, Latitude 8°N to 32°N | Zoom 4 – 6 | 46 tiles |
| **Layer 3: Regional** | Maharashtra & Western Ghats | Longitude 72.5°E to 76.5°E, Latitude 15.5°N to 21.5°N | Zoom 7 – 9 | 89 tiles |
| **Layer 4: Corridor** | Mumbai-Pune-Satara-Shirdi-Baramati | Longitude 72.8°E to 74.8°E, Latitude 17.5°N to 20.0°N | Zoom 10 – 11 | 246 tiles |
| **Layer 5: Local / Village** | Mumbai-Pune-Baramati-Wai Corridor | Longitude 72.8°E to 74.5°E, Latitude 18.0°N to 19.0°N | Zoom 12 | 260 tiles |
| **Total** | **Complete Offline Pyramid** | **All Key Corridors & Local Settlements** | **Zoom 0 – 12** | **726 tiles (13.4 MB)** |

### 3.3 Offline Gazetteer Database (80+ Pre-Indexed Locations)
The application includes a rich local array of coordinates and descriptions covering:
- **Pune District:** Pune City, Baramati, Shirwal, Wai, Khed (Rajgurunagar), Chakan, Talegaon Dabhade, Lonavala, Khandala, Alandi, Dehu, Bhosari, Hinjawadi, Hadapsar, Saswad, Jejuri, Bhor, Velhe, Daund, Indapur, Shirur, Shikrapur, Ranjangaon, Manchar, Narayangaon, Junnar, Alephata, Uruli Kanchan, Loni Kalbhor, Wagholi, Kamshet, Vadgaon Maval, Somatane Phata, Paud, Pirangut, Mulshi, Lavasa.
- **Satara District:** Satara City, Karad, Mahabaleshwar, Panchgani, Phaltan, Koregaon, Dahiwadi, Vaduj, Patan, Medha.
- **Ahmednagar & Nashik:** Ahmednagar City, Shirdi, Sangamner, Kopargaon, Rahata, Nashik City, Sinnar, Trimbakeshwar, Malegaon, Igatpuri, Ozar, Niphad.
- **Mumbai Metropolitan & Konkan:** Mumbai (Colaba/Fort), Navi Mumbai (Vashi), Thane, Kalyan, Panvel, Alibaug, Pen, Roha, Mahad, Chiplun, Ratnagiri.
- **Major Inter-State Hubs:** Solapur, Pandharpur, Chhatrapati Sambhaji Nagar, Jalna, Nanded, Nagpur, New Delhi, Jaipur, Agra, Bengaluru, Mysuru, Chennai, Hyderabad, Ahmedabad, Surat, Panaji/Goa.

---

## 4. Route-Specific Fuel Consumption & Economics Matrix

When a route is planned (e.g., **Mumbai $\rightarrow$ Pune, $148.5\text{ km}$**), the system dynamically calculates the consumption metrics across all supported fuels:

$$\text{Fuel Required } (V_f) = \frac{D_{\text{route}}}{M_f}$$
$$\text{Trip Fuel Cost } (C_f) = V_f \times P_f$$
$$\text{Carbon Output } (m_{\text{CO}_2}) = V_f \times \text{EF}_f$$

### Route Matrix Sample (Mumbai $\rightarrow$ Pune, $148.5\text{ km}$):
| Fuel Type | Baseline Mileage ($M_f$) | Unit Price ($P_f$) | Fuel Required ($V_f$) | Estimated Trip Cost ($C_f$) | Greenhouse Footprint ($m_{\text{CO}_2}$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Petrol (Gasoline)** | $20.0\text{ km/L}$ | ₹ $104.0\text{ /L}$ | $7.43\text{ L}$ | ₹ $772.20$ | $17.15\text{ kg CO}_2$ |
| **Diesel (CRDi)** | $16.0\text{ km/L}$ | ₹ $92.0\text{ /L}$ | $9.28\text{ L}$ | ₹ $853.88$ | $24.87\text{ kg CO}_2$ |
| **CNG (Methane)** | $28.0\text{ km/kg}$ | ₹ $76.0\text{ /kg}$ | $5.30\text{ kg}$ | ₹ $403.07$ | $14.59\text{ kg CO}_2$ |
| **LPG (Auto Gas)** | $18.0\text{ km/L}$ | ₹ $68.0\text{ /L}$ | $8.25\text{ L}$ | ₹ $561.00$ | $12.46\text{ kg CO}_2$ |
| **E20 (Bio-Ethanol)** | $19.0\text{ km/L}$ | ₹ $95.0\text{ /L}$ | $7.82\text{ L}$ | ₹ $742.50$ | $16.80\text{ kg CO}_2$ |

*Observation:* For this corridor, **CNG delivers a $47.8\%$ financial savings** compared to Petrol while reducing net $CO_2$ emissions by $14.9\%$.

---

## 5. Engineering Calculators & Future Scope Roadmap

The application includes standalone interactive engineering calculators (Tab 4) and a structured multi-phase **Future Scope Architecture (Tab 5)** for research expansion across automotive engineering chemistry and telematics:

```mermaid
flowchart TD
    subgraph Phase_Current ["Current Implementation (Phase 1.0)"]
        C1["Zero-API 100% Offline Leaflet GIS Engine"]
        C2["Empirical Stoichiometry & Thermodynamics Database"]
        C3["WebGL 3D Aerodynamic Physics & PBR Vehicle Models"]
        C4["Interactive Reciprocating 4-Stroke Engine X-Ray"]
        C5["Standalone Engineering Calculators (Mileage, CPK, Energy)"]
    end

    subgraph Phase_Hardware ["Phase 2.0: Hardware Telematics"]
        H1["OBD-II Bluetooth / WiFi Interfacing (ELM327)"]
        H2["CAN-Bus Microcontroller Bridge (ESP32 / Pi Pico)"]
        H3["Live Sensor Telemetry Stream (MAF, MAP, STFT, Lambda)"]
    end

    subgraph Phase_CleanEnergy ["Phase 2.1: Advanced Clean Fuels"]
        E1["Direct Hydrogen Injection ICE (2 H2 + O2 -> 2 H2O)"]
        E2["Proton Exchange Membrane (PEM) Fuel Cells (Delta G = -nFE)"]
        E3["B100 Algae Biodiesel & Flex-Fuel E85 Engine Mapping"]
    end

    subgraph Phase_GIS_AI ["Phase 2.2 - 2.5: AI & Topography"]
        G1["SRTM / ISRO Bhuvan 3D Elevation & Ghat Gradients"]
        G2["TensorFlow.js Neural Fuel & Driving Behavior Prediction"]
        G3["Autonomous Fleet Platooning & CFD Slipstream Wake"]
        G4["ISO 14064 Automated Carbon Credit & ESG Audit Ledger"]
    end

    Phase_Current --> Phase_Hardware
    Phase_Hardware --> Phase_CleanEnergy
    Phase_CleanEnergy --> Phase_GIS_AI
```

### 5.1 Standalone Engineering Calculators (Tab 4)
The cockpit provides four real-time analytical calculators:
1. **Dynamic Mileage Calculator:** Calculates fuel economy in $\text{km/L}$ or $\text{km/kg}$ from arbitrary distance and fuel input pairs.
2. **Trip Operating Cost Calculator:** Evaluates total journey expenditure ($\text{₹}$) using vehicle mileage and regional fuel unit prices.
3. **Cost Per Kilometer (CPK):** Computes per-kilometer operating cost ($C_{\text{km}} = P_f / M_f$) to help drivers choose the most economical vehicle.
4. **Gross Chemical Energy Yield:** Multiplies fuel quantity by lower calorific value ($E = V_f \times \text{CV}_f$) in Megajoules ($\text{MJ}$).

### 5.2 Future Scope & Research Roadmap (Tab 5)

| Roadmap Phase | Focus Area | Technical Capabilities & Stack |
| :--- | :--- | :--- |
| **Phase 2.0** | **Live OBD-II & CAN-Bus Telemetry Stream** | Direct hardware interfacing via ELM327 Bluetooth/WiFi dongles or ESP32 CAN transceivers. Streams real-world Mass Airflow (MAF), Manifold Absolute Pressure (MAP), $\lambda$ Oxygen sensor ratios, and Short-Term Fuel Trim (STFT) straight into the live WebGL X-Ray engine. |
| **Phase 2.1** | **Hydrogen (H₂-ICE) & Fuel Cell (FCEV) Expansion** | Extending the combustion chemistry engine to model zero-carbon Direct Hydrogen Injection ($2\text{ H}_2 + \text{ O}_2 \rightarrow 2\text{ H}_2\text{O}$) and Proton Exchange Membrane (PEM) Fuel Cells with electrochemical Gibbs free energy equations ($\Delta G = -nFE$), plus advanced B100 Algae Biodiesel and Flex-Fuel E85 maps. |
| **Phase 2.2** | **3D Topographical DEM Elevation & Ghat Gradients** | Integrating Digital Elevation Models (SRTM 30m / ISRO Bhuvan DEM) into the offline map engine. Factors in slope incline angle ($\theta$), gravitational drag ($F_g = mg \sin\theta$), and regenerative engine braking dynamics along steep mountain corridors like Khandala Ghat, Wai Pasarni, and Mahabaleshwar. |
| **Phase 2.3** | **Neural Fuel Consumption & Driver Behavior Profiling** | Deploying browser-native neural networks (TensorFlow.js / ONNX) trained on real trip datasets. Predicts energy consumption by analyzing driver aggression index, aggressive throttle transients, gear shifting cadence, headwind vectors, and ambient atmospheric density ($\rho_{\text{air}}$). |
| **Phase 2.4** | **Autonomous Vehicle Platooning & Slipstream CFD** | Simulating multi-vehicle aerodynamic drafting (slipstreaming) where trailing vehicles experience up to $20\text{--}30\%$ lower aerodynamic drag coefficients ($C_d$). Evaluates commercial fleet platooning along the Mumbai-Pune Expressway to optimize multi-vehicle convoy fuel efficiency. |
| **Phase 2.5** | **Carbon Credit Ledger & Corporate ESG Audit Reporting** | Automated generation of tamper-proof ISO 14064 greenhouse gas audit certificates for logistics operators. Tracks exact Scope 1 emissions saved by adopting CNG or Bio-Ethanol E20, and calculates verifiable monetary carbon offset credits based on carbon registry pricing. |

---

## 6. Chemical Thermodynamics Database

| Fuel | Unit | Calorific Value (CV) | Density ($\rho$) | $CO_2$ Factor | AFR | Thermal Eff. ($\eta_{bth}$) | Balanced Stoichiometric Reaction |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Petrol** | $\text{L}$ | $34.2\text{ MJ/L}$ | $0.745\text{ kg/L}$ | $2.31\text{ kg/L}$ | $14.7 : 1$ | $30.5\%$ | $2\text{ C}_8\text{H}_{18} + 25\text{ O}_2 \rightarrow 16\text{ CO}_2 + 18\text{ H}_2\text{O}$ |
| **Diesel** | $\text{L}$ | $38.6\text{ MJ/L}$ | $0.832\text{ kg/L}$ | $2.68\text{ kg/L}$ | $14.5 : 1$ | $36.8\%$ | $\text{C}_{12}\text{H}_{26} + 18.5\text{ O}_2 \rightarrow 12\text{ CO}_2 + 13\text{ H}_2\text{O}$ |
| **CNG** | $\text{kg}$ | $48.0\text{ MJ/kg}$ | $0.717\text{ kg/m}^3$ | $2.75\text{ kg/kg}$ | $17.2 : 1$ | $29.8\%$ | $\text{CH}_4 + 2\text{ O}_2 \rightarrow \text{CO}_2 + 2\text{ H}_2\text{O}$ |
| **LPG** | $\text{L}$ | $25.3\text{ MJ/L}$ | $0.540\text{ kg/L}$ | $1.51\text{ kg/L}$ | $15.6 : 1$ | $28.5\%$ | $\text{C}_3\text{H}_8 + 5\text{ O}_2 \rightarrow 3\text{ CO}_2 + 4\text{ H}_2\text{O}$ |
| **E20** | $\text{L}$ | $31.6\text{ MJ/L}$ | $0.755\text{ kg/L}$ | $2.15\text{ kg/L}$ | $13.9 : 1$ | $31.2\%$ | $0.8\text{ C}_8\text{H}_{18} + 0.2\text{ C}_2\text{H}_5\text{OH} + 10.6\text{ O}_2 \rightarrow 6.8\text{ CO}_2 + 7.8\text{ H}_2\text{O}$ |

---

## 7. Verification & Quality Assurance Summary

1. **100% Offline Standalone Verification:**
   - Both `three.min.js`, `leaflet.js`, `leaflet.css`, `images/`, and all 726 map tiles in `tiles/` are stored on local storage.
   - The application functions with zero network activity directly from `file:///d:/Ashish%20nagare(chem)/EC/index.html`.
2. **Zero API Key Verification:**
   - No Google Maps, Mapbox, or CartoDB API keys are required.
   - All CartoDB references that caused "API key is required" warnings have been completely eliminated.
3. **Village Search & Autocomplete:**
   - Over 80 embedded locations match instantly on keystroke with zero external HTTP requests.
4. **Code Quality & Syntax Integrity:**
   - JavaScript engine verified via Node.js AST execution with zero errors across all scripts.
