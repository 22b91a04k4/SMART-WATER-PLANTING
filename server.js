const express = require('express');
const mqtt = require('mqtt');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const client = mqtt.connect('mqtts://a37c40a0a0e74f1faa8329d93c30b880.s1.eu.hivemq.cloud', {
  port: 8883,
  username: 'suryaprakash18',
  password: 'Suryaprakash7@',
  rejectUnauthorized: false
});

client.on('connect', () => {
  console.log('✅ MQTT Connected!');
  client.subscribe('iot/soil/moisture');
  client.subscribe('iot/pump/status');
  client.subscribe('iot/mode/status');
});

client.on('message', (topic, message) => {
  const msg = message.toString();
  console.log(`Topic: ${topic} | Message: ${msg}`);

  if (topic === 'iot/soil/moisture') {
    io.emit('soilData', { moisture: parseInt(msg) });
  }
  if (topic === 'iot/pump/status') {
    io.emit('pumpStatus', { status: msg });
  }
  if (topic === 'iot/mode/status') {
    io.emit('modeStatus', { mode: msg });
  }
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/api/pump', (req, res) => {
  const { state } = req.body;
  client.publish('iot/pump/control', state);
  res.json({ success: true, state });
});

server.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
});