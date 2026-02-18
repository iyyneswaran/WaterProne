import { Feature, Polygon } from 'geojson';

export interface Village {
  id: string;
  name: string;
  name_ta: string; // Tamil name
  district: string;
  geojson: Feature<Polygon>;
  lat: number;
  lng: number;
  dri: number; // Disease Risk Index 0-100
}

export interface Sensor {
  sensorId: string;
  villageId: string;
  type: 'turbidity' | 'ph' | 'tds' | 'temp';
  installedAt: string;
  battery: number;
  online: boolean;
}

export interface SensorReading {
  sensorId: string;
  timestamp: string;
  value: number;
  battery: number;
}

export interface HealthReport {
  date: string;
  villageId: string;
  diarrhea: number;
  fever: number;
  vomiting: number;
}

export interface AlertRecord {
  id: string;
  villageId: string;
  timestamp: string;
  source: 'satellite' | 'iot' | 'phc' | 'model';
  message_en: string;
  message_ta: string;
  severity: 'info' | 'warning' | 'critical';
  acknowledged: boolean;
}

export type Language = 'en' | 'ta';

export interface DashboardState {
  selectedVillageId: string | null;
  dateRange: { start: Date; end: Date };
  isDemoMode: boolean;
  language: Language;
}
