import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface FloatingTabItem<T extends string = string> {
  id: T;
  label: string;
  icon?: LucideIcon;
}

interface FloatingTabBarProps<T extends string> {
  tabs: FloatingTabItem<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  /** Optional extra button (e.g. Search) on the right - not a tab, just an action */
  extraAction?: { icon: LucideIcon; label: string; onClick: () => void };
  className?: string;
}

export function FloatingTabBar<T extends string>({
  tabs,
  activeId,
  onSelect,
  extraAction,
  className = '',
}: FloatingTabBarProps<T>) {
  return (
    <div
      className={`sticky top-0 z-20 -mx-4 px-4 pt-0 pb-1.5 flex justify-center ${className}`}
      style={{ marginTop: '-0.65rem' }}
    >
      <div className="flex items-center gap-0.5 p-1 rounded-xl border border-white/10 w-fit max-w-full overflow-x-auto bg-surface">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className={`flex items-center justify-center gap-1.5 min-w-0 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 shrink-0 whitespace-nowrap ${
                active ? 'bg-white/15 text-[var(--color-gold)]' : 'bg-white/5 text-[#a3a3a3] hover:bg-white/10 hover:text-[var(--color-text)]'
              }`}
            >
              {Icon && <Icon className="w-4 h-4 shrink-0" />}
              <span className="truncate">{label}</span>
            </button>
          );
        })}
        {extraAction && (
          <button
            type="button"
            onClick={extraAction.onClick}
            className="flex items-center justify-center gap-1 p-2 rounded-lg bg-[#1a1a1a] text-[#a3a3a3] hover:bg-white/10 hover:text-[var(--color-gold)] transition-all shrink-0"
            aria-label={extraAction.label}
          >
            <extraAction.icon className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
