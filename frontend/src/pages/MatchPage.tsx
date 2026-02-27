import { useState } from 'react';
import { useFeed } from '../context/FeedContext';
import { MOCK_USERS, MOCK_MATCH_INSIGHTS } from '../mock/data';
import { ProfileModal } from '../components/ProfileModal';
import { PersonalDetails } from '../components/PersonalDetails';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, ChevronRight } from 'lucide-react';
import type { MatchInsight } from '../types';

const people = MOCK_USERS.filter((u) => u.id !== 'me');

export function MatchPage() {
  const { signals } = useFeed();
  const [stackIndex, setStackIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [profileUser, setProfileUser] = useState<typeof people[0] | null>(null);

  const current = people[stackIndex];
  const currentSignals = current ? signals.filter((s) => s.authorId === current.id).slice(0, 1) : [];
  const insight: MatchInsight | undefined = current ? MOCK_MATCH_INSIGHTS[current.id] : undefined;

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
        <p className="text-[#a3a3a3] text-center mb-4">No more cards for now.</p>
        <button
          type="button"
          onClick={() => setStackIndex(0)}
          className="px-4 py-2 rounded-xl bg-[#d4b483]/20 text-[#d4b483]"
        >
          Reset
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 pb-6 flex flex-col items-center">
      <p className="text-[#a3a3a3] text-sm mb-4 w-full text-left">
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
              className="absolute inset-0 rounded-3xl bg-[#1a1a1a] border border-white/10 overflow-hidden flex flex-col p-6"
            >
              <div className="flex items-center justify-between w-full shrink-0 mb-2">
                <button
                  type="button"
                  onClick={() => setProfileUser(current)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#d4b483]/20 text-[#d4b483] border border-[#d4b483]/30 text-sm font-medium hover:bg-[#d4b483]/30 z-10"
                >
                  View profile
                  <ChevronRight className="w-4 h-4" />
                </button>
                {insight && (
                  <div className="px-3 py-1.5 rounded-full bg-[#d4b483]/20 border border-[#d4b483]/40">
                    <span className="text-[#d4b483] font-bold">{insight.compatibilityScore}%</span>
                    <span className="text-[#a3a3a3] text-xs ml-1">match</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center flex-1 min-h-0">
                <div className="w-28 h-28 rounded-full border-4 border-[#d4b483]/30 flex items-center justify-center overflow-hidden shrink-0 bg-[#d4b483]/10">
                  {current.profileImageUrl ? (
                    <img src={current.profileImageUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl font-serif font-bold text-[#d4b483]">{current.username.slice(0, 1)}</span>
                  )}
                </div>
                <h3 className="text-xl font-serif font-bold text-white mt-4 text-center">{current.username}</h3>
                <p className="text-[#d4b483] font-mono text-sm">{current.mbti}</p>
                {(current.hairColor || current.eyeColor || current.bodyType) && (
                  <p className="text-xs text-[#a3a3a3] mt-1 text-center">
                    {[current.hairColor, current.eyeColor, current.bodyType].filter(Boolean).join(' · ')}
                  </p>
                )}
                {current.bio && <p className="text-sm text-[#e5e5e5] mt-1 text-center line-clamp-2">{current.bio}</p>}
                {current.depthScore != null && (
                  <p className="text-xs text-[#a3a3a3] mt-1">Depth: {current.depthScore}%</p>
                )}
                <PersonalDetails user={current} variant="compact" />
                {currentSignals[0] && (
                  <p className="text-sm text-[#a3a3a3] mt-3 line-clamp-2 text-center">"{currentSignals[0].body.slice(0, 80)}…"</p>
                )}
                {insight && insight.reasoning.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/10 w-full">
                    <p className="text-xs font-mono text-[#d4b483] uppercase tracking-wider mb-2">Why you might match</p>
                    <ul className="space-y-1">
                      {insight.reasoning.slice(0, 2).map((r, i) => (
                        <li key={i} className="text-xs text-[#e5e5e5] flex items-start gap-2">
                          <span className="text-[#d4b483] mt-0.5">•</span>
                          <span className="line-clamp-2">{r}</span>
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
            className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-[#a3a3a3] hover:bg-red-500/20 hover:text-red-400 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            type="button"
            onClick={() => handleSwipe('right')}
            className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-[#a3a3a3] hover:bg-[#d4b483]/30 hover:text-[#d4b483] transition-colors"
          >
            <Heart className="w-8 h-8" />
          </button>
        </div>
      </div>

      <p className="text-xs text-[#a3a3a3] mt-4">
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
