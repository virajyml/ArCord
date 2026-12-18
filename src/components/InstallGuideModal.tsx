import React from 'react';
import { X, Monitor, Smartphone, Play, Download, Share } from 'lucide-react';
import type { DetectedPlatform } from '@/hooks/usePWAInstall';

interface InstallGuideModalProps {
  mode: 'none' | 'desktop' | 'mobile';
  platform: DetectedPlatform;
  onClose: () => void;
  onOpenPlayer: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  mode,
  platform,
  onClose,
  onOpenPlayer,
}) => {
  if (mode === 'none') return null;

  const isBrave =
    typeof navigator !== 'undefined' && Boolean((navigator as any).brave);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#0B0C12] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-5 sm:p-6 space-y-5 text-[#F4F4F5] font-['Plus_Jakarta_Sans']"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0033FF]/20 border border-[#0033FF]/45 flex items-center justify-center text-[#99FFE4]">
              {mode === 'desktop' ? (
                <Monitor className="w-5 h-5" />
              ) : (
                <Smartphone className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {mode === 'desktop' ? 'Install Clox on Desktop' : 'Install Clox on Mobile'}
              </h3>
              <p className="text-xs text-[#8F8F99]">
                {isBrave
                  ? 'Brave Browser detected • Standalone App'
                  : 'Adds Clox directly to your Apps'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8F8F99] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close install guide"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode === 'desktop' ? (
          <div className="space-y-3 text-xs sm:text-sm text-[#D4D4D8]">
            <div className="rounded-xl bg-[#12141E] border border-white/[0.08] p-3.5 space-y-1">
              <div className="font-semibold text-white flex items-center gap-2">
                <Download className="w-4 h-4 text-[#99FFE4]" />
                <span>Option 1 — Address Bar Icon</span>
              </div>
              <p className="text-xs text-[#9A9AA6]">
                Look at the right side of your {isBrave ? 'Brave' : 'browser'} address bar and click the{' '}
                <strong className="text-white">Install Clox</strong> icon.
              </p>
            </div>

            <div className="rounded-xl bg-[#12141E] border border-white/[0.08] p-3.5 space-y-1">
              <div className="font-semibold text-white">
                Option 2 — Browser Menu (☰)
              </div>
              <p className="text-xs text-[#9A9AA6]">
                {platform === 'mac'
                  ? 'Open Menu (⋮ / ☰) → Save and share → Install Clox (or in Safari: File → Add to Dock).'
                  : 'Open Menu (☰ / ⋮) at the top-right → Cast, save, and share → Install page as app.'}
              </p>
            </div>
          </div>
        ) : platform === 'ios' ? (
          <div className="space-y-3 text-xs sm:text-sm text-[#D4D4D8]">
            <div className="rounded-xl bg-[#12141E] border border-white/[0.08] p-3.5 space-y-1">
              <div className="font-semibold text-white flex items-center gap-2">
                <Share className="w-4 h-4 text-[#99FFE4]" />
                <span>1. Tap Share in Safari</span>
              </div>
              <p className="text-xs text-[#9A9AA6]">
                Tap the Share button at the bottom of Safari, then select{' '}
                <strong className="text-white">Add to Home Screen</strong>.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs sm:text-sm text-[#D4D4D8]">
            <div className="rounded-xl bg-[#12141E] border border-white/[0.08] p-3.5 space-y-1">
              <div className="font-semibold text-white">
                1. Open Browser Menu (⋮)
              </div>
              <p className="text-xs text-[#9A9AA6]">
                Tap the three-dots menu in {isBrave ? 'Brave' : 'Chrome'} and choose{' '}
                <strong className="text-white">Install app</strong> or{' '}
                <strong className="text-white">Add to Home screen</strong>.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5 pt-1">
          <button
            onClick={() => {
              onClose();
              onOpenPlayer();
            }}
            className="flex-1 h-10 rounded-full bg-[#0033FF] hover:bg-[#1947FF] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Open Web Player</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
