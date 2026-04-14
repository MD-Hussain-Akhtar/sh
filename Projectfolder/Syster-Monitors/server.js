const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const os = require('os');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static(__dirname));

function getSystemData() {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  return {
    cpuCores: os.cpus().length,
    freeMemory: freeMem,
    totalMemory: totalMem,
    usedMemory: totalMem - freeMem,
    uptime: os.uptime(),
    platform: os.platform(),
    load: os.loadavg(),
    hostname: os.hostname()
  };
}

io.on('connection', (socket) => {
  console.log('Client connected');
  const interval = setInterval(() => {
    socket.emit('systemData', getSystemData());
  }, 2000);

  socket.on('disconnect', () => clearInterval(interval));
});

setInterval(() => {
  fs.appendFileSync('system.log', JSON.stringify(getSystemData()) + "\n");
}, 5000);

setInterval(() => {
  if (os.freemem() < 500000000) console.log("⚠️ LOW MEMORY ALERT!");
}, 3000);

server.listen(3000, () => console.log('Server running on http://localhost:3000'));