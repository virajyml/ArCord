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

const ART = {
  billie: 'https://c.saavncdn.com/707/HIT-ME-HARD-AND-SOFT-English-2024-20240517063536-500x500.jpg',
  sabrina: 'https://c.saavncdn.com/111/Espresso-English-2024-20240412064803-500x500.jpg',
  weeknd: 'https://c.saavncdn.com/396/The-Highlights-English-2021-20240207045714-500x500.jpg',
  ariana: 'https://c.saavncdn.com/741/hate-that-i-made-you-love-me-English-2026-20260529103543-500x500.jpg',
};

const DesktopMockup = () => (
  <div className="w-full max-w-[236px] mx-auto rounded-xl border border-white/15 bg-[#070709] overflow-hidden shadow-[0_20px_48px_rgba(0,0,0,0.75)]">
    {/* Window Bar */}
    <div className="h-5 px-2.5 bg-[#0E0F14] border-b border-white/[0.06] flex items-center justify-between">
      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
      </div>
      <span className="text-[8px] font-bold tracking-tight text-white/80">CLOX</span>
      <span className="text-[7px] font-mono text-[#99FFE4]">320K</span>
    </div>

    {/* Mini App Body */}
    <div className="grid grid-cols-12 min-h-[102px]">
      {/* Mini Sidebar */}
      <div className="col-span-3 border-r border-white/[0.06] p-1.5 space-y-1 bg-[#08080B]">
        <div className="px-1.5 py-0.5 rounded bg-[#0033FF] text-[7px] font-bold text-white truncate">
          Home
        </div>
        <div className="px-1.5 py-0.5 text-[7px] text-[#71717A] truncate">Search</div>
        <div className="px-1.5 py-0.5 text-[7px] text-[#71717A] truncate">Library</div>
        <div className="px-1.5 py-0.5 text-[7px] text-[#71717A] truncate">Liked</div>
      </div>

      {/* Mini Viewport */}
      <div className="col-span-9 p-2 space-y-2">
        <div className="relative h-10 rounded-md overflow-hidden border border-white/10">
          <img src="/hero-christmas.jpg" alt="Featured" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/70 to-[#070709]/95 flex items-center justify-end px-2">
            <div className="text-right">
              <div className="text-[7px] text-white/70">Wham!</div>
              <div className="text-[8px] font-black text-white leading-tight">Last Christmas</div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[ART.billie, ART.sabrina, ART.weeknd].map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Album"
              className="w-full aspect-square rounded object-cover border border-white/10"
            />
          ))}
        </div>
      </div>
    </div>

    {/* Mini Bottom Player */}
    <div className="h-7 px-2 bg-black border-t border-white/[0.08] flex items-center justify-between gap-2">
      <div className="flex items-center gap-1.5 min-w-0">
        <img src={ART.billie} alt="Now playing" className="w-4 h-4 rounded object-cover shrink-0" />
        <div className="min-w-0 text-left">
          <div className="text-[7px] font-bold text-white truncate">BIRDS OF A FEATHER</div>
          <div className="text-[6px] text-[#8F8F99] truncate">Billie Eilish</div>
        </div>
      </div>
      <div className="w-4 h-4 rounded-full bg-white text-black flex items-center justify-center shrink-0">
        <Play className="w-2 h-2 fill-black ml-0.5" />
      </div>
    </div>
  </div>
);

const MobileMockup = () => (
  <div className="w-[126px] mx-auto rounded-[22px] border border-white/20 bg-[#070709] p-1.5 shadow-[0_20px_48px_rgba(0,0,0,0.75)]">
    <div className="w-8 h-1 rounded-full bg-white/20 mx-auto mb-1.5" />
    <div
      className="rounded-[16px] p-2.5 text-center space-y-2 border border-[#0033FF]/50 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 50% 25%, rgba(0,51,255,0.28) 0%, #070709 75%)',
      }}
    >
      <img
        src={ART.sabrina}
        alt="Espresso"
        className="w-14 h-14 mx-auto rounded-xl object-cover shadow-lg border border-white/15"
      />
      <div>
        <div className="text-[9px] font-bold text-white truncate">Espresso</div>
        <div className="text-[7px] text-white/60 truncate">Sabrina Carpenter</div>
      </div>
      <div className="flex items-center justify-center gap-1 text-[8px] font-black">
        <span className="px-1.5 py-0.5 rounded bg-[#0033FF] text-white">me</span>
        <span className="text-white/85">espresso</span>
      </div>
      <div className="space-y-1.5 pt-0.5">
        <div className="h-0.5 w-full rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-3/5 rounded-full bg-white" />
        </div>
        <div className="flex items-center justify-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
            <Play className="w-2.5 h-2.5 fill-black text-black ml-0.5" />
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
    <div className="w-7 h-0.5 rounded-full bg-white/25 mx-auto mt-1.5" />
  </div>
);

const WebMockup = () => (
  <div className="w-full max-w-[236px] mx-auto rounded-xl border border-white/15 bg-[#070709] overflow-hidden shadow-[0_20px_48px_rgba(0,0,0,0.75)]">
    <div className="px-2.5 py-1.5 bg-[#0E0F14] border-b border-white/[0.06] flex items-center gap-1.5">
      <Globe className="w-2.5 h-2.5 text-[#99FFE4] shrink-0" />
      <span className="text-[8px] font-mono text-[#A1A1AA] truncate">clox.app</span>
    </div>
    <div className="p-2.5 space-y-2 text-left">
      <div className="grid grid-cols-4 gap-1.5">
        {[ART.ariana, ART.billie, ART.sabrina, ART.weeknd].map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Track"
            className="w-full aspect-square rounded-md object-cover border border-white/10"
          />
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg bg-[#11131C] px-2 py-1.5 border border-white/[0.06]">
        <div className="flex items-center gap-1.5 min-w-0">
          <img src={ART.weeknd} alt="Starboy" className="w-5 h-5 rounded object-cover shrink-0" />
          <div className="min-w-0">
            <div className="text-[8px] font-bold text-white truncate">Starboy</div>
            <div className="text-[6px] text-[#8F8F99] truncate">The Weeknd</div>
          </div>
        </div>
        <div className="w-4 h-4 rounded-full bg-[#0033FF] text-white flex items-center justify-center shrink-0">
          <Play className="w-2 h-2 fill-white ml-0.5" />
        </div>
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
