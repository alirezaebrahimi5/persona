import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  LogOut,
  Compass,
  Radio,
  Search,
  Users,
  MessageCircle,
  User,
  Plus,
} from 'lucide-react';

type TabId = 'explore' | 'feed' | 'search' | 'find' | 'match';

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'feed', label: 'Feed', icon: Radio },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'find', label: 'Find', icon: Users },
  { id: 'match', label: 'Match', icon: MessageCircle },
];

export function HomePage() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>('feed');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 shrink-0">
        <h1 className="text-xl font-serif font-bold tracking-tight text-white">
          Persona
        </h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#a3a3a3] hover:bg-white/15 transition-colors"
            aria-label="Profile"
          >
            <User className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-9 h-9 rounded flex items-center justify-center text-[#a3a3a3] hover:text-white hover:bg-white/5 transition-colors border border-white/10"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Signal Feed section */}
      <section className="px-4 md:px-6 pt-6 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
            Signal Feed
          </h2>
          <button
            type="button"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Add to feed"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Main feed content area - empty state */}
      <main className="flex-1 min-h-0 bg-[#0a0a0a] overflow-auto">
        <div className="min-h-[40vh] flex items-center justify-center p-6">
          <p className="text-[#a3a3a3] text-sm text-center">
            No signals yet. Add content or explore to fill your feed.
          </p>
        </div>
      </main>

      {/* Bottom navigation */}
      <nav className="shrink-0 border-t border-white/10 bg-[#0a0a0a]/95 backdrop-blur-sm px-2 pb-4 pt-2">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className="flex flex-col items-center justify-center gap-1 min-w-[56px] py-2 text-xs transition-colors"
            >
              <Icon
                className={`w-6 h-6 ${
                  activeTab === id ? 'text-white' : 'text-[#a3a3a3]'
                }`}
              />
              <span
                className={
                  activeTab === id ? 'text-white font-medium' : 'text-[#a3a3a3]'
                }
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
