import React, { useState } from 'react';
import { Play, Pause, X, Plus } from 'lucide-react';
import { useAudioEngine } from '@/context/AudioEngineContext';
import { useToast } from '@/components/Toast';
import type { Track } from '@/types/music';

interface HeroCampaignCardProps {
  featuredTrack?: Track;
  onPlay: (track?: Track) => void;
}

export const HeroCampaignCard: React.FC<HeroCampaignCardProps> = ({ featuredTrack, onPlay }) => {
  const [dismissed, setDismissed] = useState(false);
  const { currentTrack, isPlaying, togglePlayPause, addToQueue } = useAudioEngine();
  const { showToast } = useToast();

  if (dismissed) return null;

  const isCurrent = Boolean(featuredTrack && currentTrack?.id === featuredTrack.id);
  const isThisPlaying = isCurrent && isPlaying;

  const handlePrimaryClick = () => {
    if (isCurrent) {
      togglePlayPause();
    } else {
      onPlay(featuredTrack);
    }
  };

  const handleQueueClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!featuredTrack) return;
    addToQueue(featuredTrack);
    showToast(`Added "${featuredTrack.title}" to queue`, 'success');
  };

  return (
    <div className="relative rounded-[22px] overflow-hidden bg-[#09090B] border border-white/[0.08] ring-1 ring-inset ring-white/[0.05] shadow-[0_24px_60px_rgba(0,0,0,0.65)] my-2 min-h-[250px] sm:min-h-[285px] flex items-center group">
      {/* Full-Bleed Crisp Cinematic Background Image */}
      <img
        src="/hero-christmas.jpg"
        alt="Holiday Atmosphere"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-left scale-[1.01]"
      />

      {/* Multi-stop Editorial Scrim: rich warm lights on left -> deep obsidian stage on right */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/65 to-black/25 md:bg-gradient-to-r md:from-black/10 md:via-[#09090B]/80 md:to-[#09090B]/98" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 22% 55%, rgba(251, 191, 36, 0.16) 0%, transparent 52%)',
        }}
      />

      {/* Dismiss Button */}
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-4 right-4 z-20 w-7 h-7 rounded-full bg-black/45 hover:bg-black/75 border border-white/10 text-white/65 hover:text-white backdrop-blur-md flex items-center justify-center transition-colors"
        title="Dismiss banner"
        aria-label="Dismiss banner"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Content Overlay */}
      <div className="relative z-10 w-full flex justify-end p-6 sm:p-8 md:p-11">
        <div className="w-full md:w-7/12 lg:w-[54%] space-y-4">
          {/* Editorial Eyebrow + Frosted Track Chip */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-200/80">
              Holiday Session
            </span>
            <span className="text-white/20">•</span>
            <div className="inline-flex items-center gap-2 pr-3 pl-1.5 py-1 rounded-full bg-black/45 backdrop-blur-xl border border-white/12 shadow-sm">
              <img
                src={featuredTrack?.artworkUrl || '/favicon.svg'}
                alt={featuredTrack?.title || 'Last Christmas'}
                className="w-5 h-5 rounded-full object-cover shrink-0 ring-1 ring-white/15"
              />
              <span className="text-[11px] font-semibold text-white truncate max-w-[140px] sm:max-w-[200px]">
                {featuredTrack?.title || 'Last Christmas'}
              </span>
              <span className="text-[11px] text-white/40">•</span>
              <span className="text-[11px] text-white/70 truncate max-w-[90px] sm:max-w-none">
                {featuredTrack?.artist || 'Wham!'}
              </span>
            </div>
          </div>

          {/* Balanced 2-Line Editorial Headline */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-[-0.025em] leading-[1.12] font-['Plus_Jakarta_Sans']">
              Why wait for Christmas?
              <br />
              <span className="font-semibold italic text-amber-100/95">Start it now.</span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300/85 max-w-md leading-relaxed">
              The songs that make the holidays sound like home. Zero ads, pure atmosphere.
            </p>
          </div>

          {/* Action Row */}
          <div className="pt-1 flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handlePrimaryClick}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs sm:text-sm hover:bg-zinc-200 active:scale-[0.98] transition-all shadow-[0_8px_24px_rgba(255,255,255,0.14)]"
            >
              {isThisPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-black" />
                  <span>Playing</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-black" />
                  <span>Listen now</span>
                </>
              )}
            </button>

            {featuredTrack && (
              <button
                onClick={handleQueueClick}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/12 text-white/90 text-xs font-semibold backdrop-blur-md active:scale-[0.98] transition-colors"
                title="Add to Up Next queue"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Queue</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
