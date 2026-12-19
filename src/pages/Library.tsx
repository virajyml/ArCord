import React, { useEffect, useState } from 'react';
import {
  Grid,
  List,
  Heart,
  Plus,
  ListMusic,
  Play,
  X,
  Clock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useAudioEngine } from '@/context/AudioEngineContext';
import { dbService } from '@/services/dbService';
import { useToast } from '@/components/Toast';
import { formatDuration } from '@/utils/formatters';
import type { HistoryEntry } from '@/types/music';

interface LibraryProps {
  onSelectPlaylist: (playlistId: string) => void;
  onSelectLiked: () => void;
}

export const Library: React.FC<LibraryProps> = ({
  onSelectPlaylist,
  onSelectLiked,
}) => {
  const { user, playlists, likedSongs, createPlaylist } = useAuth();
  const { showToast } = useToast();
  const { playTrack, currentTrack, isPlaying } = useAudioEngine();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | 'playlists' | 'liked'>('all');
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const unsub = dbService.subscribeHistory(user?.uid || 'local_guest', (entries) => {
      setHistory(entries);
    });
    return () => unsub();
  }, [user?.uid]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const pl = await createPlaylist(trimmed);
    setNewName('');
    setIsCreating(false);
    showToast(`Created "${pl.name}"`, 'success');
    onSelectPlaylist(pl.id);
  };

  const handlePlayLiked = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedSongs.length > 0) {
      playTrack(likedSongs[0], likedSongs);
    } else {
      onSelectLiked();
    }
  };

  const likedCovers = Array.from(
    new Set(likedSongs.map((s) => s.artworkUrl).filter(Boolean))
  ).slice(0, 4) as string[];

  return (
    <div className="p-5 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight font-['Plus_Jakarta_Sans']">
            Your Library
          </h1>
          <p className="text-xs text-[#8F8F99] mt-1">
            {likedSongs.length} {likedSongs.length === 1 ? 'liked song' : 'liked songs'} • {playlists.length}{' '}
            {playlists.length === 1 ? 'playlist' : 'playlists'}
          </p>
        </div>

        {/* View Toggle & New Playlist */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center bg-[#141418] p-1 rounded-full border border-white/10">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-full transition-colors ${
                viewMode === 'grid' ? 'bg-white text-black' : 'text-[#8F8F99] hover:text-white'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-full transition-colors ${
                viewMode === 'list' ? 'bg-white text-black' : 'text-[#8F8F99] hover:text-white'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>New Playlist</span>
          </button>
        </div>
      </div>

      {/* Inline Create Playlist Input */}
      {isCreating && (
        <form
          onSubmit={handleCreateSubmit}
          className="flex items-center gap-3 p-4 rounded-2xl bg-[#16161A] border border-white/10 max-w-md animate-in fade-in duration-150"
        >
          <input
            type="text"
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="My Playlist #1"
            className="flex-1 bg-transparent text-sm text-white placeholder-[#8F8F99] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!newName.trim()}
            className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold disabled:opacity-40"
          >
            Create
          </button>
          <button
            type="button"
            onClick={() => {
              setIsCreating(false);
              setNewName('');
            }}
            className="p-1 text-[#8F8F99] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </form>
      )}

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {(['all', 'playlists', 'liked'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
              filter === cat
                ? 'bg-white text-black'
                : 'bg-[#18181C] text-[#F4F4F5] hover:bg-[#222228]'
            }`}
          >
            {cat === 'all' ? 'All' : cat === 'playlists' ? 'Playlists' : 'Liked Songs'}
          </button>
        ))}
      </div>

      {/* TOP 2-COLUMN BENTO: LIKED SONGS HERO + RECENTLY PLAYED */}
      {(filter === 'all' || filter === 'liked') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Rich Compact Liked Songs Card (Spotify 2-col style) */}
          <div
            onClick={onSelectLiked}
            className={`${
              history.length > 0 && filter === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'
            } relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0033FF] via-[#122063] to-[#090D1F] border border-white/10 p-6 cursor-pointer shadow-xl group flex flex-col justify-between min-h-[220px]`}
          >
            {/* Top Row: Heart badge + Floating Liked Covers */}
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/15 shadow-md">
                <Heart className="w-5 h-5 text-[#99FFE4] fill-[#99FFE4]" />
              </div>

              {likedCovers.length > 0 && (
                <div className="flex items-center -space-x-2.5">
                  {likedCovers.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-10 h-10 rounded-lg object-cover border-2 border-[#0E1844] shadow-lg"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Middle Snippet */}
            <div className="my-4 space-y-1">
              {likedSongs.length > 0 ? (
                <p className="text-xs sm:text-sm text-white/85 line-clamp-2 leading-relaxed">
                  {likedSongs.slice(0, 4).map((s, idx) => (
                    <span key={s.id}>
                      <span className="font-semibold text-white">{s.title}</span>{' '}
                      <span className="text-white/60">{s.artist}</span>
                      {idx < Math.min(likedSongs.length, 4) - 1 && (
                        <span className="mx-1.5 text-white/40">•</span>
                      )}
                    </span>
                  ))}
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-white/65">
                  Save tracks with the heart icon and they will live here.
                </p>
              )}
            </div>

            {/* Bottom Title + Play Button */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-['Plus_Jakarta_Sans']">
                  Liked Songs
                </h2>
                <p className="text-xs text-white/75 mt-0.5">
                  {likedSongs.length} {likedSongs.length === 1 ? 'liked song' : 'liked songs'}
                </p>
              </div>

              <button
                onClick={handlePlayLiked}
                className="w-12 h-12 rounded-full bg-white text-black shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0"
                title="Play Liked Songs"
              >
                <Play className="w-5 h-5 fill-black ml-0.5" />
              </button>
            </div>
          </div>

          {/* Right: Recently Played Quick-Access Panel */}
          {history.length > 0 && filter === 'all' && (
            <div className="lg:col-span-7 rounded-2xl bg-[#111114] border border-white/5 p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#8F8F99]" />
                  <h3 className="text-sm font-bold text-white tracking-tight font-['Plus_Jakarta_Sans']">
                    Recently Played
                  </h3>
                </div>
                <span className="text-[11px] text-[#8F8F99]">
                  Last {Math.min(history.length, 4)} tracks
                </span>
              </div>

              <div className="space-y-1.5">
                {history.slice(0, 4).map((entry) => {
                  const isCurrent = currentTrack?.id === entry.track.id;
                  return (
                    <div
                      key={entry.id}
                      onClick={() => playTrack(entry.track, history.map((h) => h.track))}
                      className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors ${
                        isCurrent ? 'bg-white/10' : 'hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1 pr-3">
                        <div className="relative w-10 h-10 rounded-md overflow-hidden bg-[#18181B] shrink-0">
                          <img
                            src={entry.track.artworkUrl || '/favicon.svg'}
                            alt={entry.track.title}
                            className="w-full h-full object-cover"
                          />
                          {isCurrent && isPlaying && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                              <div className="flex items-end gap-[2px] h-3">
                                <span className="w-[2px] bg-[#99FFE4] rounded-full animate-eq-1" />
                                <span className="w-[2px] bg-[#99FFE4] rounded-full animate-eq-2" />
                                <span className="w-[2px] bg-[#99FFE4] rounded-full animate-eq-3" />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-semibold truncate ${
                              isCurrent ? 'text-[#99FFE4]' : 'text-white'
                            }`}
                          >
                            {entry.track.title}
                          </div>
                          <div className="text-xs text-[#8F8F99] truncate">
                            {entry.track.artist}
                          </div>
                        </div>
                      </div>

                      <span className="text-xs font-mono tabular-nums text-[#8F8F99] shrink-0">
                        {formatDuration(entry.track.duration)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* User Playlists */}
      {(filter === 'all' || filter === 'playlists') && (
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
            Playlists
          </h2>

          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'
                : 'space-y-2'
            }
          >
            {/* Quick Create Playlist Tile */}
            <div
              onClick={() => setIsCreating(true)}
              className={`rounded-xl border border-dashed border-[#27272A] hover:border-white/40 bg-[#101012] hover:bg-[#16161A] cursor-pointer transition-colors flex flex-col items-center justify-center text-center p-5 group ${
                viewMode === 'grid' ? 'aspect-square' : 'py-4'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#1C1C20] group-hover:bg-white text-[#8F8F99] group-hover:text-black flex items-center justify-center mb-2 transition-colors">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-white">New Playlist</span>
            </div>

            {playlists.map((pl) => {
              const count = pl.trackCount ?? pl.tracks?.length ?? 0;
              const mosaic = pl.coverMosaic || [];
              return (
                <div
                  key={pl.id}
                  onClick={() => onSelectPlaylist(pl.id)}
                  className={
                    viewMode === 'grid'
                      ? 'group p-3 rounded-xl bg-[#121214] hover:bg-[#18181C] cursor-pointer transition-colors flex flex-col'
                      : 'flex items-center justify-between p-3 rounded-xl bg-[#121214] hover:bg-[#18181C] cursor-pointer transition-colors'
                  }
                >
                  {viewMode === 'grid' ? (
                    <>
                      <div className="relative aspect-square rounded-md overflow-hidden bg-[#18181B] mb-2.5 flex items-center justify-center shadow-md">
                        {mosaic.length >= 4 ? (
                          <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
                            {mosaic.slice(0, 4).map((src, i) => (
                              <img key={i} src={src} alt="" className="w-full h-full object-cover" />
                            ))}
                          </div>
                        ) : mosaic.length > 0 ? (
                          <img
                            src={mosaic[0]}
                            alt={pl.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ListMusic className="w-10 h-10 text-[#52525B]" />
                        )}
                        <div className="absolute left-2.5 bottom-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-xl">
                            <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                          </div>
                        </div>
                      </div>
                      <h4 className="text-sm font-semibold text-white truncate">{pl.name}</h4>
                      <p className="text-xs text-[#8F8F99] truncate mt-0.5">
                        {count} {count === 1 ? 'song' : 'songs'}
                      </p>
                    </>
                  ) : (
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-md bg-[#18181B] overflow-hidden shrink-0 flex items-center justify-center">
                        {mosaic.length > 0 ? (
                          <img src={mosaic[0]} alt={pl.name} className="w-full h-full object-cover" />
                        ) : (
                          <ListMusic className="w-5 h-5 text-[#52525B]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">{pl.name}</div>
                        <div className="text-xs text-[#8F8F99]">
                          {count} {count === 1 ? 'song' : 'songs'}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
