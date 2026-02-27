import { useNavigate } from 'react-router-dom';
import { useNotif } from '../context/NotifContext';
import { User, Zap } from 'lucide-react';

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffM = Math.floor((now.getTime() - d.getTime()) / 60000);
  const diffH = Math.floor((now.getTime() - d.getTime()) / 3600000);
  if (diffM < 60) return `${diffM}m ago`;
  if (diffH < 24) return `${diffH}h ago`;
  return d.toLocaleDateString();
}

export function NotifPage() {
  const navigate = useNavigate();
  const { notifs, markRead } = useNotif();

  return (
    <div className="px-4 md:px-6 pb-6">
      <p className="text-[var(--color-text)] opacity-80 text-sm mb-6">
        Blinks, follows, and challenges.
      </p>
      {notifs.length === 0 ? (
        <p className="text-[var(--color-text)] opacity-80 text-sm py-8 text-center">No notifications yet.</p>
      ) : (
        <div className="space-y-2">
          {notifs.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                markRead(n.id);
                if (n.type === 'blink' || n.type === 'follow') navigate(`/profile/${n.fromUserId}`);
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-colors ${
                n.read ? 'bg-white/5 border-white/10' : 'bg-[var(--color-gold)]/10 border-[var(--color-gold)]/20'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center shrink-0">
                {n.type === 'blink' ? <Zap className="w-5 h-5 text-[var(--color-gold)]" /> : <User className="w-5 h-5 text-[var(--color-gold)]" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[var(--color-text)] font-medium">
                  {n.type === 'blink' && `${n.fromUsername} blinked you`}
                  {n.type === 'blink_sent' && `You blinked ${n.targetUsername ?? 'them'}`}
                  {n.type === 'follow' && `${n.fromUsername} followed you`}
                  {n.type === 'challenge' && `${n.fromUsername} challenged a signal`}
                </p>
                <p className="text-xs text-[var(--color-text)] opacity-70">{formatTime(n.createdAt)}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
