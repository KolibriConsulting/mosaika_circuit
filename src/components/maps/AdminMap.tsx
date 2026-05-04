import { MapContainer, TileLayer, Marker, Circle, Tooltip, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import type { ParcoursLocation } from '../../types';
import '../../utils/leafletFix';

interface AdminMapProps {
  locations: ParcoursLocation[];
  selectedId: string | null;
  onMapClick: (lat: number, lng: number) => void;
  onMarkerClick: (id: string) => void;
  onMarkerDrag: (id: string, lat: number, lng: number) => void;
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function DraggableMarker({
  location,
  isSelected,
  onMarkerClick,
  onMarkerDrag,
}: {
  location: ParcoursLocation;
  isSelected: boolean;
  onMarkerClick: (id: string) => void;
  onMarkerDrag: (id: string, lat: number, lng: number) => void;
}) {
  const icon = L.divIcon({
    html: `<div style="
      width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg);
      background: ${isSelected ? '#00d4aa' : '#8b5cf6'};
      border: 3px solid white;
      box-shadow: 0 4px 16px rgba(0,0,0,0.5);
      display:flex; align-items:center; justify-content:center;
    "><span style="transform:rotate(45deg); color:white; font-weight:700; font-size:11px; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%) rotate(45deg)">${location.order}</span></div>`,
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

  return (
    <Marker
      position={[location.latitude, location.longitude]}
      icon={icon}
      draggable={true}
      eventHandlers={{
        click: () => onMarkerClick(location.id),
        dragend: (e) => {
          const m = e.target as L.Marker;
          const pos = m.getLatLng();
          onMarkerDrag(location.id, pos.lat, pos.lng);
        },
      }}
    >
      <Tooltip permanent direction="top" offset={[0, -34]} className="glass-tooltip">
        <span style={{ color: 'white', fontSize: '11px', fontWeight: 600 }}>{location.name}</span>
      </Tooltip>
      <Circle
        center={[location.latitude, location.longitude]}
        radius={location.radius}
        pathOptions={{
          color: isSelected ? '#00d4aa' : '#8b5cf6',
          fillColor: isSelected ? '#00d4aa' : '#8b5cf6',
          fillOpacity: 0.1,
          weight: 1.5,
          dashArray: '4 4',
        }}
      />
    </Marker>
  );
}

export function AdminMap({ locations, selectedId, onMapClick, onMarkerClick, onMarkerDrag }: AdminMapProps) {
  const center: [number, number] =
    locations.length > 0
      ? [
          locations.reduce((s, l) => s + l.latitude, 0) / locations.length,
          locations.reduce((s, l) => s + l.longitude, 0) / locations.length,
        ]
      : [50.6089, 5.0161];

  return (
    <MapContainer
      center={center}
      zoom={15}
      style={{ width: '100%', height: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
      />
      <MapClickHandler onMapClick={onMapClick} />
      {locations.map((loc) => (
        <DraggableMarker
          key={loc.id}
          location={loc}
          isSelected={loc.id === selectedId}
          onMarkerClick={onMarkerClick}
          onMarkerDrag={onMarkerDrag}
        />
      ))}
    </MapContainer>
  );
}
