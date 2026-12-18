import React from 'react';
import { X, Shield, FileText, Scale } from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'dmca';

interface LegalModalProps {
  openTab: LegalTab | null;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  openTab,
  onSelectTab,
  onClose,
}) => {
  if (!openTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#0B0C12] border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden text-[#F4F4F5] font-['Plus_Jakarta_Sans']"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => onSelectTab('privacy')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                openTab === 'privacy'
                  ? 'bg-[#0033FF] text-white'
                  : 'bg-white/[0.05] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </button>
            <button
              onClick={() => onSelectTab('terms')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                openTab === 'terms'
                  ? 'bg-[#0033FF] text-white'
                  : 'bg-white/[0.05] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Terms of Service</span>
            </button>
            <button
              onClick={() => onSelectTab('dmca')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                openTab === 'dmca'
                  ? 'bg-[#0033FF] text-white'
                  : 'bg-white/[0.05] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Copyright &amp; DMCA</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8F8F99] hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close legal modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          {openTab === 'privacy' && (
            <>
              <div>
                <h2 className="text-lg font-bold text-white">Privacy Policy</h2>
                <p className="text-[11px] font-mono text-[#71717A] mt-0.5">
                  Last updated: December 2026
                </p>
              </div>
              <p>
                Clox (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the Platform&rdquo;) respects your privacy.
                We do not run third-party ad networks, sell personal data, or track you across external websites.
              </p>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">1. Data Stored Locally</h3>
                <p>
                  Playback preferences (volume, audio quality, theme, queue, and local playlists/history)
                  are stored locally in your browser&apos;s <code className="text-[#99FFE4]">localStorage</code> and{' '}
                  <code className="text-[#99FFE4]">sessionStorage</code> so Clox loads fast and remembers your setup.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">2. Optional Account Sync</h3>
                <p>
                  If you choose to sign in with Google or Guest Auth (powered by Firebase), your display name,
                  email (for Google sign-in), liked songs, playlists, and recent listening history are synced
                  to your private user record so you can access them across devices. You can use Clox without
                  an account at any time.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">3. Third-Party Requests</h3>
                <p>
                  Search queries, album artwork, lyrics, and audio stream requests are routed to third-party
                  public music and lyrics providers. Those providers may receive standard network request headers
                  (such as IP address) when serving media.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">4. Data Deletion</h3>
                <p>
                  You can clear local data anytime from your browser settings or sign out of your synced account.
                  For account deletion inquiries, contact <span className="text-white">legal@clox.app</span>.
                </p>
              </div>
            </>
          )}

          {openTab === 'terms' && (
            <>
              <div>
                <h2 className="text-lg font-bold text-white">Terms of Service</h2>
                <p className="text-[11px] font-mono text-[#71717A] mt-0.5">
                  Last updated: December 2026
                </p>
              </div>
              <p>
                By accessing or using Clox, you agree to be bound by these Terms of Service. If you do not
                agree, please discontinue use of the platform.
              </p>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">1. Personal, Non-Commercial Use</h3>
                <p>
                  Clox is provided solely for personal, non-commercial listening and interface demonstration.
                  You may not use Clox for commercial broadcasting, resale, automated scraping, or unauthorized
                  redistribution of third-party content.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">2. Third-Party Content &amp; Availability</h3>
                <p>
                  Clox acts as a web client and search interface. We do not host, upload, or own third-party
                  audio tracks, album artwork, or lyrics surfaced through external APIs. Availability of any
                  track or service is subject to the respective third-party provider.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">3. Disclaimer of Warranties</h3>
                <p>
                  Clox is provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; without warranties of any kind,
                  express or implied, including merchantability, fitness for a particular purpose, or non-infringement.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">4. Limitation of Liability</h3>
                <p>
                  To the maximum extent permitted by law, Clox and its operators shall not be liable for any
                  indirect, incidental, special, consequential, or punitive damages arising from your use of
                  the platform or third-party media streams.
                </p>
              </div>
            </>
          )}

          {openTab === 'dmca' && (
            <>
              <div>
                <h2 className="text-lg font-bold text-white">Copyright &amp; DMCA Notice</h2>
                <p className="text-[11px] font-mono text-[#71717A] mt-0.5">
                  Safe Harbor &amp; Content Removal Policy
                </p>
              </div>
              <p>
                Clox respects the intellectual property rights of artists, labels, publishers, and content
                owners. Clox does <strong>not</strong> host, store, cache for redistribution, or upload
                copyrighted audio files on its own servers. All metadata, artwork, lyrics, and stream links
                are dynamically retrieved from publicly accessible third-party APIs.
              </p>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">1. Submitting a Takedown Request</h3>
                <p>
                  If you are a copyright owner (or authorized agent) and believe that any content referenced
                  through Clox infringes your copyright, please send a written DMCA notice including:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-[#9A9AA6]">
                  <li>Identification of the copyrighted work claimed to have been infringed.</li>
                  <li>The exact track title, artist name, or URL/ID to be blocked or removed from search results.</li>
                  <li>Your name, organization, email address, and a statement of good-faith belief and accuracy under penalty of perjury.</li>
                </ul>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">2. Designated Contact &amp; Response</h3>
                <p>
                  Send copyright or DMCA notices to <span className="text-[#99FFE4]">dmca@clox.app</span>.
                  Valid requests are reviewed promptly, and matching track/artist references can be excluded
                  from the client index.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">3. Trademarks</h3>
                <p>
                  All artist names, album titles, and cover artwork remain the property of their respective
                  rights holders and are used strictly for identification.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
