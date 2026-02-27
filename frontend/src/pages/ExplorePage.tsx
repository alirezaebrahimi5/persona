import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useFeed } from '../context/FeedContext';
import { SignalCard } from '../components/SignalCard';
import { SearchFindPanel } from '../components/SearchFindPanel';
import { FloatingTabBar } from '../components/FloatingTabBar';
import { Flame, Sparkles, Search, ArrowLeft } from 'lucide-react';

const EXPLORE_TABS = [
  { id: 'trending', label: 'Trending', icon: Flame },
  { id: 'resonant', label: 'Resonated', icon: Sparkles },
] as const;
type ExploreTabId = (typeof EXPLORE_TABS)[number]['id'];

const TOAST_DURATION_MS = 2200;

export function ExplorePage() {
  const { signals } = useFeed();
  const navigate = useNavigate();
  const location = useLocation();
  const [filter, setFilter] = useState<ExploreTabId>('trending');
  const [showSearchFind, setShowSearchFind] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Open search from global app bar button (location state)
  useEffect(() => {
    if (location.pathname === '/explore' && (location.state as { openSearch?: boolean })?.openSearch) {
      setShowSearchFind(true);
      setToast('Find & Search');
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.pathname, location.state, navigate]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), TOAST_DURATION_MS);
    return () => clearTimeout(t);
  }, [toast]);

  const sorted =
    filter === 'trending'
      ? [...signals].sort(
          (a, b) =>
            b.upvotes + b.resonates * 2 - (a.upvotes + a.resonates * 2)
        )
      : [...signals].sort((a, b) => b.resonates - a.resonates);

  const handleSearchClick = () => {
    setToast('Find & Search');
    setShowSearchFind(true);
  };

  return (
    <div className="px-4 md:px-6 pb-6">
      {/* Toast */}
      {toast && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-surface border border-white/15 backdrop-blur-md text-[var(--color-text)] text-sm font-medium shadow-lg transition-opacity duration-200"
          role="status"
          aria-live="polite"
        >
          {toast}
        </div>
      )}

      <p className="text-[var(--color-text)] opacity-80 text-sm mb-4">
        Discover ideas by depth and resonance. No swipe—just signal.
      </p>

      {showSearchFind ? (
        <>
          <button
            type="button"
            onClick={() => setShowSearchFind(false)}
            className="flex items-center gap-2 text-sm text-[var(--color-text)] opacity-80 hover:text-[var(--color-gold)] mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to explore
          </button>
          <SearchFindPanel />
        </>
      ) : (
        <>
          <FloatingTabBar
            tabs={[...EXPLORE_TABS]}
            activeId={filter}
            onSelect={setFilter}
            extraAction={{ icon: Search, label: 'Find & Search', onClick: handleSearchClick }}
          />
          <div className="space-y-4 mt-2">
            {sorted.map((signal) => (
              <SignalCard key={signal.id} signal={signal} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
