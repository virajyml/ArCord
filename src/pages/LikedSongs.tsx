import React, { useState } from 'react';
import { Heart, Play, Pause, Shuffle, Clock3, Search, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useAudioEngine } from '@/context/AudioEngineContext';
import { TrackRow } from '@/components/TrackRow';

interface LikedSongsProps {
  onSelectArtist?: (artistName: string) => void;
  onSelectAlbum?: (albumId: string) => void;
}

export const LikedSongs: React.FC<LikedSongsProps> = ({
  onSelectArtist,
  onSelectAlbum,
}) => {
  const { user, likedSongs } = useAuth();
  const { playTrack, togglePlayPause, currentTrack, isPlaying, toggleShuffle } = useAudioEngine();
  const [filterQuery, setFilterQuery] = useState('');

  const totalDuration = likedSongs.reduce((acc, t) => acc + (t.duration || 0), 0);
  const totalMinutes = Math.floor(totalDuration / 60);

  const filteredSongs = filterQuery.trim()
    ? likedSongs.filter(
        (t) =>
          t.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
          t.artist.toLowerCase().includes(filterQuery.toLowerCase()) ||
          t.album.toLowerCase().includes(filterQuery.toLowerCase())
      )
    : likedSongs;

  const isLikedPlaying =
    isPlaying && currentTrack && likedSongs.some((t) => t.id === currentTrack.id);

  const handlePlayAll = () => {
    if (filteredSongs.length === 0) return;
    if (isLikedPlaying) {
      togglePlayPause();
    } else {
      playTrack(filteredSongs[0], filteredSongs);
    }
  };

  const handleShuffle = () => {
    if (filteredSongs.length > 0) {
      toggleShuffle();
      const randIdx = Math.floor(Math.random() * filteredSongs.length);
      playTrack(filteredSongs[randIdx], filteredSongs);
    }
  };

  return (
    <div className="min-h-full pb-16 animate-in fade-in duration-200">
      {/* 1. SPOTIFY / APPLE MUSIC GRADIENT HERO HEADER */}
      <div className="relative px-6 md:px-8 pt-10 pb-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0026B8]/55 via-[#0B1230]/80 to-[#09090B] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8">
          {/* Gradient Liked Songs Cover */}
          <div className="w-44 h-44 md:w-56 md:h-56 rounded-xl bg-gradient-to-br from-[#0033FF] via-[#1E3A8A] to-[#0A1438] flex items-center justify-center shadow-[0_18px_50px_rgba(0,0,0,0.65)] border border-white/10 shrink-0">
            <Heart className="w-20 h-20 text-[#99FFE4] fill-[#99FFE4] drop-shadow-[0_6px_24px_rgba(153,255,228,0.35)]" />
          </div>

          <div className="space-y-2.5 text-center md:text-left flex-1 min-w-0">
            <span className="text-xs font-semibold text-white/90">Playlist</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight font-['Plus_Jakarta_Sans']">
              Liked Songs
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs sm:text-sm text-white/80 pt-1">
              <span className="font-bold text-white">
                {user?.displayName || 'Guest Listener'}
              </span>
              <span className="text-white/50">•</span>
              <span className="text-white/75">
                {likedSongs.length} {likedSongs.length === 1 ? 'song' : 'songs'}
                {likedSongs.length > 0 && (
                  <>
                    {totalMinutes >= 1 ? `, ${totalMinutes} min` : `, ${totalDuration} sec`}
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ACTION BAR & TRACKLIST */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
          <div className="flex items-center gap-5">
            <button
              onClick={handlePlayAll}
              disabled={filteredSongs.length === 0}
              className="w-14 h-14 rounded-full bg-white hover:bg-zinc-200 hover:scale-105 active:scale-95 text-black flex items-center justify-center shadow-xl transition-all disabled:opacity-30 disabled:hover:scale-100"
              title={isLikedPlaying ? 'Pause' : 'Play'}
            >
              {isLikedPlaying ? (
                <Pause className="w-6 h-6 fill-black" />
              ) : (
                <Play className="w-6 h-6 fill-black ml-0.5" />
              )}
            </button>

            <button
              onClick={handleShuffle}
              disabled={filteredSongs.length === 0}
              className="p-2 text-[#8F8F99] hover:text-white transition-colors disabled:opacity-30"
              title="Shuffle play"
            >
              <Shuffle className="w-6 h-6" />
            </button>
          </div>

          {likedSongs.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8F8F99] pointer-events-none" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter liked songs..."
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#18181B] border border-transparent focus:border-[#3F3F46] text-xs text-white placeholder-[#8F8F99] focus:outline-none transition-colors"
              />
              {filterQuery && (
                <button
                  onClick={() => setFilterQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8F8F99] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tracklist Table */}
        {likedSongs.length === 0 ? (
          <div className="py-20 text-center text-[#8F8F99] space-y-2">
            <Heart className="w-10 h-10 mx-auto opacity-30" />
            <p className="text-sm font-semibold text-white">Songs you like will appear here</p>
            <p className="text-xs">Save tracks by tapping the heart icon while listening.</p>
          </div>
        ) : filteredSongs.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#8F8F99]">
            No liked songs matching "{filterQuery}"
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between px-3 pb-2 mb-2 border-b border-white/10 text-xs font-medium text-[#8F8F99] select-none">
              <div className="flex items-center gap-3.5 flex-1 min-w-0">
                <span className="w-6 text-center">#</span>
                <span>Title</span>
              </div>
              <div className="hidden md:block w-1/3 pr-4">Album</div>
              <div className="flex items-center justify-end gap-3 w-24">
                <Clock3 className="w-4 h-4 mr-7" />
              </div>
            </div>

            <div className="space-y-0.5">
              {filteredSongs.map((track, idx) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  index={idx}
                  playlistContext={filteredSongs}
                  onSelectArtist={onSelectArtist}
                  onSelectAlbum={onSelectAlbum}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
