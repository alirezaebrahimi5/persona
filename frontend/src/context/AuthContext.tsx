import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User } from '../types';

interface LoginData {
  email: string;
  username: string;
  mbti: string;
  ageRange?: string;
  birthday?: string;
  location?: string;
  lookingFor?: string;
  relationshipGoal?: string;
  hobbies?: string[];
  interests?: string[];
  favoriteBooks?: string;
  favoriteMovies?: string;
  height?: string;
  education?: string;
  occupation?: string;
  drinking?: string;
  smoking?: string;
  exercise?: string;
  religion?: string;
  languages?: string[];
  aboutMe?: string;
  bio?: string;
  profileImageUrl?: string;
  gallery?: string[];
  psychResults?: User['psychResults'];
}

interface AuthContextValue {
  user: User | null;
  login: (data: LoginData) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
}

const AUTH_STORAGE_KEY = 'persona_user';

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as User;
    return data?.id && data?.email && data?.username && data?.mbti ? data : null;
  } catch {
    return null;
  }
}

function writeStoredUser(user: User | null): void {
  try {
    if (user) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // ignore
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser);

  const login = useCallback(async (data: LoginData) => {
    const u: User = {
      id: 'me',
      email: data.email,
      username: data.username,
      mbti: data.mbti,
      ageRange: data.ageRange,
      birthday: data.birthday,
      location: data.location,
      lookingFor: data.lookingFor,
      relationshipGoal: data.relationshipGoal,
      hobbies: data.hobbies,
      interests: data.interests,
      favoriteBooks: data.favoriteBooks,
      favoriteMovies: data.favoriteMovies,
      height: data.height,
      education: data.education,
      occupation: data.occupation,
      drinking: data.drinking,
      smoking: data.smoking,
      exercise: data.exercise,
      religion: data.religion,
      languages: data.languages,
      aboutMe: data.aboutMe,
      bio: data.bio,
      profileImageUrl: data.profileImageUrl,
      gallery: data.gallery,
      psychResults: data.psychResults,
    };
    setUser(u);
    writeStoredUser(u);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    writeStoredUser(null);
  }, []);

  const updateUser = useCallback((patch: Partial<User>) => {
    setUser((prev) => {
      const next = prev ? { ...prev, ...patch } : null;
      writeStoredUser(next);
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
