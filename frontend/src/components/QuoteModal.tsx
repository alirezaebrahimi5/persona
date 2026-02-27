import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useFeed } from '../context/FeedContext';
import { useAuth } from '../context/AuthContext';
import { useQuoteModal } from '../context/QuoteModalContext';
import { QUOTE_INTENT_LABELS, type QuoteIntent } from '../types';
import { X } from 'lucide-react';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

export function QuoteModal() {
  const { signalId, closeQuoteModal } = useQuoteModal();
  const { signals, addQuote } = useFeed();
  const { user } = useAuth();
  const [quoteIntent, setQuoteIntent] = useState<QuoteIntent>('emotional_reflection');
  const [quoteBody, setQuoteBody] = useState('');

  useLockBodyScroll(!!signalId);

  const signal = signalId ? signals.find((s) => s.id === signalId) : null;
  const open = Boolean(signalId && signal);

  const handleClose = () => {
    setQuoteBody('');
    setQuoteIntent('emotional_reflection');
    closeQuoteModal();
  };

  const handleSubmit = () => {
    if (!signal || !quoteBody.trim() || !user) return;
    addQuote(signal.id, quoteIntent, quoteBody.trim(), user.username);
    handleClose();
  };

  if (!open || !signal) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#141414] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between shrink-0 px-5 py-4 border-b border-white/10">
            <h3 className="text-lg font-serif font-bold text-white">
              Quote with intent
            </h3>
            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-xl hover:bg-white/10 text-[#a3a3a3]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="px-5 py-4 overflow-auto flex-1 min-h-0">
            {signal.prompt ? (
              <p className="text-xs font-mono text-[#a3a3a3] mb-2 uppercase tracking-wider">
                {signal.prompt}
              </p>
            ) : null}
            <p className="text-sm text-[#e5e5e5] mb-4 line-clamp-2">{signal.body}</p>
            <p className="text-xs text-[#a3a3a3] mb-3">Your intent</p>
            <div className="space-y-2 mb-4">
              {(Object.keys(QUOTE_INTENT_LABELS) as QuoteIntent[]).map((intent) => (
                <button
                  key={intent}
                  type="button"
                  onClick={() => setQuoteIntent(intent)}
                  className={`w-full text-left px-4 py-2 rounded-xl text-sm transition-colors ${
                    quoteIntent === intent
                      ? 'bg-[#d4b483]/20 text-[#d4b483] border border-[#d4b483]/30'
                      : 'bg-white/5 text-[#a3a3a3] border border-transparent hover:bg-white/10'
                  }`}
                >
                  {QUOTE_INTENT_LABELS[intent]}
                </button>
              ))}
            </div>
            <textarea
              value={quoteBody}
              onChange={(e) => setQuoteBody(e.target.value)}
              placeholder="Your quote..."
              rows={4}
              className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4b483]/50 resize-none"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!quoteBody.trim()}
              className="w-full mt-4 py-3 rounded-xl bg-[#e5e5e5] text-black font-medium hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Post quote
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
