import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Swords, Quote, ChevronRight } from 'lucide-react';
import type { Signal, VoteType } from '../types';
import { useFeed } from '../context/FeedContext';
import { useQuoteModal } from '../context/QuoteModalContext';
import { useChallengeModal } from '../context/ChallengeModalContext';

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
  const myVote = myVotes[signal.id] ?? null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden"
    >
      <button
        type="button"
        className="w-full text-left p-5 block hover:bg-white/[0.02] transition-colors"
        onClick={() => navigate(`/signal/${signal.id}`)}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="font-medium text-white">{signal.authorUsername}</span>
          <span className="text-xs text-[#d4b483] font-mono">{signal.authorMbti}</span>
          <span className="text-xs text-[#a3a3a3] ml-auto">{formatTime(signal.createdAt)}</span>
        </div>
        {signal.prompt ? (
          <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
            {signal.prompt}
          </p>
        ) : null}
        <p className="text-[#e5e5e5] leading-relaxed">
          {showFull ? signal.body : signal.body.slice(0, 200)}
          {!showFull && signal.body.length > 200 && '…'}
        </p>
        {!showFull && (
          <span className="inline-flex items-center gap-1 text-xs text-[#a3a3a3] mt-3">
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
                ? 'bg-[#d4b483]/20 text-[#d4b483]'
                : 'text-[#a3a3a3] hover:bg-white/5 hover:text-white'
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
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[#a3a3a3] hover:bg-white/5 hover:text-white transition-colors ml-auto"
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
        <span className="text-sm font-medium text-white">{authorUsername}</span>
        <span className="text-xs text-[#d4b483]">{intent}</span>
        <span className="text-xs text-[#a3a3a3] ml-auto">{formatTime(createdAt)}</span>
      </div>
      <p className="text-sm text-[#a3a3a3] leading-relaxed">{body}</p>
    </div>
  );
}
