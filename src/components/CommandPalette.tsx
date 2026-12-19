import React, { useEffect, useRef, useState } from 'react';
import { Search, Play, ListPlus, X, Disc3 } from 'lucide-react';
import { musicEngine } from '@/services/musicEngine';
import { useAudioEngine } from '@/context/AudioEngineContext';
import { useToast } from '@/components/Toast';
import type { Track } from '@/types/music';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectArtist?: (artistName: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectArtist,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { playTrack, addToQueue } = useAudioEngine();
  const { showToast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const tracks = musicEngine.isGenre(trimmed)
          ? await musicEngine.getGenreTracks(trimmed)
          : await musicEngine.searchTracks(trimmed, 1, 10);
        setResults(tracks);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const handlePlay = (track: Track) => {
    playTrack(track, results);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[#121215] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (results.length > 0) handlePlay(results[0]);
          }}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10"
        >
          <Search className="w-4 h-4 text-[#8F8F99] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick play a song, artist, or genre..."
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-[#8F8F99] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#8F8F99] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 scrollbar-none">
          {loading ? (
            <div className="py-10 flex justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
          ) : results.length > 0 ? (
            results.slice(0, 8).map((track, idx) => (
              <div
                key={`${track.id}_${idx}`}
                onClick={() => handlePlay(track)}
                className="group flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/10 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1 pr-3">
                  <img
                    src={track.artworkUrl || '/favicon.svg'}
                    alt={track.title}
                    className="w-10 h-10 rounded-md object-cover shrink-0 bg-[#18181B]"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {track.title}
                    </div>
                    <div
                      onClick={(e) => {
                        if (onSelectArtist && track.artist) {
                          e.stopPropagation();
                          onClose();
                          onSelectArtist(track.artist.split(',')[0].trim());
                        }
                      }}
                      className="text-xs text-[#8F8F99] hover:text-white hover:underline truncate"
                    >
                      {track.artist}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToQueue(track);
                      showToast(`Added "${track.title}" to queue`, 'success');
                    }}
                    className="p-2 rounded-full text-[#8F8F99] hover:text-white hover:bg-white/10"
                    title="Add to Queue"
                  >
                    <ListPlus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlay(track);
                    }}
                    className="p-2 rounded-full bg-white text-black hover:scale-105 transition-transform"
                    title="Play Now"
                  >
                    <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                  </button>
                </div>
              </div>
            ))
          ) : query.trim() ? (
            <div className="py-10 text-center text-xs text-[#8F8F99]">
              No matching tracks found
            </div>
          ) : (
            <div className="py-8 px-4 text-center text-xs text-[#8F8F99] flex flex-col items-center gap-2">
              <Disc3 className="w-6 h-6 opacity-40" />
              <span>Type to search & press Enter to play immediately</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
