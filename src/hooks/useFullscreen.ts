import { useCallback, useEffect, useState } from 'react';

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );
  const [supported, setSupported] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? Boolean(document.documentElement.requestFullscreen)
      : false
  );

  useEffect(() => {
    setSupported(Boolean(document.documentElement?.requestFullscreen));

    const handleChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!document.documentElement?.requestFullscreen) return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Abaikan jika browser memblokir fullscreen (mis. kebijakan iframe tertentu)
    }
  }, []);

  return { isFullscreen, supported, toggleFullscreen };
}
