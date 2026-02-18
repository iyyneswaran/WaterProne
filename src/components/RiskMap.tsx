import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Village, Language } from '../../types';
import { DRI_THRESHOLDS, TRANSLATIONS } from '../constants';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface RiskMapProps {
  villages: Village[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  lang: Language;
}

const MapController = ({ selectedId, villages }: { selectedId: string | null, villages: Village[] }) => {
    const map = useMap();
    useEffect(() => {
        if (selectedId) {
            const v = villages.find(v => v.id === selectedId);
            if (v) map.flyTo([v.lat, v.lng], 14);
        }
    }, [selectedId, villages, map]);
    return null;
}

const RiskMap: React.FC<RiskMapProps> = ({ villages, selectedId, onSelect, lang }) => {
  const getRiskColor = (dri: number) => {
    if (dri > DRI_THRESHOLDS.MEDIUM) return '#ef4444'; // Red
    if (dri > DRI_THRESHOLDS.LOW) return '#eab308'; // Yellow
    return '#22c55e'; // Green
  };

  return (
    <MapContainer center={[12.7, 80.2]} zoom={10} className="w-full h-full rounded-xl z-0">
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <MapController selectedId={selectedId} villages={villages} />

      {villages.map(v => (
        <React.Fragment key={v.id}>
            {/* Village Boundary */}
            {v.geojson && (
                <Polygon 
                    positions={L.GeoJSON.coordsToLatLngs(v.geojson.geometry.coordinates, 1) as any}
                    pathOptions={{ 
                        color: getRiskColor(v.dri), 
                        fillOpacity: 0.4, 
                        weight: 2 
                    }}
                    eventHandlers={{
                        click: () => onSelect(v.id)
                    }}
                />
            )}
            
            {/* Centroid Marker */}
            <Marker position={[v.lat, v.lng]} eventHandlers={{ click: () => onSelect(v.id) }}>
                <Popup className="font-sans">
                    <div className="p-1">
                        <h3 className="font-bold text-lg">{lang === 'en' ? v.name : v.name_ta}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-gray-500">DRI:</span>
                            <span className={`font-mono font-bold px-2 py-0.5 rounded text-white text-xs`} 
                                  style={{ backgroundColor: getRiskColor(v.dri) }}>
                                {v.dri}
                            </span>
                        </div>
                        <button 
                            className="mt-2 text-xs text-brand-primary underline"
                            onClick={() => onSelect(v.id)}
                        >
                            {TRANSLATIONS[lang].details}
                        </button>
                    </div>
                </Popup>
            </Marker>
        </React.Fragment>
      ))}
    </MapContainer>
  );
};

export default RiskMap;
