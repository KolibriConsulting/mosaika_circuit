import { useState, useEffect } from 'react';

export interface CameraState {
  stream: MediaStream | null;
  error: string | null;
  loading: boolean;
}

export function useCamera(enabled = true) {
  const [state, setState] = useState<CameraState>({ stream: null, error: null, loading: true });

  useEffect(() => {
    if (!enabled) {
      setState({ stream: null, error: null, loading: false });
      return;
    }

    let current: MediaStream | null = null;

    async function start() {
      try {
        current = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        });
        setState({ stream: current, error: null, loading: false });
      } catch (err) {
        setState({
          stream: null,
          error: err instanceof Error ? err.message : "Impossible d'accéder à la caméra.",
          loading: false,
        });
      }
    }

    start();

    return () => {
      current?.getTracks().forEach((t) => t.stop());
    };
  }, [enabled]);

  return state;
}
