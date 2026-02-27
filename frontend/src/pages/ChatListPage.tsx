import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MATCHES, MOCK_USERS } from '../mock/data';
import { useNotif } from '../context/NotifContext';
import { useUnlock } from '../context/UnlockContext';
import { useAuth } from '../context/AuthContext';
import { FloatingTabBar } from '../components/FloatingTabBar';
import { ProfileModal } from '../components/ProfileModal';
import { MessageCircle, Zap, User } from 'lucide-react';

type ChatTab = 'chats' | 'blinks';

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffM = Math.floor((now.getTime() - d.getTime()) / 60000);
  const diffH = Math.floor((now.getTime() - d.getTime()) / 3600000);
  if (diffM < 60) return `${diffM}m ago`;
  if (diffH < 24) return `${diffH}h ago`;
  return d.toLocaleDateString();
}

export function ChatListPage() {
  const navigate = useNavigate();
  const { user: me } = useAuth();
  const { notifs, addNotif, removeNotif, markRead } = useNotif();
  const { unlockedByBlinkBack, addUnlockedByBlinkBack } = useUnlock();
  const [tab, setTab] = useState<ChatTab>('chats');
  const [profileUserId, setProfileUserId] = useState<string | null>(null);

  const unlockedFromMatches = MOCK_MATCHES.filter((m) => m.unlocked);
  const unlockedFromBlink = MOCK_USERS.filter((u) => u.id !== 'me' && u.id !== me?.id && unlockedByBlinkBack.includes(u.id));
  const allUnlocked = [
    ...unlockedFromMatches.map((m) => ({ userId: m.userId, username: m.username, mbti: m.mbti })),
    ...unlockedFromBlink.map((u) => ({ userId: u.id, username: u.username, mbti: u.mbti })),
  ];

  const blinkRequests = notifs.filter((n) => n.type === 'blink');
  const profileUser = profileUserId ? MOCK_USERS.find((u) => u.id === profileUserId) : null;

  const handleBlinkBack = (e: React.MouseEvent, notifId: string, fromUserId: string, fromUsername: string) => {
    e.stopPropagation();
    markRead(notifId);
    addUnlockedByBlinkBack(fromUserId);
    addNotif({
      type: 'blink_sent',
      fromUserId: me?.id ?? 'me',
      fromUsername: me?.username ?? 'You',
      targetUserId: fromUserId,
      targetUsername: fromUsername,
    });
    removeNotif(notifId);
    setProfileUserId(null);
    navigate(`/match/${fromUserId}`);
  };

  const handleReject = (e: React.MouseEvent, notifId: string) => {
    e.stopPropagation();
    removeNotif(notifId);
    setProfileUserId(null);
  };

  return (
    <div className="px-4 md:px-6 pb-6">
      <FloatingTabBar
        tabs={[
          { id: 'chats', label: 'Chats', icon: MessageCircle },
          { id: 'blinks', label: 'Blinks', icon: Zap },
        ]}
        activeId={tab}
        onSelect={setTab}
      />

      {tab === 'chats' ? (
        <>
          <p className="text-[var(--color-text)] opacity-80 text-sm mb-4 mt-2">
            Conversations you’ve unlocked. Blink each other or accept match to chat.
          </p>
          {allUnlocked.length === 0 ? (
            <p className="text-[var(--color-text)] opacity-80 text-sm py-8 text-center">
              No chats yet. Match with someone or blink each other to unlock.
            </p>
          ) : (
            <div className="space-y-2">
              {allUnlocked.map((m) => (
                <button
                  key={m.userId}
                  type="button"
                  onClick={() => navigate(`/match/${m.userId}`)}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-[var(--color-gold)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setProfileUserId(m.userId); }}
                      className="font-medium text-[var(--color-text)] hover:underline"
                    >
                      {m.username}
                    </button>
                    <p className="text-xs text-[var(--color-gold)] font-mono">{m.mbti}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          <p className="text-[var(--color-text)] opacity-80 text-sm mb-4 mt-2">
            Someone blinked you? Blink back to unlock chat, or reject.
          </p>
          {blinkRequests.length === 0 ? (
            <p className="text-[var(--color-text)] opacity-80 text-sm py-8 text-center">No blink requests.</p>
          ) : (
            <div className="space-y-3">
              {blinkRequests.map((n) => (
                <div
                  key={n.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setProfileUserId(n.fromUserId)}
                    className="flex items-center gap-4 w-full text-left"
                  >
                    <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center shrink-0 overflow-hidden">
                      {(() => {
                        const u = MOCK_USERS.find((x) => x.id === n.fromUserId);
                        return u?.profileImageUrl ? <img src={u.profileImageUrl} alt="" className="w-full h-full object-cover" /> : <User className="w-6 h-6 text-[var(--color-gold)]" />;
                      })()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--color-text)] break-words">{n.fromUsername}</p>
                      <p className="text-sm text-[var(--color-text)] opacity-70">blinked you · {formatTime(n.createdAt)}</p>
                    </div>
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleBlinkBack(e, n.id, n.fromUserId, n.fromUsername)}
                      className="px-4 py-2 rounded-xl text-sm font-medium bg-[var(--color-gold)]/20 text-[var(--color-gold)] border border-[var(--color-gold)]/30 hover:bg-[var(--color-gold)]/30"
                    >
                      Blink back
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleReject(e, n.id)}
                      className="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 text-[var(--color-text)] opacity-80 border border-white/10 hover:bg-white/10"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {profileUser && (
        <ProfileModal user={profileUser} onClose={() => setProfileUserId(null)} />
      )}
    </div>
  );
}
