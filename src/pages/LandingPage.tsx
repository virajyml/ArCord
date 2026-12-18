import React, { useState } from 'react';
import {
  Play,
  Download,
  ArrowRight,
  Home,
  Search,
  Library,
  Heart,
  Share,
  X,
} from 'lucide-react';
import { CardDeal, type DealCard } from '@/components/ui/card-deal';
import { DownloadShowcase } from '@/components/ui/download-options-section';
import { FooterWordmark } from '@/components/ui/prestige-footer-wordmark';
import { LegalModal, type LegalTab } from '@/components/LegalModal';
import { usePWAInstall } from '@/hooks/usePWAInstall';

interface LandingPageProps {
  onOpenPlayer: () => void;
  onOpenDownload: () => void;
}

const PREVIEW_TRACKS = [
  {
    title: 'hate that i made you love me',
    artist: 'Ariana Grande',
    art: 'https://c.saavncdn.com/741/hate-that-i-made-you-love-me-English-2026-20260529103543-500x500.jpg',
  },
  {
    title: 'BIRDS OF A FEATHER',
    artist: 'Billie Eilish',
    art: 'https://c.saavncdn.com/707/HIT-ME-HARD-AND-SOFT-English-2024-20240517063536-500x500.jpg',
  },
  {
    title: 'Espresso',
    artist: 'Sabrina Carpenter',
    art: 'https://c.saavncdn.com/111/Espresso-English-2024-20240412064803-500x500.jpg',
  },
  {
    title: 'Starboy',
    artist: 'The Weeknd, Daft Punk',
    art: 'https://c.saavncdn.com/396/The-Highlights-English-2021-20240207045714-500x500.jpg',
  },
];

const DEAL_ITEMS = [
  {
    index: '01',
    title: 'Browser & Offline',
    line: 'Listen instantly in your browser or install Clox as a lightweight web app.',
  },
  {
    index: '02',
    title: '320kbps & Gapless',
    line: 'Adaptive master bitrate streaming, next-track pre-buffering, and smart vibe autoplay.',
  },
  {
    index: '03',
    title: 'Kinetic Stage',
    line: 'Word-by-word kinetic typography, synced lyrics, and dynamic song-matched edge glow.',
  },
  {
    index: '04',
    title: 'Zero Ads. Pure Sync.',
    line: 'Instant Google or guest sync for liked songs, playlists, and listening history.',
  },
];

const DEAL_CARDS: DealCard[] = DEAL_ITEMS.map((item) => ({
  label: `${item.title}: ${item.line}`,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#101118)] text-[var(--deal-ink,#F4F4F5)] border border-white/[0.08] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <div className="flex items-start justify-between gap-4">
          <span className="text-[7.2cqw] leading-none font-bold tracking-[-0.03em]">
            {item.title}
          </span>
          <span className="text-[3.4cqw] font-mono text-[var(--deal-mute,#99FFE4)]">
            {item.index}
          </span>
        </div>
        <span className="max-w-[76%] text-[3.8cqw] leading-[1.35] text-[var(--deal-mute,#8F8F99)]">
          {item.line}
        </span>
      </div>
    </div>
  ),
}));

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenPlayer,
  onOpenDownload,
}) => {
  const [previewTab, setPreviewTab] = useState<'discover' | 'kinetic'>('discover');
  const [selectedTrackIdx, setSelectedTrackIdx] = useState<number>(1);
  const [guideMode, setGuideMode] = useState<'none' | 'desktop' | 'mobile'>('none');
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const { platform, isInstalled, promptInstall } = usePWAInstall();
  const activePreviewTrack = PREVIEW_TRACKS[selectedTrackIdx] ?? PREVIEW_TRACKS[1];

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
    <div className="relative min-h-screen overflow-x-clip bg-[#070709] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased selection:bg-[#0033FF]/35 selection:text-[#99FFE4]">
      <style>{`
        @keyframes cloxFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-10px) rotate(-4deg); }
        }
        @keyframes cloxFloatAlt {
          0%, 100% { transform: translateY(0px) rotate(6deg); }
          50% { transform: translateY(10px) rotate(4deg); }
        }
        @keyframes cloxKineticDrift {
          0% { transform: translateX(0%); }
          50% { transform: translateX(-4%); }
          100% { transform: translateX(0%); }
        }
        @keyframes cloxKineticDriftRev {
          0% { transform: translateX(-3%); }
          50% { transform: translateX(2%); }
          100% { transform: translateX(-3%); }
        }
        @keyframes cloxPulseBar {
          0%, 100% { transform: scaleY(0.32); opacity: 0.35; }
          50% { transform: scaleY(1); opacity: 0.9; }
        }
      `}</style>

      {/* Atmospheric Obsidian + Songs + Kinetic Energy + Kinetic Lyrics Hero Backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[780px] overflow-hidden select-none">
        {/* Electric Cobalt + Mint Glow */}
        <div
          className="absolute -top-44 left-1/2 -translate-x-1/2 w-[1040px] h-[540px] rounded-full opacity-60 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(0, 51, 255, 0.58) 0%, rgba(0, 51, 255, 0.18) 45%, transparent 75%)',
          }}
        />
        <div
          className="absolute top-32 left-1/2 -translate-x-[15%] w-[540px] h-[300px] rounded-full opacity-25 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(153, 255, 228, 0.38) 0%, transparent 70%)',
          }}
        />

        {/* Kinetic Lyrics Layer in the Back */}
        <div
          className="absolute inset-x-0 top-20 sm:top-24 flex flex-col gap-5 sm:gap-7 items-center overflow-hidden opacity-55 sm:opacity-100"
          style={{
            maskImage:
              'radial-gradient(ellipse 82% 72% at 50% 45%, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.95) 55%, transparent 92%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 82% 72% at 50% 45%, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.95) 55%, transparent 92%)',
          }}
        >
          <div
            className="whitespace-nowrap flex items-center gap-6 text-xl sm:text-5xl font-black tracking-tight text-white/[0.06]"
            style={{ animation: 'cloxKineticDrift 18s ease-in-out infinite' }}
          >
            <span>And if I&apos;m turnin&apos; blue</span>
            <span className="px-3 py-0.5 rounded-xl bg-[#0033FF]/25 text-white/30 border border-[#0033FF]/30">
              Birds of a feather
            </span>
            <span>we should stick together</span>
          </div>

          <div
            className="whitespace-nowrap flex items-center gap-6 text-xl sm:text-5xl font-black tracking-tight text-white/[0.05]"
            style={{ animation: 'cloxKineticDriftRev 22s ease-in-out infinite' }}
          >
            <span>Now he&apos;s thinkin&apos; &apos;bout me</span>
            <span className="px-3 py-0.5 rounded-xl bg-[#99FFE4]/10 text-[#99FFE4]/30 border border-[#99FFE4]/20">
              that&apos;s that me espresso
            </span>
            <span>every night, oh</span>
          </div>

          <div
            className="whitespace-nowrap flex items-center gap-6 text-lg sm:text-4xl font-black tracking-tight text-white/[0.05]"
            style={{ animation: 'cloxKineticDrift 20s ease-in-out infinite' }}
          >
            <span>Look what you&apos;ve done</span>
            <span className="px-3 py-0.5 rounded-xl bg-[#0033FF]/20 text-white/25 border border-[#0033FF]/25">
              Starboy
            </span>
            <span>I&apos;m a motherfuckin&apos; starboy</span>
          </div>
        </div>

        {/* Floating Song Artwork Cards on Left & Right Flanks (Mobile + Desktop) */}
        <div className="max-w-6xl mx-auto relative h-full">
          {/* Top-Left Song Card */}
          <div
            className="absolute top-20 sm:top-28 -left-3 sm:left-2 lg:left-6 w-20 sm:w-32 lg:w-40 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 bg-[#0D0F18]/75 border border-[#0033FF]/30 backdrop-blur-md opacity-30 sm:opacity-35 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            style={{ animation: 'cloxFloatSlow 7s ease-in-out infinite' }}
          >
            <img
              src={PREVIEW_TRACKS[1].art}
              alt={PREVIEW_TRACKS[1].title}
              className="w-full aspect-square rounded-lg sm:rounded-xl object-cover mb-1 sm:mb-1.5"
            />
            <div className="text-[8px] sm:text-[10px] font-bold text-white truncate">
              {PREVIEW_TRACKS[1].title}
            </div>
            <div className="text-[7px] sm:text-[9px] text-[#99FFE4]/80 truncate">
              {PREVIEW_TRACKS[1].artist}
            </div>
          </div>

          {/* Bottom-Left Song Card */}
          <div
            className="absolute top-[330px] sm:top-[350px] -left-2 sm:left-10 lg:left-16 w-20 sm:w-28 lg:w-32 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 bg-[#0D0F18]/70 border border-white/10 backdrop-blur-md opacity-25 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            style={{ animation: 'cloxFloatAlt 8.5s ease-in-out infinite' }}
          >
            <img
              src={PREVIEW_TRACKS[0].art}
              alt={PREVIEW_TRACKS[0].title}
              className="w-full aspect-square rounded-lg sm:rounded-xl object-cover mb-1 sm:mb-1.5"
            />
            <div className="text-[8px] sm:text-[10px] font-bold text-white truncate">
              {PREVIEW_TRACKS[0].title}
            </div>
            <div className="text-[7px] sm:text-[9px] text-[#8F8F99] truncate">
              {PREVIEW_TRACKS[0].artist}
            </div>
          </div>

          {/* Top-Right Song Card */}
          <div
            className="absolute top-20 sm:top-28 -right-3 sm:right-2 lg:right-6 w-20 sm:w-32 lg:w-40 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 bg-[#0D0F18]/75 border border-[#99FFE4]/25 backdrop-blur-md opacity-30 sm:opacity-35 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            style={{ animation: 'cloxFloatAlt 7.5s ease-in-out infinite' }}
          >
            <img
              src={PREVIEW_TRACKS[2].art}
              alt={PREVIEW_TRACKS[2].title}
              className="w-full aspect-square rounded-lg sm:rounded-xl object-cover mb-1 sm:mb-1.5"
            />
            <div className="text-[8px] sm:text-[10px] font-bold text-white truncate">
              {PREVIEW_TRACKS[2].title}
            </div>
            <div className="text-[7px] sm:text-[9px] text-[#99FFE4]/80 truncate">
              {PREVIEW_TRACKS[2].artist}
            </div>
          </div>

          {/* Bottom-Right Song Card */}
          <div
            className="absolute top-[330px] sm:top-[350px] -right-2 sm:right-10 lg:right-16 w-20 sm:w-28 lg:w-32 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 bg-[#0D0F18]/70 border border-[#0033FF]/25 backdrop-blur-md opacity-25 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            style={{ animation: 'cloxFloatSlow 9s ease-in-out infinite' }}
          >
            <img
              src={PREVIEW_TRACKS[3].art}
              alt={PREVIEW_TRACKS[3].title}
              className="w-full aspect-square rounded-lg sm:rounded-xl object-cover mb-1 sm:mb-1.5"
            />
            <div className="text-[8px] sm:text-[10px] font-bold text-white truncate">
              {PREVIEW_TRACKS[3].title}
            </div>
            <div className="text-[7px] sm:text-[9px] text-[#8F8F99] truncate">
              {PREVIEW_TRACKS[3].artist}
            </div>
          </div>
        </div>

        {/* Kinetic Energy Frequency Bars */}
        <div
          className="absolute top-[430px] sm:top-[485px] left-1/2 -translate-x-1/2 flex items-end justify-center gap-1.5 sm:gap-2 h-16 opacity-35"
          style={{
            maskImage: 'linear-gradient(90deg, transparent 0%, black 20%, black 80%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, black 20%, black 80%, transparent 100%)',
          }}
        >
          {[
            26, 44, 62, 34, 78, 52, 92, 48, 70, 96, 56, 84, 42, 88, 64, 94, 50,
            76, 38, 82, 54, 68, 36, 48,
          ].map((h, i) => (
            <span
              key={i}
              className="w-1 sm:w-1.5 rounded-full origin-bottom"
              style={{
                height: `${h}%`,
                background:
                  i % 3 === 0
                    ? 'linear-gradient(to top, #0033FF, #99FFE4)'
                    : 'linear-gradient(to top, #0033FF, #668CFF)',
                animation: `cloxPulseBar ${1.1 + (i % 5) * 0.22}s ease-in-out ${(i % 7) * 0.12}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Subtle Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 75% 60% at 50% 25%, black 20%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 60% at 50% 25%, black 20%, transparent 80%)',
          }}
        />
      </div>

      {/* Minimal Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#070709]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 210 62" className="h-6 w-auto" fill="none">
              <mask id="landing-clox-wave">
                <rect width="210" height="62" fill="white" />
                <path
                  d="M4 52 Q36 42 68 48 T136 45 T198 50 L210 47 L210 62 L4 62 Z"
                  fill="black"
                />
              </mask>
              <text
                x="2"
                y="48"
                fill="#F4F4F5"
                fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
                fontWeight="900"
                fontSize="50"
                letterSpacing="-2.5"
                mask="url(#landing-clox-wave)"
              >
                CLOX
              </text>
              <circle cx="15" cy="14" r="6" fill="#0033FF" />
            </svg>
          </div>

          <nav className="flex items-center">
            <div className="h-10 rounded-full bg-[#0D0F17]/90 border border-white/[0.1] backdrop-blur-xl p-1 flex items-center gap-0.5 shadow-[0_8px_28px_rgba(0,0,0,0.5)]">
              <button
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-8 rounded-full bg-white text-black text-[11px] sm:text-xs font-bold shadow-sm transition-all"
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
                onClick={onOpenDownload}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-8 rounded-full text-[11px] sm:text-xs font-semibold text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-all"
              >
                <Download className="hidden sm:inline w-3.5 h-3.5" />
                <span>Get App</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-20 pb-10 space-y-16 sm:space-y-24">
        {/* Hero Section */}
        <section className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F1220]/90 border border-[#0033FF]/35 text-[11px] uppercase tracking-[0.22em] text-[#99FFE4] font-semibold shadow-[0_0_20px_rgba(0,51,255,0.18)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#99FFE4]" />
            <span>No Ads. Just Music.</span>
          </div>

          <h1 className="text-[38px] sm:text-6xl md:text-[70px] font-black tracking-[-0.038em] leading-[1.02] text-white">
            Pure listening,{' '}
            <span className="bg-gradient-to-r from-white via-[#B8CCFF] to-[#99FFE4] bg-clip-text text-transparent">
              everywhere you play.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-[#9A9AA6] max-w-xl mx-auto leading-relaxed font-normal">
            Stream 320kbps audio with kinetic synced lyrics straight from your browser, or install Clox as a lightweight app on mobile and desktop.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenDownload}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0033FF] hover:bg-[#1947FF] text-white font-bold text-sm shadow-[0_10px_34px_rgba(0,51,255,0.45)] transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Install App</span>
            </button>

            <button
              onClick={onOpenPlayer}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111218]/90 hover:bg-[#171923] text-white font-semibold text-sm border border-white/15 hover:border-[#99FFE4]/40 transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-[#99FFE4] text-[#99FFE4]" />
              <span>Listen in Browser</span>
            </button>
          </div>
        </section>

        {/* Live Product Showcase */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Inside Clox
              </h2>
              <p className="text-xs text-[#71717A] mt-0.5">
                Interactive preview of the live player interface.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 bg-[#111115] p-1 rounded-full border border-white/10 self-start sm:self-auto">
              <button
                onClick={() => setPreviewTab('discover')}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                  previewTab === 'discover'
                    ? 'bg-white text-black'
                    : 'text-[#8F8F99] hover:text-white'
                }`}
              >
                Discover
              </button>
              <button
                onClick={() => setPreviewTab('kinetic')}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                  previewTab === 'kinetic'
                    ? 'bg-white text-black'
                    : 'text-[#8F8F99] hover:text-white'
                }`}
              >
                Kinetic Stage
              </button>
            </div>
          </div>

          {/* Product Window Frame */}
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-60"
              style={{
                background:
                  'linear-gradient(135deg, rgba(0, 51, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 45%, rgba(153, 255, 228, 0.25) 100%)',
              }}
            />
            <div className="relative rounded-2xl overflow-hidden bg-[#09090B] shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_60px_rgba(0,51,255,0.14)]">
            <div className="h-10 px-4 bg-[#0D0D12] border-b border-white/[0.07] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[11px] font-mono text-[#8F8F99]">
                clox.app
              </span>
              <button
                onClick={onOpenPlayer}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#99FFE4] hover:text-white transition-colors"
              >
                <span>Open</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {previewTab === 'discover' ? (
              <div className="flex flex-col">
                <div className="flex min-h-[380px] sm:min-h-[430px]">
                  {/* Sidebar */}
                  <div className="hidden md:flex w-48 border-r border-white/[0.06] p-4 flex-col justify-between bg-[#09090B] shrink-0">
                    <div className="space-y-5">
                      <div className="text-lg font-black tracking-tighter text-white">
                        CLOX
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0033FF] text-white font-semibold">
                          <Home className="w-3.5 h-3.5" />
                          <span>Discover</span>
                        </div>
                        <div
                          onClick={onOpenPlayer}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#8F8F99] hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>Search</span>
                        </div>
                        <div
                          onClick={onOpenPlayer}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#8F8F99] hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <Library className="w-3.5 h-3.5" />
                          <span>Your Library</span>
                        </div>
                        <div
                          onClick={onOpenPlayer}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#8F8F99] hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <Heart className="w-3.5 h-3.5 text-[#99FFE4]" />
                          <span>Liked Songs</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#71717A] border-t border-white/[0.06] pt-3">
                      320kbps • Zero Ads
                    </div>
                  </div>

                  {/* Main Viewport */}
                  <div className="flex-1 p-5 sm:p-6 space-y-6 bg-[#09090B] overflow-hidden">
                    <div
                      onClick={onOpenPlayer}
                      className="relative rounded-xl overflow-hidden border border-white/10 min-h-[140px] flex items-center justify-end p-5 sm:p-6 cursor-pointer group"
                    >
                      <img
                        src="/hero-christmas.jpg"
                        alt="Featured"
                        className="absolute inset-0 w-full h-full object-cover object-left"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/75 to-[#09090B]/95" />
                      <div className="relative z-10 w-full sm:w-7/12 space-y-2">
                        <div className="text-[11px] font-semibold text-white/75">
                          Last Christmas • Wham!
                        </div>
                        <div className="text-lg sm:text-2xl font-black text-white leading-tight">
                          Why wait for Christmas? Start it now.
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold group-hover:bg-zinc-200 transition-colors">
                          <Play className="w-3 h-3 fill-black" />
                          <span>Listen now</span>
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm sm:text-base font-bold text-white">
                          Today&apos;s Top Hits
                        </span>
                        <button
                          onClick={onOpenPlayer}
                          className="text-xs font-medium text-[#8F8F99] hover:text-white transition-colors"
                        >
                          Open full player →
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {PREVIEW_TRACKS.map((t, idx) => {
                          const isSelected = idx === selectedTrackIdx;
                          return (
                            <div
                              key={t.title}
                              onClick={() => setSelectedTrackIdx(idx)}
                              className={`group p-2.5 rounded-lg cursor-pointer transition-all border ${
                                isSelected
                                  ? 'bg-[#151824] border-[#0033FF]/55 shadow-[0_0_20px_rgba(0,51,255,0.16)]'
                                  : 'bg-[#121215] border-transparent hover:bg-[#19191E] hover:border-white/10'
                              } ${idx >= 2 ? 'hidden sm:block' : ''}`}
                            >
                              <div className="relative aspect-square rounded-md overflow-hidden bg-[#18181B] mb-2">
                                <img
                                  src={t.art}
                                  alt={t.title}
                                  onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src = '/favicon.svg';
                                  }}
                                  className="w-full h-full object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenPlayer();
                                  }}
                                  className={`absolute left-2 bottom-2 transition-opacity ${
                                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                  }`}
                                  aria-label={`Play ${t.title}`}
                                >
                                  <div className="w-8 h-8 rounded-full bg-[#0033FF] text-white flex items-center justify-center shadow-lg">
                                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                                  </div>
                                </button>
                              </div>
                              <div className="text-xs font-semibold text-white truncate">
                                {t.title}
                              </div>
                              <div className="text-[11px] text-[#8F8F99] truncate">
                                {t.artist}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-14 px-4 bg-black border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={activePreviewTrack.art}
                      alt={activePreviewTrack.title}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/favicon.svg';
                      }}
                      className="w-9 h-9 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">
                        {activePreviewTrack.title}
                      </div>
                      <div className="text-[10px] text-[#8F8F99] truncate">
                        {activePreviewTrack.artist}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={onOpenPlayer}
                    className="w-8 h-8 rounded-full bg-[#0033FF] text-white flex items-center justify-center hover:scale-105 shadow-[0_0_18px_rgba(0,51,255,0.45)] transition-transform"
                    title="Open Player"
                  >
                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                  </button>
                  <div className="hidden sm:block text-[11px] font-mono text-[#99FFE4]">
                    320k
                  </div>
                </div>
              </div>
            ) : (
              <div
                onClick={onOpenPlayer}
                className="relative min-h-[436px] bg-[#050507] flex flex-col items-center justify-center p-6 sm:p-10 cursor-pointer overflow-hidden"
                style={{
                  border: '2px solid #0033FF',
                  boxShadow: 'inset 0 0 32px rgba(0,51,255,0.45)',
                  background:
                    'radial-gradient(circle at 35% 50%, rgba(0,51,255,0.22) 0%, #050507 70%)',
                }}
              >
                <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col items-center text-center">
                    <img
                      src={activePreviewTrack.art}
                      alt={activePreviewTrack.title}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/favicon.svg';
                      }}
                      className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl object-cover shadow-2xl border border-white/15 mb-4"
                    />
                    <div className="text-lg font-black text-white">
                      {activePreviewTrack.title}
                    </div>
                    <div className="text-xs text-white/65">{activePreviewTrack.artist}</div>
                  </div>
                  <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-3">
                    <span className="text-sm font-bold text-white/30">
                      And if I&apos;m turnin&apos; blue, please don&apos;t save me
                    </span>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                      <span className="px-3 py-1 rounded-lg bg-[#0033FF] text-white text-2xl sm:text-4xl font-black shadow-[0_0_24px_rgba(0,51,255,0.5)]">
                        Birds
                      </span>
                      <span className="text-white text-2xl sm:text-4xl font-black">
                        of a feather
                      </span>
                    </div>
                    <span className="text-sm font-bold text-[#99FFE4]/70">
                      we should stick together, I know
                    </span>
                  </div>
                </div>
              </div>
            )}
            </div>
          </div>
        </section>

        {/* Downloads Section (before CardDeal) */}
        <section id="downloads" className="pt-4 space-y-6">
          <DownloadShowcase
            onOpenPlayer={onOpenPlayer}
            onInstallDesktop={handleInstallDesktop}
            onInstallMobile={handleInstallMobile}
            detectedPlatform={platform}
            isInstalled={isInstalled}
          />

          {guideMode !== 'none' && (
            <div className="max-w-xl mx-auto p-4 rounded-2xl bg-[#111116] border border-white/15 flex items-start justify-between gap-4">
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
                      ? 'In Brave, Chrome, or Edge click the Install icon in the address bar (or Menu → Save and share → Install Clox). In Safari choose File → Add to Dock.'
                      : 'In Brave, Chrome, or Edge, click the Install Clox icon on the right side of your address bar (or Menu → Cast, save, and share → Install Clox).'}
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
        </section>
      </main>

      {/* Scroll-Driven CardDeal Showcase */}
      <CardDeal cards={DEAL_CARDS} tint="#0033FF" tintInk="#ffffff" curl={100}>
        <div className="absolute inset-0 bg-[#070709]" />
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: 'calc(0.08 + var(--form) * 0.92)',
            translate: '0 calc((1 - var(--form)) * 18svh)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#dfe7ff_0%,#7d9bff_16%,#2f63ff_32%,#0033FF_46%,#061d75_64%,#050b24_82%,transparent_96%)]" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(7,7,9,0)_0%,rgba(7,7,9,0.25)_35%,rgba(7,7,9,0.75)_72%,#070709_100%)]"
          style={{ opacity: 'clamp(0, (var(--form) - 0.6) * 2.5, 1)' }}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <h2
            className="text-[clamp(2.2rem,5.5vw,4.25rem)] leading-[1.04] font-black tracking-[-0.035em] text-balance text-white"
            style={{
              opacity: 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
              translate: '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)',
              filter: 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))',
            }}
          >
            <span className="block">Four Things, Done Well.</span>
            <span className="block text-white/55">Scroll to Explore Clox.</span>
          </h2>
        </div>
      </CardDeal>

      {/* Footer */}
      <FooterWordmark
        groups={[
          {
            title: 'Product',
            links: [
              { label: 'Web Player', href: '#player', onClick: onOpenPlayer },
              { label: 'Downloads', href: '#downloads', onClick: onOpenDownload },
              { label: 'Kinetic Stage', href: '#inside-clox', badge: 'Live', onClick: onOpenPlayer },
              { label: '320kbps Audio', href: '#inside-clox', onClick: onOpenPlayer },
            ],
          },
          {
            title: 'Platforms',
            links: [
              { label: 'Windows & Mac', href: '#downloads', onClick: onOpenDownload },
              { label: 'iPhone & iPad', href: '#downloads', onClick: onOpenDownload },
              { label: 'Android App', href: '#downloads', onClick: onOpenDownload },
              { label: 'Browser Player', href: '#player', onClick: onOpenPlayer },
            ],
          },
          {
            title: 'Experience',
            links: [
              { label: 'Synced Lyrics', href: '#inside-clox', onClick: onOpenPlayer },
              { label: 'Smart Queue', href: '#player', onClick: onOpenPlayer },
              { label: 'Liked Songs', href: '#player', onClick: onOpenPlayer },
              { label: 'Playlists', href: '#player', onClick: onOpenPlayer },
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
    </div>
  );
};
