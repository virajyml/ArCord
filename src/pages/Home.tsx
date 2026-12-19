import React, { useEffect, useState } from 'react';
import { ChevronRight, Play, ShieldCheck, FileText, X } from 'lucide-react';
import { Shelf } from '@/components/Shelf';
import { GenreSection } from '@/components/GenreSection';
import { HeroCampaignCard } from '@/components/HeroCampaignCard';
import { musicEngine } from '@/services/musicEngine';
import { dbService } from '@/services/dbService';
import { useAuth } from '@/context/AuthContext';
import { useAudioEngine } from '@/context/AudioEngineContext';
import type { Shelf as ShelfType, HistoryEntry, Track } from '@/types/music';

interface HomeProps {
  onSelectArtist?: (artistName: string) => void;
  onSelectGenre?: (genreName: string) => void;
  onShowAll?: (shelf: ShelfType) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectArtist, onSelectGenre, onShowAll }) => {
  const [shelves, setShelves] = useState<ShelfType[]>([]);
  const [heroTrack, setHeroTrack] = useState<Track | undefined>(undefined);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [legalModal, setLegalModal] = useState<'terms' | 'copyright' | null>(null);
  const { user } = useAuth();
  const { playTrack, currentTrack, isPlaying } = useAudioEngine();

  useEffect(() => {
    let isCancelled = false;
    musicEngine
      .getDiscoverShelves()
      .then((data) => {
        if (!isCancelled) {
          setShelves(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('Discover load failed:', err);
        if (!isCancelled) setLoading(false);
      });

    musicEngine
      .searchTracks('Last Christmas Wham', 1, 2)
      .then((res) => {
        if (!isCancelled && res.length > 0) {
          setHeroTrack(res[0]);
        }
      })
      .catch(() => {});

    const unsubHistory = dbService.subscribeHistory(user?.uid || 'local_guest', (entries) => {
      if (!isCancelled) setHistory(entries);
    });

    const handleVibeUpdate = (e: Event) => {
      const artistName = (e as CustomEvent<string>).detail;
      if (!artistName) return;
      musicEngine.getVibeShelf(artistName).then((updatedVibeShelf) => {
        if (!isCancelled) {
          setShelves((prev) =>
            prev.map((s) => (s.id === 'vibe-match' ? updatedVibeShelf : s))
          );
        }
      });
    };
    window.addEventListener('arcord:vibe-updated', handleVibeUpdate);

    return () => {
      isCancelled = true;
      unsubHistory();
      window.removeEventListener('arcord:vibe-updated', handleVibeUpdate);
    };
  }, [user?.uid]);

  const featuredTrack = heroTrack || (shelves[0]?.items?.[0] as Track | undefined);
  const topHitsShelf = shelves.find((s) => s.id === 'trending-now');
  const englishGoatsShelf = shelves.find((s) => s.id === 'english-goats');
  const vibeShelf = shelves.find((s) => s.id === 'vibe-match');
  const allTimeShelf = shelves.find((s) => s.id === 'all-time-favorites');

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-7 md:space-y-10 animate-in fade-in duration-200">
      {/* Editorial Split Hero Banner (Matching User Reference Image) */}
      <HeroCampaignCard
        featuredTrack={featuredTrack}
        onPlay={(track) => {
          const toPlay = track || featuredTrack;
          if (toPlay) {
            playTrack(toPlay, [toPlay, ...((shelves[0]?.items as Track[]) || [])]);
          }
        }}
      />

      {/* Shimmer Skeleton Loaders */}
      {loading && (
        <div className="space-y-8">
          {[1, 2].map((s) => (
            <div key={s} className="space-y-4">
              <div className="h-6 w-48 bg-[#171717] rounded-lg animate-shimmer" />
              <div className="flex gap-4 overflow-hidden">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-44 h-56 bg-[#171717] rounded-xl animate-shimmer shrink-0" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 1. Today's Top Hits Shelf */}
      {!loading && topHitsShelf && (
        <Shelf
          shelf={topHitsShelf}
          onSelectArtist={onSelectArtist}
          onShowAll={onShowAll}
        />
      )}

      {/* 2. English GOATs / Hall of Fame Shelf */}
      {!loading && englishGoatsShelf && (
        <Shelf
          shelf={englishGoatsShelf}
          onSelectArtist={onSelectArtist}
          onShowAll={onShowAll}
        />
      )}

      {/* 3. Genres Section (16 colored genre cards matching user reference) */}
      {!loading && (
        <GenreSection
          onSelectGenre={(genreName) => {
            if (onSelectGenre) onSelectGenre(genreName);
          }}
        />
      )}

      {/* 4. Dynamic Vibe Match Shelf */}
      {!loading && vibeShelf && (
        <Shelf
          shelf={vibeShelf}
          onSelectArtist={onSelectArtist}
          onShowAll={onShowAll}
        />
      )}

      {/* 5. All-Time Favorites Shelf */}
      {!loading && allTimeShelf && (
        <Shelf
          shelf={allTimeShelf}
          onSelectArtist={onSelectArtist}
          onShowAll={onShowAll}
        />
      )}

      {/* Jump Back In (History Shelf in clean Freefy / Spotify card style) */}
      {!loading && history.length > 0 && (
        <section className="my-8">
          <div className="flex items-center gap-1.5 mb-3 px-1 cursor-pointer group">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-[#F4F4F5] group-hover:underline font-['Plus_Jakarta_Sans']">
              Jump Back In
            </h2>
            <ChevronRight className="w-5 h-5 text-[#8F8F99] group-hover:text-[#F4F4F5]" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none">
            {history.slice(0, 10).map((entry) => {
              const isCurrent = currentTrack?.id === entry.track.id;
              return (
                <div
                  key={entry.id}
                  onClick={() => playTrack(entry.track)}
                  className="group w-44 md:w-48 shrink-0 p-3 rounded-lg bg-[#121214] hover:bg-[#18181C] border border-transparent hover:border-[#27272A]/50 cursor-pointer transition-all duration-200"
                >
                  <div className="relative aspect-square w-full rounded-md overflow-hidden bg-[#101010] shadow-md">
                    <img
                      src={entry.track.artworkUrl || '/favicon.svg'}
                      alt={entry.track.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={`absolute left-3 bottom-3 transition-all duration-200 transform ${
                        isCurrent && isPlaying
                          ? 'opacity-100 translate-y-0 scale-100'
                          : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform">
                        <Play className="w-4 h-4 fill-black ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <div
                      className={`text-sm font-semibold truncate ${
                        isCurrent ? 'text-[#99FFE4]' : 'text-[#F4F4F5]'
                      }`}
                    >
                      {entry.track.title}
                    </div>
                    <div
                      onClick={(e) => {
                        if (onSelectArtist && entry.track.artist) {
                          e.stopPropagation();
                          onSelectArtist(entry.track.artist.split(',')[0].trim());
                        }
                      }}
                      className="text-xs text-[#8F8F99] hover:underline hover:text-[#F4F4F5] truncate mt-1"
                    >
                      {entry.track.artist}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Minimal Editorial Footer: Shaded, compact, Apple-style */}
      <footer className="mt-8 pt-4 pb-2 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#6E6E77]">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[#8E8E98] tracking-tight">ArCord</span>
          <span className="text-white/15">•</span>
          <span className="text-[#5A5A64]">No Ads Just Music</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setLegalModal('terms')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.05] text-[#787882] hover:text-[#D4D4D8] transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 opacity-75" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M8 13h8" />
              <path d="M8 17h5" />
            </svg>
            <span>Terms</span>
          </button>

          <button
            onClick={() => setLegalModal('copyright')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.05] text-[#787882] hover:text-[#D4D4D8] transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 opacity-75" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span>Copyright &amp; DMCA</span>
          </button>

          <a
            href="https://www.instagram.com/viraj.yml/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.05] text-[#787882] hover:text-[#D4D4D8] transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 opacity-75" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
            </svg>
            <span>viraj.yml</span>
          </a>
        </div>
      </footer>

      {/* Terms & Copyright Modal */}
      {legalModal && (
        <div
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#101010] border border-[#27272A] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#27272A]">
              <div className="flex items-center gap-2">
                {legalModal === 'copyright' ? (
                  <ShieldCheck className="w-4 h-4 text-[#99FFE4]" />
                ) : (
                  <FileText className="w-4 h-4 text-[#0033FF]" />
                )}
                <h3 className="text-sm font-bold text-[#F4F4F5]">
                  {legalModal === 'copyright' ? 'Copyright & DMCA Notice' : 'Terms & Conditions'}
                </h3>
              </div>
              <button
                onClick={() => setLegalModal(null)}
                className="p-1 rounded-lg text-[#8F8F99] hover:text-[#F4F4F5] hover:bg-[#171717] transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs leading-relaxed text-[#A1A1AA] max-h-[65vh] overflow-y-auto">
              {legalModal === 'copyright' ? (
                <>
                  <p className="text-[#F4F4F5] font-semibold">
                    Zero Hosting &amp; Third-Party Metadata Disclaimer
                  </p>
                  <p>
                    ArCord does not host, store, upload, or distribute any audio files, album artwork, or lyrics on its own servers. All audio streams, metadata, and artwork are retrieved dynamically in real time from publicly accessible third-party APIs and CDNs.
                  </p>
                  <p>
                    All trademarks, song titles, artist names, album covers, and audio recordings remain the exclusive property of their respective copyright holders, record labels, and licensors.
                  </p>
                  <p>
                    ArCord is a non-commercial, ad-free personal web player interface built for educational and demonstration purposes. No monetization, subscriptions, or advertisements are served on this platform.
                  </p>
                  <p>
                    If you are a copyright owner or authorized agent and believe any linked content infringes your rights, please contact the respective upstream media provider or reach out via Instagram (@viraj.yml) for immediate reference removal.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[#F4F4F5] font-semibold">
                    1. Acceptance of Terms
                  </p>
                  <p>
                    By accessing and using ArCord, you agree to use this web player strictly for personal, non-commercial listening.
                  </p>
                  <p className="text-[#F4F4F5] font-semibold">
                    2. Service Availability &amp; External Streams
                  </p>
                  <p>
                    Track availability, stream bitrates, and synced lyrics depend on third-party public endpoints and are provided &ldquo;as is&rdquo; without warranties of uninterrupted availability.
                  </p>
                  <p className="text-[#F4F4F5] font-semibold">
                    3. User Data &amp; Privacy
                  </p>
                  <p>
                    Your liked songs, custom playlists, and listening history are stored locally in your browser or synced to your own authenticated session. ArCord does not sell or share personal listening data.
                  </p>
                </>
              )}
            </div>

            <div className="px-5 py-3 border-t border-[#27272A] flex items-center justify-between bg-[#09090B]">
              <a
                href="https://www.instagram.com/viraj.yml/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#8F8F99] hover:text-[#99FFE4] transition-colors"
              >
                Contact: @viraj.yml
              </a>
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-1.5 rounded-lg bg-[#0033FF] hover:bg-[#1A4BFF] text-white text-xs font-semibold transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
