// backend/server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const lines = require("./lines");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/lines", (req, res) => {
  res.json(lines);
});

// create initial simulated buses
function createBuses() {
  const buses = [];
  lines.forEach(line => {
    const stationCount = Math.max(1, line.stations.length);
    const busCount = line.id === "red" ? 6 : (line.id.startsWith("fr") ? 1 : 2);
    for (let i = 0; i < busCount; i++) {
      const idx = i % stationCount;
      const start = line.stations[idx] || { coord: [0, 0], id: "start" };
      buses.push({
        id: `${line.id}-bus-${i+1}`,
        line: line.id,
        lineColor: line.color,
        coord: start.coord.slice(),
        _posIndex: idx,
        _dir: 1,
        _frac: Math.random() * 0.5,
        nextStation: (line.stations[idx + 1] || line.stations[0]).id
      });
    }
  });
  return buses;
}

let buses = createBuses();

// linear interpolation helper
function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function tickBuses() {
  buses.forEach(bus => {
    const line = lines.find(l => l.id === bus.line);
    if (!line || !line.stations.length) return;
    const n = line.stations.length;
    let i = bus._posIndex;
    let j = i + bus._dir;
    if (j >= n) { bus._dir = -1; j = i + bus._dir; }
    if (j < 0) { bus._dir = 1; j = i + bus._dir; }

    bus._frac += 0.08 * (bus.line === "red" ? 1.25 : 1.0);
    if (bus._frac >= 1) {
      bus._posIndex = j;
      bus._frac = 0;
    }

    const start = line.stations[bus._posIndex].coord;
    const end = line.stations[(bus._posIndex + bus._dir + n) % n].coord;
    bus.coord = lerp(start, end, bus._frac);
    bus.nextStation = line.stations[(bus._posIndex + (bus._dir > 0 ? 1 : 0)) % n].id;
  });
}

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", socket => {
  console.log("client connected", socket.id);
  socket.emit("buses", buses.map(b => ({ id: b.id, line: b.line, lineColor: b.lineColor, coord: b.coord, nextStation: b.nextStation })));
});

setInterval(() => {
  tickBuses();
  io.emit("buses", buses.map(b => ({ id: b.id, line: b.line, lineColor: b.lineColor, coord: b.coord, nextStation: b.nextStation })));
}, 1500);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
