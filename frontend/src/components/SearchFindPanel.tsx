import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFeed } from '../context/FeedContext';
import { SignalCard } from './SignalCard';
import { FloatingTabBar } from './FloatingTabBar';
import { MOCK_USERS } from '../mock/data';
import { Search as SearchIcon, User, SlidersHorizontal, Compass } from 'lucide-react';
import { motion } from 'motion/react';

const people = MOCK_USERS.filter((u) => u.id !== 'me');

const MBTI_OPTIONS = ['INTJ', 'INTP', 'INFJ', 'INFP', 'ISTJ', 'ISTP', 'ISFJ', 'ISFP', 'ENTJ', 'ENTP', 'ENFJ', 'ENFP', 'ESTJ', 'ESTP', 'ESFJ', 'ESFP'];
const RELATIONSHIP_GOALS = ['Long-term', 'Short-term', 'Friends first', 'Something casual', 'See where it goes'];
const SIGNAL_SORT_OPTIONS = [
  { id: 'recent', label: 'Most recent' },
  { id: 'resonated', label: 'Most resonated' },
  { id: 'upvotes', label: 'Most upvotes' },
  { id: 'challenges', label: 'Most challenges' },
] as const;

function getRadarPosition(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const radius = 35 + (index % 3) * 15;
  return {
    x: 50 + (radius / 55) * Math.cos(angle) * 45,
    y: 50 + (radius / 55) * Math.sin(angle) * 45,
  };
}

export function SearchFindPanel() {
  const [mainTab, setMainTab] = useState<'search' | 'find'>('search');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'signals' | 'people'>('signals');
  const [distanceKm, setDistanceKm] = useState(50);
  const [ageMin, setAgeMin] = useState(25);
  const [ageMax, setAgeMax] = useState(40);
  const [lookingForFilter, setLookingForFilter] = useState('');
  const [relationshipGoalFilter, setRelationshipGoalFilter] = useState('');
  const [mbtiFilter, setMbtiFilter] = useState('');
  const [minDepthScore, setMinDepthScore] = useState(0);
  const [signalSort, setSignalSort] = useState<typeof SIGNAL_SORT_OPTIONS[number]['id']>('recent');
  const [hasPhotoFilter, setHasPhotoFilter] = useState<'any' | 'yes'>('any');
  const [languageFilter, setLanguageFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const { signals } = useFeed();
  const navigate = useNavigate();

  const filteredSignals = useMemo(() => {
    let list = signals;
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) =>
          s.body.toLowerCase().includes(q) ||
          (s.prompt || '').toLowerCase().includes(q) ||
          s.authorUsername.toLowerCase().includes(q)
      );
    }
    if (mbtiFilter) {
      list = list.filter((s) => s.authorMbti === mbtiFilter);
    }
    const sorted = [...list].sort((a, b) => {
      switch (signalSort) {
        case 'recent':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'resonated':
          return b.resonates - a.resonates;
        case 'upvotes':
          return b.upvotes - a.upvotes;
        case 'challenges':
          return b.challenges - a.challenges;
        default:
          return 0;
      }
    });
    return sorted.slice(0, 30);
  }, [signals, query, mbtiFilter, signalSort]);

  const filteredPeople = useMemo(() => {
    let list = people;
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((u) => u.username.toLowerCase().includes(q) || u.mbti.toLowerCase().includes(q));
    }
    if (mbtiFilter) list = list.filter((u) => u.mbti === mbtiFilter);
    if (minDepthScore > 0) list = list.filter((u) => (u.depthScore ?? 0) >= minDepthScore);
    if (lookingForFilter) list = list.filter((u) => u.lookingFor === lookingForFilter);
    if (relationshipGoalFilter) list = list.filter((u) => u.relationshipGoal === relationshipGoalFilter);
    if (hasPhotoFilter === 'yes') list = list.filter((u) => u.profileImageUrl?.trim());
    if (languageFilter.trim()) {
      const lang = languageFilter.toLowerCase().trim();
      list = list.filter((u) => u.languages?.some((l) => l.toLowerCase().includes(lang)));
    }
    return list.slice(0, 25);
  }, [query, mbtiFilter, minDepthScore, lookingForFilter, relationshipGoalFilter, hasPhotoFilter, languageFilter]);

  const signalsNearby = signals.slice(0, 5);

  return (
    <>
      <FloatingTabBar
        tabs={[
          { id: 'search', label: 'Search', icon: SearchIcon },
          { id: 'find', label: 'Find', icon: Compass },
        ]}
        activeId={mainTab}
        onSelect={setMainTab}
      />

      {mainTab === 'search' ? (
        <>
          <div className="relative mb-4 mt-2">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text)] opacity-70" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Signals, people, ideas..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 focus:outline-none focus:border-[var(--color-gold)]/50"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm text-[var(--color-text)] opacity-80 hover:text-[var(--color-gold)] mb-4"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Advanced filters
          </button>
          {showFilters && (
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-6 space-y-4">
              <p className="text-xs font-mono text-[var(--color-text)] opacity-70 uppercase tracking-wider border-b border-white/10 pb-2 mb-1">Location &amp; basics</p>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Distance: {distanceKm} km</label>
                <input type="range" min={5} max={200} value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} className="w-full accent-[var(--color-gold)]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Age range: {ageMin} – {ageMax}</label>
                <div className="space-y-2">
                  <div>
                    <span className="text-[var(--color-text)] opacity-70 text-xs">Min: {ageMin}</span>
                    <input type="range" min={18} max={99} value={ageMin} onChange={(e) => setAgeMin(Math.min(Number(e.target.value), ageMax))} className="w-full h-2 accent-[var(--color-gold)]" />
                  </div>
                  <div>
                    <span className="text-[var(--color-text)] opacity-70 text-xs">Max: {ageMax}</span>
                    <input type="range" min={18} max={99} value={ageMax} onChange={(e) => setAgeMax(Math.max(Number(e.target.value), ageMin))} className="w-full h-2 accent-[var(--color-gold)]" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Looking for</label>
                <select value={lookingForFilter} onChange={(e) => setLookingForFilter(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-[var(--color-text)] text-sm">
                  <option value="">Any</option>
                  <option value="Relationship">Relationship</option>
                  <option value="Something casual">Something casual</option>
                  <option value="Friends first">Friends first</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Relationship goal</label>
                <select value={relationshipGoalFilter} onChange={(e) => setRelationshipGoalFilter(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-[var(--color-text)] text-sm">
                  <option value="">Any</option>
                  {RELATIONSHIP_GOALS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <p className="text-xs font-mono text-[var(--color-text)] opacity-70 uppercase tracking-wider border-b border-white/10 pb-2 mb-1 pt-2">Personality &amp; depth</p>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">MBTI type</label>
                <select value={mbtiFilter} onChange={(e) => setMbtiFilter(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-[var(--color-text)] text-sm">
                  <option value="">Any</option>
                  {MBTI_OPTIONS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Min depth score: {minDepthScore}%</label>
                <input type="range" min={0} max={100} value={minDepthScore} onChange={(e) => setMinDepthScore(Number(e.target.value))} className="w-full accent-[var(--color-gold)]" />
              </div>

              <p className="text-xs font-mono text-[var(--color-text)] opacity-70 uppercase tracking-wider border-b border-white/10 pb-2 mb-1 pt-2">People only</p>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Profile photo</label>
                <select value={hasPhotoFilter} onChange={(e) => setHasPhotoFilter(e.target.value as 'any' | 'yes')} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-[var(--color-text)] text-sm">
                  <option value="any">Any</option>
                  <option value="yes">Has photo</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Language</label>
                <input type="text" value={languageFilter} onChange={(e) => setLanguageFilter(e.target.value)} placeholder="e.g. English" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
              </div>

              <p className="text-xs font-mono text-[var(--color-text)] opacity-70 uppercase tracking-wider border-b border-white/10 pb-2 mb-1 pt-2">Signals sort</p>
              <div>
                <label className="block text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mb-2">Order by</label>
                <select value={signalSort} onChange={(e) => setSignalSort(e.target.value as typeof signalSort)} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-[var(--color-text)] text-sm">
                  {SIGNAL_SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
          <div className="flex gap-2 mb-6">
            <button type="button" onClick={() => setActiveTab('signals')} className={`px-4 py-2 rounded-xl text-sm ${activeTab === 'signals' ? 'bg-[var(--color-gold)]/20 text-[var(--color-gold)]' : 'bg-white/5 text-[var(--color-text)] opacity-80'}`}>Signals</button>
            <button type="button" onClick={() => setActiveTab('people')} className={`px-4 py-2 rounded-xl text-sm ${activeTab === 'people' ? 'bg-[var(--color-gold)]/20 text-[var(--color-gold)]' : 'bg-white/5 text-[var(--color-text)] opacity-80'}`}>People</button>
          </div>
          {activeTab === 'signals' ? (
            <div className="space-y-4">
              {filteredSignals.length === 0 ? <p className="text-[var(--color-text)] opacity-80 text-sm py-8 text-center">No signals match.</p> : filteredSignals.map((signal) => <SignalCard key={signal.id} signal={signal} />)}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredPeople.map((user) => (
                <button key={user.id} type="button" onClick={() => navigate(`/profile/${user.id}`)} className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center"><User className="w-6 h-6 text-[var(--color-gold)]" /></div>
                  <div>
                    <p className="font-medium text-[var(--color-text)]">{user.username}</p>
                    <p className="text-xs text-[var(--color-gold)] font-mono">{user.mbti}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center">
          <p className="text-[var(--color-text)] opacity-80 text-sm mb-6 w-full text-left">
            Radar of people and signals nearby. Tap a dot to view profile.
          </p>
          <div className="relative w-72 h-72 mb-8">
            <motion.svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="15" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <motion.circle cx="50" cy="50" r="4" fill="var(--color-gold)" opacity="0.8" animate={{ opacity: [0.8, 0.4, 0.8] }} transition={{ duration: 2, repeat: Infinity }} />
              {people.map((user, i) => {
                const { x, y } = getRadarPosition(i, people.length);
                return (
                  <g key={user.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/profile/${user.id}`)}>
                    <motion.circle cx={x} cy={y} r="5" fill="var(--color-gold)" fillOpacity="0.4" animate={{ r: [5, 6, 5] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
                  </g>
                );
              })}
            </motion.svg>
          </div>
          <div className="w-full space-y-4">
            <p className="text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider">People nearby</p>
            {people.slice(0, 5).map((user) => (
              <motion.button key={user.id} type="button" onClick={() => navigate(`/profile/${user.id}`)} className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-left" whileTap={{ scale: 0.98 }}>
                <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center shrink-0 text-[var(--color-gold)] font-serif font-bold">{user.username.slice(0, 1)}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text)]">{user.username}</p>
                  <p className="text-xs text-[var(--color-gold)] font-mono">{user.mbti}</p>
                </div>
                <p className="text-xs text-[var(--color-text)] opacity-80">{user.depthScore ?? 0}% match</p>
              </motion.button>
            ))}
            <p className="text-xs font-mono text-[var(--color-text)] opacity-80 uppercase tracking-wider mt-6">Signals nearby</p>
            {signalsNearby.length === 0 ? <p className="text-[var(--color-text)] opacity-80 text-sm py-4">No signals nearby.</p> : signalsNearby.map((signal) => <SignalCard key={signal.id} signal={signal} />)}
          </div>
        </div>
      )}
    </>
  );
}
