import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFeed } from '../context/FeedContext';
import { useQuoteModal } from '../context/QuoteModalContext';
import { useBookmark } from '../context/BookmarkContext';
import { SignalCard, QuoteCard } from '../components/SignalCard';
import { QUOTE_INTENT_LABELS } from '../types';
import { ArrowLeft, Quote, Bookmark } from 'lucide-react';

export function SignalDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { signals, getQuotes } = useFeed();
  const { openQuoteModal } = useQuoteModal();
  const { isSignalBookmarked, toggleSignal } = useBookmark();

  const signal = id ? signals.find((s) => s.id === id) : null;
  const bookmarked = signal ? isSignalBookmarked(signal.id) : false;
  const quotes = id ? getQuotes(id) : [];

  useEffect(() => {
    if (id && window.location.hash === '#quote') openQuoteModal(id);
  }, [id, openQuoteModal]);

  if (!signal) {
    return (
      <div className="px-4 py-8 text-center text-[#a3a3a3]">
        Signal not found.
        <button
          type="button"
          onClick={() => navigate('/feed')}
          className="block mt-4 text-[#d4b483] hover:underline"
        >
          Back to feed
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 pb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#a3a3a3] hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="button"
          onClick={() => signal && toggleSignal(signal.id)}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 text-[#a3a3a3] hover:bg-white/5 hover:text-[var(--color-gold)] transition-colors"
          title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[var(--color-gold)]' : ''}`} />
          {bookmarked ? 'Saved' : 'Save'}
        </button>
      </div>

      <SignalCard signal={signal} showFull />

      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider">
            Quotes ({quotes.length})
          </h3>
          <button
            type="button"
            onClick={() => openQuoteModal(signal.id)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/20 text-sm text-[var(--color-gold)] hover:bg-white/5 transition-colors"
          >
            <Quote className="w-4 h-4" />
            Quote with intent
          </button>
        </div>
        {quotes.length === 0 ? (
          <p className="text-sm text-[#737373] py-4">
            No quotes yet. Be the first to add depth.
          </p>
        ) : (
          <div className="space-y-2">
            {quotes.map((q) => (
              <QuoteCard
                key={q.id}
                authorUsername={q.authorUsername}
                intent={QUOTE_INTENT_LABELS[q.intent]}
                body={q.body}
                createdAt={q.createdAt}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
