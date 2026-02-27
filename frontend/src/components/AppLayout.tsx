import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { CreateSignalModal } from './CreateSignalModal';
import { QuoteModal } from './QuoteModal';
import { ChallengeModal } from './ChallengeModal';
import {
  Compass,
  Radio,
  MessageCircle,
  Heart,
  User,
  Plus,
  Bell,
  Search,
} from 'lucide-react';

const TABS = [
  { path: '/feed', label: 'Feed', icon: Radio },
  { path: '/explore', label: 'Explore', icon: Compass },
  { path: '/chat', label: 'Chat', icon: MessageCircle },
  { path: '/match', label: 'Match', icon: Heart },
] as const;

const PAGE_TITLES: Record<string, string> = {
  '/feed': 'Feed',
  '/explore': 'Explore',
  '/chat': 'Chat',
  '/match': 'Match',
  '/profile': 'Profile',
  '/settings': 'Settings',
  '/notif': 'Notifications',
};

function getPageTitle(pathname: string): string {
  if (pathname === '/profile/tests') return 'Psychological tests';
  if (pathname.startsWith('/profile/') && pathname !== '/profile') return 'Profile';
  if (pathname.startsWith('/match/')) return 'Chat';
  return PAGE_TITLES[pathname] ?? 'Persona';
}

const NAV_HEIGHT = 72;

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const isFeed = pathname === '/feed';
  const isExplore = pathname === '/explore';
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const pageTitle = getPageTitle(pathname);

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <header className="sticky top-0 z-30 flex items-center justify-between p-4 md:p-6 border-b border-[var(--color-border)] shrink-0 glass-panel">
        <h1 className="text-xl font-serif font-bold tracking-tight text-[var(--color-text)]">
          {pageTitle}
        </h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/explore', { state: { openSearch: true } })}
            className="w-9 h-9 rounded-full bg-[var(--color-fill-subtle)] flex items-center justify-center text-[var(--color-text)] opacity-70 hover:opacity-100 hover:text-[var(--color-gold)] transition-colors border border-[var(--color-border)]"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          {(isFeed || isExplore) && (
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
className="w-10 h-10 rounded-full bg-[var(--color-fill-subtle)] flex items-center justify-center text-[var(--color-text)] hover:opacity-90 transition-colors border border-[var(--color-border)]"
            aria-label="New signal"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/notif')}
            className="w-9 h-9 rounded-full bg-[var(--color-fill-subtle)] flex items-center justify-center text-[var(--color-text)] opacity-70 hover:opacity-100 hover:text-[var(--color-gold)] transition-colors relative border border-[var(--color-border)]"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-full bg-[var(--color-fill-subtle)] flex items-center justify-center text-[var(--color-text)] opacity-70 hover:opacity-100 hover:text-[var(--color-gold)] transition-colors border border-[var(--color-border)]"
            aria-label="Profile"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-none pt-4"
        style={{ paddingBottom: NAV_HEIGHT }}
      >
        <Outlet />
      </main>

      {/* iOS Telegram style: frosted glass bar with pill for active tab */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 flex justify-center px-4 pb-4 pt-2"
        style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 16px)' }}
      >
        <div className="flex items-center justify-around h-14 px-2 rounded-2xl max-w-md w-full border border-[var(--color-border)] shadow-2xl glass-tabbar">
          {TABS.map(({ path, label, icon: Icon }) => {
            const active = pathname === path || (path === '/chat' && pathname.startsWith('/match/'));
            return (
              <button
                key={path}
                type="button"
                onClick={() => navigate(path)}
                className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] py-2 rounded-xl transition-all duration-200 ${
                  active ? 'bg-[var(--color-gold)]/15' : 'hover:bg-[var(--color-fill-subtle)]'
                }`}
              >
                <Icon
                  className={`w-6 h-6 ${active ? 'text-[var(--color-gold)]' : 'text-[var(--color-text)] opacity-70'}`}
                />
                <span
                  className={`text-[10px] font-medium ${active ? 'text-[var(--color-gold)]' : 'text-[var(--color-text)] opacity-70'}`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <CreateSignalModal open={createModalOpen} onClose={() => setCreateModalOpen(false)} />
      <QuoteModal />
      <ChallengeModal />
    </div>
  );
}
