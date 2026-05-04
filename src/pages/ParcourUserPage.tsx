import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getParcours } from '../store/parcoursStore';
import type { Parcours, ExperiencePhase } from '../types';
import { useGeolocation } from '../hooks/useGeolocation';
import { useCamera } from '../hooks/useCamera';
import { useGeofence } from '../hooks/useGeofence';
import { CameraBackground } from '../components/CameraBackground';
import { ContentViewer } from '../components/ContentViewer';
import { NavigationOverlay } from '../components/NavigationOverlay';
import { UserMap } from '../components/maps/UserMap';
import { GlassButton } from '../components/ui/GlassButton';
import { haversineDistance, formatDistance } from '../utils/distance';

export default function ParcourUserPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [parcours, setParcours] = useState<Parcours | null>(null);
  const [phase, setPhase] = useState<ExperiencePhase>('intro');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMap, setShowMap] = useState(false);

  const geoEnabled = phase === 'experience' || phase === 'content' || phase === 'navigation';
  const camEnabled = geoEnabled;

  const geo = useGeolocation(geoEnabled);
  const cam = useCamera(camEnabled);
  const geofenceResults = useGeofence(
    geo.latitude,
    geo.longitude,
    parcours?.locations ?? []
  );

  useEffect(() => {
    if (!id) return;
    const p = getParcours(id);
    if (!p) navigate('/');
    else setParcours(p);
  }, [id, navigate]);

  const orderedLocations = parcours?.locations.slice().sort((a, b) => a.order - b.order) ?? [];
  const currentLocation = orderedLocations[currentIndex] ?? null;
  const isLastLocation = currentIndex === orderedLocations.length - 1;

  // Detect geofence entry for current location
  useEffect(() => {
    if (phase !== 'experience' || !currentLocation) return;
    const result = geofenceResults.find((r) => r.locationId === currentLocation.id);
    if (result?.isInside) {
      setPhase('content');
    }
  }, [geofenceResults, currentLocation, phase]);

  async function handleStart() {
    setPhase('loading');
    try {
      await navigator.permissions.query({ name: 'geolocation' });
    } catch {}
    setPhase('experience');
  }

  function handleCompleteLocation() {
    if (!currentLocation) return;
    const newCompleted = [...completedIds, currentLocation.id];
    setCompletedIds(newCompleted);

    if (isLastLocation) {
      setPhase('completed');
    } else {
      setCurrentIndex((i) => i + 1);
      setPhase('navigation');
    }
  }

  function handleContinueNavigation() {
    setPhase('experience');
    setShowMap(false);
  }

  // Distance to current location
  const distanceToCurrent =
    geo.latitude !== null && geo.longitude !== null && currentLocation
      ? haversineDistance(geo.latitude, geo.longitude, currentLocation.latitude, currentLocation.longitude)
      : null;

  if (!parcours) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: '#0a0a1a' }}>
        <div className="text-white/40 text-sm">Chargement…</div>
      </div>
    );
  }

  // ── INTRO PHASE ──────────────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div
        className="relative w-full h-full flex flex-col overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 30% 10%, #1a0a3a 0%, #0a0a1a 55%, #001a15 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 80%, rgba(0,212,170,0.06) 0%, transparent 50%), radial-gradient(circle at 20% 20%, rgba(139,92,246,0.08) 0%, transparent 50%)',
          }}
        />

        {parcours.coverImage && (
          <div className="relative h-64 flex-shrink-0 overflow-hidden">
            <img src={parcours.coverImage} alt={parcours.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90" />
          </div>
        )}

        <div className="relative z-10 flex-1 flex flex-col justify-end px-5 pb-10 pt-6">
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent text-xs font-semibold uppercase tracking-widest">Parcours</span>
            </div>
            <h1 className="text-3xl font-bold text-white leading-tight mb-3">{parcours.name}</h1>
            <p className="text-white/60 text-sm leading-relaxed">{parcours.description}</p>

            <div className="flex gap-3 mt-5">
              <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
                <span className="text-accent text-lg">📍</span>
                <div>
                  <p className="text-accent text-base font-bold leading-none">{orderedLocations.length}</p>
                  <p className="text-white/40 text-xs">lieux</p>
                </div>
              </div>
              <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
                <span className="text-accent text-lg">⏱️</span>
                <div>
                  <p className="text-accent text-base font-bold leading-none">~{orderedLocations.length * 10}</p>
                  <p className="text-white/40 text-xs">minutes</p>
                </div>
              </div>
              <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
                <span className="text-accent text-lg">📷</span>
                <div>
                  <p className="text-accent text-base font-bold leading-none">AR</p>
                  <p className="text-white/40 text-xs">caméra</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 animate-slide-up">
            <div className="glass rounded-2xl px-4 py-3 flex items-start gap-3">
              <span className="text-base flex-shrink-0 mt-0.5">📍</span>
              <p className="text-white/60 text-xs leading-relaxed">
                L'application utilise votre <span className="text-white/80">GPS</span> et votre{' '}
                <span className="text-white/80">caméra</span> pour une expérience immersive. Ces données restent sur votre appareil.
              </p>
            </div>
            <GlassButton variant="primary" fullWidth size="lg" onClick={handleStart}>
              🚀 Commencer l'aventure
            </GlassButton>
            <button onClick={() => navigate('/')} className="w-full text-white/30 text-sm py-2 hover:text-white/50 transition-colors">
              Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── LOADING PHASE ─────────────────────────────────────────────────────────
  if (phase === 'loading') {
    return (
      <div className="w-full h-full flex items-center justify-center flex-col gap-4" style={{ background: '#0a0a1a' }}>
        <div className="w-16 h-16 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
        <p className="text-white/50 text-sm">Activation GPS et caméra…</p>
      </div>
    );
  }

  // ── COMPLETED PHASE ───────────────────────────────────────────────────────
  if (phase === 'completed') {
    return (
      <div
        className="relative w-full h-full flex flex-col items-center justify-center px-8 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, #00432d 0%, #0a0a1a 60%)' }}
      >
        <div className="animate-bounce-gentle text-7xl mb-6">🎉</div>
        <h2 className="text-white text-3xl font-bold mb-3">Félicitations !</h2>
        <p className="text-white/60 text-sm leading-relaxed mb-2">
          Vous avez complété
        </p>
        <p className="text-accent font-bold text-lg mb-6">{parcours.name}</p>
        <div className="glass rounded-2xl px-6 py-4 mb-8">
          <div className="flex gap-6 text-center">
            <div>
              <p className="text-accent text-2xl font-bold">{orderedLocations.length}</p>
              <p className="text-white/40 text-xs">Lieux visités</p>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <p className="text-accent text-2xl font-bold">{orderedLocations.length * 10}</p>
              <p className="text-white/40 text-xs">Minutes</p>
            </div>
          </div>
        </div>
        <GlassButton variant="primary" fullWidth onClick={() => navigate('/')}>
          Retour à l'accueil
        </GlassButton>
      </div>
    );
  }

  // ── EXPERIENCE / CONTENT / NAVIGATION PHASES ─────────────────────────────
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Camera or gradient background */}
      <CameraBackground stream={cam.stream} />

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-black/35" />

      {/* Full-screen map overlay */}
      {showMap && (
        <div className="absolute inset-0 z-30 flex flex-col">
          <div className="flex-1">
            <UserMap
              locations={orderedLocations}
              completedIds={completedIds}
              currentIndex={currentIndex}
              userLat={geo.latitude}
              userLon={geo.longitude}
            />
          </div>
          <div className="glass-dark px-4 py-4 flex gap-3">
            <GlassButton fullWidth variant="ghost" onClick={() => setShowMap(false)}>
              ← Retour
            </GlassButton>
            {phase === 'navigation' && (
              <GlassButton fullWidth variant="primary" onClick={handleContinueNavigation}>
                Continuer
              </GlassButton>
            )}
          </div>
        </div>
      )}

      {/* UI Layer */}
      {!showMap && (
        <div className="absolute inset-0 z-20 flex flex-col pointer-events-none">
          {/* Top bar */}
          <div className="flex-shrink-0 px-4 pt-safe pt-4 pb-2 pointer-events-auto">
            <div className="glass-dark rounded-2xl px-4 py-3 flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="text-white/40 hover:text-white text-lg transition-colors flex-shrink-0"
              >
                ←
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-white/40 text-xs truncate">{parcours.name}</p>
                <p className="text-white text-sm font-semibold truncate leading-tight">
                  {phase === 'content'
                    ? currentLocation?.name ?? ''
                    : phase === 'navigation'
                    ? `Direction: ${orderedLocations[currentIndex]?.name ?? ''}`
                    : phase === 'experience'
                    ? `En route…`
                    : ''}
                </p>
              </div>
              <div className="flex-shrink-0 flex items-center gap-1">
                {/* GPS indicator */}
                <div
                  className={`w-2 h-2 rounded-full ${geo.latitude ? 'bg-accent animate-pulse' : 'bg-yellow-400'}`}
                  title={geo.latitude ? 'GPS actif' : 'En attente GPS'}
                />
                <span className="text-white/40 text-xs">{completedIds.length}/{orderedLocations.length}</span>
              </div>
            </div>
          </div>

          {/* GPS/camera errors */}
          {(geo.error || cam.error) && (
            <div className="px-4 mt-2 pointer-events-auto">
              <div className="glass rounded-xl px-3 py-2 border border-yellow-400/30">
                <p className="text-yellow-300/80 text-xs">
                  {geo.error ? `📍 GPS: ${geo.error}` : `📷 Caméra: ${cam.error}`}
                </p>
              </div>
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Bottom panel */}
          <div className="flex-shrink-0 px-4 pb-safe pb-6 pointer-events-auto">
            {/* EXPERIENCE: navigation to next */}
            {phase === 'experience' && currentLocation && (
              <div className="space-y-3">
                {geo.latitude !== null && geo.longitude !== null && distanceToCurrent !== null ? (
                  <NavigationOverlay
                    nextLocation={currentLocation}
                    distance={distanceToCurrent}
                    userLat={geo.latitude}
                    userLon={geo.longitude}
                    completedCount={completedIds.length}
                    totalCount={orderedLocations.length}
                    onOpenMap={() => setShowMap(true)}
                  />
                ) : (
                  <div className="glass-dark rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-accent/30 border-t-accent animate-spin flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-semibold">Localisation en cours…</p>
                      <p className="text-white/40 text-xs mt-0.5">Direction: {currentLocation.name}</p>
                    </div>
                    <button onClick={() => setShowMap(true)} className="glass rounded-xl px-3 py-2 text-accent text-xs ml-auto">
                      Carte
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* CONTENT: show location content */}
            {phase === 'content' && currentLocation && (
              <div
                className="glass-dark rounded-3xl overflow-hidden animate-slide-up"
                style={{ maxHeight: '72vh' }}
              >
                <ContentViewer
                  location={currentLocation}
                  onComplete={handleCompleteLocation}
                  isLast={isLastLocation}
                />
              </div>
            )}

            {/* NAVIGATION: between locations */}
            {phase === 'navigation' && currentIndex < orderedLocations.length && (
              <div className="glass-dark rounded-2xl p-5 animate-slide-up">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent text-lg">
                    🎯
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">Prochain lieu</p>
                    <p className="text-white font-bold">{orderedLocations[currentIndex].name}</p>
                  </div>
                </div>
                {distanceToCurrent !== null && (
                  <p className="text-white/50 text-sm mb-4">
                    📍 {formatDistance(distanceToCurrent)} à pied
                  </p>
                )}
                <div className="flex gap-3">
                  <GlassButton fullWidth variant="ghost" onClick={() => setShowMap(true)}>
                    🗺️ Voir la carte
                  </GlassButton>
                  <GlassButton fullWidth variant="primary" onClick={handleContinueNavigation}>
                    C'est parti →
                  </GlassButton>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
