import React, { useState } from 'react';
import {
  ArrowLeft,
  Globe,
  Monitor,
  Smartphone,
  Download,
  Check,
  Play,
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
  const [mobilePwaGuide, setMobilePwaGuide] = useState(false);

  const isDesktopOS = platform === 'windows' || platform === 'mac' || platform === 'linux';
  const isMobileOS = platform === 'android' || platform === 'ios';

  const handleInstallDesktop = async () => {
    const outcome = await promptInstall();
    if (outcome === 'accepted') {
      setInstallStatus('installed');
    } else if (outcome === 'unavailable') {
      setInstallStatus('manual');
    }
  };

  const handleInstallMobilePWA = async () => {
    const outcome = await promptInstall();
    if (outcome === 'accepted') {
      setInstallStatus('installed');
    } else if (outcome === 'unavailable') {
      setMobilePwaGuide(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased">
      {/* Header */}
      <header className="border-b border-white/[0.06] bg-[#070709]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Clox</span>
          </button>

          <button
            onClick={onOpenPlayer}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121216] hover:bg-[#19191F] border border-white/10 text-xs font-semibold text-white transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Open Web Player</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        {/* Title & Platform Detection */}
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#71717A] font-semibold">
            Detected device • {PLATFORM_LABELS[platform]}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-white">
            Get Clox on your device
          </h1>
          <p className="text-sm sm:text-base text-[#8F8F99] max-w-2xl">
            Listen directly in your browser or install Clox as a standalone app with offline shell support.
          </p>
        </div>

        {/* 3 Distribution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. Online Web Player */}
          <div className="p-6 rounded-2xl bg-[#0F0F13] border border-white/[0.08] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Online Player</h2>
                <p className="text-xs text-[#8F8F99] mt-1.5 leading-relaxed">
                  Zero installation required. Open Clox immediately in your browser with all playlists, lyrics, and 320kbps audio.
                </p>
              </div>
            </div>

            <button
              onClick={onOpenPlayer}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#18181D] hover:bg-[#222229] border border-white/10 text-white text-xs font-bold transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Open Web Player</span>
            </button>
          </div>

          {/* 2. Desktop App (PWA Install) */}
          <div
            className={`p-6 rounded-2xl bg-[#0F0F13] border flex flex-col justify-between space-y-6 ${
              isDesktopOS ? 'border-white/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                  <Monitor className="w-4 h-4 text-white" />
                </div>
                {isDesktopOS && (
                  <span className="text-[11px] font-semibold text-[#99FFE4]">
                    Recommended
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">Desktop App</h2>
                <p className="text-xs text-[#8F8F99] mt-1.5 leading-relaxed">
                  Install Clox as a standalone window on Windows, macOS, or Linux with Start Menu / Dock integration and offline app shell.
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
                      In Chrome or Edge, click the <strong>Install Clox</strong> icon on the right side of your address bar.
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
                onClick={handleInstallDesktop}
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

          {/* 3. Mobile App (Mobile Web App + Direct Android APK) */}
          <div
            className={`p-6 rounded-2xl bg-[#0F0F13] border flex flex-col justify-between space-y-6 ${
              isMobileOS ? 'border-white/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-white" />
                </div>
                {isMobileOS && (
                  <span className="text-[11px] font-semibold text-[#99FFE4]">
                    Recommended
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">Mobile App</h2>
                <p className="text-xs text-[#8F8F99] mt-1.5 leading-relaxed">
                  Install the lightweight Mobile Web App for instant full-screen &amp; offline launch, or download the Android APK.
                </p>
              </div>

              {(platform === 'ios' || mobilePwaGuide) && (
                <div className="p-3 rounded-xl bg-[#16161B] border border-white/10 text-[11px] text-[#D4D4D8] space-y-1 leading-relaxed">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <Share className="w-3.5 h-3.5 text-[#99FFE4]" />
                    <span>{platform === 'ios' ? 'iPhone & iPad:' : 'Mobile Browser:'}</span>
                  </div>
                  {platform === 'ios' ? (
                    <>
                      <p>1. Tap <strong>Share</strong> in Safari.</p>
                      <p>2. Tap <strong>Add to Home Screen</strong>.</p>
                    </>
                  ) : (
                    <>
                      <p>1. Open your browser menu (<strong>⋮</strong>).</p>
                      <p>2. Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {isInstalled || installStatus === 'installed' ? (
                <button
                  onClick={onOpenPlayer}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#99FFE4] text-black text-xs font-bold"
                >
                  <Check className="w-4 h-4" />
                  <span>Installed • Open Mobile App</span>
                </button>
              ) : (
                <button
                  onClick={handleInstallMobilePWA}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all active:scale-95"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Install Mobile Web App</span>
                </button>
              )}

              <a
                href="/downloads/zunio.apk"
                download="Clox.apk"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#18181D] hover:bg-[#222229] border border-white/10 text-white text-xs font-semibold transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Android APK (45.8 MB)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Offline Experience Note */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#71717A]">
          <span>
            Installed apps cache the Clox player shell, your playlists, and liked songs locally for offline launch.
          </span>
        </div>
      </main>
    </div>
  );
};
