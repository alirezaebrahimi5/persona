import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Signal, VoteType, Quote, QuoteIntent } from '../types';
import {
  MOCK_SIGNALS,
  MOCK_MY_VOTES,
  MOCK_QUOTES,
  CURRENT_USER_ID,
} from '../mock/data';

interface FeedContextValue {
  signals: Signal[];
  myVotes: Record<string, VoteType | null>;
  quotesBySignal: Record<string, Quote[]>;
  setVote: (signalId: string, type: VoteType | null) => void;
  addSignal: (signal: Omit<Signal, 'id' | 'createdAt' | 'upvotes' | 'downvotes' | 'resonates' | 'challenges' | 'quoteCount'>) => void;
  addQuote: (signalId: string, intent: QuoteIntent, body: string, authorUsername: string) => void;
  getQuotes: (signalId: string) => Quote[];
}

const FeedContext = createContext<FeedContextValue | null>(null);

export function FeedProvider({ children }: { children: React.ReactNode }) {
  const [signals, setSignals] = useState<Signal[]>(MOCK_SIGNALS);
  const [myVotes, setMyVotesState] = useState<Record<string, VoteType | null>>(() => ({
    ...MOCK_MY_VOTES,
  }));
  const [quotes, setQuotes] = useState<Quote[]>(MOCK_QUOTES);

  const quotesBySignal = React.useMemo(() => {
    const map: Record<string, Quote[]> = {};
    quotes.forEach((q) => {
      if (!map[q.signalId]) map[q.signalId] = [];
      map[q.signalId].push(q);
    });
    return map;
  }, [quotes]);

  const setVote = useCallback(
    (signalId: string, type: VoteType | null) => {
      const prevVote = myVotes[signalId] ?? null;
      setMyVotesState((prev) => ({ ...prev, [signalId]: type }));
      setSignals((prev) =>
        prev.map((s) => {
          if (s.id !== signalId) return s;
          const next = { ...s };
          if (prevVote === 'up') next.upvotes = Math.max(0, next.upvotes - 1);
          if (prevVote === 'down') next.downvotes = Math.max(0, next.downvotes - 1);
          if (prevVote === 'resonate') next.resonates = Math.max(0, next.resonates - 1);
          if (prevVote === 'challenge') next.challenges = Math.max(0, next.challenges - 1);
          if (type === 'up') next.upvotes += 1;
          if (type === 'down') next.downvotes += 1;
          if (type === 'resonate') next.resonates += 1;
          if (type === 'challenge') next.challenges += 1;
          return next;
        })
      );
    },
    [myVotes]
  );

  const addSignal = useCallback(
    (signal: Omit<Signal, 'id' | 'createdAt' | 'upvotes' | 'downvotes' | 'resonates' | 'challenges' | 'quoteCount'>) => {
      const newSignal: Signal = {
        ...signal,
        id: `s${Date.now()}`,
        createdAt: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0,
        resonates: 0,
        challenges: 0,
        quoteCount: 0,
      };
      setSignals((prev) => [newSignal, ...prev]);
    },
    []
  );

  const addQuote = useCallback(
    (signalId: string, intent: QuoteIntent, body: string, authorUsername: string) => {
      const newQuote: Quote = {
        id: `q${Date.now()}`,
        signalId,
        authorId: CURRENT_USER_ID,
        authorUsername,
        intent,
        body,
        createdAt: new Date().toISOString(),
      };
      setQuotes((prev) => [...prev, newQuote]);
      setSignals((prev) =>
        prev.map((s) =>
          s.id === signalId ? { ...s, quoteCount: s.quoteCount + 1 } : s
        )
      );
    },
    []
  );

  const getQuotes = useCallback(
    (signalId: string) => quotesBySignal[signalId] ?? [],
    [quotesBySignal]
  );

  const value: FeedContextValue = {
    signals,
    myVotes,
    quotesBySignal,
    setVote,
    addSignal,
    addQuote,
    getQuotes,
  };

  return (
    <FeedContext.Provider value={value}>{children}</FeedContext.Provider>
  );
}

export function useFeed(): FeedContextValue {
  const ctx = useContext(FeedContext);
  if (!ctx) throw new Error('useFeed must be used within FeedProvider');
  return ctx;
}
