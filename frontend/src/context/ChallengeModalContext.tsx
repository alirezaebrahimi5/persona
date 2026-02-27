import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface ChallengeModalContextValue {
  signalId: string | null;
  signalAuthorId: string | null;
  openChallengeModal: (signalId: string, signalAuthorId: string) => void;
  closeChallengeModal: () => void;
}

const ChallengeModalContext = createContext<ChallengeModalContextValue | null>(null);

export function ChallengeModalProvider({ children }: { children: ReactNode }) {
  const [signalId, setSignalId] = useState<string | null>(null);
  const [signalAuthorId, setSignalAuthorId] = useState<string | null>(null);

  const openChallengeModal = useCallback((sid: string, authorId: string) => {
    setSignalId(sid);
    setSignalAuthorId(authorId);
  }, []);

  const closeChallengeModal = useCallback(() => {
    setSignalId(null);
    setSignalAuthorId(null);
  }, []);

  return (
    <ChallengeModalContext.Provider value={{ signalId, signalAuthorId, openChallengeModal, closeChallengeModal }}>
      {children}
    </ChallengeModalContext.Provider>
  );
}

export function useChallengeModal(): ChallengeModalContextValue {
  const ctx = useContext(ChallengeModalContext);
  if (!ctx) throw new Error('useChallengeModal must be used within ChallengeModalProvider');
  return ctx;
}
