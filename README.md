# AERO-CHEM — Powertrain & Route Planning Laboratory

An educational Chemistry and IT project combining vehicle simulations, fuel calculations, combustion concepts, and route planning.

## Features

- 3D vehicle and powertrain simulations
- Fuel mileage, trip cost, chemical energy, and estimated CO₂ calculators
- Route distance estimates and fuel comparisons
- Interactive map with place search

## Run locally

Serve the repository folder with a local web server, then open `http://localhost:8000`. For example, from this folder run `python -m http.server 8000`.

The map defaults to Esri World Streets and needs an internet connection. Place search also uses an online service. The repository includes only 9 local map tiles at zoom levels 0–2, so the offline map option has very limited coverage. The full 726-tile cache mentioned in the project report is not part of this GitHub repository. Use offline map data only when its provider permits your intended use.

Vehicle telemetry, fuel economy, emissions, and route distances are educational estimates or simulations, not live measurements or turn-by-turn navigation.
