import React, { useState } from 'react';
import { ArrowLeft, Play, Share, X } from 'lucide-react';
import { usePWAInstall, type DetectedPlatform } from '@/hooks/usePWAInstall';
import { DownloadShowcase } from '@/components/ui/download-options-section';
import { LiquidGlassTabBar } from '@/components/ui/liquid-glass-tab-bar';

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
  const { platform, isInstalled, promptInstall } = usePWAInstall();
  const [guideMode, setGuideMode] = useState<'none' | 'desktop' | 'mobile'>('none');

  const handleInstallDesktop = async () => {
    const outcome = await promptInstall();
    if (outcome === 'unavailable') {
      setGuideMode('desktop');
    }
  };

  const handleInstallMobile = async () => {
    const outcome = await promptInstall();
    if (outcome === 'unavailable') {
      setGuideMode('mobile');
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased pb-28">
      {/* Header */}
      <header className="border-b border-white/[0.06] bg-[#070709]/90 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Clox</span>
          </button>

          <span className="text-[11px] font-mono text-[#71717A] hidden sm:inline">
            Detected: {PLATFORM_LABELS[platform]}
          </span>

          <button
            onClick={onOpenPlayer}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121216] hover:bg-[#19191F] border border-white/10 text-xs font-semibold text-white transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Open Web Player</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 space-y-6">
        <DownloadShowcase
          onOpenPlayer={onOpenPlayer}
          onInstallDesktop={handleInstallDesktop}
          onInstallMobile={handleInstallMobile}
          detectedPlatform={platform}
          isInstalled={isInstalled}
        />

        {/* Manual Browser Install Guide (shown when browser doesn't trigger native prompt) */}
        {guideMode !== 'none' && (
          <div className="max-w-xl mx-auto p-4 rounded-2xl bg-[#111116] border border-white/15 flex items-start justify-between gap-4 animate-in fade-in duration-150">
            <div className="text-xs text-[#D4D4D8] space-y-1 leading-relaxed">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Share className="w-3.5 h-3.5 text-[#99FFE4]" />
                <span>
                  {guideMode === 'desktop' ? 'Install Desktop App' : 'Install Mobile Web App'}
                </span>
              </div>
              {guideMode === 'desktop' ? (
                <p>
                  {platform === 'mac'
                    ? 'In Chrome/Edge click the Install icon in the address bar, or in Safari choose File → Add to Dock.'
                    : 'In Chrome or Edge, click the Install Clox icon on the right side of your address bar.'}
                </p>
              ) : platform === 'ios' ? (
                <p>
                  In Safari, tap the <strong>Share</strong> button at the bottom and choose{' '}
                  <strong>Add to Home Screen</strong>.
                </p>
              ) : (
                <p>
                  Open your browser menu (<strong>⋮</strong>) and tap{' '}
                  <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              )}
            </div>
            <button
              onClick={() => setGuideMode('none')}
              className="p-1 text-[#71717A] hover:text-white shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>

      {/* Floating Navigation Bar: Clean mobile pill on small screens, LiquidGlassTabBar on sm+ */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40">
        <div className="h-12 rounded-full bg-[#111116]/95 border border-white/10 backdrop-blur-xl px-1.5 flex items-center justify-between shadow-2xl">
          <button
            onClick={onBackToLanding}
            className="flex-1 h-9 rounded-full text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors"
          >
            Overview
          </button>
          <button
            onClick={onOpenPlayer}
            className="flex-1 h-9 rounded-full text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors"
          >
            Player
          </button>
          <button
            className="flex-1 h-9 rounded-full bg-white text-black text-xs font-bold shadow-sm"
          >
            Download
          </button>
        </div>
      </div>

      <div className="hidden sm:block fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[400px] pointer-events-auto">
        <LiquidGlassTabBar
          labels={['Overview', 'Player', 'Download']}
          activeIndex={2}
          onChange={(idx) => {
            if (idx === 0) onBackToLanding();
            if (idx === 1) onOpenPlayer();
          }}
        />
      </div>
    </div>
  );
};
