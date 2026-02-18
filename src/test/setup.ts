import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import React from 'react';

afterEach(() => {
  cleanup();
});

// Mock ResizeObserver
vi.stubGlobal('ResizeObserver', class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
});

// Mock Leaflet
vi.mock('react-leaflet', () => {
  return {
    MapContainer: ({ children }: any) => React.createElement('div', null, 'MapContainer ', children),
    TileLayer: () => React.createElement('div', null, 'TileLayer'),
    Marker: ({ children }: any) => React.createElement('div', null, 'Marker ', children),
    Popup: ({ children }: any) => React.createElement('div', null, 'Popup ', children),
    Polygon: () => React.createElement('div', null, 'Polygon'),
    useMap: () => ({ flyTo: vi.fn() }),
  };
});