import React, { useState } from 'react';
import {
  Play,
  Download,
  ArrowRight,
  Monitor,
  Smartphone,
  Globe,
  Headphones,
  Home,
  Search,
  Library,
  Heart,
} from 'lucide-react';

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

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenPlayer,
  onOpenDownload,
}) => {
  const [previewTab, setPreviewTab] = useState<'discover' | 'kinetic'>('discover');

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased selection:bg-[#0033FF]/30 selection:text-[#99FFE4]">
      {/* Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#09090B]/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex flex-col items-start">
            <svg viewBox="0 0 210 62" className="h-7 w-auto" fill="none">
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

          <nav className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenPlayer}
              className="px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#A1A1AA] hover:text-white transition-colors"
            >
              Web Player
            </button>
            <button
              onClick={onOpenDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-bold transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get the App</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Hero */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-20 pb-20 space-y-16 sm:space-y-24">
        <section className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121216] border border-white/10 text-xs font-medium text-[#A1A1AA]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0033FF]" />
            <span>No ads. Just music.</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.05]">
            Music streaming, stripped of every distraction.
          </h1>

          <p className="text-sm sm:text-lg text-[#8F8F99] max-w-xl mx-auto leading-relaxed">
            Stream 320kbps audio and kinetic synced lyrics right in your browser, or install Clox on desktop and mobile for an instant standalone experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenDownload}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-sm transition-all active:scale-95 shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Download Now</span>
            </button>

            <button
              onClick={onOpenPlayer}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141418] hover:bg-[#1C1C22] text-white font-semibold text-sm border border-[#27272A] transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Listen in Browser</span>
            </button>
          </div>
        </section>

        {/* Live Interactive Product Showcase */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
            <div>
              <h2 className="text-sm font-semibold text-white">Live Interface Preview</h2>
              <p className="text-xs text-[#8F8F99]">
                Explore the actual Clox player before installing or launching.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 bg-[#121216] p-1 rounded-full border border-[#27272A] self-start sm:self-auto">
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

          {/* Realistic Window Frame */}
          <div className="rounded-2xl overflow-hidden border border-[#27272A] bg-[#09090B] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            {/* Window Titlebar */}
            <div className="h-10 px-4 bg-[#0D0D10] border-b border-[#1F1F24] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
              </div>
              <span className="text-[11px] font-mono text-[#71717A]">
                clox — web & desktop player
              </span>
              <button
                onClick={onOpenPlayer}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#99FFE4] hover:underline"
              >
                <span>Launch</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Preview Body */}
            {previewTab === 'discover' ? (
              <div className="flex flex-col">
                <div className="flex min-h-[380px] sm:min-h-[430px]">
                  {/* Mock Sidebar */}
                  <div className="hidden md:flex w-48 border-r border-[#1F1F24] p-4 flex-col justify-between bg-[#09090B] shrink-0">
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
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#8F8F99] hover:text-white hover:bg-white/5 cursor-pointer"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>Search</span>
                        </div>
                        <div
                          onClick={onOpenPlayer}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#8F8F99] hover:text-white hover:bg-white/5 cursor-pointer"
                        >
                          <Library className="w-3.5 h-3.5" />
                          <span>Your Library</span>
                        </div>
                        <div
                          onClick={onOpenPlayer}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#8F8F99] hover:text-white hover:bg-white/5 cursor-pointer"
                        >
                          <Heart className="w-3.5 h-3.5 text-[#99FFE4]" />
                          <span>Liked Songs</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#71717A] border-t border-[#1F1F24] pt-3">
                      320kbps • Zero Ads
                    </div>
                  </div>

                  {/* Mock Main Viewport */}
                  <div className="flex-1 p-5 sm:p-6 space-y-6 bg-[#09090B] overflow-hidden">
                    {/* Mini Hero Banner */}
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

                    {/* Shelf Preview */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm sm:text-base font-bold text-white">
                          Today&apos;s Top Hits
                        </span>
                        <button
                          onClick={onOpenPlayer}
                          className="text-xs font-semibold text-[#8F8F99] hover:text-white"
                        >
                          Open full player →
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {PREVIEW_TRACKS.map((t) => (
                          <div
                            key={t.title}
                            onClick={onOpenPlayer}
                            className="group p-2.5 rounded-lg bg-[#121214] hover:bg-[#18181C] cursor-pointer transition-colors"
                          >
                            <div className="relative aspect-square rounded-md overflow-hidden bg-[#18181B] mb-2">
                              <img
                                src={t.art}
                                alt={t.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute left-2 bottom-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-lg">
                                  <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                                </div>
                              </div>
                            </div>
                            <div className="text-xs font-semibold text-white truncate">
                              {t.title}
                            </div>
                            <div className="text-[11px] text-[#8F8F99] truncate">
                              {t.artist}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mock Bottom Player Bar */}
                <div className="h-14 px-4 bg-black border-t border-[#18181B] flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={PREVIEW_TRACKS[1].art}
                      alt={PREVIEW_TRACKS[1].title}
                      className="w-9 h-9 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">
                        {PREVIEW_TRACKS[1].title}
                      </div>
                      <div className="text-[10px] text-[#8F8F99] truncate">
                        {PREVIEW_TRACKS[1].artist}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={onOpenPlayer}
                    className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
                    title="Open Player"
                  >
                    <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                  </button>
                  <div className="hidden sm:block text-[11px] font-mono text-[#8F8F99]">
                    320k
                  </div>
                </div>
              </div>
            ) : (
              /* Kinetic Stage Preview */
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
                      src={PREVIEW_TRACKS[1].art}
                      alt={PREVIEW_TRACKS[1].title}
                      className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl object-cover shadow-2xl border border-white/15 mb-4"
                    />
                    <div className="text-lg font-black text-white">
                      {PREVIEW_TRACKS[1].title}
                    </div>
                    <div className="text-xs text-white/65">Billie Eilish</div>
                  </div>
                  <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-3">
                    <span className="text-sm font-bold text-white/30">
                      And if I&apos;m turnin&apos; blue, please don&apos;t save me
                    </span>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                      <span className="px-3 py-1 rounded-lg bg-[#0033FF] text-white text-2xl sm:text-4xl font-black">
                        Birds
                      </span>
                      <span className="text-white text-2xl sm:text-4xl font-black">
                        of a feather
                      </span>
                    </div>
                    <span className="text-sm font-bold text-white/45">
                      we should stick together, I know
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Clean 3-Column Capabilities */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#101012] border border-[#27272A] space-y-2.5">
            <Globe className="w-5 h-5 text-[#99FFE4]" />
            <h3 className="text-base font-bold text-white">Instant Browser Player</h3>
            <p className="text-xs text-[#8F8F99] leading-relaxed">
              Open Clox directly in any modern browser with 320kbps audio, smart vibe radio, and zero ads.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#101012] border border-[#27272A] space-y-2.5">
            <Monitor className="w-5 h-5 text-[#99FFE4]" />
            <h3 className="text-base font-bold text-white">Desktop &amp; Mobile Install</h3>
            <p className="text-xs text-[#8F8F99] leading-relaxed">
              Install Clox on Windows, macOS, Android, or iOS for a dedicated window and offline app shell.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#101012] border border-[#27272A] space-y-2.5">
            <Headphones className="w-5 h-5 text-[#99FFE4]" />
            <h3 className="text-base font-bold text-white">Kinetic &amp; Synced Lyrics</h3>
            <p className="text-xs text-[#8F8F99] leading-relaxed">
              Switch seamlessly between the centered stage, word-by-word kinetic typography, and scroll lyrics.
            </p>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="rounded-2xl bg-[#101012] border border-[#27272A] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Ready to listen?
            </h2>
            <p className="text-xs sm:text-sm text-[#8F8F99]">
              Choose your platform on the download page or jump straight into the web player.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenDownload}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-bold transition-all active:scale-95"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download Page</span>
            </button>
            <button
              onClick={onOpenPlayer}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#18181C] hover:bg-[#222228] text-white text-xs sm:text-sm font-semibold border border-[#27272A] transition-all active:scale-95"
            >
              <span>Open Web Player</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <span>CLOX — NO ADS JUST MUSIC</span>
          <div className="flex items-center gap-5">
            <button onClick={onOpenPlayer} className="hover:text-white transition-colors">
              Web Player
            </button>
            <button onClick={onOpenDownload} className="hover:text-white transition-colors">
              Download
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
