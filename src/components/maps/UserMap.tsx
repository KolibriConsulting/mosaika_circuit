import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { ParcoursLocation } from '../../types';
import '../../utils/leafletFix';

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), { animate: true });
  }, [lat, lng, map]);
  return null;
}

interface UserMapProps {
  locations: ParcoursLocation[];
  completedIds: string[];
  currentIndex: number;
  userLat: number | null;
  userLon: number | null;
  onLocationClick?: (id: string) => void;
}

export function UserMap({
  locations,
  completedIds,
  currentIndex,
  userLat,
  userLon,
  onLocationClick,
}: UserMapProps) {
  const center: [number, number] =
    userLat && userLon
      ? [userLat, userLon]
      : locations.length > 0
      ? [locations[0].latitude, locations[0].longitude]
      : [50.6089, 5.0161];

  const routePoints: [number, number][] = locations.map((l) => [l.latitude, l.longitude]);
  if (userLat && userLon) {
    routePoints.unshift([userLat, userLon]);
  }

  const userIcon = L.divIcon({
    html: `<div class="marker-pulse"></div>`,
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });

  return (
    <MapContainer center={center} zoom={15} style={{ width: '100%', height: '100%' }} zoomControl={false}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OSM &copy; CARTO'
      />

      {userLat && userLon && (
        <>
          <RecenterMap lat={userLat} lng={userLon} />
          <Marker position={[userLat, userLon]} icon={userIcon} />
        </>
      )}

      {/* Route line */}
      <Polyline
        positions={locations.map((l) => [l.latitude, l.longitude])}
        pathOptions={{ color: 'rgba(0,212,170,0.4)', weight: 2, dashArray: '8 6' }}
      />

      {/* User to next location */}
      {userLat && userLon && currentIndex < locations.length && (
        <Polyline
          positions={[
            [userLat, userLon],
            [locations[currentIndex].latitude, locations[currentIndex].longitude],
          ]}
          pathOptions={{ color: '#00d4aa', weight: 3 }}
        />
      )}

      {locations.map((loc, idx) => {
        const isCompleted = completedIds.includes(loc.id);
        const isCurrent = idx === currentIndex;
        const color = isCompleted ? '#6ee7b7' : isCurrent ? '#00d4aa' : '#8b5cf6';

        const icon = L.divIcon({
          html: `<div style="
            width:${isCurrent ? 36 : 28}px; height:${isCurrent ? 36 : 28}px;
            border-radius: 50% 50% 50% 0; transform: rotate(-45deg);
            background: ${color}; border: 3px solid rgba(255,255,255,0.9);
            box-shadow: 0 4px 16px rgba(0,0,0,0.4);
            display:flex; align-items:center; justify-content:center;
          ">
            <span style="transform:rotate(45deg); color:${isCompleted ? '#064e3b' : 'white'}; font-weight:700; font-size:11px; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%) rotate(45deg)">
              ${isCompleted ? '✓' : idx + 1}
            </span>
          </div>`,
          className: '',
          iconSize: [isCurrent ? 36 : 28, isCurrent ? 36 : 28],
          iconAnchor: [(isCurrent ? 36 : 28) / 2, isCurrent ? 36 : 28],
        });

        return (
          <React.Fragment key={loc.id}>
            <Marker
              position={[loc.latitude, loc.longitude]}
              icon={icon}
              eventHandlers={{ click: () => onLocationClick?.(loc.id) }}
            />
            {isCurrent && (
              <Circle
                center={[loc.latitude, loc.longitude]}
                radius={loc.radius}
                pathOptions={{ color: '#00d4aa', fillColor: '#00d4aa', fillOpacity: 0.08, weight: 1.5, dashArray: '4 4' }}
              />
            )}
          </React.Fragment>
        );
      })}
    </MapContainer>
  );
}

