const fs = require('fs');
const path = require('path');
const https = require('https');

function lon2tile(lon, zoom) {
  return Math.floor((lon + 180) / 360 * Math.pow(2, zoom));
}

function lat2tile(lat, zoom) {
  return Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom));
}

const tiles = [];
const seen = new Set();

function addTile(z, x, y) {
  const k = `${z}/${x}/${y}`;
  if (!seen.has(k)) {
    seen.add(k);
    tiles.push({ z, x, y });
  }
}

// 1. World Base (Zoom 0 to 3)
for (let z = 0; z <= 3; z++) {
  const max = Math.pow(2, z);
  for (let x = 0; x < max; x++) {
    for (let y = 0; y < max; y++) {
      addTile(z, x, y);
    }
  }
}

// 2. India & Subcontinent (Zoom 4 to 6)
for (let z = 4; z <= 6; z++) {
  let minX = lon2tile(68.0, z), maxX = lon2tile(90.0, z);
  let minY = lat2tile(32.0, z), maxY = lat2tile(8.0, z);
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      addTile(z, x, y);
    }
  }
}

// 3. Maharashtra & Western Region (Zoom 7 to 9)
for (let z = 7; z <= 9; z++) {
  let minX = lon2tile(72.5, z), maxX = lon2tile(76.5, z);
  let minY = lat2tile(21.5, z), maxY = lat2tile(15.5, z);
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      addTile(z, x, y);
    }
  }
}

// 4. Central Corridor (Mumbai, Pune, Shirdi, Satara, Baramati: Zoom 10 to 11)
for (let z = 10; z <= 11; z++) {
  let minX = lon2tile(72.8, z), maxX = lon2tile(74.8, z);
  let minY = lat2tile(20.0, z), maxY = lat2tile(17.5, z);
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      addTile(z, x, y);
    }
  }
}

// 5. Village & Town Level (Mumbai-Pune-Baramati-Wai Corridor: Zoom 12)
for (let z = 12; z <= 12; z++) {
  let minX = lon2tile(72.8, z), maxX = lon2tile(74.5, z);
  let minY = lat2tile(19.0, z), maxY = lat2tile(18.0, z);
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      addTile(z, x, y);
    }
  }
}

console.log(`Prepared ${tiles.length} genuine offline Esri tiles.`);

const BASE_DIR = path.join(__dirname, 'tiles');

function downloadTile(t) {
  return new Promise((resolve) => {
    const tileDir = path.join(BASE_DIR, String(t.z), String(t.x));
    const filePath = path.join(tileDir, `${t.y}.jpg`);

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
      return resolve(true);
    }

    fs.mkdirSync(tileDir, { recursive: true });

    // Esri ArcGIS URL format: tile/{z}/{y}/{x}
    const url = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${t.z}/${t.y}/${t.x}`;

    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode !== 200) {
        return resolve(false);
      }
      const out = fs.createWriteStream(filePath);
      res.pipe(out);
      out.on('finish', () => out.close(() => resolve(true)));
      out.on('error', () => resolve(false));
    });
    req.on('error', () => resolve(false));
    req.setTimeout(8000, () => {
      req.abort();
      resolve(false);
    });
  });
}

async function run() {
  const concurrency = 12;
  let active = 0;
  let idx = 0;
  let completed = 0;
  let successCount = 0;

  return new Promise((resolve) => {
    function next() {
      if (completed >= tiles.length) {
        console.log(`\nDownload completed! ${successCount}/${tiles.length} genuine offline tiles ready in ${BASE_DIR}`);
        return resolve();
      }

      while (active < concurrency && idx < tiles.length) {
        const t = tiles[idx++];
        active++;
        downloadTile(t).then((ok) => {
          active--;
          completed++;
          if (ok) successCount++;
          if (completed % 40 === 0 || completed === tiles.length) {
            process.stdout.write(`Progress: ${completed}/${tiles.length} (${Math.round(completed / tiles.length * 100)}%)\r`);
          }
          next();
        });
      }
    }
    next();
  });
}

run();
