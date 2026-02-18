import { useState, useEffect } from 'react';
import { Village, AlertRecord, SensorReading } from '../../types';
import { API_BASE_URL, WS_URL } from '../constants';
// Import fallback data directly
import villagesFallback from '../../mock/data/villages.json';

export const useVillages = () => {
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/villages`)
      .then(res => {
        if (!res.ok) throw new Error("Server not reachable");
        return res.json();
      })
      .then(data => {
        setVillages(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn("API offline, using fallback data.", err);
        // Fallback to local JSON if server is down
        setVillages(villagesFallback as any);
        setLoading(false);
      });
  }, []);

  return { villages, loading };
};

export const useSensorStream = (isDemo: boolean) => {
  const [readings, setReadings] = useState<Record<string, SensorReading[]>>({});

  useEffect(() => {
    if (!isDemo) return;

    let ws: WebSocket;
    try {
      ws = new WebSocket(WS_URL);

      ws.onmessage = (event) => {
        const reading: SensorReading = JSON.parse(event.data);
        setReadings(prev => {
          const sensorHistory = prev[reading.sensorId] || [];
          // Keep last 20 readings
          const newHistory = [...sensorHistory, reading].slice(-20);
          return { ...prev, [reading.sensorId]: newHistory };
        });
      };
      
      ws.onerror = () => console.warn("WebSocket failed to connect");

    } catch (e) {
      console.warn("WebSocket connection error", e);
    }

    // Mock generator fallback if WS fails or just to ensure activity in demo mode without backend
    const interval = setInterval(() => {
       // Only if no WS connection or WS failed, we could generate locally
       // For now, this fallback mainly keeps the UI alive
    }, 3000);

    return () => {
      if (ws) ws.close();
      clearInterval(interval);
    };
  }, [isDemo]);

  return readings;
};
