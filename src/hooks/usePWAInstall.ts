import { useEffect, useState, useCallback } from 'react';

export type DetectedPlatform = 'windows' | 'mac' | 'linux' | 'android' | 'ios';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredPromptGlobal: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<() => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPromptGlobal = e as BeforeInstallPromptEvent;
    promptListeners.forEach((fn) => fn());
  });

  window.addEventListener('appinstalled', () => {
    deferredPromptGlobal = null;
    promptListeners.forEach((fn) => fn());
  });
}

export function detectPlatform(): DetectedPlatform {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/android/.test(ua)) return 'android';
  if (/macintosh|mac os x/.test(ua)) return 'mac';
  if (/linux/.test(ua)) return 'linux';
  return 'windows';
}

export function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true
  );
}

export function usePWAInstall() {
  const [canInstall, setCanInstall] = useState<boolean>(() => Boolean(deferredPromptGlobal));
  const [isInstalled, setIsInstalled] = useState<boolean>(() => isRunningStandalone());
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const platform = detectPlatform();

  useEffect(() => {
    const syncPrompt = () => {
      setCanInstall(Boolean(deferredPromptGlobal));
      setIsInstalled(isRunningStandalone());
    };
    promptListeners.add(syncPrompt);

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      promptListeners.delete(syncPrompt);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPromptGlobal) return 'unavailable';
    await deferredPromptGlobal.prompt();
    const choice = await deferredPromptGlobal.userChoice;
    if (choice.outcome === 'accepted') {
      deferredPromptGlobal = null;
      setCanInstall(false);
      setIsInstalled(true);
    }
    return choice.outcome;
  }, []);

  return {
    platform,
    canInstall,
    isInstalled,
    isOnline,
    promptInstall,
  };
}
