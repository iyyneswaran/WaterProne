import express from 'express';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Load mock data
const loadData = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, `../mock/data/${file}`), 'utf-8'));

const villages = loadData('villages.json');
// Dynamic generation for other data to avoid massive files
const sensors = villages.flatMap(v => [
  { sensorId: `s_${v.id}_turb`, villageId: v.id, type: 'turbidity', installedAt: '2023-01-01', battery: 98, online: true },
  { sensorId: `s_${v.id}_ph`, villageId: v.id, type: 'ph', installedAt: '2023-01-01', battery: 95, online: true }
]);

const alerts = [
  { id: 'a1', villageId: 'v002', timestamp: new Date().toISOString(), source: 'iot', message_en: 'High turbidity detected', message_ta: 'அதிக கலங்கல் கண்டறியப்பட்டது', severity: 'critical', acknowledged: false },
  { id: 'a2', villageId: 'v004', timestamp: new Date(Date.now() - 86400000).toISOString(), source: 'model', message_en: 'Risk index rising > 60', message_ta: 'ஆபத்து குறியீடு > 60', severity: 'warning', acknowledged: true }
];

// Routes
app.get('/api/v1/villages', (req, res) => res.json(villages));
app.get('/api/v1/sensors', (req, res) => res.json(sensors));
app.get('/api/v1/alerts', (req, res) => res.json(alerts));
app.get('/api/v1/health-reports', (req, res) => {
  // Generate dummy reports
  const reports = villages.map(v => ({
    date: new Date().toISOString(),
    villageId: v.id,
    diarrhea: Math.floor(Math.random() * 20),
    fever: Math.floor(Math.random() * 10),
    vomiting: Math.floor(Math.random() * 5)
  }));
  res.json(reports);
});

// Start HTTP Server
const server = app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
});

// WebSocket Server
const wss = new WebSocketServer({ server, path: '/ws/sensor-stream' });

wss.on('connection', (ws) => {
  console.log('Client connected to sensor stream');
  
  const interval = setInterval(() => {
    // Simulate reading
    const randomSensor = sensors[Math.floor(Math.random() * sensors.length)];
    const reading = {
      sensorId: randomSensor.sensorId,
      timestamp: new Date().toISOString(),
      value: randomSensor.type === 'ph' ? 6.5 + Math.random() * 2 : Math.random() * 10, // Sim values
      battery: Math.max(0, randomSensor.battery - 0.01)
    };
    
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(reading));
    }
  }, 2000); // 2 seconds

  ws.on('close', () => clearInterval(interval));
});
