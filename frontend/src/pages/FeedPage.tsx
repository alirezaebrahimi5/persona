import { useState } from 'react';
import { useFeed } from '../context/FeedContext';
import { useFollow } from '../context/FollowContext';
import { SignalCard } from '../components/SignalCard';
import { FloatingTabBar } from '../components/FloatingTabBar';

export function FeedPage() {
  const { signals } = useFeed();
  const { following } = useFollow();
  const [tab, setTab] = useState<'all' | 'following'>('all');

  const feedSignals = tab === 'following'
    ? signals.filter((s) => following.has(s.authorId))
    : signals;

  return (
    <div className="px-4 md:px-6 pb-6">
      <FloatingTabBar
        tabs={[
          { id: 'all', label: 'All' },
          { id: 'following', label: 'Following' },
        ]}
        activeId={tab}
        onSelect={setTab}
      />
      <div className="space-y-4 mt-2">
      {feedSignals.length === 0 ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center text-center p-6">
          <p className="text-[#a3a3a3] mb-4">No signals yet.</p>
          <p className="text-sm text-[#737373]">
            Post an idea, value, or belief. Attraction starts with signal.
          </p>
        </div>
      ) : (
        feedSignals.map((signal) => (
          <SignalCard key={signal.id} signal={signal} />
        ))
      )}
      </div>
    </div>
  );
}
