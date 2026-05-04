import type { ParcoursLocation } from '../types';
import { formatDistance, estimateWalkTime, calculateBearing, bearingToCardinal } from '../utils/distance';

interface NavigationOverlayProps {
  nextLocation: ParcoursLocation;
  distance: number;
  userLat: number;
  userLon: number;
  completedCount: number;
  totalCount: number;
  onOpenMap: () => void;
}

export function NavigationOverlay({
  nextLocation,
  distance,
  userLat,
  userLon,
  completedCount,
  totalCount,
  onOpenMap,
}: NavigationOverlayProps) {
  const bearing = calculateBearing(userLat, userLon, nextLocation.latitude, nextLocation.longitude);
  const cardinal = bearingToCardinal(bearing);
  const walkTime = estimateWalkTime(distance);

  return (
    <div className="animate-fade-in space-y-3">
      {/* Next destination */}
      <div className="glass-dark rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent text-xs font-bold">
            {completedCount + 1}
          </div>
          <div>
            <p className="text-white/50 text-xs uppercase tracking-widest">Prochain lieu</p>
            <p className="text-white font-semibold text-sm leading-tight">{nextLocation.name}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          {/* Distance */}
          <div className="text-center">
            <p className="text-accent text-2xl font-bold tracking-tight">{formatDistance(distance)}</p>
            <p className="text-white/40 text-xs">{walkTime}</p>
          </div>

          {/* Compass */}
          <div className="flex flex-col items-center gap-1">
            <div
              className="w-10 h-10 rounded-full border-2 border-accent/40 flex items-center justify-center relative"
              style={{ background: 'rgba(0,212,170,0.08)' }}
            >
              <div
                className="w-3 h-3 flex items-center justify-center"
                style={{ transform: `rotate(${bearing}deg)`, fontSize: '20px', lineHeight: 1 }}
              >
                ↑
              </div>
            </div>
            <span className="text-accent text-xs font-bold">{cardinal}</span>
          </div>

          {/* Map button */}
          <button
            onClick={onOpenMap}
            className="glass rounded-xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
          >
            <span className="text-lg">🗺️</span>
            <span className="text-white/60 text-xs">Carte</span>
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1.5 flex-1">
          {Array.from({ length: totalCount }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                i < completedCount
                  ? 'bg-accent'
                  : i === completedCount
                  ? 'bg-accent/40 animate-pulse'
                  : 'bg-white/15'
              }`}
            />
          ))}
        </div>
        <span className="text-white/50 text-xs whitespace-nowrap">
          {completedCount}/{totalCount}
        </span>
      </div>
    </div>
  );
}
