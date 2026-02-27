import { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_MATCHES, MOCK_CHATS, MOCK_USERS } from '../mock/data';
import { useUnlock } from '../context/UnlockContext';
import { ProfileModal } from '../components/ProfileModal';
import { ArrowLeft, Send } from 'lucide-react';

export function ChatPage() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { unlockedByBlinkBack } = useUnlock();
  const [input, setInput] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const match = useMemo(() => {
    const fromMatches = MOCK_MATCHES.find((m) => m.userId === userId);
    if (fromMatches?.unlocked) return fromMatches;
    if (userId && unlockedByBlinkBack.includes(userId)) {
      const u = MOCK_USERS.find((x) => x.id === userId);
      if (u) return { userId: u.id, username: u.username, mbti: u.mbti };
    }
    return null;
  }, [userId, unlockedByBlinkBack]);

  const messages = (userId && MOCK_CHATS[userId]) || [];
  const profileUser = userId ? (MOCK_USERS.find((u) => u.id === userId) ?? null) : null;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!match) {
    return (
      <div className="px-4 py-8 text-center text-[var(--color-text)] opacity-80">
        Conversation not unlocked.
        <button
          type="button"
          onClick={() => navigate('/chat')}
          className="block mt-4 text-[var(--color-gold)] hover:underline"
        >
          Back to chat
        </button>
      </div>
    );
  }

  const handleSend = () => {
    if (!input.trim()) return;
    // Mock: in real app would append to MOCK_CHATS[userId]
    setInput('');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="shrink-0 flex items-center gap-3 p-4 border-b border-white/10">
        <button
          type="button"
          onClick={() => navigate('/chat')}
          className="p-2 rounded-lg hover:bg-white/10 text-[var(--color-text)] opacity-80"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => profileUser && setShowProfile(true)}
          className="flex-1 min-w-0 text-left"
        >
          <p className="font-medium text-[var(--color-text)]">{match.username}</p>
          <p className="text-xs text-[var(--color-gold)] font-mono">{match.mbti}</p>
        </button>
      </div>
      {showProfile && profileUser && (
        <ProfileModal user={profileUser} onClose={() => setShowProfile(false)} />
      )}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                msg.senderId === 'me'
                  ? 'bg-[var(--color-gold)]/20 text-[var(--color-text)]'
                  : 'bg-white/10 text-[var(--color-text)]'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="shrink-0 p-4 border-t border-white/10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[var(--color-text)] placeholder:text-white/30 focus:outline-none focus:border-[var(--color-gold)]/50"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-3 rounded-xl bg-[var(--color-gold)]/20 text-[var(--color-gold)] hover:bg-[var(--color-gold)]/30 disabled:opacity-50 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
