import React, { useState } from 'react';
import { ArrowLeft, Download, Home, Play } from 'lucide-react';
import { usePWAInstall, type DetectedPlatform } from '@/hooks/usePWAInstall';
import { DownloadShowcase } from '@/components/ui/download-options-section';
import { FooterWordmark } from '@/components/ui/prestige-footer-wordmark';
import { LegalModal, type LegalTab } from '@/components/LegalModal';
import { InstallGuideModal } from '@/components/InstallGuideModal';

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
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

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
    <div className="min-h-screen bg-[#070709] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased pb-12">
      {/* Header */}
      <header className="border-b border-white/[0.06] bg-[#070709]/90 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden xs:inline sm:inline">Back to Clox</span>
          </button>

          <span className="text-[11px] font-mono text-[#71717A] hidden md:inline">
            Detected: {PLATFORM_LABELS[platform]}
          </span>

          <nav className="flex items-center">
            <div className="h-10 rounded-full bg-[#0D0F17]/90 border border-white/[0.1] backdrop-blur-xl p-1 flex items-center gap-0.5 shadow-[0_8px_28px_rgba(0,0,0,0.5)]">
              <button
                onClick={onBackToLanding}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-8 rounded-full text-[11px] sm:text-xs font-semibold text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-all"
              >
                <Home className="hidden sm:inline w-3.5 h-3.5" />
                <span>Overview</span>
              </button>
              <button
                onClick={onOpenPlayer}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-8 rounded-full text-[11px] sm:text-xs font-semibold text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-all"
              >
                <Play className="hidden sm:inline w-3.5 h-3.5" />
                <span>Player</span>
              </button>
              <button
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-8 rounded-full bg-white text-black text-[11px] sm:text-xs font-bold shadow-sm transition-all"
              >
                <Download className="hidden sm:inline w-3.5 h-3.5" />
                <span>Get App</span>
              </button>
            </div>
          </nav>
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
      </main>

      <FooterWordmark
        groups={[
          {
            title: 'Product',
            links: [
              { label: 'Overview', href: '#overview', onClick: onBackToLanding },
              { label: 'Web Player', href: '#player', onClick: onOpenPlayer },
              { label: 'Kinetic Stage', href: '#player', badge: 'Live', onClick: onOpenPlayer },
            ],
          },
          {
            title: 'Platforms',
            links: [
              { label: 'Windows & Mac', href: '#desktop' },
              { label: 'iPhone & iPad', href: '#mobile' },
              { label: 'Android App', href: '#mobile' },
            ],
          },
          {
            title: 'Experience',
            links: [
              { label: '320kbps Audio', href: '#player', onClick: onOpenPlayer },
              { label: 'Synced Lyrics', href: '#player', onClick: onOpenPlayer },
              { label: 'Offline Shell', href: '#mobile' },
            ],
          },
          {
            title: 'Legal',
            links: [
              { label: 'Privacy Policy', href: '#privacy', onClick: () => setLegalTab('privacy') },
              { label: 'Terms of Service', href: '#terms', onClick: () => setLegalTab('terms') },
              { label: 'Copyright & DMCA', href: '#dmca', onClick: () => setLegalTab('dmca') },
            ],
          },
        ]}
      />

      <LegalModal
        openTab={legalTab}
        onSelectTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
      />

      <InstallGuideModal
        mode={guideMode}
        platform={platform}
        onClose={() => setGuideMode('none')}
        onOpenPlayer={onOpenPlayer}
      />
    </div>
  );
};
