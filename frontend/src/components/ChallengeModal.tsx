import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useFeed } from '../context/FeedContext';
import { useAuth } from '../context/AuthContext';
import { useChallengeModal } from '../context/ChallengeModalContext';
import { useNotif } from '../context/NotifContext';
import { X } from 'lucide-react';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

export function ChallengeModal() {
  const { signalId, closeChallengeModal } = useChallengeModal();
  const { signals, setVote } = useFeed();
  const { user } = useAuth();
  const { addNotif } = useNotif();
  const [body, setBody] = useState('');

  useLockBodyScroll(!!signalId);

  const signal = signalId ? signals.find((s) => s.id === signalId) : null;
  const open = !!signalId && !!signal;

  const handleClose = () => {
    setBody('');
    closeChallengeModal();
  };

  const handleSubmit = () => {
    if (!signal || !body.trim() || !user) return;
    setVote(signal.id, 'challenge');
    addNotif({
      type: 'challenge',
      fromUserId: user.id,
      fromUsername: user.username,
      signalId: signal.id,
      challengeBody: body.trim(),
    });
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
          className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#141414] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between shrink-0 px-5 py-4 border-b border-white/10">
            <h3 className="text-lg font-serif font-bold text-white">Challenge this signal</h3>
            <button type="button" onClick={handleClose} className="p-2 rounded-xl hover:bg-white/10 text-[#a3a3a3]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="px-5 py-4 overflow-auto flex-1 min-h-0">
            <p className="text-xs text-[#a3a3a3] mb-2">Your counter-argument or challenge:</p>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your challenge..."
              rows={4}
              className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4b483]/50 resize-none mb-4"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!body.trim()}
              className="w-full py-3 rounded-xl bg-[#e5e5e5] text-black font-medium hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Submit challenge
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
