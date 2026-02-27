import type { User, Signal, Quote, Match, MatchInsight } from '../types';

// Current user id used in auth
export const CURRENT_USER_ID = 'me';

// Placeholder images (picsum.photos with seed for consistent per-user images)
function profileImage(id: string) {
  return `https://picsum.photos/seed/${id}-avatar/400/400`;
}
function galleryImage(id: string, index: number) {
  return `https://picsum.photos/seed/${id}-g${index}/600/400`;
}

export const MOCK_USERS: User[] = [
  { id: 'me', username: 'You', email: 'you@persona.app', mbti: 'INTJ', depthScore: 72, bio: 'Ideas over algorithms.', profileImageUrl: profileImage('me'), gallery: [galleryImage('me', 0), galleryImage('me', 1), galleryImage('me', 2)] },
  { id: 'u1', username: 'SocraticMind', email: 's1@mock.com', mbti: 'INTP', depthScore: 88, bio: 'Question everything. Especially this.', profileImageUrl: profileImage('u1'), gallery: [galleryImage('u1', 0), galleryImage('u1', 1), galleryImage('u1', 2), galleryImage('u1', 3)], gender: 'Man', height: "5'10\"", weight: '165 lbs', bodyType: 'Athletic', hairColor: 'Brown', eyeColor: 'Hazel' },
  { id: 'u2', username: 'QuietStorm', email: 's2@mock.com', mbti: 'INFJ', depthScore: 85, bio: 'Depth over small talk.', profileImageUrl: profileImage('u2'), gallery: [galleryImage('u2', 0), galleryImage('u2', 1), galleryImage('u2', 2)], gender: 'Woman', height: "5'6\"", weight: '130 lbs', bodyType: 'Slim', hairColor: 'Black', eyeColor: 'Brown' },
  { id: 'u3', username: 'Architect', email: 's3@mock.com', mbti: 'INTJ', depthScore: 90, bio: 'Building systems and questioning defaults.', profileImageUrl: profileImage('u3'), gallery: [galleryImage('u3', 0), galleryImage('u3', 1)], gender: 'Man', height: "6'0\"", bodyType: 'Average', hairColor: 'Blonde', eyeColor: 'Blue' },
  { id: 'u4', username: 'Empath', email: 's4@mock.com', mbti: 'ENFJ', depthScore: 78, bio: 'Feel the room. Then change it.', profileImageUrl: profileImage('u4'), gallery: [galleryImage('u4', 0), galleryImage('u4', 1), galleryImage('u4', 2)], gender: 'Woman', height: "5'5\"", hairColor: 'Auburn', eyeColor: 'Green' },
  { id: 'u5', username: 'Thinker', email: 's5@mock.com', mbti: 'ENTP', depthScore: 82, bio: 'Devil\'s advocate by default.', profileImageUrl: profileImage('u5'), gallery: [galleryImage('u5', 0), galleryImage('u5', 1)], gender: 'Man', bodyType: 'Athletic', hairColor: 'Brown', eyeColor: 'Brown' },
  { id: 'u6', username: 'DeepDiver', email: 's6@mock.com', mbti: 'INFJ', depthScore: 91, bio: 'Under the surface is where it gets interesting.', profileImageUrl: profileImage('u6'), gallery: [galleryImage('u6', 0), galleryImage('u6', 1), galleryImage('u6', 2), galleryImage('u6', 3)], gender: 'Woman', height: "5'7\"", hairColor: 'Brown', eyeColor: 'Hazel' },
  { id: 'u7', username: 'RationalHeart', email: 's7@mock.com', mbti: 'ENTJ', depthScore: 75, bio: 'Logic with a pulse.', profileImageUrl: profileImage('u7'), gallery: [galleryImage('u7', 0), galleryImage('u7', 1)], gender: 'Man', hairColor: 'Black', eyeColor: 'Dark brown' },
];

export const MOCK_SIGNALS: Signal[] = [
  {
    id: 's1',
    authorId: 'u1',
    authorUsername: 'SocraticMind',
    authorMbti: 'INTP',
    prompt: 'My unpopular belief',
    body: 'That most "self-improvement" is performance for an audience. Real growth is invisible and often looks like regression from the outside.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    upvotes: 124,
    downvotes: 12,
    resonates: 89,
    challenges: 23,
    quoteCount: 14,
  },
  {
    id: 's2',
    authorId: 'u2',
    authorUsername: 'QuietStorm',
    authorMbti: 'INFJ',
    prompt: 'A life mistake that shaped me',
    body: 'I spent years people-pleasing. The mistake was thinking I could earn love by being convenient. It taught me that boundaries are how you show up for yourself.',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    upvotes: 256,
    downvotes: 5,
    resonates: 201,
    challenges: 8,
    quoteCount: 31,
  },
  {
    id: 's3',
    authorId: 'u3',
    authorUsername: 'Architect',
    authorMbti: 'INTJ',
    prompt: 'I respect people who ___',
    body: 'Can change their mind when presented with better evidence. Intellectual humility is the rarest and most attractive trait.',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    upvotes: 412,
    downvotes: 18,
    resonates: 298,
    challenges: 45,
    quoteCount: 52,
  },
  {
    id: 's4',
    authorId: 'u4',
    authorUsername: 'Empath',
    authorMbti: 'ENFJ',
    prompt: 'What I need from a partner',
    body: 'Someone who doesn’t need me to perform happiness. Who can sit in silence without fixing. Who sees my depth and doesn’t pathologize it.',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    upvotes: 189,
    downvotes: 7,
    resonates: 167,
    challenges: 11,
    quoteCount: 22,
  },
  {
    id: 's5',
    authorId: 'u5',
    authorUsername: 'Thinker',
    authorMbti: 'ENTP',
    prompt: 'A value I won’t compromise',
    body: 'Honesty over harmony. I’d rather have one person who tells me the truth than a room full of people who tell me what I want to hear.',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 334,
    downvotes: 22,
    resonates: 245,
    challenges: 67,
    quoteCount: 41,
  },
  {
    id: 's6',
    authorId: 'u6',
    authorUsername: 'DeepDiver',
    authorMbti: 'INFJ',
    prompt: 'Marriage means ___',
    body: 'Choosing the same person again every morning, especially on days when the choice is hard. It’s a contract of mutual evolution.',
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    upvotes: 278,
    downvotes: 9,
    resonates: 212,
    challenges: 19,
    quoteCount: 38,
  },
];

export const MOCK_QUOTES: Quote[] = [
  {
    id: 'q1',
    signalId: 's1',
    authorId: 'u2',
    authorUsername: 'QuietStorm',
    intent: 'emotional_reflection',
    body: 'This hit. I’ve been calling it "quiet quitting on my own personality." So much of what I do is still for an invisible jury.',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'q2',
    signalId: 's2',
    authorId: 'u3',
    authorUsername: 'Architect',
    intent: 'counter_idea',
    body: 'Counter: Sometimes "boundaries" are just walls with a nicer name. The people who loved you through your people-pleasing might deserve a transition period too.',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
];

// User's votes (signalId -> type). Mutate for demo.
export const MOCK_MY_VOTES: Record<string, 'up' | 'down' | 'resonate' | 'challenge'> = {
  s1: 'resonate',
  s3: 'up',
};

// Match insights for swipe cards and profile modal (userId -> insight)
export const MOCK_MATCH_INSIGHTS: Record<string, MatchInsight> = {
  u1: {
    compatibilityScore: 86,
    stabilityPotential: 82,
    growthPotential: 90,
    reasoning: [
      'You both resonate with introverted, idea-driven communication.',
      'High overlap on values: intellectual humility and evidence-based thinking.',
      'Similar depth score; likely to enjoy long-form conversation.',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 88 },
      { label: 'Communication style', score: 92 },
      { label: 'Conflict approach', score: 78 },
      { label: 'Growth mindset', score: 90 },
    ],
  },
  u2: {
    compatibilityScore: 94,
    stabilityPotential: 88,
    growthPotential: 91,
    reasoning: [
      'Strong signal alignment: you both resonated on boundaries and people-pleasing.',
      'INFJ–INTJ pairing often shares depth and need for meaningful connection.',
      'Quotes exchanged show similar emotional vocabulary.',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 96 },
      { label: 'Communication style', score: 92 },
      { label: 'Conflict approach', score: 88 },
      { label: 'Growth mindset', score: 94 },
    ],
  },
  u3: {
    compatibilityScore: 89,
    stabilityPotential: 92,
    growthPotential: 85,
    reasoning: [
      'Same MBTI (INTJ); shared preference for logic and structure.',
      'You challenged each other’s signals in a constructive way.',
      'Stability potential is very high—good for long-term alignment.',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 90 },
      { label: 'Communication style', score: 88 },
      { label: 'Conflict approach', score: 94 },
      { label: 'Growth mindset', score: 84 },
    ],
  },
  u4: {
    compatibilityScore: 78,
    stabilityPotential: 80,
    growthPotential: 86,
    reasoning: [
      'Complementary styles: ENFJ brings warmth, you bring clarity.',
      'Shared interest in “what I need from a partner” signals.',
      'Growth potential is high; may balance each other well.',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 82 },
      { label: 'Communication style', score: 76 },
      { label: 'Conflict approach', score: 80 },
      { label: 'Growth mindset', score: 86 },
    ],
  },
  u5: {
    compatibilityScore: 84,
    stabilityPotential: 75,
    growthPotential: 93,
    reasoning: [
      'ENTP–INTJ: both love debate and intellectual honesty.',
      'Multiple resonances on “unpopular belief” and counter-performance ideas.',
      'Growth potential is very high; may push each other’s thinking.',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 86 },
      { label: 'Communication style', score: 90 },
      { label: 'Conflict approach', score: 72 },
      { label: 'Growth mindset', score: 92 },
    ],
  },
  u6: {
    compatibilityScore: 96,
    stabilityPotential: 90,
    growthPotential: 88,
    reasoning: [
      'Highest compatibility in your feed: shared INFJ-like depth and intuition.',
      'Alignment on marriage and commitment signals.',
      'Both value “choosing the same person every morning.”',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 98 },
      { label: 'Communication style', score: 94 },
      { label: 'Conflict approach', score: 90 },
      { label: 'Growth mindset', score: 88 },
    ],
  },
  u7: {
    compatibilityScore: 81,
    stabilityPotential: 85,
    growthPotential: 82,
    reasoning: [
      'Rational, direct communication style matches yours.',
      'Shared emphasis on honesty over harmony in signals.',
      'Stability potential supports a no-drama connection.',
    ],
    dimensionScores: [
      { label: 'Values alignment', score: 84 },
      { label: 'Communication style', score: 88 },
      { label: 'Conflict approach', score: 82 },
      { label: 'Growth mindset', score: 80 },
    ],
  },
};

// Matches with unlock progress
export const MOCK_MATCHES: Match[] = [
  {
    userId: 'u2',
    username: 'QuietStorm',
    mbti: 'INFJ',
    compatibilityScore: 94,
    stabilityPotential: 88,
    growthPotential: 91,
    resonancesExchanged: 3,
    quotesExchanged: 1,
    alignmentThresholdMet: true,
    unlocked: true,
    reasoning: ['Strong signal alignment on boundaries and people-pleasing.', 'INFJ–INTJ depth match.', 'Quotes exchanged show similar emotional vocabulary.'],
  },
  {
    userId: 'u3',
    username: 'Architect',
    mbti: 'INTJ',
    compatibilityScore: 89,
    stabilityPotential: 92,
    growthPotential: 85,
    resonancesExchanged: 2,
    quotesExchanged: 0,
    alignmentThresholdMet: false,
    unlocked: false,
    reasoning: ['Same MBTI; shared logic and structure.', 'Constructive challenges on signals.', 'Very high stability potential.'],
  },
  {
    userId: 'u6',
    username: 'DeepDiver',
    mbti: 'INFJ',
    compatibilityScore: 96,
    stabilityPotential: 90,
    growthPotential: 88,
    resonancesExchanged: 1,
    quotesExchanged: 0,
    alignmentThresholdMet: false,
    unlocked: false,
    reasoning: ['Highest compatibility: shared depth and intuition.', 'Alignment on marriage and commitment.', 'Both value “choosing the same person every morning.”'],
  },
];

// Mock DMs for unlocked match (userId -> messages)
export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

// Profile analytics / psychological data (mock)
export const MOCK_PROFILE_ANALYTICS = {
  depthScore: 72,
  attachmentStyle: 'Secure',
  conflictStyle: 'Collaborative',
  riskTolerance: 'Moderate',
  emotionalRegulation: 'High',
  communicationStyle: 'Direct & reflective',
  loveLanguage: 'Words of affirmation',
  opennessScore: 81,
  conscientiousnessScore: 68,
  extraversionScore: 42,
  agreeablenessScore: 75,
  neuroticismScore: 38,
  conflictResolution: 'Discuss then resolve',
  intimacyStyle: 'Emotional then physical',
  decisionMaking: 'Analytical',
  stressResponse: 'Withdraw to process',
  trustStyle: 'Earned over time',
  mbtiDimensions: [
    { dim: 'E / I', value: 'I', label: 'Introversion', pct: 78 },
    { dim: 'S / N', value: 'N', label: 'Intuition', pct: 82 },
    { dim: 'T / F', value: 'T', label: 'Thinking', pct: 70 },
    { dim: 'J / P', value: 'J', label: 'Judging', pct: 65 },
  ],
  stabilityPotential: 85,
  growthPotential: 88,
  compatibilityReadiness: 76,
  selfAwarenessScore: 82,
  empathyScore: 79,
};

export const MOCK_CHATS: Record<string, ChatMessage[]> = {
  u2: [
    { id: 'm1', senderId: 'u2', text: 'Your quote on SocraticMind’s signal really resonated. Want to go deeper on that?', createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
    { id: 'm2', senderId: 'me', text: 'Yes. I think we perform growth because we’re afraid the real process is too messy for others.', createdAt: new Date(Date.now() - 28 * 60 * 1000).toISOString() },
    { id: 'm3', senderId: 'u2', text: 'Exactly. The mess is where the signal is.', createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString() },
  ],
};
