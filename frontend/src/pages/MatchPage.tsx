import { useState } from 'react';
import { useFeed } from '../context/FeedContext';
import { useBookmark } from '../context/BookmarkContext';
import { MOCK_USERS, MOCK_MATCH_INSIGHTS } from '../mock/data';
import { ProfileModal } from '../components/ProfileModal';
import { PersonalDetails } from '../components/PersonalDetails';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, ChevronRight, Bookmark } from 'lucide-react';
import type { MatchInsight } from '../types';

const people = MOCK_USERS.filter((u) => u.id !== 'me');

export function MatchPage() {
  const { signals } = useFeed();
  const { isMatchBookmarked, toggleMatch } = useBookmark();
  const [stackIndex, setStackIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [profileUser, setProfileUser] = useState<typeof people[0] | null>(null);

  const current = people[stackIndex];
  const currentSignals = current ? signals.filter((s) => s.authorId === current.id).slice(0, 1) : [];
  const insight: MatchInsight | undefined = current ? MOCK_MATCH_INSIGHTS[current.id] : undefined;
  const matchBookmarked = current ? isMatchBookmarked(current.id) : false;

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDir(direction);
    setTimeout(() => {
      setSwipeDir(null);
      setStackIndex((i) => Math.min(i + 1, people.length - 1));
    }, 300);
  };

  if (!current) {
    return (
      <div className="px-4 md:px-6 pb-6 flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-[var(--color-text)] opacity-70 text-center mb-4">No more cards for now.</p>
          <button
            type="button"
            onClick={() => setStackIndex(0)}
            className="px-4 py-2 rounded-xl bg-[var(--color-gold)]/20 text-[var(--color-gold)]"
          >
          Reset
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 pb-6 flex flex-col items-center">
      <p className="text-[var(--color-text)] opacity-70 text-sm mb-4 w-full text-left">
        Swipe right to match, left to pass. Unlock chat when you both match or blink each other.
      </p>

      <div className="relative w-full max-w-sm flex flex-col items-center">
        <div className="relative w-full aspect-[3/4] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: swipeDir === 'left' ? -400 : swipeDir === 'right' ? 400 : 0,
              }}
              exit={{ opacity: 0, x: swipeDir === 'left' ? -400 : 400 }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute inset-0 rounded-3xl overflow-hidden flex flex-col p-4 border border-[var(--color-border)]"
              style={{ backgroundColor: 'var(--color-surface)' }}
            >
              {/* Row 1 (top): Bookmark icon (left) | Saved word (right when bookmarked) */}
              <div className="flex items-center justify-between w-full shrink-0 mb-2 gap-2">
                <button
                  type="button"
                  onClick={() => toggleMatch(current.id)}
                  className="p-1.5 rounded-lg outline-none ring-0 border-0 shrink-0 hover:bg-[var(--color-text)]/10 transition-colors"
                  style={{ color: matchBookmarked ? 'var(--color-gold)' : 'var(--color-text)', opacity: matchBookmarked ? 1 : 0.7 }}
                  title={matchBookmarked ? 'Remove bookmark' : 'Bookmark'}
                >
                  <Bookmark className={`w-4 h-4 ${matchBookmarked ? 'fill-[var(--color-gold)]' : ''}`} />
                </button>
                {matchBookmarked && (
                  <span className="px-2 py-1 rounded-full text-[10px] font-mono uppercase shrink-0" style={{ backgroundColor: 'rgba(var(--color-gold-rgb), 0.2)', color: 'var(--color-gold)', border: '1px solid rgba(var(--color-gold-rgb), 0.3)' }}>Saved</span>
                )}
              </div>
              {/* Row 2: View profile | Match rate */}
              <div className="flex items-center justify-between w-full shrink-0 mb-2 gap-2">
                <button
                  type="button"
                  onClick={() => setProfileUser(current)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium z-10 outline-none ring-0 border-0 transition-colors shrink-0"
                  style={{ backgroundColor: 'rgba(var(--color-gold-rgb), 0.2)', color: 'var(--color-gold)' }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(var(--color-gold-rgb), 0.3)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(var(--color-gold-rgb), 0.2)'; }}
                >
                  View profile
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
                {insight && (
                  <div className="px-3 py-1.5 rounded-full shrink-0" style={{ backgroundColor: 'rgba(var(--color-gold-rgb), 0.2)', border: '1px solid rgba(var(--color-gold-rgb), 0.4)' }}>
                    <span className="font-bold text-sm" style={{ color: 'var(--color-gold)' }}>{insight.compatibilityScore}%</span>
                    <span className="text-[var(--color-text)] opacity-70 text-xs ml-1">match</span>
                  </div>
                )}
              </div>
              {/* Scrollable content so it fits in box */}
              <div className="flex flex-col items-center flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
                <div className="w-20 h-20 rounded-full border-2 border-[var(--color-gold)]/30 flex items-center justify-center overflow-hidden shrink-0 bg-[var(--color-gold)]/10">
                  {current.profileImageUrl ? (
                    <img src={current.profileImageUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl font-serif font-bold text-[var(--color-gold)]">{current.username.slice(0, 1)}</span>
                  )}
                </div>
                <h3 className="text-lg font-serif font-bold text-[var(--color-text)] mt-2 text-center truncate max-w-full">{current.username}</h3>
                <p className="text-[var(--color-gold)] font-mono text-xs">{current.mbti}</p>
                {(current.hairColor || current.eyeColor || current.bodyType) && (
                  <p className="text-[10px] text-[var(--color-text)] opacity-70 mt-0.5 text-center line-clamp-1 max-w-full">
                    {[current.hairColor, current.eyeColor, current.bodyType].filter(Boolean).join(' · ')}
                  </p>
                )}
                {current.bio && <p className="text-xs text-[var(--color-text)] mt-0.5 text-center line-clamp-2 max-w-full px-1">{current.bio}</p>}
                {current.depthScore != null && (
                  <p className="text-[10px] text-[var(--color-text)] opacity-70 mt-0.5">Depth: {current.depthScore}%</p>
                )}
                <div className="w-full mt-1 shrink-0">
                  <PersonalDetails user={current} variant="compact" />
                </div>
                {currentSignals[0] && (
                  <p className="text-xs text-[var(--color-text)] opacity-70 mt-1 line-clamp-2 text-center max-w-full px-1">"{currentSignals[0].body.slice(0, 60)}…"</p>
                )}
                {insight && insight.reasoning.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-[var(--color-border)] w-full shrink-0">
                    <p className="text-[10px] font-mono text-[var(--color-gold)] uppercase tracking-wider mb-1">Why you might match</p>
                    <ul className="space-y-0.5">
                      {insight.reasoning.slice(0, 1).map((r, i) => (
                        <li key={i} className="text-[10px] text-[var(--color-text)] flex items-start gap-1.5">
                          <span className="text-[var(--color-gold)] mt-0.5 shrink-0">•</span>
                          <span className="line-clamp-2 break-words">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full flex justify-center gap-8 mt-4">
          <button
            type="button"
            onClick={() => handleSwipe('left')}
            className="w-14 h-14 rounded-full bg-[var(--color-text)]/10 flex items-center justify-center text-[var(--color-text)] opacity-70 hover:bg-red-500/20 hover:text-red-400 transition-colors outline-none focus:outline-none focus:ring-0 border-0"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            type="button"
            onClick={() => handleSwipe('right')}
            className="w-14 h-14 rounded-full bg-[var(--color-text)]/10 flex items-center justify-center text-[var(--color-text)] opacity-70 transition-colors outline-none focus:outline-none focus:ring-0 border-0 hover:bg-[var(--color-gold)]/30 hover:text-[var(--color-gold)]"
          >
            <Heart className="w-8 h-8" />
          </button>
        </div>
      </div>

      <p className="text-xs text-[var(--color-text)] opacity-70 mt-4">
        Card {stackIndex + 1} of {people.length}
      </p>

      {profileUser && (
        <ProfileModal
          user={profileUser}
          onClose={() => setProfileUser(null)}
          matchInsight={profileUser ? MOCK_MATCH_INSIGHTS[profileUser.id] : undefined}
        />
      )}
    </div>
  );
}
