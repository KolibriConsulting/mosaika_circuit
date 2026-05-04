import { useMemo } from 'react';
import type { ParcoursLocation } from '../types';
import { haversineDistance } from '../utils/distance';

export interface GeofenceResult {
  locationId: string;
  distance: number;
  isInside: boolean;
}

export function useGeofence(
  userLat: number | null,
  userLon: number | null,
  locations: ParcoursLocation[]
): GeofenceResult[] {
  return useMemo(() => {
    if (userLat === null || userLon === null) return [];
    return locations.map((loc) => {
      const distance = haversineDistance(userLat, userLon, loc.latitude, loc.longitude);
      return { locationId: loc.id, distance, isInside: distance <= loc.radius };
    });
  }, [userLat, userLon, locations]);
}
