import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllParcours, createParcours, deleteParcours } from '../store/parcoursStore';
import type { Parcours } from '../types';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';

export default function AdminPage() {
  const [parcours, setParcours] = useState<Parcours[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setParcours(getAllParcours());
  }, []);

  function handleCreate() {
    if (!newName.trim()) return;
    const p = createParcours({
      name: newName.trim(),
      description: newDesc.trim(),
      locations: [],
      routeType: 'ordered',
    });
    setNewName('');
    setNewDesc('');
    setShowNew(false);
    navigate(`/admin/edit/${p.id}`);
  }

  function handleDelete(id: string) {
    if (!confirm('Supprimer ce parcours ?')) return;
    deleteParcours(id);
    setParcours(getAllParcours());
  }

  function handleCopyUrl(id: string) {
    const url = `${window.location.origin}/p/${id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  return (
    <div
      className="relative w-full h-full overflow-auto scrollbar-hidden"
      style={{ background: 'radial-gradient(ellipse at 30% 10%, #1a0a3a 0%, #0a0a1a 55%, #001a15 100%)' }}
    >
      <div className="relative z-10 max-w-md mx-auto px-5 py-8 min-h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate('/')} className="glass rounded-xl p-2.5 text-white/60 hover:text-white transition-colors">
            ←
          </button>
          <div className="flex-1">
            <h1 className="text-white text-xl font-bold">Administration</h1>
            <p className="text-white/40 text-xs">Gérez vos parcours</p>
          </div>
          <GlassButton variant="primary" size="sm" onClick={() => setShowNew(true)}>
            + Nouveau
          </GlassButton>
        </div>

        {/* New parcours form */}
        {showNew && (
          <GlassCard className="p-5 mb-5 animate-slide-up">
            <h3 className="text-white font-semibold mb-4">Nouveau parcours</h3>
            <div className="space-y-3">
              <input
                className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                placeholder="Nom du parcours *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                autoFocus
              />
              <textarea
                className="glass-input w-full rounded-xl px-4 py-3 text-sm resize-none"
                placeholder="Description (optionnelle)"
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />
              <div className="flex gap-3">
                <GlassButton fullWidth variant="ghost" onClick={() => setShowNew(false)}>
                  Annuler
                </GlassButton>
                <GlassButton fullWidth variant="primary" onClick={handleCreate} disabled={!newName.trim()}>
                  Créer
                </GlassButton>
              </div>
            </div>
          </GlassCard>
        )}

        {/* Parcours list */}
        <div className="space-y-4 flex-1">
          {parcours.length === 0 && !showNew && (
            <div className="glass rounded-2xl p-10 text-center">
              <p className="text-4xl mb-3">🗺️</p>
              <p className="text-white/50 text-sm mb-4">Aucun parcours créé.</p>
              <GlassButton variant="primary" onClick={() => setShowNew(true)}>
                Créer mon premier parcours
              </GlassButton>
            </div>
          )}

          {parcours.map((p) => (
            <GlassCard key={p.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm leading-tight">{p.name}</h3>
                  <p className="text-white/40 text-xs mt-0.5 line-clamp-1">{p.description || 'Sans description'}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-white/30 text-xs">📍 {p.locations.length} lieux</span>
                    <span className="text-white/30 text-xs">·</span>
                    <span className="text-white/30 text-xs">{new Date(p.updatedAt).toLocaleDateString('fr-BE')}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-3 border-t border-white/10">
                <button
                  onClick={() => handleCopyUrl(p.id)}
                  className="flex-1 glass rounded-xl py-2 text-xs font-medium transition-all hover:bg-white/10"
                  style={{ color: copied === p.id ? '#00d4aa' : 'rgba(255,255,255,0.6)' }}
                >
                  {copied === p.id ? '✓ Copié !' : '🔗 Partager'}
                </button>
                <button
                  onClick={() => navigate(`/admin/edit/${p.id}`)}
                  className="flex-1 glass-accent rounded-xl py-2 text-xs font-medium text-accent hover:bg-accent/20 transition-all"
                >
                  ✏️ Éditer
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="glass rounded-xl px-3 py-2 text-xs font-medium text-red-400/70 hover:bg-red-500/15 transition-all"
                >
                  🗑️
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
