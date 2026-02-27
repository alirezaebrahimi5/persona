import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useFeed } from '../context/FeedContext';
import { useFollow } from '../context/FollowContext';
import { useBookmark } from '../context/BookmarkContext';
import { SignalCard } from '../components/SignalCard';
import { FloatingTabBar } from '../components/FloatingTabBar';
import { MOCK_USERS } from '../mock/data';
import { Bookmark, User } from 'lucide-react';

export function FeedPage() {
  const navigate = useNavigate();
  const { signals } = useFeed();
  const { following } = useFollow();
  const { bookmarkedSignalIds, bookmarkedProfileIds, bookmarkedMatchIds } = useBookmark();
  const location = useLocation();
  const stateTab = (location.state as { tab?: 'all' | 'following' | 'bookmarks' })?.tab;
  const [tab, setTab] = useState<'all' | 'following' | 'bookmarks'>(() => stateTab === 'bookmarks' ? 'bookmarks' : 'all');

  useEffect(() => {
    if (stateTab === 'bookmarks') setTab('bookmarks');
  }, [stateTab]);

  const feedSignals = tab === 'following'
    ? signals.filter((s) => following.has(s.authorId))
    : tab === 'bookmarks'
      ? signals.filter((s) => bookmarkedSignalIds.has(s.id))
      : signals;

  const bookmarkedProfiles = MOCK_USERS.filter((u) => u.id !== 'me' && bookmarkedProfileIds.has(u.id));
  const bookmarkedMatches = MOCK_USERS.filter((u) => u.id !== 'me' && bookmarkedMatchIds.has(u.id));

  return (
    <div className="px-4 md:px-6 pb-6">
      <FloatingTabBar
        tabs={[
          { id: 'all', label: 'All' },
          { id: 'following', label: 'Following' },
          { id: 'bookmarks', label: 'Saved' },
        ]}
        activeId={tab}
        onSelect={setTab}
      />
      {tab === 'bookmarks' && (bookmarkedProfiles.length > 0 || bookmarkedMatches.length > 0 || bookmarkedSignalIds.size > 0) && (
        <div className="mt-4 mb-4 space-y-3">
          {bookmarkedMatches.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider w-full">Saved matches</span>
              {bookmarkedMatches.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => navigate(`/profile/${u.id}`)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left"
                >
                  <User className="w-4 h-4 text-[var(--color-gold)]" />
                  <span className="text-sm text-[var(--color-text)]">{u.username}</span>
                </button>
              ))}
            </div>
          )}
          {bookmarkedProfiles.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider w-full">Saved profiles</span>
              {bookmarkedProfiles.filter((u) => !bookmarkedMatchIds.has(u.id)).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => navigate(`/profile/${u.id}`)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left"
                >
                  <User className="w-4 h-4 text-[var(--color-gold)]" />
                  <span className="text-sm text-[var(--color-text)]">{u.username}</span>
                </button>
              ))}
            </div>
          )}
          {bookmarkedSignalIds.size > 0 && (
            <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider block">Saved signals</span>
          )}
        </div>
      )}
      <div className={`space-y-4 mt-2 ${tab === 'bookmarks' ? 'pt-4' : ''}`}>
      {feedSignals.length === 0 ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center text-center p-6">
          {tab === 'bookmarks' ? (
            <>
              <Bookmark className="w-12 h-12 text-[#525252] mb-4" />
              <p className="text-[#a3a3a3] mb-4">No saved items yet.</p>
              <p className="text-sm text-[#737373]">
                Bookmark signals and profiles from the feed, match, or profile view to see them here.
              </p>
            </>
          ) : (
            <>
              <p className="text-[#a3a3a3] mb-4">No signals yet.</p>
              <p className="text-sm text-[#737373]">
                Post an idea, value, or belief. Attraction starts with signal.
              </p>
            </>
          )}
        </div>
      ) : (
        feedSignals.map((signal) => (
          <SignalCard key={signal.id} signal={signal} />
        ))
      )}
      </div>
    </div>
  );
}
