import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFeed } from '../context/FeedContext';
import { SignalCard } from '../components/SignalCard';
import { MOCK_USERS } from '../mock/data';
import { Search as SearchIcon, User, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

const people = MOCK_USERS.filter((u) => u.id !== 'me');

function getRadarPosition(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const radius = 35 + (index % 3) * 15;
  return {
    x: 50 + (radius / 55) * Math.cos(angle) * 45,
    y: 50 + (radius / 55) * Math.sin(angle) * 45,
  };
}

export function SearchPage() {
  const [mainTab, setMainTab] = useState<'search' | 'find'>('search');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'signals' | 'people'>('signals');
  const [distanceKm, setDistanceKm] = useState(50);
  const [ageMin, setAgeMin] = useState(25);
  const [ageMax, setAgeMax] = useState(40);
  const [lookingForFilter, setLookingForFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const { signals } = useFeed();
  const navigate = useNavigate();

  const filteredSignals = useMemo(() => {
    if (!query.trim()) return signals.slice(0, 15);
    const q = query.toLowerCase();
    return signals.filter(
      (s) =>
        s.body.toLowerCase().includes(q) ||
        (s.prompt || '').toLowerCase().includes(q) ||
        s.authorUsername.toLowerCase().includes(q)
    );
  }, [signals, query]);

  const filteredPeople = useMemo(() => {
    let list = people;
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((u) => u.username.toLowerCase().includes(q) || u.mbti.toLowerCase().includes(q));
    }
    return list.slice(0, 20);
  }, [query]);

  const signalsNearby = signals.slice(0, 5);

  return (
    <div className="px-4 md:px-6 pb-6">
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMainTab('search')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium ${
            mainTab === 'search' ? 'bg-[#d4b483]/20 text-[#d4b483]' : 'bg-white/5 text-[#a3a3a3]'
          }`}
        >
          Search
        </button>
        <button
          type="button"
          onClick={() => setMainTab('find')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium ${
            mainTab === 'find' ? 'bg-[#d4b483]/20 text-[#d4b483]' : 'bg-white/5 text-[#a3a3a3]'
          }`}
        >
          Find
        </button>
      </div>

      {mainTab === 'search' ? (
        <>
          <div className="relative mb-4">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a3a3a3]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Signals, people, ideas..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4b483]/50"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm text-[#a3a3a3] hover:text-[#d4b483] mb-4"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Advanced filters
          </button>
          {showFilters && (
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-6 space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Distance: {distanceKm} km</label>
                <input type="range" min={5} max={200} value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} className="w-full accent-[#d4b483]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Age: {ageMin} – {ageMax}</label>
                <div className="flex gap-2 items-center">
                  <input type="number" min={18} max={99} value={ageMin} onChange={(e) => setAgeMin(Number(e.target.value))} className="w-20 bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                  <span className="text-[#a3a3a3]">–</span>
                  <input type="number" min={18} max={99} value={ageMax} onChange={(e) => setAgeMax(Number(e.target.value))} className="w-20 bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Looking for</label>
                <select value={lookingForFilter} onChange={(e) => setLookingForFilter(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white text-sm">
                  <option value="">Any</option>
                  <option value="Relationship">Relationship</option>
                  <option value="Something casual">Something casual</option>
                  <option value="Friends first">Friends first</option>
                </select>
              </div>
            </div>
          )}
          <div className="flex gap-2 mb-6">
            <button type="button" onClick={() => setActiveTab('signals')} className={`px-4 py-2 rounded-xl text-sm ${activeTab === 'signals' ? 'bg-[#d4b483]/20 text-[#d4b483]' : 'bg-white/5 text-[#a3a3a3]'}`}>Signals</button>
            <button type="button" onClick={() => setActiveTab('people')} className={`px-4 py-2 rounded-xl text-sm ${activeTab === 'people' ? 'bg-[#d4b483]/20 text-[#d4b483]' : 'bg-white/5 text-[#a3a3a3]'}`}>People</button>
          </div>
          {activeTab === 'signals' ? (
            <div className="space-y-4">
              {filteredSignals.length === 0 ? <p className="text-[#a3a3a3] text-sm py-8 text-center">No signals match.</p> : filteredSignals.map((signal) => <SignalCard key={signal.id} signal={signal} />)}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredPeople.map((user) => (
                <button key={user.id} type="button" onClick={() => navigate(`/profile/${user.id}`)} className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left">
                  <div className="w-12 h-12 rounded-full bg-[#d4b483]/20 flex items-center justify-center"><User className="w-6 h-6 text-[#d4b483]" /></div>
                  <div>
                    <p className="font-medium text-white">{user.username}</p>
                    <p className="text-xs text-[#d4b483] font-mono">{user.mbti}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center">
          <p className="text-[#a3a3a3] text-sm mb-6 w-full text-left">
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
              <motion.circle cx="50" cy="50" r="4" fill="#d4b483" opacity="0.8" animate={{ opacity: [0.8, 0.4, 0.8] }} transition={{ duration: 2, repeat: Infinity }} />
              {people.map((user, i) => {
                const { x, y } = getRadarPosition(i, people.length);
                return (
                  <g key={user.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/profile/${user.id}`)}>
                    <motion.circle cx={x} cy={y} r="5" fill="#d4b483" fillOpacity="0.4" animate={{ r: [5, 6, 5] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
                  </g>
                );
              })}
            </motion.svg>
          </div>
          <div className="w-full space-y-4">
            <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">People nearby</p>
            {people.slice(0, 5).map((user) => (
              <motion.button key={user.id} type="button" onClick={() => navigate(`/profile/${user.id}`)} className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-left" whileTap={{ scale: 0.98 }}>
                <div className="w-12 h-12 rounded-full bg-[#d4b483]/20 flex items-center justify-center shrink-0 text-[#d4b483] font-serif font-bold">{user.username.slice(0, 1)}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white">{user.username}</p>
                  <p className="text-xs text-[#d4b483] font-mono">{user.mbti}</p>
                </div>
                <p className="text-xs text-[#a3a3a3]">{user.depthScore ?? 0}% match</p>
              </motion.button>
            ))}
            <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mt-6">Signals nearby</p>
            {signalsNearby.length === 0 ? <p className="text-[#a3a3a3] text-sm py-4">No signals nearby.</p> : signalsNearby.map((signal) => <SignalCard key={signal.id} signal={signal} />)}
          </div>
        </div>
      )}
    </div>
  );
}
