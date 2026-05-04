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
      <div
        className="absolute inset-0 z-0 w-full h-full"
        style={{
          background: 'linear-gradient(135deg, #dbeafe 0%, #d1fae5 50%, #ede9fe 100%)',
        }}
      />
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
