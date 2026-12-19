import React, { useState, lazy, Suspense } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { PlayerBar } from '@/components/PlayerBar';
import { MobileNav } from '@/components/MobileNav';
import { Home } from '@/pages/Home';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

const Search = lazy(() => import('@/pages/Search').then((m) => ({ default: m.Search })));
const Library = lazy(() => import('@/pages/Library').then((m) => ({ default: m.Library })));
const LikedSongs = lazy(() => import('@/pages/LikedSongs').then((m) => ({ default: m.LikedSongs })));
const PlaylistDetail = lazy(() => import('@/pages/PlaylistDetail').then((m) => ({ default: m.PlaylistDetail })));
const ArtistDetail = lazy(() => import('@/pages/ArtistDetail').then((m) => ({ default: m.ArtistDetail })));
const AlbumDetail = lazy(() => import('@/pages/AlbumDetail').then((m) => ({ default: m.AlbumDetail })));
const QueueDrawer = lazy(() => import('@/components/QueueDrawer').then((m) => ({ default: m.QueueDrawer })));
const FullscreenPlayer = lazy(() => import('@/components/FullscreenPlayer').then((m) => ({ default: m.FullscreenPlayer })));
const CommandPalette = lazy(() => import('@/components/CommandPalette').then((m) => ({ default: m.CommandPalette })));

const PageLoader = () => (
  <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150">
    <div className="h-10 w-64 bg-[#171717] rounded-xl animate-shimmer" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-48 bg-[#171717] rounded-xl animate-shimmer" />
      ))}
    </div>
  </div>
);

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'home' | 'search' | 'library' | 'liked' | 'playlist' | 'artist' | 'album'>('home');
  const [activePlaylistId, setActivePlaylistId] = useState<string | null>(null);
  const [activeArtistName, setActiveArtistName] = useState<string>('The Weeknd');
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);
  const [activeAlbumMeta, setActiveAlbumMeta] = useState<{ title?: string; artist?: string; artworkUrl?: string; year?: string } | undefined>(undefined);
  const [searchInitialQuery, setSearchInitialQuery] = useState<string>('');
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [isLyricsOpen, setIsLyricsOpen] = useState(false);
  const [drawerDefaultTab, setDrawerDefaultTab] = useState<'queue' | 'lyrics'>('queue');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Keyboard shortcut: Cmd/Ctrl+K or '/' opens Spotlight Quick-Play
  useKeyboardShortcuts(() => {
    setIsCommandOpen(true);
  });

  const handleSelectTab = (tab: string, meta?: any) => {
    if (tab === 'playlist' && meta?.playlistId) {
      setActivePlaylistId(meta.playlistId);
      setCurrentTab('playlist');
    } else if (tab === 'artist' && meta?.artistName) {
      setActiveArtistName(meta.artistName);
      setCurrentTab('artist');
    } else {
      setCurrentTab(tab as any);
    }
  };

  const handleSelectArtist = (artistName: string) => {
    setActiveArtistName(artistName);
    setCurrentTab('artist');
  };

  const handleSelectAlbum = (
    albumId: string,
    meta?: { title?: string; artist?: string; artworkUrl?: string; year?: string }
  ) => {
    setActiveAlbumId(albumId);
    setActiveAlbumMeta(meta);
    setCurrentTab('album');
  };

  const handleSelectGenre = (genreName: string) => {
    setSearchInitialQuery(genreName);
    setCurrentTab('search');
  };

  const handleToggleQueue = () => {
    if (isQueueOpen && drawerDefaultTab === 'queue') {
      setIsQueueOpen(false);
    } else {
      setDrawerDefaultTab('queue');
      setIsQueueOpen(true);
    }
  };

  const handleToggleLyrics = () => {
    if (isQueueOpen && drawerDefaultTab === 'lyrics') {
      setIsQueueOpen(false);
    } else {
      setDrawerDefaultTab('lyrics');
      setIsQueueOpen(true);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#09090B] text-[#F4F4F5] font-['Plus_Jakarta_Sans'] antialiased">
      {/* 1. Left Sidebar (Fixed 240px, desktop) */}
      <div className="hidden md:block">
        <Sidebar
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
        />
      </div>

      {/* 2. Main Fluid Viewport (Scrollable, padded for player bar + mobile mini-player) */}
      <main className="flex-1 overflow-y-auto pb-36 md:pb-24 bg-[#09090B]">
        <Suspense fallback={<PageLoader />}>
          {currentTab === 'home' && (
            <Home
              onSelectArtist={handleSelectArtist}
              onSelectGenre={handleSelectGenre}
              onShowAll={(shelf) => {
                setSearchInitialQuery(shelf.title);
                setCurrentTab('search');
              }}
            />
          )}
          {currentTab === 'search' && (
            <Search
              initialQuery={searchInitialQuery}
              onSelectArtist={handleSelectArtist}
              onSelectAlbum={handleSelectAlbum}
            />
          )}
          {currentTab === 'library' && (
            <Library
              onSelectPlaylist={(plId) => handleSelectTab('playlist', { playlistId: plId })}
              onSelectLiked={() => handleSelectTab('liked')}
            />
          )}
          {currentTab === 'liked' && (
            <LikedSongs onSelectArtist={handleSelectArtist} />
          )}
          {currentTab === 'playlist' && activePlaylistId && (
            <PlaylistDetail
              playlistId={activePlaylistId}
              onNavigateBack={() => setCurrentTab('library')}
              onSelectArtist={handleSelectArtist}
            />
          )}
          {currentTab === 'artist' && activeArtistName && (
            <ArtistDetail
              artistName={activeArtistName}
              onSelectArtist={handleSelectArtist}
              onSelectAlbum={handleSelectAlbum}
              onNavigateBack={() => setCurrentTab('home')}
            />
          )}
          {currentTab === 'album' && activeAlbumId && (
            <AlbumDetail
              albumId={activeAlbumId}
              fallbackMeta={activeAlbumMeta}
              onSelectArtist={handleSelectArtist}
              onSelectAlbum={handleSelectAlbum}
              onNavigateBack={() => setCurrentTab('artist')}
            />
          )}
        </Suspense>
      </main>

      {/* 3. Persistent Bottom Player Bar (84px fixed, desktop) */}
      <div className="hidden md:block">
        <PlayerBar
          onToggleQueue={handleToggleQueue}
          onToggleLyrics={handleToggleLyrics}
          onToggleFullscreen={() => setIsFullscreen(true)}
          isQueueOpen={isQueueOpen && drawerDefaultTab === 'queue'}
          isLyricsOpen={isQueueOpen && drawerDefaultTab === 'lyrics'}
          onSelectArtist={handleSelectArtist}
        />
      </div>

      {/* 4. Slide-Over Queue & Synced Lyrics Drawer (mounted only when open) */}
      {isQueueOpen && (
        <Suspense fallback={null}>
          <QueueDrawer
            isOpen={isQueueOpen}
            onClose={() => setIsQueueOpen(false)}
            defaultTab={drawerDefaultTab}
          />
        </Suspense>
      )}

      {/* 5. Fullscreen Immersive Stage (mounted only when open) */}
      {isFullscreen && (
        <Suspense fallback={null}>
          <FullscreenPlayer
            isOpen={isFullscreen}
            onClose={() => setIsFullscreen(false)}
            onSelectArtist={handleSelectArtist}
            onOpenQueue={() => {
              setDrawerDefaultTab('queue');
              setIsQueueOpen(true);
            }}
          />
        </Suspense>
      )}

      {/* 6. Spotlight Quick-Play Palette (Cmd/Ctrl + K or /) */}
      {isCommandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={isCommandOpen}
            onClose={() => setIsCommandOpen(false)}
            onSelectArtist={handleSelectArtist}
          />
        </Suspense>
      )}

      {/* 7. Mobile Experience (< 768px) */}
      <MobileNav
        currentTab={currentTab}
        onSelectTab={(tab) => handleSelectTab(tab)}
        onOpenFullscreen={() => setIsFullscreen(true)}
      />
    </div>
  );
};
