import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface QuoteModalContextValue {
  signalId: string | null;
  openQuoteModal: (signalId: string) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [signalId, setSignalId] = useState<string | null>(null);

  const openQuoteModal = useCallback((id: string) => {
    setSignalId(id);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setSignalId(null);
  }, []);

  return (
    <QuoteModalContext.Provider
      value={{ signalId, openQuoteModal, closeQuoteModal }}
    >
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal(): QuoteModalContextValue {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error('useQuoteModal must be used within QuoteModalProvider');
  return ctx;
}
