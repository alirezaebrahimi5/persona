import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Swords, Quote, ChevronRight, Bookmark } from 'lucide-react';
import type { Signal, VoteType } from '../types';
import { useFeed } from '../context/FeedContext';
import { useQuoteModal } from '../context/QuoteModalContext';
import { useChallengeModal } from '../context/ChallengeModalContext';
import { useBookmark } from '../context/BookmarkContext';

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffM = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMs / 3600000);
  const diffD = Math.floor(diffMs / 86400000);
  if (diffM < 60) return `${diffM}m`;
  if (diffH < 24) return `${diffH}h`;
  if (diffD < 7) return `${diffD}d`;
  return d.toLocaleDateString();
}

const ACTION_BTNS: { type: VoteType; label: string; icon: import('react').ElementType; countKey: 'resonates' | 'challenges' }[] = [
  { type: 'resonate', label: 'Resonate', icon: Zap, countKey: 'resonates' },
  { type: 'challenge', label: 'Challenge', icon: Swords, countKey: 'challenges' },
];

interface SignalCardProps {
  signal: Signal;
  showFull?: boolean;
}

export function SignalCard({ signal, showFull }: SignalCardProps) {
  const navigate = useNavigate();
  const { myVotes, setVote } = useFeed();
  const { openQuoteModal } = useQuoteModal();
  const { openChallengeModal } = useChallengeModal();
  const { isSignalBookmarked, toggleSignal } = useBookmark();
  const myVote = myVotes[signal.id] ?? null;
  const bookmarked = isSignalBookmarked(signal.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden"
    >
      <button
        type="button"
        className="w-full text-left p-5 block hover:bg-white/[0.02] transition-colors"
        onClick={() => navigate(`/signal/${signal.id}`)}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="font-medium text-[var(--color-text)]">{signal.authorUsername}</span>
          <span className="text-xs text-[var(--color-gold)] font-mono">{signal.authorMbti}</span>
          <span className="text-xs text-[var(--color-text)] opacity-80 ml-auto">{formatTime(signal.createdAt)}</span>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSignal(signal.id); }}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[var(--color-gold)] text-[var(--color-gold)]' : 'text-[var(--color-text)] opacity-80'}`} />
          </button>
        </div>
        {signal.prompt ? (
          <p className="text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">
            {signal.prompt}
          </p>
        ) : null}
        <p className="text-[var(--color-text)] leading-relaxed">
          {showFull ? signal.body : signal.body.slice(0, 200)}
          {!showFull && signal.body.length > 200 && '…'}
        </p>
        {!showFull && (
          <span className="inline-flex items-center gap-1 text-xs text-[var(--color-text)] opacity-80 mt-3">
            View & quote <ChevronRight className="w-3 h-3" />
          </span>
        )}
      </button>

      <div className="flex items-center gap-2 px-4 pb-4 pt-0">
        {ACTION_BTNS.map(({ type, label, icon: Icon, countKey }) => (
          <button
            key={type}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (type === 'challenge') openChallengeModal(signal.id, signal.authorId);
              else setVote(signal.id, myVote === type ? null : type);
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors ${
              myVote === type
                ? 'bg-[var(--color-gold)]/20 text-[var(--color-gold)]'
                : 'text-[var(--color-text)] opacity-80 hover:bg-white/5 hover:text-[var(--color-text)]'
            }`}
            title={label}
          >
            <Icon className="w-4 h-4" />
            <span>{signal[countKey]}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openQuoteModal(signal.id);
          }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--color-text)] opacity-80 hover:bg-white/5 hover:text-[var(--color-text)] transition-colors ml-auto"
          title="Quote with intent"
        >
          <Quote className="w-4 h-4" />
          <span>{signal.quoteCount}</span>
        </button>
      </div>
    </motion.article>
  );
}

export function QuoteCard({
  authorUsername,
  intent,
  body,
  createdAt,
}: {
  authorUsername: string;
  intent: string;
  body: string;
  createdAt: string;
}) {
  return (
    <div className="pl-4 border-l-2 border-white/10 py-2 my-2">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm font-medium text-[var(--color-text)]">{authorUsername}</span>
        <span className="text-xs text-[var(--color-gold)]">{intent}</span>
        <span className="text-xs text-[var(--color-text)] opacity-70 ml-auto">{formatTime(createdAt)}</span>
      </div>
      <p className="text-sm text-[var(--color-text)] opacity-80 leading-relaxed">{body}</p>
    </div>
  );
}
