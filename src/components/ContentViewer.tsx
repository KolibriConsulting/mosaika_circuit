import { useState, useRef } from 'react';
import type { ParcoursLocation } from '../types';
import { GlassButton } from './ui/GlassButton';

interface ContentViewerProps {
  location: ParcoursLocation;
  onComplete: () => void;
  isLast: boolean;
}

export function ContentViewer({ location, onComplete, isLast }: ContentViewerProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const images = location.content.images ?? [];

  function toggleAudio() {
    if (!audioRef.current) return;
    if (audioPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setAudioPlaying(!audioPlaying);
  }

  return (
    <div className="animate-slide-up flex flex-col h-full">
      {/* Location title */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse-ring" />
          <span className="text-accent text-xs font-semibold uppercase tracking-widest">Zone atteinte</span>
        </div>
        <h2 className="text-white text-xl font-bold leading-tight">{location.name}</h2>
        <p className="text-white/50 text-sm mt-0.5">{location.description}</p>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scrollbar-hidden px-5 pb-4 space-y-4">
        {/* Image gallery */}
        {images.length > 0 && (
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9]">
            <img
              src={images[imgIdx]}
              alt={location.name}
              className="w-full h-full object-cover animate-fade-in"
              key={imgIdx}
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 glass rounded-full w-8 h-8 flex items-center justify-center text-white text-sm"
                >
                  ‹
                </button>
                <button
                  onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 glass rounded-full w-8 h-8 flex items-center justify-center text-white text-sm"
                >
                  ›
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIdx(i)}
                      className={`rounded-full transition-all ${i === imgIdx ? 'w-4 h-1.5 bg-accent' : 'w-1.5 h-1.5 bg-white/50'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Text */}
        {location.content.text && (
          <div className="glass rounded-2xl p-4">
            <p className="text-white/85 text-sm leading-relaxed">{location.content.text}</p>
          </div>
        )}

        {/* Audio */}
        {location.content.audioUrl && (
          <div className="glass-accent rounded-2xl p-4 flex items-center gap-4">
            <button
              onClick={toggleAudio}
              className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center"
              style={{ background: 'rgba(0,212,170,0.25)', border: '1px solid rgba(0,212,170,0.5)' }}
            >
              {audioPlaying ? (
                <span className="text-accent text-lg">⏸</span>
              ) : (
                <span className="text-accent text-lg">▶</span>
              )}
            </button>
            <div>
              <p className="text-accent text-xs font-semibold uppercase tracking-wider">Audio</p>
              <p className="text-white/60 text-sm mt-0.5">
                {audioPlaying ? 'En cours de lecture…' : 'Appuyez pour écouter'}
              </p>
            </div>
            <audio
              ref={audioRef}
              src={location.content.audioUrl}
              onEnded={() => setAudioPlaying(false)}
              className="hidden"
            />
          </div>
        )}

        {/* Video */}
        {location.content.videoUrl && (
          <div className="rounded-2xl overflow-hidden">
            <video
              src={location.content.videoUrl}
              controls
              className="w-full rounded-2xl"
              style={{ maxHeight: '200px' }}
            />
          </div>
        )}
      </div>

      {/* Complete button */}
      <div className="px-5 pb-6 pt-3">
        <GlassButton variant="primary" fullWidth size="lg" onClick={onComplete}>
          {isLast ? '🎉 Terminer le parcours' : '✓ Lieu complété — Suivant'}
        </GlassButton>
      </div>
    </div>
  );
}
