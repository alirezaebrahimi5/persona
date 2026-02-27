import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { BirthdayPicker } from '../components/BirthdayPicker';
import { LandingSections } from '../components/LandingSections';

// Multiple questions per dimension; we aggregate to E/I, S/N, T/F, J/P at the end
const MBTI_QUESTIONS: { id: string; dim: 'ei' | 'ns' | 'tf' | 'jp'; text: string; options: { label: string; value: string }[] }[] = [
  { id: 'ei1', dim: 'ei', text: "After a long week, you recharge by:", options: [{ label: "Going out with friends to a party", value: "E" }, { label: "Reading a book or gaming alone", value: "I" }] },
  { id: 'ei2', dim: 'ei', text: "At a social event, you usually:", options: [{ label: "Stay late and enjoy the crowd", value: "E" }, { label: "Leave early when you can", value: "I" }] },
  { id: 'ei3', dim: 'ei', text: "You prefer conversations that are:", options: [{ label: "Wide-ranging and full of people", value: "E" }, { label: "Deep and one-on-one", value: "I" }] },
  { id: 'ns1', dim: 'ns', text: "You are more interested in:", options: [{ label: "Concrete facts and details", value: "S" }, { label: "Abstract concepts and future possibilities", value: "N" }] },
  { id: 'ns2', dim: 'ns', text: "When learning something new, you focus on:", options: [{ label: "What is real and practical", value: "S" }, { label: "Patterns and what could be", value: "N" }] },
  { id: 'ns3', dim: 'ns', text: "You trust more:", options: [{ label: "Experience and what’s proven", value: "S" }, { label: "Intuition and new ideas", value: "N" }] },
  { id: 'tf1', dim: 'tf', text: "When making a decision, you rely mostly on:", options: [{ label: "Logic and consistency", value: "T" }, { label: "Values and how it affects others", value: "F" }] },
  { id: 'tf2', dim: 'tf', text: "In a disagreement, you care more about:", options: [{ label: "Being right and fair", value: "T" }, { label: "Keeping the relationship okay", value: "F" }] },
  { id: 'tf3', dim: 'tf', text: "You are more convinced by:", options: [{ label: "Clear arguments and evidence", value: "T" }, { label: "How it feels and what matters to people", value: "F" }] },
  { id: 'jp1', dim: 'jp', text: "You prefer your life to be:", options: [{ label: "Planned and organized", value: "J" }, { label: "Spontaneous and flexible", value: "P" }] },
  { id: 'jp2', dim: 'jp', text: "When starting a project, you:", options: [{ label: "Set a plan and stick to it", value: "J" }, { label: "Keep options open and adapt", value: "P" }] },
  { id: 'jp3', dim: 'jp', text: "Deadlines make you feel:", options: [{ label: "Focused and in control", value: "J" }, { label: "Rushed; you work better without them", value: "P" }] },
];

const LOOKING_FOR_OPTIONS = ['Relationship', 'Something casual', 'Not sure yet', 'Friends first'];
const RELATIONSHIP_GOAL_OPTIONS = ['Long-term partner', 'Marriage', 'Growth together', 'See where it goes'];

const HOBBY_OPTIONS = ['Reading', 'Hiking', 'Cooking', 'Music', 'Gaming', 'Travel', 'Photography', 'Yoga', 'Art', 'Running', 'Movies', 'Writing', 'Dancing', 'Cycling', 'Meditation'];
const DRINKING_OPTIONS = ['Never', 'Socially', 'Regularly', 'Prefer not to say'];
const SMOKING_OPTIONS = ['No', 'Sometimes', 'Yes', 'Prefer not to say'];
const EDUCATION_OPTIONS = ['High school', 'Some college', "Bachelor's", "Master's", 'PhD', 'Other', 'Prefer not to say'];

type Step = 'email' | 'personal1' | 'personal2' | 'personal3' | 'mbti';
type View = 'hero' | 'form';

export function LandingPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState<View>('hero');
  const [step, setStep] = useState<Step>('email');

  useEffect(() => {
    if (user) navigate('/', { replace: true });
  }, [user, navigate]);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [birthday, setBirthday] = useState('');
  const [location, setLocation] = useState('');
  const [lookingFor, setLookingFor] = useState('');
  const [relationshipGoal, setRelationshipGoal] = useState('');
  const [hobbies, setHobbies] = useState<string[]>([]);
  const [interests, setInterests] = useState('');
  const [favoriteBooks, setFavoriteBooks] = useState('');
  const [favoriteMovies, setFavoriteMovies] = useState('');
  const [aboutMe, setAboutMe] = useState('');
  const [height, setHeight] = useState('');
  const [education, setEducation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [drinking, setDrinking] = useState('');
  const [smoking, setSmoking] = useState('');
  const [religion, setReligion] = useState('');
  const [languages, setLanguages] = useState('');
  const [mbtiAnswers, setMbtiAnswers] = useState<Record<string, string>>({});
  const [mbtiIndex, setMbtiIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const toggleHobby = (h: string) => {
    setHobbies((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));
  };

  const handleMbtiAnswer = (value: string) => {
    const q = MBTI_QUESTIONS[mbtiIndex];
    setMbtiAnswers((prev) => ({ ...prev, [q.id]: value }));
    if (mbtiIndex < MBTI_QUESTIONS.length - 1) {
      setMbtiIndex((i) => i + 1);
    } else {
      finishOnboarding(value);
    }
  };

  const finishOnboarding = async (lastValue: string) => {
    setLoading(true);
    const allAnswers = { ...mbtiAnswers, [MBTI_QUESTIONS[MBTI_QUESTIONS.length - 1].id]: lastValue };
    // Aggregate: for each dimension, majority vote (E vs I, S vs N, T vs F, J vs P)
    const dimPairs: [string, string][] = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']];
    const dims: ('ei' | 'ns' | 'tf' | 'jp')[] = ['ei', 'ns', 'tf', 'jp'];
    const mbti = dims.map((dim, i) => {
      const qs = MBTI_QUESTIONS.filter((q) => q.dim === dim);
      const votes = qs.map((q) => allAnswers[q.id]).filter(Boolean);
      const [a, b] = dimPairs[i];
      const countA = votes.filter((v) => v === a).length;
      const countB = votes.filter((v) => v === b).length;
      return countA >= countB ? a : b;
    }).join('');
    try {
      await login({
        email,
        username: username || email.split('@')[0],
        mbti,
        birthday: birthday || undefined,
        location: location || undefined,
        lookingFor: lookingFor || undefined,
        relationshipGoal: relationshipGoal || undefined,
        hobbies: hobbies.length ? hobbies : undefined,
        interests: interests.trim() ? interests.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
        favoriteBooks: favoriteBooks.trim() || undefined,
        favoriteMovies: favoriteMovies.trim() || undefined,
        aboutMe: aboutMe.trim() || undefined,
        height: height.trim() || undefined,
        education: education || undefined,
        occupation: occupation.trim() || undefined,
        drinking: drinking || undefined,
        smoking: smoking || undefined,
        religion: religion.trim() || undefined,
        languages: languages.trim() ? languages.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
      });
      navigate('/');
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  const canNextPersonal1 = username.trim();

  if (user) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-30%] left-[-20%] w-[80vmax] h-[80vmax] bg-[#d4b483]/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-30%] right-[-20%] w-[70vmax] h-[70vmax] bg-[#8b7355]/6 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vmax] h-[60vmax] bg-[#1a1510]/40 rounded-full blur-[80px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,#0a0a0a_40%,#0a0a0a_60%,transparent_100%)]" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
      </div>

      <AnimatePresence mode="wait">
        {view === 'hero' ? (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="h-screen overflow-y-auto overflow-x-hidden overscroll-none"
          >
            <LandingSections onGetStarted={() => setView('form')} />
          </motion.div>
        ) : (
          <motion.section
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 py-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md w-full max-h-[95vh] min-h-0 flex flex-col"
            >
              {step === 'email' && (
                <button
                  type="button"
                  onClick={() => setView('hero')}
                  className="self-start flex items-center gap-2 text-[#737373] hover:text-white text-sm mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              )}
              <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white text-center mb-1 shrink-0">
                Persona
              </h1>
              <p className="text-sm text-[#a3a3a3] text-center mb-6 shrink-0">
                Create your profile
              </p>

              <div className="bg-white/[0.06] p-6 sm:p-8 rounded-2xl border border-white/10 backdrop-blur-xl flex flex-col min-h-0 max-h-[65vh] overflow-y-auto shadow-2xl">
                <AnimatePresence mode="wait">
                  {step === 'email' && (
              <motion.div
                key="email"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50 transition-colors"
                  />
                </div>
                <button
                  onClick={() => { if (email.trim()) setStep('personal1'); }}
                  disabled={!email.trim()}
                  className="w-full bg-[#e5e5e5] text-black font-medium py-3 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 'personal1' && (
              <motion.div
                key="personal1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3 pb-2"
              >
                <p className="text-xs font-mono text-[#d4b483] mb-1 shrink-0">Step 1 of 3 — Basics</p>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Display name</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="How others see you"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Birthday</label>
                  <BirthdayPicker value={birthday} onChange={setBirthday} placeholder="Select your birthday" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Location (city or region)</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. New York"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1.5">Looking for</label>
                  <div className="flex flex-wrap gap-1.5">
                    {LOOKING_FOR_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLookingFor(lookingFor === opt ? '' : opt)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs sm:text-sm border transition-colors break-words ${
                          lookingFor === opt ? 'bg-[#d4b483]/20 border-[#d4b483]/50 text-[#d4b483]' : 'bg-black/20 border-white/10 text-[#a3a3a3] hover:border-white/30'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Relationship goal</label>
                  <select
                    value={relationshipGoal}
                    onChange={(e) => setRelationshipGoal(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4b483]/50"
                  >
                    <option value="">Select</option>
                    {RELATIONSHIP_GOAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 pt-2 shrink-0">
                  <button type="button" onClick={() => setStep('email')} className="flex-1 min-w-0 py-3 rounded-lg border border-white/20 text-[#a3a3a3] hover:bg-white/5 flex items-center justify-center gap-1.5 text-sm sm:text-base">
                    <ArrowLeft className="w-4 h-4 shrink-0" /> <span className="truncate">Back</span>
                  </button>
                  <button
                    onClick={() => { if (canNextPersonal1) setStep('personal2'); }}
                    disabled={!canNextPersonal1}
                    className="flex-1 min-w-0 py-3 rounded-lg bg-[#e5e5e5] text-black font-medium hover:bg-white disabled:opacity-50 flex items-center justify-center gap-1.5 text-sm sm:text-base"
                  >
                    <span className="truncate">Next</span> <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'personal2' && (
              <motion.div
                key="personal2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3 pb-2"
              >
                <p className="text-xs font-mono text-[#d4b483] mb-1 shrink-0">Step 2 of 3 — Interests</p>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1.5">Hobbies (pick any)</label>
                  <div className="flex flex-wrap gap-1.5">
                    {HOBBY_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleHobby(opt)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                          hobbies.includes(opt) ? 'bg-[#d4b483]/20 border-[#d4b483]/50 text-[#d4b483]' : 'bg-black/20 border-white/10 text-[#a3a3a3] hover:border-white/30'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Interests (e.g. philosophy, tech, nature)</label>
                  <input
                    type="text"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="Comma-separated"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Favorite books</label>
                  <input
                    type="text"
                    value={favoriteBooks}
                    onChange={(e) => setFavoriteBooks(e.target.value)}
                    placeholder="A few titles or genres"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Favorite movies or shows</label>
                  <input
                    type="text"
                    value={favoriteMovies}
                    onChange={(e) => setFavoriteMovies(e.target.value)}
                    placeholder="A few titles or genres"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">About me (short bio)</label>
                  <textarea
                    value={aboutMe}
                    onChange={(e) => setAboutMe(e.target.value)}
                    placeholder="A few lines about you"
                    rows={3}
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50 resize-none"
                  />
                </div>
                <div className="flex gap-2 pt-2 shrink-0">
                  <button type="button" onClick={() => setStep('personal1')} className="flex-1 min-w-0 py-3 rounded-lg border border-white/20 text-[#a3a3a3] hover:bg-white/5 flex items-center justify-center gap-1.5 text-sm sm:text-base">
                    <ArrowLeft className="w-4 h-4 shrink-0" /> <span className="truncate">Back</span>
                  </button>
                  <button onClick={() => setStep('personal3')} className="flex-1 min-w-0 py-3 rounded-lg bg-[#e5e5e5] text-black font-medium hover:bg-white flex items-center justify-center gap-1.5 text-sm sm:text-base">
                    <span className="truncate">Next</span> <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'personal3' && (
              <motion.div
                key="personal3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3 pb-2"
              >
                <p className="text-xs font-mono text-[#d4b483] mb-1 shrink-0">Step 3 of 3 — Lifestyle</p>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Height (e.g. 5’10” or 178 cm)</label>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Optional"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Education</label>
                  <select
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4b483]/50"
                  >
                    <option value="">Select (optional)</option>
                    {EDUCATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Occupation</label>
                  <input
                    type="text"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="Optional"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1.5">Drinking</label>
                  <div className="flex flex-wrap gap-1.5">
                    {DRINKING_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDrinking(drinking === opt ? '' : opt)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs sm:text-sm border transition-colors break-words ${
                          drinking === opt ? 'bg-[#d4b483]/20 border-[#d4b483]/50 text-[#d4b483]' : 'bg-black/20 border-white/10 text-[#a3a3a3] hover:border-white/30'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1.5">Smoking</label>
                  <div className="flex flex-wrap gap-1.5">
                    {SMOKING_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSmoking(smoking === opt ? '' : opt)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                          smoking === opt ? 'bg-[#d4b483]/20 border-[#d4b483]/50 text-[#d4b483]' : 'bg-black/20 border-white/10 text-[#a3a3a3] hover:border-white/30'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Religion (optional)</label>
                  <input
                    type="text"
                    value={religion}
                    onChange={(e) => setReligion(e.target.value)}
                    placeholder="Optional"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Languages (comma-separated)</label>
                  <input
                    type="text"
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                    placeholder="e.g. English, Spanish"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50"
                  />
                </div>
                <div className="flex gap-2 pt-2 shrink-0">
                  <button type="button" onClick={() => setStep('personal2')} className="flex-1 min-w-0 py-3 rounded-lg border border-white/20 text-[#a3a3a3] hover:bg-white/5 flex items-center justify-center gap-1.5 text-sm sm:text-base">
                    <ArrowLeft className="w-4 h-4 shrink-0" /> <span className="truncate">Back</span>
                  </button>
                  <button onClick={() => setStep('mbti')} className="flex-1 min-w-0 py-3 rounded-lg bg-[#e5e5e5] text-black font-medium hover:bg-white flex items-center justify-center gap-1.5 text-sm sm:text-base">
                    <span className="truncate">To MBTI</span> <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'mbti' && (
              <motion.div
                key="mbti"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono text-[#d4b483]">Question {mbtiIndex + 1}/{MBTI_QUESTIONS.length}</span>
                </div>
                <h2 className="text-xl text-[#e5e5e5] font-serif leading-relaxed">
                  {MBTI_QUESTIONS[mbtiIndex].text}
                </h2>
                <div className="grid gap-2">
                  {MBTI_QUESTIONS[mbtiIndex].options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleMbtiAnswer(option.value)}
                      disabled={loading}
                      className="p-3 sm:p-4 rounded-xl border border-white/10 bg-black/20 text-left hover:bg-white/5 hover:border-white/30 transition-all text-[#a3a3a3] hover:text-white text-sm sm:text-base break-words"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setStep('personal3')}
                  className="text-sm text-[#a3a3a3] hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              </motion.div>
            )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
