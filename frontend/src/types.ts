// Core types for Persona app (from doc)

export type VoteType = 'up' | 'down' | 'resonate' | 'challenge';

export type QuoteIntent =
  | 'philosophical_expansion'
  | 'personal_story'
  | 'counter_idea'
  | 'emotional_reflection'
  | 'future_projection';

export interface User {
  id: string;
  email: string;
  username: string;
  mbti: string;
  depthScore?: number;
  attachmentStyle?: string;
  conflictStyle?: string;
  ageRange?: string;
  birthday?: string;
  location?: string;
  lookingFor?: string;
  relationshipGoal?: string;
  // Extended dating profile
  hobbies?: string[];
  interests?: string[];
  favoriteBooks?: string;
  favoriteMovies?: string;
  height?: string;
  weight?: string;
  bodyType?: string;
  gender?: string;
  hairColor?: string;
  eyeColor?: string;
  education?: string;
  occupation?: string;
  drinking?: string;
  smoking?: string;
  exercise?: string;
  religion?: string;
  languages?: string[];
  aboutMe?: string;
  /** Short tagline or bio (one line) */
  bio?: string;
  /** Profile photo URL */
  profileImageUrl?: string;
  /** Gallery photo URLs */
  gallery?: string[];
  // Psychological test results (filled from /profile/tests)
  psychResults?: {
    attachmentStyle?: string;
    conflictStyle?: string;
    riskTolerance?: string;
    [key: string]: string | undefined;
  };
}

export interface Signal {
  id: string;
  authorId: string;
  authorUsername: string;
  authorMbti: string;
  prompt?: string; // optional, e.g. "My unpopular belief"
  body: string;
  createdAt: string; // ISO
  upvotes: number;
  downvotes: number;
  resonates: number;
  challenges: number;
  quoteCount: number;
}

export interface Vote {
  signalId: string;
  userId: string;
  type: VoteType;
}

export interface Quote {
  id: string;
  signalId: string;
  authorId: string;
  authorUsername: string;
  intent: QuoteIntent;
  body: string;
  createdAt: string;
}

export interface Match {
  userId: string;
  username: string;
  mbti: string;
  compatibilityScore: number; // 0-100
  stabilityPotential: number;
  growthPotential: number;
  resonancesExchanged: number;
  quotesExchanged: number;
  alignmentThresholdMet: boolean;
  unlocked: boolean;
  reasoning?: string[];
}

/** Match insight shown on swipe cards and in match profile modal */
export interface MatchInsight {
  compatibilityScore: number;
  reasoning: string[];
  stabilityPotential: number;
  growthPotential: number;
  dimensionScores?: { label: string; score: number }[];
}

export interface UserVote {
  signalId: string;
  type: VoteType | null;
}

export const QUOTE_INTENT_LABELS: Record<QuoteIntent, string> = {
  philosophical_expansion: 'Philosophical Expansion',
  personal_story: 'Personal Story',
  counter_idea: 'Counter-Idea',
  emotional_reflection: 'Emotional Reflection',
  future_projection: 'Future Projection',
};

export const SIGNAL_PROMPTS = [
  'My unpopular belief',
  'A life mistake that shaped me',
  'If I disappear for 1 year, I’ll…',
  'Marriage means ___',
  'I respect people who ___',
  'What I need from a partner',
  'I’m attracted to minds that ___',
  'A value I won’t compromise',
] as const;
