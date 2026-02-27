import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useFeed } from '../context/FeedContext';
import { X, Send, ChevronRight } from 'lucide-react';
import { SIGNAL_PROMPTS } from '../types';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

type Tab = 'free' | 'prompt';

interface CreateSignalModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateSignalModal({ open, onClose }: CreateSignalModalProps) {
  const { user } = useAuth();
  const { addSignal } = useFeed();
  const [tab, setTab] = useState<Tab>('free');
  const [promptStep, setPromptStep] = useState<1 | 2>(1);
  useLockBodyScroll(open);
  const [prompt, setPrompt] = useState('');
  const [body, setBody] = useState('');

  const handleClose = () => {
    setTab('free');
    setPromptStep(1);
    setPrompt('');
    setBody('');
    onClose();
  };

  const handleSubmit = () => {
    if (!user || !body.trim()) return;
    addSignal({
      authorId: user.id,
      authorUsername: user.username,
      authorMbti: user.mbti,
      ...(tab === 'prompt' && prompt.trim() ? { prompt: prompt.trim() } : {}),
      body: body.trim(),
    });
    handleClose();
  };

  const canSubmit = body.trim().length > 0;

  return (
    <AnimatePresence>
      {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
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
            <h2 className="text-lg font-serif font-bold text-white">
              New signal
            </h2>
            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-xl hover:bg-white/10 text-[#a3a3a3] hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab: Free | Prompt */}
          <div className="shrink-0 flex gap-1 p-2 border-b border-white/10">
            <button
              type="button"
              onClick={() => { setTab('free'); setPromptStep(1); setPrompt(''); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                tab === 'free' ? 'bg-[#d4b483]/20 text-[#d4b483]' : 'text-[#a3a3a3] hover:bg-white/5'
              }`}
            >
              Free
            </button>
            <button
              type="button"
              onClick={() => setTab('prompt')}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                tab === 'prompt' ? 'bg-[#d4b483]/20 text-[#d4b483]' : 'text-[#a3a3a3] hover:bg-white/5'
              }`}
            >
              Prompt
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-auto px-5 py-5">
            <AnimatePresence mode="wait">
              {tab === 'free' ? (
                <motion.div
                  key="free"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <p className="text-sm text-[#a3a3a3]">
                    Type freely. No prompt required.
                  </p>
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Broadcast a signal..."
                    rows={6}
                    autoFocus
                    className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4b483]/50 transition-colors resize-none"
                  />
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#e5e5e5] text-black font-medium hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    Post signal
                  </button>
                </motion.div>
              ) : promptStep === 1 ? (
                <motion.div
                  key="prompt1"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="space-y-3"
                >
                  <p className="text-sm text-[#a3a3a3] mb-4">
                    Choose a prompt, then add your thought.
                  </p>
                  <div className="grid gap-2">
                    {(SIGNAL_PROMPTS as readonly string[]).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => { setPrompt(p); setPromptStep(2); }}
                        className="w-full flex items-center justify-between text-left p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#d4b483]/30 transition-all group"
                      >
                        <span className="text-[#e5e5e5] group-hover:text-white">{p}</span>
                        <ChevronRight className="w-5 h-5 text-[#a3a3a3] group-hover:text-[#d4b483] shrink-0" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="prompt2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setPromptStep(1)}
                    className="text-xs font-mono text-[#d4b483] uppercase tracking-wider hover:underline"
                  >
                    ← {prompt}
                  </button>
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Share your thought..."
                    rows={5}
                    autoFocus
                    className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4b483]/50 transition-colors resize-none"
                  />
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#e5e5e5] text-black font-medium hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    Post signal
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}
