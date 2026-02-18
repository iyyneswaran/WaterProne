# JalRakshak EWS (Early Warning System)

A production-grade React dashboard for monitoring water-borne disease risks in rural Tamil Nadu. Features real-time sensor simulation, risk mapping, and bilingual support (English/Tamil).

## Features

- **Interactive Risk Map**: Leaflet-based visualization of village risk indices (DRI).
- **Real-time Analytics**: WebSocket integration for streaming Turbidity/pH data.
- **Disease Trends**: Recharts visualization of health reports.
- **Alert System**: Notification management with i18n support.
- **Cinematic UI**: Tailwind + GSAP animations + Subtle Three.js background.

## Setup & Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Mock Server** (Required for data):
   ```bash
   npm run mock
   ```
   *Runs on port 3001. Provides API and WebSocket stream.*

3. **Start Frontend**:
   ```bash
   npm run dev
   ```
   *Runs on port 5173.*

## Demo Script

1. **Launch**: Open localhost:5173. Note the GSAP entrance animations.
2. **Activate Demo**: Click the **"Demo Mode"** button in the header top right.
   *   *Action*: The mock server will start streaming random sensor values.
   *   *Observation*: Watch the "Real-time Turbidity" chart line move every 2 seconds.
3. **Map Interaction**: Click on a village polygon (e.g., Mahabalipuram - Red).
   *   *Observation*: Map flies to location, Popup opens with Tamil name, Side panel updates to show data specific to that village.
4. **Alerts**: Scroll down to "Active Alerts" table. Observe the bilingual support by toggling the Language icon (Globe).
5. **Theme**: Toggle Dark Mode (Moon icon) to show high-contrast night mode for field operations.

## Architecture Notes

- **Maps**: Uses OpenStreetMap tiles. To use Mapbox, add `VITE_MAPBOX_TOKEN` in `.env` and switch the TileLayer in `RiskMap.tsx`.
- **Backend Hooks**: See `src/hooks/useData.ts`. Currently points to `localhost:3001`. In production, point `API_BASE_URL` to your GEE/Django backend.
- **3D Visuals**: `ThreeBackground.tsx` is performance-gated. It creates a subtle particle field to add depth without blocking the UI thread.

## Extension Points

- **GEE Integration**: Replace static `geojson` in `villages.json` with dynamic vector tile fetch from Google Earth Engine.
- **IoT Ingestion**: Replace `ws://localhost:3001` with your MQTT-over-WebSocket broker (e.g., AWS IoT Core).
- **SMS Gateway**: Implement the `handleSend` function in `AlertsTable.tsx` to call Twilio or NIC SMS Gateway API.
