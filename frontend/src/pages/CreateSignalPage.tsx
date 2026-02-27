import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFeed } from '../context/FeedContext';
import { ArrowLeft, Send } from 'lucide-react';
import { SIGNAL_PROMPTS } from '../types';

export function CreateSignalPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addSignal } = useFeed();
  const [step, setStep] = useState<'prompt' | 'body'>('prompt');
  const [prompt, setPrompt] = useState<string>('');
  const [body, setBody] = useState('');

  const handleSubmit = () => {
    if (!user || !prompt.trim() || !body.trim()) return;
    addSignal({
      authorId: user.id,
      authorUsername: user.username,
      authorMbti: user.mbti,
      prompt: prompt.trim(),
      body: body.trim(),
    });
    navigate('/feed');
  };

  if (step === 'prompt') {
    return (
      <div className="px-4 md:px-6 pb-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#a3a3a3] hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <h2 className="text-xl font-serif font-bold text-white mb-2">
          Choose a prompt
        </h2>
        <p className="text-sm text-[#a3a3a3] mb-6">
          Your idea will appear as a signal. Others can vote, resonate, and quote.
        </p>
        <div className="space-y-2">
          {(SIGNAL_PROMPTS as readonly string[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPrompt(p);
                setStep('body');
              }}
              className="w-full text-left p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-colors text-[#e5e5e5]"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 pb-6">
      <button
        type="button"
        onClick={() => setStep('prompt')}
        className="flex items-center gap-2 text-[#a3a3a3] hover:text-white mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>
      <p className="text-xs font-mono text-[#d4b483] uppercase tracking-wider mb-2">
        {prompt}
      </p>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Share your thought..."
        rows={6}
        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4b483]/50 transition-colors resize-none mb-6"
      />
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!body.trim()}
        className="w-full flex items-center justify-center gap-2 bg-[#e5e5e5] text-black font-medium py-3 rounded-xl hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4" />
        Post signal
      </button>
    </div>
  );
}
