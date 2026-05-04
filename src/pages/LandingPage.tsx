import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllParcours } from '../store/parcoursStore';
import { seedIfEmpty } from '../store/parcoursStore';
import { wasseigesParcours } from '../data/wasseiges';
import type { Parcours } from '../types';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';

export default function LandingPage() {
  const [parcours, setParcours] = useState<Parcours[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    seedIfEmpty(wasseigesParcours);
    setParcours(getAllParcours());
  }, []);

  return (
    <div
      className="relative w-full h-full overflow-auto scrollbar-hidden"
      style={{
        background: 'radial-gradient(ellipse at 30% 10%, #1a0a3a 0%, #0a0a1a 50%, #001a15 100%)',
      }}
    >
      {/* Background glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 85%, rgba(0,212,170,0.06) 0%, transparent 55%), radial-gradient(circle at 85% 20%, rgba(139,92,246,0.08) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-md mx-auto px-5 py-10 min-h-full flex flex-col">
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center text-base">
                🗺️
              </div>
              <span className="text-white/40 text-xs font-semibold uppercase tracking-widest">Mozaika</span>
            </div>
            <button
              onClick={() => navigate('/admin')}
              className="glass rounded-xl px-3 py-1.5 text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Admin ⚙️
            </button>
          </div>
          <h1 className="text-4xl font-bold text-white mt-6 leading-tight tracking-tight">
            Explorez<br />
            <span className="text-accent">votre ville</span><br />
            autrement.
          </h1>
          <p className="text-white/50 mt-3 text-sm leading-relaxed">
            Découvrez des lieux cachés, plongez dans l'histoire et vivez une expérience immersive entre le réel et le virtuel.
          </p>
        </div>

        {/* Parcours list */}
        <div className="space-y-4 flex-1">
          {parcours.length === 0 ? (
            <div className="glass rounded-2xl p-8 text-center">
              <p className="text-4xl mb-3">🗺️</p>
              <p className="text-white/50 text-sm">Aucun parcours disponible.</p>
              <GlassButton className="mt-4" onClick={() => navigate('/admin')} variant="ghost">
                Créer un parcours
              </GlassButton>
            </div>
          ) : (
            parcours.map((p, i) => (
              <GlassCard
                key={p.id}
                className="overflow-hidden animate-fade-in cursor-pointer"
                style={{ animationDelay: `${i * 0.1}s` } as React.CSSProperties}
                onClick={() => navigate(`/p/${p.id}`)}
              >
                {p.coverImage && (
                  <div className="relative h-40 overflow-hidden">
                    <img src={p.coverImage} alt={p.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <span className="glass rounded-full px-2.5 py-1 text-xs text-white/70">
                        📍 {p.locations.length} lieux
                      </span>
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-base leading-tight truncate">{p.name}</h3>
                      <p className="text-white/50 text-sm mt-1 line-clamp-2 leading-snug">{p.description}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-xl">
                        ▶
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/10">
                    <span className="text-white/30 text-xs">
                      {p.routeType === 'ordered' ? '📋 Ordonné' : '🔀 Plus court chemin'}
                    </span>
                    <span className="text-white/30 text-xs">·</span>
                    <span className="text-white/30 text-xs">
                      {new Date(p.createdAt).toLocaleDateString('fr-BE')}
                    </span>
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-white/20 text-xs">Mozaika Circuit · Parcours immersifs</p>
        </div>
      </div>
    </div>
  );
}
