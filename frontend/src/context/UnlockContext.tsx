import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface UnlockContextValue {
  unlockedByBlinkBack: string[];
  addUnlockedByBlinkBack: (userId: string) => void;
}

const UnlockContext = createContext<UnlockContextValue | null>(null);

export function UnlockProvider({ children }: { children: ReactNode }) {
  const [unlockedByBlinkBack, setUnlockedByBlinkBack] = useState<string[]>([]);

  const addUnlockedByBlinkBack = useCallback((userId: string) => {
    setUnlockedByBlinkBack((prev) => (prev.includes(userId) ? prev : [...prev, userId]));
  }, []);

  return (
    <UnlockContext.Provider value={{ unlockedByBlinkBack, addUnlockedByBlinkBack }}>
      {children}
    </UnlockContext.Provider>
  );
}

export function useUnlock(): UnlockContextValue {
  const ctx = useContext(UnlockContext);
  if (!ctx) throw new Error('useUnlock must be used within UnlockProvider');
  return ctx;
}
