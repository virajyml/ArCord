import React, { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, X, Play, Music, Disc3, Clock } from 'lucide-react';
import { musicEngine } from '@/services/musicEngine';
import { TrackRow } from '@/components/TrackRow';
import { useAudioEngine } from '@/context/AudioEngineContext';
import { storage } from '@/utils/storage';
import type { Track } from '@/types/music';

interface SearchProps {
  initialQuery?: string;
  onSelectArtist?: (artistName: string) => void;
  onSelectAlbum?: (albumId: string) => void;
}

interface BrowseCategory {
  id: string;
  name: string;
  query: string;
  color: string;
  artwork: string;
}

const BROWSE_CATEGORIES: BrowseCategory[] = [
  { id: 'pop', name: 'Pop Essentials', query: 'pop', color: '#2563EB', artwork: 'https://c.saavncdn.com/artists/Ariana_Grande_007_20260616180049_500x500.jpg' },
  { id: 'hip-hop', name: 'Hip-Hop & Rap', query: 'hip-hop', color: '#B45309', artwork: 'https://c.saavncdn.com/artists/Kendrick_Lamar_500x500.jpg' },
  { id: 'rb-soul', name: 'Late Night R&B', query: 'The Weeknd', color: '#4338CA', artwork: 'https://c.saavncdn.com/artists/The_Weeknd_002_20241003071400_500x500.jpg' },
  { id: 'indie', name: 'Indie & Bedroom Pop', query: 'indie', color: '#047857', artwork: 'https://c.saavncdn.com/artists/Billie_Eilish_20190211151539_500x500.jpg' },
  { id: 'rock', name: 'Rock & Alt', query: 'rock', color: '#991B1B', artwork: 'https://c.saavncdn.com/artists/Post_Malone_004_20190911070147_500x500.jpg' },
  { id: 'electronic', name: 'Electronic & Dance', query: 'electronic', color: '#0F766E', artwork: 'https://c.saavncdn.com/artists/Travis_Scott_20190823072138_500x500.jpg' },
  { id: 'alternative', name: 'Alternative', query: 'alternative', color: '#1E40AF', artwork: 'https://c.saavncdn.com/artists/Drake_006_20260520062317_500x500.jpg' },
  { id: 'jazz', name: 'Jazz & Soul', query: 'jazz', color: '#86198F', artwork: 'https://c.saavncdn.com/artists/Eminem_003_20240403152835_500x500.jpg' },
  { id: 'ambient', name: 'Ambient & Dream', query: 'ambient', color: '#0369A1', artwork: 'https://c.saavncdn.com/artists/Billie_Eilish_20190211151539_500x500.jpg' },
  { id: 'folk', name: 'Acoustic & Folk', query: 'folk', color: '#6D28D9', artwork: 'https://c.saavncdn.com/artists/Post_Malone_004_20190911070147_500x500.jpg' },
  { id: 'metal', name: 'Metal & Heavy', query: 'metal', color: '#27272A', artwork: 'https://c.saavncdn.com/artists/Travis_Scott_20190823072138_500x500.jpg' },
  { id: 'dance', name: 'Club & Dance', query: 'dance', color: '#C2410C', artwork: 'https://c.saavncdn.com/artists/Ariana_Grande_007_20260616180049_500x500.jpg' },
  { id: 'punk', name: 'Punk & Pop-Punk', query: 'punk', color: '#BE123C', artwork: 'https://c.saavncdn.com/artists/Eminem_003_20240403152835_500x500.jpg' },
  { id: 'hard-rock', name: 'Hard Rock', query: 'hard rock', color: '#3F3F46', artwork: 'https://c.saavncdn.com/artists/Kendrick_Lamar_500x500.jpg' },
  { id: 'singer', name: 'Singer-Songwriter', query: 'singer & songwriter', color: '#0E7490', artwork: 'https://c.saavncdn.com/artists/The_Weeknd_002_20241003071400_500x500.jpg' },
  { id: 'holiday', name: 'Holiday Classics', query: 'Last Christmas Wham', color: '#14532D', artwork: '/hero-christmas.jpg' },
];

const POPULAR_ARTISTS = [
  { name: 'The Weeknd', image: 'https://c.saavncdn.com/artists/The_Weeknd_002_20241003071400_500x500.jpg' },
  { name: 'Ariana Grande', image: 'https://c.saavncdn.com/artists/Ariana_Grande_007_20260616180049_500x500.jpg' },
  { name: 'Drake', image: 'https://c.saavncdn.com/artists/Drake_006_20260520062317_500x500.jpg' },
  { name: 'Kendrick Lamar', image: 'https://c.saavncdn.com/artists/Kendrick_Lamar_500x500.jpg' },
  { name: 'Billie Eilish', image: 'https://c.saavncdn.com/artists/Billie_Eilish_20190211151539_500x500.jpg' },
  { name: 'Travis Scott', image: 'https://c.saavncdn.com/artists/Travis_Scott_20190823072138_500x500.jpg' },
  { name: 'Post Malone', image: 'https://c.saavncdn.com/artists/Post_Malone_004_20190911070147_500x500.jpg' },
  { name: 'Eminem', image: 'https://c.saavncdn.com/artists/Eminem_003_20240403152835_500x500.jpg' },
];

export const Search: React.FC<SearchProps> = ({ initialQuery = '', onSelectArtist, onSelectAlbum }) => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Track[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'songs' | 'albums' | 'artists'>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    storage.get<string[]>('recent_searches', [])
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const { playTrack } = useAudioEngine();

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
    inputRef.current?.focus();
  }, [initialQuery]);

  // Save to recent searches (only on deliberate commit, not partial keystrokes)
  const recordSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed || trimmed.length < 2) return;
    setRecentSearches((prev) => {
      const lower = trimmed.toLowerCase();
      const filtered = prev.filter(
        (s) => s.toLowerCase() !== lower && !lower.startsWith(s.toLowerCase())
      );
      const updated = [trimmed, ...filtered].slice(0, 6);
      storage.set('recent_searches', updated);
      return updated;
    });
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((s) => s !== term);
      storage.set('recent_searches', updated);
      return updated;
    });
  };

  const clearRecentSearches = () => {
    storage.set('recent_searches', []);
    setRecentSearches([]);
  };

  // Debounced search (250ms)
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setSuggestions([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        let tracks: Track[] = [];
        if (musicEngine.isGenre(trimmed)) {
          tracks = await musicEngine.getGenreTracks(trimmed);
        } else {
          tracks = await musicEngine.searchTracks(trimmed, 1, 25);
          // If compilation duplicates collapsed results to just a few tracks, enrich with more songs by the top artist
          if (tracks.length > 0 && tracks.length < 6) {
            const primaryArtist = tracks[0].artist.split(',')[0].trim();
            if (primaryArtist && primaryArtist.toLowerCase() !== 'unknown artist') {
              const artistTracks = await musicEngine.searchTracks(primaryArtist, 1, 12);
              const seen = new Set(
                tracks.map((t) => `${t.title.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').trim()}::${t.artist.split(',')[0].trim().toLowerCase()}`)
              );
              for (const at of artistTracks) {
                const key = `${at.title.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').trim()}::${at.artist.split(',')[0].trim().toLowerCase()}`;
                if (!seen.has(key)) {
                  seen.add(key);
                  tracks.push(at);
                }
              }
            }
          }
        }
        setResults(tracks);
        setSuggestions([]);
      } catch (e) {
        console.warn('Search error:', e);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const topResult = results[0];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Search Input Bar (Sleek Spotify/Apple Pill) */}
      <div className="relative max-w-xl">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8F8F99] pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && query.trim()) {
              recordSearch(query);
            }
          }}
          placeholder="What do you want to listen to?"
          className="w-full pl-11 pr-14 py-3 rounded-full bg-[#18181C] border border-white/10 text-white placeholder-[#8F8F99] focus:outline-none focus:bg-[#202026] focus:border-white/25 text-sm shadow-sm transition-all"
        />
        {query ? (
          <button
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-[#8F8F99] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <span className="hidden sm:inline absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-[#8F8F99] bg-white/5 border border-white/10 rounded-full px-2 py-0.5 font-mono">
            Ctrl K
          </span>
        )}
      </div>

      {/* Filter Category Pills (When query is active) */}
      {query.trim() && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {(['all', 'songs', 'albums', 'artists'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
                filter === cat
                  ? 'bg-white text-black'
                  : 'bg-[#18181C] text-[#F4F4F5] hover:bg-[#222228]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* SEARCH RESULTS VIEW */}
      {loading ? (
        <div className="py-24 text-center space-y-3">
          <div className="w-7 h-7 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : results.length > 0 ? (
        <div className="space-y-8">
          {/* Spotify-style Top Result + Songs Grid */}
          {topResult && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Top Result */}
              <div className="lg:col-span-5 flex flex-col">
                <h2 className="text-xl font-bold tracking-tight text-white mb-3 font-['Plus_Jakarta_Sans']">
                  Top result
                </h2>
                <div
                  onClick={() => playTrack(topResult, musicEngine.isGenre(query) ? results : undefined)}
                  className="group relative flex-1 p-5 rounded-xl bg-[#16161A] hover:bg-[#1F1F25] cursor-pointer transition-colors flex flex-col justify-between min-h-[210px]"
                >
                  <div>
                    <div className="w-24 h-24 rounded-lg overflow-hidden shadow-lg bg-[#101010] mb-4">
                      <img
                        src={topResult.artworkUrl || '/favicon.svg'}
                        alt={topResult.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white truncate tracking-tight font-['Plus_Jakarta_Sans']">
                      {topResult.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5 text-sm">
                      <span className="text-[#8F8F99]">Song</span>
                      <span className="text-[#8F8F99]">•</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectArtist) {
                            onSelectArtist(topResult.artist.split(',')[0].trim());
                          }
                        }}
                        className="text-white font-semibold hover:underline truncate"
                      >
                        {topResult.artist}
                      </button>
                    </div>
                  </div>

                  {/* Floating Play Button on Hover */}
                  <div className="absolute right-5 bottom-5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform">
                      <Play className="w-5 h-5 fill-black ml-0.5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Songs */}
              <div className="lg:col-span-7 flex flex-col">
                <h2 className="text-xl font-bold tracking-tight text-white mb-3 font-['Plus_Jakarta_Sans']">
                  Songs
                </h2>
                <div className="space-y-1">
                  {results.slice(0, 5).map((track, idx) => (
                    <TrackRow
                      key={track.id}
                      track={track}
                      index={idx}
                      playlistContext={musicEngine.isGenre(query) ? results : undefined}
                      onSelectArtist={onSelectArtist}
                      onSelectAlbum={onSelectAlbum}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Remaining Track Rows */}
          {results.length > 5 && (
            <div className="pt-4 space-y-2">
              <h2 className="text-lg font-bold tracking-tight text-white px-2 font-['Plus_Jakarta_Sans']">
                More results
              </h2>
              <div className="space-y-1">
                {results.slice(5).map((track, idx) => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    index={idx + 5}
                    playlistContext={musicEngine.isGenre(query) ? results : undefined}
                    onSelectArtist={onSelectArtist}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : query.trim() ? (
        <div className="py-24 text-center text-[#8F8F99] space-y-2">
          <Music className="w-10 h-10 mx-auto opacity-30" />
          <p className="text-base font-semibold text-[#F4F4F5]">No matching records found</p>
          <p className="text-xs">Try searching by artist name, track title, or album.</p>
        </div>
      ) : (
        /* INITIAL EXPLORATION STATE (When search input is empty) */
        <div className="space-y-10 animate-in fade-in duration-300">
          {/* Recent Searches (Clean removable chips, only saved on deliberate search) */}
          {recentSearches.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold tracking-tight text-[#F4F4F5] font-['Plus_Jakarta_Sans']">
                  Recent searches
                </h2>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs font-semibold text-[#8F8F99] hover:text-[#F4F4F5] transition-colors"
                >
                  Clear all
                </button>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {recentSearches.map((term) => (
                  <div
                    key={term}
                    className="group flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-lg bg-[#16161A] hover:bg-[#1E1E24] text-xs font-medium text-[#F4F4F5] transition-colors"
                  >
                    <button
                      onClick={() => setQuery(term)}
                      className="flex items-center gap-2 text-left"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#8F8F99]" />
                      <span>{term}</span>
                    </button>
                    <button
                      onClick={() => removeRecentSearch(term)}
                      className="p-0.5 rounded text-[#8F8F99] hover:text-white transition-colors"
                      title="Remove"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Popular Artists (Clean borderless Spotify-style Artist Cards with hover Play) */}
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
              Popular artists
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
              {POPULAR_ARTISTS.map((artist) => (
                <div
                  key={artist.name}
                  onClick={() => {
                    recordSearch(artist.name);
                    if (onSelectArtist) {
                      onSelectArtist(artist.name);
                    } else {
                      setQuery(artist.name);
                    }
                  }}
                  className="group w-36 sm:w-40 shrink-0 snap-start p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors flex flex-col items-start text-left"
                >
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-[#18181B] shadow-[0_8px_24px_rgba(0,0,0,0.5)] mb-3 self-center">
                    <img
                      src={artist.image}
                      alt={artist.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute right-1.5 bottom-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-xl">
                        <Play className="w-4 h-4 fill-black ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-white truncate w-full group-hover:underline">
                    {artist.name}
                  </div>
                  <div className="text-xs text-[#8F8F99] mt-0.5">Artist</div>
                </div>
              ))}
            </div>
          </div>

          {/* Browse All (Spotify-style tilted cover art cards) */}
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
              Browse All
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
              {BROWSE_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => setQuery(cat.query)}
                  style={{ backgroundColor: cat.color }}
                  className="group relative h-28 sm:h-32 rounded-xl overflow-hidden p-4 cursor-pointer shadow-md transition-all duration-200 hover:brightness-110 active:scale-[0.98] flex items-start justify-start"
                >
                  {/* Subtle top-left depth gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/15 via-transparent to-black/35 pointer-events-none" />

                  {/* Category Title */}
                  <span className="relative z-10 text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight max-w-[75%] drop-shadow-sm">
                    {cat.name}
                  </span>

                  {/* Tilted Album Artwork in bottom-right corner (Spotify Browse All style) */}
                  <img
                    src={cat.artwork}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute -right-3 -bottom-2 w-20 h-20 sm:w-22 sm:h-22 rounded-lg object-cover rotate-[25deg] shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:rotate-[20deg] pointer-events-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
