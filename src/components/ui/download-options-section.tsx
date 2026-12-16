import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Apple, Grid2x2, Smartphone, Globe, Download, Check } from 'lucide-react';

interface CardButton {
  text: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'secondary' | 'ghost' | 'outline' | 'link';
  onClick?: () => void;
  href?: string;
  downloadName?: string;
}

interface DownloadCardProps {
  title: string;
  description: string;
  lightImage: string;
  darkImage: string;
  mockupImage: string;
  buttons: CardButton[];
  badge?: string;
}

const DownloadCard: React.FC<DownloadCardProps> = ({
  title,
  description,
  lightImage,
  darkImage,
  mockupImage,
  buttons,
  badge,
}) => {
  return (
    <div className="group relative flex w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0F] p-6 transition-all duration-300 hover:border-white/25">
      {/* Background Gradient Images */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          alt="background gradient light"
          className="h-full w-full object-cover opacity-35 transition-all duration-300 group-hover:scale-105 dark:hidden"
          src={lightImage}
        />
        <img
          alt="background gradient dark"
          className="hidden h-full w-full object-cover opacity-45 transition-all duration-300 group-hover:scale-105 dark:block"
          src={darkImage}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/75" />
      </div>

      {/* Card Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {badge && (
          <span className="mb-2 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-semibold uppercase tracking-wider text-[#99FFE4]">
            {badge}
          </span>
        )}
        <h3 className="mb-1 text-lg font-semibold text-white">{title}</h3>
        <p className="text-xs text-[#A1A1AA]">{description}</p>
      </div>

      {/* Animated Mockup Image */}
      <img
        alt={`${title} mockup`}
        className="animate-float relative z-10 mx-auto aspect-square w-full max-w-[190px] rounded-xl object-contain transition-transform duration-300 group-hover:scale-105"
        src={mockupImage}
      />

      {/* Action Buttons */}
      <div className="relative z-10 flex w-full flex-col gap-2">
        {buttons.map((button, index) =>
          button.href ? (
            <a
              key={index}
              href={button.href}
              download={button.downloadName}
              className="w-full inline-flex items-center justify-center rounded-full h-10 px-4 py-2 text-xs font-semibold bg-[#18181D] text-white hover:bg-[#24242C] border border-white/10 transition-all active:scale-95"
            >
              {button.icon && <span className="mr-2 h-4 w-4 flex items-center">{button.icon}</span>}
              {button.text}
            </a>
          ) : (
            <Button
              key={index}
              variant={button.variant || 'secondary'}
              className="w-full text-xs"
              onClick={button.onClick}
            >
              {button.icon && <span className="mr-2 h-4 w-4 flex items-center">{button.icon}</span>}
              {button.text}
            </Button>
          )
        )}
      </div>
    </div>
  );
};

export interface DownloadShowcaseProps {
  onOpenPlayer?: () => void;
  onInstallDesktop?: () => void;
  onInstallMobile?: () => void;
  detectedPlatform?: string;
  isInstalled?: boolean;
}

export const DownloadShowcase: React.FC<DownloadShowcaseProps> = ({
  onOpenPlayer,
  onInstallDesktop,
  onInstallMobile,
  detectedPlatform,
  isInstalled,
}) => {
  const isDesktop =
    detectedPlatform === 'windows' || detectedPlatform === 'mac' || detectedPlatform === 'linux';
  const isMobile = detectedPlatform === 'android' || detectedPlatform === 'ios';

  const downloadOptions: DownloadCardProps[] = [
    {
      title: 'Desktop App',
      description: 'Standalone Clox app for Mac, Windows & Linux',
      badge: isDesktop ? 'Recommended' : undefined,
      lightImage:
        'https://cdn.21st.dev/assets/mirror/87/87b89aaf35c1938707faf4a16d8729217616d21f6b503aed9b0d035377d5a59d.jpg',
      darkImage:
        'https://cdn.21st.dev/assets/mirror/f4/f4e96f423449848f8b0f4c1f373077161140f9270e651342487e81692ae44921.png',
      mockupImage:
        'https://cdn.21st.dev/assets/mirror/d4/d41cb066f096612ed08bd8c91cee1458ee5d4309ddb25a2ef3b7953f4377223e.png',
      buttons: isInstalled
        ? [
            {
              text: 'Installed • Open App',
              icon: <Check className="h-4 w-4" />,
              variant: 'default',
              onClick: onOpenPlayer,
            },
          ]
        : [
            {
              text: 'Install on Mac',
              icon: <Apple className="h-4 w-4" />,
              variant: 'default',
              onClick: onInstallDesktop,
            },
            {
              text: 'Install on Windows',
              icon: <Grid2x2 className="h-4 w-4" />,
              variant: 'secondary',
              onClick: onInstallDesktop,
            },
          ],
    },
    {
      title: 'iOS & Android App',
      description: 'Take Clox offline & on the go',
      badge: isMobile ? 'Recommended' : undefined,
      lightImage:
        'https://cdn.21st.dev/assets/mirror/87/87b89aaf35c1938707faf4a16d8729217616d21f6b503aed9b0d035377d5a59d.jpg',
      darkImage:
        'https://cdn.21st.dev/assets/mirror/f4/f4e96f423449848f8b0f4c1f373077161140f9270e651342487e81692ae44921.png',
      mockupImage:
        'https://cdn.21st.dev/assets/mirror/d8/d830d7011674935b5822806d0cb0705a3578e12d61c7c99c48e5e64b47af32c8.webp',
      buttons: [
        {
          text: 'Install Mobile Web App',
          icon: <Smartphone className="h-4 w-4" />,
          variant: 'default',
          onClick: onInstallMobile,
        },
        {
          text: 'Download Android APK (45.8 MB)',
          icon: <Download className="h-4 w-4" />,
          href: '/downloads/zunio.apk',
          downloadName: 'Clox.apk',
        },
      ],
    },
    {
      title: 'Online Web Player',
      description: 'Stream directly in your browser with zero install',
      lightImage:
        'https://cdn.21st.dev/assets/mirror/87/87b89aaf35c1938707faf4a16d8729217616d21f6b503aed9b0d035377d5a59d.jpg',
      darkImage:
        'https://cdn.21st.dev/assets/mirror/f4/f4e96f423449848f8b0f4c1f373077161140f9270e651342487e81692ae44921.png',
      mockupImage:
        'https://cdn.21st.dev/assets/mirror/6a/6a5e73d3fe4298b6a598b4f91f46ad04890c1421df7dd55ba57f60166f8bd26c.webp',
      buttons: [
        {
          text: 'Open Web Player',
          icon: <Globe className="h-4 w-4" />,
          variant: 'secondary',
          onClick: onOpenPlayer,
        },
      ],
    },
  ];

  return (
    <>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>
      <div className="relative py-4">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center space-y-2 max-w-lg">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Listen Anywhere with Clox
            </h1>
            <p className="text-xs sm:text-sm text-[#8F8F99]">
              Install the standalone desktop or mobile app for offline launch, or open the web player instantly.
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            {downloadOptions.map((card, index) => (
              <DownloadCard key={index} {...card} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
