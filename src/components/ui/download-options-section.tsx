import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Apple, Grid2x2, Smartphone, Globe, Check, Play, Download } from 'lucide-react';
import type { DetectedPlatform } from '@/hooks/usePWAInstall';

interface CardButton {
  text: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'secondary' | 'ghost' | 'outline' | 'link';
  onClick?: () => void;
}

interface DownloadCardProps {
  title: string;
  description: string;
  mockup: React.ReactNode;
  buttons: CardButton[];
  recommended?: boolean;
  note?: string;
}

const DesktopMockup = () => (
  <div className="w-full max-w-[210px] mx-auto rounded-xl border border-white/10 bg-[#07080D] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
      </div>
      <span className="text-[8px] font-mono text-[#99FFE4]">320K</span>
    </div>
    <div className="grid grid-cols-12 gap-2 items-center rounded-lg bg-[#0E1019] border border-white/[0.06] p-2">
      <div className="col-span-4 aspect-square rounded-md bg-gradient-to-br from-[#0033FF] to-[#0A1440] flex items-center justify-center">
        <span className="text-[9px] font-black tracking-tighter text-white">CLOX</span>
      </div>
      <div className="col-span-8 space-y-1 text-left">
        <div className="text-[10px] font-bold text-white truncate">Birds of a Feather</div>
        <div className="text-[8px] text-[#8F8F99] truncate">Billie Eilish • Standalone</div>
        <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden mt-1">
          <div className="h-full w-2/3 rounded-full bg-[#0033FF]" />
        </div>
      </div>
    </div>
    <div className="mt-2 flex items-center justify-between px-1">
      <span className="text-[8px] font-mono text-[#71717A]">DOCK / START MENU</span>
      <div className="w-5 h-5 rounded-full bg-[#0033FF] flex items-center justify-center">
        <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
      </div>
    </div>
  </div>
);

const MobileMockup = () => (
  <div className="w-[116px] mx-auto rounded-[22px] border border-white/15 bg-[#07080D] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
    <div className="w-8 h-1 rounded-full bg-white/20 mx-auto mb-2" />
    <div className="rounded-xl bg-gradient-to-b from-[#0033FF]/30 via-[#0E1018] to-[#090A0F] border border-[#0033FF]/30 p-2 text-center space-y-2">
      <div className="w-10 h-10 mx-auto rounded-xl bg-[#0033FF] flex items-center justify-center shadow-[0_6px_18px_rgba(0,51,255,0.5)]">
        <span className="text-[10px] font-black tracking-tight text-white">CLOX</span>
      </div>
      <div>
        <div className="text-[9px] font-bold text-white">Clox App</div>
        <div className="text-[7px] text-[#99FFE4]">In Your Apps</div>
      </div>
      <div className="flex items-center justify-center gap-1 pt-0.5">
        <span className="w-1 h-2.5 rounded-full bg-[#0033FF]" />
        <span className="w-1 h-4 rounded-full bg-[#99FFE4]" />
        <span className="w-1 h-3 rounded-full bg-[#0033FF]" />
        <span className="w-1 h-2 rounded-full bg-white/40" />
      </div>
    </div>
    <div className="w-7 h-0.5 rounded-full bg-white/25 mx-auto mt-2" />
  </div>
);

const WebMockup = () => (
  <div className="w-full max-w-[210px] mx-auto rounded-xl border border-white/10 bg-[#07080D] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
    <div className="flex items-center gap-1.5 rounded-md bg-white/[0.05] px-2 py-1 mb-2.5">
      <Globe className="w-2.5 h-2.5 text-[#99FFE4]" />
      <span className="text-[8px] font-mono text-[#A1A1AA] truncate">clox.app/player</span>
    </div>
    <div className="space-y-1.5 text-left">
      <div className="flex items-center justify-between rounded-md bg-[#11131C] px-2 py-1.5 border border-white/[0.05]">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#0033FF] shrink-0" />
          <span className="text-[9px] font-semibold text-white truncate">Kinetic Stage</span>
        </div>
        <span className="text-[8px] font-mono text-[#99FFE4]">LIVE</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-[#11131C]/70 px-2 py-1.5 border border-white/[0.04]">
        <span className="text-[9px] text-[#8F8F99] truncate">Instant Browser Playback</span>
        <Play className="w-2.5 h-2.5 fill-white text-white shrink-0" />
      </div>
    </div>
  </div>
);

const DownloadCard: React.FC<DownloadCardProps> = ({
  title,
  description,
  mockup,
  buttons,
  recommended,
  note,
}) => {
  return (
    <div
      className={`group relative flex w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${
        recommended
          ? 'border-[#0033FF]/60 bg-[#0D101B] shadow-[0_0_40px_rgba(0,51,255,0.16)]'
          : 'border-white/[0.09] bg-[#0B0C11] hover:border-white/20'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-40"
        style={{
          background: recommended
            ? 'radial-gradient(ellipse at 50% 0%, rgba(0,51,255,0.35), transparent 75%)'
            : 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.06), transparent 75%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-1.5">
        {recommended && (
          <span className="mb-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0033FF]/20 border border-[#0033FF]/45 text-[10px] font-semibold uppercase tracking-wider text-[#99FFE4]">
            Recommended
          </span>
        )}
        <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
        <p className="text-xs sm:text-sm text-[#8F8F99] leading-relaxed">{description}</p>
      </div>

      <div className="relative z-10 py-2 flex items-center justify-center min-h-[140px]">
        {mockup}
      </div>

      <div className="relative z-10 flex w-full flex-col gap-2">
        {buttons.map((button, index) => (
          <Button
            key={index}
            variant={button.variant || 'secondary'}
            className={`w-full h-11 rounded-full font-semibold text-xs sm:text-sm transition-all active:scale-[0.98] ${
              button.variant === 'default'
                ? 'bg-[#0033FF] text-white hover:bg-[#1947FF] shadow-[0_8px_24px_rgba(0,51,255,0.4)]'
                : 'bg-[#171821] text-white hover:bg-[#212330] border border-white/10'
            }`}
            onClick={button.onClick}
          >
            {button.icon && <span className="mr-2 flex items-center">{button.icon}</span>}
            {button.text}
          </Button>
        ))}
        {note && (
          <p className="text-[11px] text-center text-[#71717A] pt-1">{note}</p>
        )}
      </div>
    </div>
  );
};

export interface DownloadShowcaseProps {
  onOpenPlayer: () => void;
  onInstallDesktop: () => void;
  onInstallMobile: () => void;
  detectedPlatform: DetectedPlatform;
  isInstalled: boolean;
}

export const DownloadShowcase: React.FC<DownloadShowcaseProps> = ({
  onOpenPlayer,
  onInstallDesktop,
  onInstallMobile,
  detectedPlatform,
  isInstalled,
}) => {
  const isMobile = detectedPlatform === 'android' || detectedPlatform === 'ios';

  const desktopCard: DownloadCardProps = {
    title: 'Desktop App',
    description: 'Install Clox directly to your Mac Dock or Windows Apps menu.',
    recommended: !isMobile,
    mockup: <DesktopMockup />,
    buttons: [
      {
        text: isInstalled ? 'Installed on Desktop' : 'Download for Mac',
        icon: isInstalled ? <Check className="h-4 w-4 text-[#99FFE4]" /> : <Apple className="h-4 w-4" />,
        variant: detectedPlatform === 'mac' ? 'default' : 'secondary',
        onClick: onInstallDesktop,
      },
      {
        text: isInstalled ? 'Open Clox App' : 'Download for Windows',
        icon: isInstalled ? <Download className="h-4 w-4" /> : <Grid2x2 className="h-4 w-4" />,
        variant: detectedPlatform === 'windows' || detectedPlatform === 'linux' ? 'default' : 'secondary',
        onClick: isInstalled ? onOpenPlayer : onInstallDesktop,
      },
    ],
    note: 'Adds Clox to your system Apps list with standalone window.',
  };

  const mobileCard: DownloadCardProps = {
    title: 'Mobile App',
    description: 'Add Clox straight to your iPhone or Android Apps & Home Screen.',
    recommended: isMobile,
    mockup: <MobileMockup />,
    buttons: [
      {
        text: isInstalled ? 'Installed in Your Apps' : 'Download Clox App',
        icon: isInstalled ? (
          <Check className="h-4 w-4 text-[#99FFE4]" />
        ) : (
          <Smartphone className="h-4 w-4" />
        ),
        variant: 'default',
        onClick: isInstalled ? onOpenPlayer : onInstallMobile,
      },
    ],
    note: 'Launches full-screen from your App Drawer with offline shell.',
  };

  const webCard: DownloadCardProps = {
    title: 'Online Player',
    description: 'Stream 320kbps audio and kinetic lyrics right in your browser.',
    mockup: <WebMockup />,
    buttons: [
      {
        text: 'Listen Online Now',
        icon: <Globe className="h-4 w-4" />,
        variant: 'secondary',
        onClick: onOpenPlayer,
      },
    ],
    note: 'Zero install • Instant playback.',
  };

  const downloadOptions = isMobile
    ? [mobileCard, webCard, desktopCard]
    : [desktopCard, mobileCard, webCard];

  return (
    <div className="relative py-4 lg:py-8">
      <div className="flex flex-col items-center gap-8">
        <div className="text-center space-y-2.5 max-w-lg px-2">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#99FFE4]">
            Apps &amp; Web Player
          </p>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Get Clox on your device
          </h2>
          <p className="text-xs sm:text-sm text-[#8F8F99]">
            Add Clox to your device apps for standalone launch, or listen online anytime.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {downloadOptions.map((card, index) => (
            <DownloadCard key={index} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};
