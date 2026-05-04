import { useEffect, useRef } from 'react';

interface CameraBackgroundProps {
  stream: MediaStream | null;
}

export function CameraBackground({ stream }: CameraBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  if (!stream) {
    return (
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, #1a0a3a 0%, #0a0a1a 50%, #001a15 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 80%, rgba(0,212,170,0.05) 0%, transparent 60%), radial-gradient(circle at 20% 60%, rgba(139,92,246,0.07) 0%, transparent 50%)',
          }}
        />
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      className="absolute inset-0 z-0 w-full h-full object-cover"
      style={{ transform: 'scaleX(1)' }}
    />
  );
}
