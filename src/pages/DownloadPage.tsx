import React, { useState } from 'react';
import {
  ArrowLeft,
  Globe,
  Monitor,
  Smartphone,
  Download,
  Check,
  Play,
  WifiOff,
  Share,
} from 'lucide-react';
import { usePWAInstall, type DetectedPlatform } from '@/hooks/usePWAInstall';

interface DownloadPageProps {
  onBackToLanding: () => void;
  onOpenPlayer: () => void;
}

const PLATFORM_LABELS: Record<DetectedPlatform, string> = {
  windows: 'Windows',
  mac: 'macOS',
  linux: 'Linux',
  android: 'Android',
  ios: 'iOS (iPhone / iPad)',
};

export const DownloadPage: React.FC<DownloadPageProps> = ({
  onBackToLanding,
  onOpenPlayer,
}) => {
  const { platform, canInstall, isInstalled, promptInstall } = usePWAInstall();
  const [installStatus, setInstallStatus] = useState<'idle' | 'installed' | 'manual'>('idle');

  const isDesktopOS = platform === 'windows' || platform === 'mac' || platform === 'linux';
  const isMobileOS = platform === 'android' || platform === 'ios';

  const handleInstallPWA = async () => {
    const outcome = await promptInstall();
    if (outcome === 'accepted') {
      setInstallStatus('installed');
    } else if (outcome === 'unavailable') {
      setInstallStatus('manual');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased">
      {/* Header */}
      <header className="border-b border-white/8 bg-[#09090B]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Clox</span>
          </button>

          <button
            onClick={onOpenPlayer}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141418] hover:bg-[#1C1C22] border border-[#27272A] text-xs font-semibold text-white transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Open Web Player</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        {/* Title & Platform Detection */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121216] border border-white/10 text-xs text-[#A1A1AA]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#99FFE4]" />
            <span>Detected device: {PLATFORM_LABELS[platform]}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Get Clox on your device
          </h1>
          <p className="text-sm sm:text-base text-[#8F8F99] max-w-2xl">
            Stream directly in your browser or install Clox as a standalone app with offline shell support for desktop and mobile.
          </p>
        </div>

        {/* 3 Distribution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. Online Web Player */}
          <div className="p-6 rounded-2xl bg-[#101012] border border-[#27272A] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Online Player</h2>
                <p className="text-xs text-[#8F8F99] mt-1 leading-relaxed">
                  Zero installation required. Open the full Clox player immediately in your browser with all playlists, lyrics, and 320kbps audio.
                </p>
              </div>
            </div>

            <button
              onClick={onOpenPlayer}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#18181C] hover:bg-[#222228] border border-[#27272A] text-white text-xs font-bold transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Open Web Player</span>
            </button>
          </div>

          {/* 2. Desktop App (PWA Install) */}
          <div
            className={`p-6 rounded-2xl bg-[#101012] border flex flex-col justify-between space-y-6 ${
              isDesktopOS ? 'border-white/30' : 'border-[#27272A]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-white" />
                </div>
                {isDesktopOS && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold text-[#99FFE4]">
                    Recommended
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">Desktop App</h2>
                <p className="text-xs text-[#8F8F99] mt-1 leading-relaxed">
                  Install Clox as a native standalone window on Windows, macOS, or Linux with Start Menu / Dock integration and offline app shell.
                </p>
              </div>

              {installStatus === 'manual' && (
                <div className="p-3 rounded-xl bg-[#16161B] border border-white/10 text-[11px] text-[#D4D4D8] leading-relaxed">
                  {platform === 'mac' ? (
                    <span>
                      In Chrome/Edge click the <strong>Install icon</strong> in the address bar, or in Safari choose <strong>File → Add to Dock</strong>.
                    </span>
                  ) : (
                    <span>
                      In Chrome or Edge, click the <strong>Install Clox</strong> icon on the right side of your address bar (or menu → <strong>Cast, save, and share → Install Clox</strong>).
                    </span>
                  )}
                </div>
              )}
            </div>

            {isInstalled || installStatus === 'installed' ? (
              <button
                onClick={onOpenPlayer}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#99FFE4] text-black text-xs font-bold transition-all"
              >
                <Check className="w-4 h-4" />
                <span>Installed • Open App</span>
              </button>
            ) : canInstall ? (
              <button
                onClick={handleInstallPWA}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install for {PLATFORM_LABELS[platform]}</span>
              </button>
            ) : (
              <button
                onClick={() => setInstallStatus('manual')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install Desktop App</span>
              </button>
            )}
          </div>

          {/* 3. Mobile App (Android APK + PWA / iOS Home Screen) */}
          <div
            className={`p-6 rounded-2xl bg-[#101012] border flex flex-col justify-between space-y-6 ${
              isMobileOS ? 'border-white/30' : 'border-[#27272A]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                {isMobileOS && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold text-[#99FFE4]">
                    Recommended
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">Mobile App</h2>
                <p className="text-xs text-[#8F8F99] mt-1 leading-relaxed">
                  Install on Android via APK or PWA, or add to your iPhone Home Screen for a full-screen mobile player.
                </p>
              </div>

              {platform === 'ios' && (
                <div className="p-3 rounded-xl bg-[#16161B] border border-white/10 text-[11px] text-[#D4D4D8] space-y-1 leading-relaxed">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <Share className="w-3.5 h-3.5 text-[#99FFE4]" />
                    <span>iPhone &amp; iPad Install:</span>
                  </div>
                  <p>1. Tap the <strong>Share</strong> button in Safari.</p>
                  <p>2. Select <strong>Add to Home Screen</strong>.</p>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <a
                href="/downloads/zunio.apk"
                download="Clox.apk"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Android APK (45.8 MB)</span>
              </a>

              {canInstall && (
                <button
                  onClick={handleInstallPWA}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#18181C] hover:bg-[#222228] border border-[#27272A] text-white text-xs font-semibold transition-all"
                >
                  <span>Install Mobile Web App</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Offline Experience Note */}
        <div className="p-5 rounded-2xl bg-[#101012] border border-[#27272A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
              <WifiOff className="w-4 h-4 text-[#99FFE4]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Offline-ready app shell</h3>
              <p className="text-xs text-[#8F8F99] mt-0.5">
                Once installed, Clox caches the player interface, your playlists, and liked songs locally so the app launches even when offline.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
