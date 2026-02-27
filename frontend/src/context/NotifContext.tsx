import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type NotifType = 'blink' | 'blink_sent' | 'follow' | 'challenge';

export interface NotifItem {
  id: string;
  type: NotifType;
  fromUserId: string;
  fromUsername: string;
  targetUserId?: string;
  targetUsername?: string;
  signalId?: string;
  challengeBody?: string;
  createdAt: string;
  read: boolean;
}

interface NotifContextValue {
  notifs: NotifItem[];
  addNotif: (n: Omit<NotifItem, 'id' | 'createdAt' | 'read'>) => void;
  markRead: (id: string) => void;
  removeNotif: (id: string) => void;
}

const NotifContext = createContext<NotifContextValue | null>(null);

const MOCK_NOTIFS: NotifItem[] = [
  {
    id: 'n1',
    type: 'blink',
    fromUserId: 'u2',
    fromUsername: 'QuietStorm',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: 'n2',
    type: 'follow',
    fromUserId: 'u3',
    fromUsername: 'Architect',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
];

export function NotifProvider({ children }: { children: ReactNode }) {
  const [notifs, setNotifs] = useState<NotifItem[]>(MOCK_NOTIFS);

  const addNotif = useCallback((n: Omit<NotifItem, 'id' | 'createdAt' | 'read'>) => {
    setNotifs((prev) => [
      {
        ...n,
        id: `n${Date.now()}`,
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const markRead = useCallback((id: string) => {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const removeNotif = useCallback((id: string) => {
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotifContext.Provider value={{ notifs, addNotif, markRead, removeNotif }}>
      {children}
    </NotifContext.Provider>
  );
}

export function useNotif(): NotifContextValue {
  const ctx = useContext(NotifContext);
  if (!ctx) throw new Error('useNotif must be used within NotifProvider');
  return ctx;
}
