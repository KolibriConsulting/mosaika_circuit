import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { getParcours, updateParcours } from '../store/parcoursStore';
import type { Parcours, ParcoursLocation } from '../types';
import { AdminMap } from '../components/maps/AdminMap';
import { GlassButton } from '../components/ui/GlassButton';
import { nearestNeighborOrder } from '../utils/distance';

type Tab = 'map' | 'locations';
type ContentTab = 'text' | 'images' | 'audio' | 'video';

export default function AdminEditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [parcours, setParcours] = useState<Parcours | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('map');
  const [contentTab, setContentTab] = useState<ContentTab>('text');
  const [saved, setSaved] = useState(false);
  const [addMode, setAddMode] = useState(false);

  useEffect(() => {
    if (!id) return;
    const p = getParcours(id);
    if (!p) navigate('/admin');
    else setParcours(p);
  }, [id, navigate]);

  function save(updated: Parcours) {
    updateParcours(updated.id, updated);
    setParcours(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleMapClick(lat: number, lng: number) {
    if (!parcours || !addMode) return;
    const newLoc: ParcoursLocation = {
      id: uuidv4(),
      name: `Lieu ${parcours.locations.length + 1}`,
      description: '',
      latitude: lat,
      longitude: lng,
      radius: 50,
      content: {},
      order: parcours.locations.length + 1,
    };
    const updated = { ...parcours, locations: [...parcours.locations, newLoc] };
    setSelectedId(newLoc.id);
    setAddMode(false);
    setTab('locations');
    save(updated);
  }

  function handleMarkerDrag(locId: string, lat: number, lng: number) {
    if (!parcours) return;
    const updated = {
      ...parcours,
      locations: parcours.locations.map((l) => (l.id === locId ? { ...l, latitude: lat, longitude: lng } : l)),
    };
    save(updated);
  }

  function updateLocation(locId: string, patch: Partial<ParcoursLocation>) {
    if (!parcours) return;
    const updated = {
      ...parcours,
      locations: parcours.locations.map((l) => (l.id === locId ? { ...l, ...patch } : l)),
    };
    save(updated);
  }

  function updateContent(locId: string, key: string, value: string | string[]) {
    if (!parcours) return;
    const updated = {
      ...parcours,
      locations: parcours.locations.map((l) =>
        l.id === locId ? { ...l, content: { ...l.content, [key]: value } } : l
      ),
    };
    save(updated);
  }

  function deleteLocation(locId: string) {
    if (!parcours) return;
    const remaining = parcours.locations
      .filter((l) => l.id !== locId)
      .map((l, i) => ({ ...l, order: i + 1 }));
    const updated = { ...parcours, locations: remaining };
    setSelectedId(null);
    save(updated);
  }

  function moveLocation(locId: string, dir: -1 | 1) {
    if (!parcours) return;
    const idx = parcours.locations.findIndex((l) => l.id === locId);
    if (idx + dir < 0 || idx + dir >= parcours.locations.length) return;
    const locs = [...parcours.locations];
    [locs[idx], locs[idx + dir]] = [locs[idx + dir], locs[idx]];
    const reordered = locs.map((l, i) => ({ ...l, order: i + 1 }));
    save({ ...parcours, locations: reordered });
  }

  function applyShortestPath() {
    if (!parcours || parcours.locations.length === 0) return;
    const order = nearestNeighborOrder(parcours.locations);
    const reordered = order
      .map((id, i) => {
        const loc = parcours.locations.find((l) => l.id === id)!;
        return { ...loc, order: i + 1 };
      });
    save({ ...parcours, locations: reordered, routeType: 'shortest' });
  }

  function handleCopyUrl() {
    if (!id) return;
    navigator.clipboard.writeText(`${window.location.origin}/p/${id}`);
  }

  if (!parcours) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: '#0a0a1a' }}>
        <div className="text-white/40 text-sm">Chargement…</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col" style={{ background: '#0a0a1a' }}>
      {/* Top bar */}
      <div className="flex-shrink-0 glass-dark px-4 py-3 flex items-center gap-3 z-30">
        <button onClick={() => navigate('/admin')} className="text-white/50 hover:text-white transition-colors text-lg">
          ←
        </button>
        <div className="flex-1 min-w-0">
          <input
            className="glass-input w-full rounded-xl px-3 py-1.5 text-sm font-semibold bg-transparent border-transparent focus:border-accent/40"
            value={parcours.name}
            onChange={(e) => save({ ...parcours, name: e.target.value })}
            placeholder="Nom du parcours"
          />
        </div>
        <div className="flex items-center gap-2">
          {saved && <span className="text-accent text-xs animate-fade-in">✓ Sauvegardé</span>}
          <button
            onClick={handleCopyUrl}
            className="glass rounded-xl px-3 py-1.5 text-white/60 text-xs hover:text-accent transition-colors"
          >
            🔗 URL
          </button>
          <button
            onClick={() => navigate(`/p/${parcours.id}`)}
            className="glass-accent rounded-xl px-3 py-1.5 text-accent text-xs hover:bg-accent/20 transition-all"
          >
            ▶ Tester
          </button>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex-shrink-0 flex gap-1 px-4 py-2 glass-dark z-20">
        {(['map', 'locations'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
              tab === t ? 'bg-accent text-slate-900' : 'text-white/50 hover:text-white'
            }`}
          >
            {t === 'map' ? '🗺️ Carte' : `📍 Lieux (${parcours.locations.length})`}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-hidden relative">
        {/* MAP TAB */}
        {tab === 'map' && (
          <div className="w-full h-full flex flex-col">
            <div className="flex-1 relative">
              <AdminMap
                locations={parcours.locations}
                selectedId={selectedId}
                onMapClick={handleMapClick}
                onMarkerClick={(locId) => {
                  setSelectedId(locId);
                  setTab('locations');
                }}
                onMarkerDrag={handleMarkerDrag}
              />
              {/* Map controls overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex gap-2">
                <button
                  onClick={() => setAddMode((v) => !v)}
                  className={`flex-1 rounded-2xl py-3 text-sm font-semibold transition-all ${
                    addMode
                      ? 'bg-accent text-slate-900 shadow-lg shadow-accent/30'
                      : 'glass text-white/70 hover:text-white'
                  }`}
                >
                  {addMode ? '👆 Cliquez pour placer' : '+ Ajouter un lieu'}
                </button>
                <button
                  onClick={applyShortestPath}
                  className="glass rounded-2xl px-4 py-3 text-white/60 text-xs hover:text-white transition-colors"
                  title="Calculer le chemin le plus court"
                >
                  🔀
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LOCATIONS TAB */}
        {tab === 'locations' && (
          <div className="w-full h-full flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto scrollbar-hidden p-4 space-y-3">
              {parcours.locations.length === 0 && (
                <div className="glass rounded-2xl p-8 text-center mt-4">
                  <p className="text-3xl mb-2">📍</p>
                  <p className="text-white/50 text-sm mb-3">Aucun lieu ajouté.</p>
                  <GlassButton size="sm" variant="ghost" onClick={() => setTab('map')}>
                    Aller sur la carte
                  </GlassButton>
                </div>
              )}

              {parcours.locations.map((loc) => (
                <div key={loc.id}>
                  <button
                    className={`w-full text-left rounded-2xl p-4 transition-all ${
                      selectedId === loc.id ? 'glass-accent' : 'glass hover:bg-white/10'
                    }`}
                    onClick={() => setSelectedId(selectedId === loc.id ? null : loc.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold"
                        style={{
                          background: selectedId === loc.id ? 'rgba(0,212,170,0.3)' : 'rgba(139,92,246,0.2)',
                          border: `1px solid ${selectedId === loc.id ? 'rgba(0,212,170,0.5)' : 'rgba(139,92,246,0.3)'}`,
                          color: selectedId === loc.id ? '#00d4aa' : '#a78bfa',
                        }}
                      >
                        {loc.order}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-semibold text-sm truncate">{loc.name}</p>
                        <p className="text-white/40 text-xs truncate">{loc.description || 'Sans description'}</p>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); moveLocation(loc.id, -1); }}
                          className="glass rounded-lg w-7 h-7 flex items-center justify-center text-white/50 text-xs hover:text-white"
                        >
                          ↑
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); moveLocation(loc.id, 1); }}
                          className="glass rounded-lg w-7 h-7 flex items-center justify-center text-white/50 text-xs hover:text-white"
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                  </button>

                  {/* Edit panel */}
                  {selectedId === loc.id && (
                    <div className="glass-dark rounded-2xl p-4 mt-1 animate-slide-up space-y-4">
                      {/* Basic info */}
                      <div className="space-y-2">
                        <input
                          className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                          placeholder="Nom du lieu"
                          value={loc.name}
                          onChange={(e) => updateLocation(loc.id, { name: e.target.value })}
                        />
                        <textarea
                          className="glass-input w-full rounded-xl px-3 py-2.5 text-sm resize-none"
                          placeholder="Description"
                          rows={2}
                          value={loc.description}
                          onChange={(e) => updateLocation(loc.id, { description: e.target.value })}
                        />
                        <div className="flex items-center gap-3">
                          <label className="text-white/50 text-xs whitespace-nowrap">
                            Zone : {loc.radius}m
                          </label>
                          <input
                            type="range"
                            min="20"
                            max="200"
                            value={loc.radius}
                            onChange={(e) => updateLocation(loc.id, { radius: Number(e.target.value) })}
                            className="flex-1 accent-teal-400"
                          />
                        </div>
                      </div>

                      {/* Content tabs */}
                      <div>
                        <div className="flex gap-1 mb-3">
                          {(['text', 'images', 'audio', 'video'] as ContentTab[]).map((ct) => (
                            <button
                              key={ct}
                              onClick={() => setContentTab(ct)}
                              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                contentTab === ct ? 'bg-accent/20 text-accent border border-accent/30' : 'text-white/40 hover:text-white/70'
                              }`}
                            >
                              {{ text: '📝', images: '🖼️', audio: '🎵', video: '🎬' }[ct]}
                            </button>
                          ))}
                        </div>

                        {contentTab === 'text' && (
                          <textarea
                            className="glass-input w-full rounded-xl px-3 py-2.5 text-sm resize-none"
                            placeholder="Texte affiché dans la zone…"
                            rows={4}
                            value={loc.content.text ?? ''}
                            onChange={(e) => updateContent(loc.id, 'text', e.target.value)}
                          />
                        )}

                        {contentTab === 'images' && (
                          <div className="space-y-2">
                            {(loc.content.images ?? []).map((url, i) => (
                              <div key={i} className="flex gap-2 items-center">
                                <input
                                  className="glass-input flex-1 rounded-xl px-3 py-2 text-xs"
                                  placeholder="URL de l'image"
                                  value={url}
                                  onChange={(e) => {
                                    const imgs = [...(loc.content.images ?? [])];
                                    imgs[i] = e.target.value;
                                    updateContent(loc.id, 'images', imgs);
                                  }}
                                />
                                <button
                                  onClick={() => {
                                    const imgs = (loc.content.images ?? []).filter((_, j) => j !== i);
                                    updateContent(loc.id, 'images', imgs);
                                  }}
                                  className="text-red-400/70 text-sm hover:text-red-400"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => updateContent(loc.id, 'images', [...(loc.content.images ?? []), ''])}
                              className="glass rounded-xl px-3 py-2 text-xs text-accent/70 hover:text-accent w-full"
                            >
                              + Ajouter une image
                            </button>
                          </div>
                        )}

                        {contentTab === 'audio' && (
                          <input
                            className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                            placeholder="URL du fichier audio (.mp3, .ogg…)"
                            value={loc.content.audioUrl ?? ''}
                            onChange={(e) => updateContent(loc.id, 'audioUrl', e.target.value)}
                          />
                        )}

                        {contentTab === 'video' && (
                          <input
                            className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                            placeholder="URL de la vidéo (.mp4, .webm…)"
                            value={loc.content.videoUrl ?? ''}
                            onChange={(e) => updateContent(loc.id, 'videoUrl', e.target.value)}
                          />
                        )}
                      </div>

                      {/* Delete */}
                      <div className="pt-1 border-t border-white/10">
                        <GlassButton
                          variant="danger"
                          size="sm"
                          onClick={() => deleteLocation(loc.id)}
                        >
                          🗑️ Supprimer ce lieu
                        </GlassButton>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex-shrink-0 p-4 glass-dark">
              <GlassButton
                fullWidth
                variant="ghost"
                onClick={() => { setTab('map'); setAddMode(true); }}
              >
                + Ajouter un lieu sur la carte
              </GlassButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
