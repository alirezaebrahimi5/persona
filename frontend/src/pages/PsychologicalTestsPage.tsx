import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft } from 'lucide-react';

type TestId = 'attachment' | 'conflict' | 'risk';

const TESTS: { id: TestId; name: string; description: string }[] = [
  { id: 'attachment', name: 'Attachment style', description: 'Learn how you connect in relationships.' },
  { id: 'conflict', name: 'Conflict style', description: 'How you handle disagreement.' },
  { id: 'risk', name: 'Risk tolerance', description: 'Your comfort with uncertainty.' },
];

const ATTACHMENT_QUESTIONS = [
  { id: 'a1', text: 'I worry about being abandoned or left.', options: [{ label: 'Rarely', value: 1 }, { label: 'Sometimes', value: 2 }, { label: 'Often', value: 3 }] },
  { id: 'a2', text: 'I prefer not to get too close to others.', options: [{ label: 'Disagree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Agree', value: 3 }] },
  { id: 'a3', text: 'I find it easy to trust others.', options: [{ label: 'Agree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Disagree', value: 3 }] },
  { id: 'a4', text: 'I need a lot of reassurance from my partner.', options: [{ label: 'Rarely', value: 1 }, { label: 'Sometimes', value: 2 }, { label: 'Often', value: 3 }] },
];

const CONFLICT_QUESTIONS = [
  { id: 'c1', text: 'When we disagree, I usually try to find a solution that works for both.', options: [{ label: 'Rarely', value: 1 }, { label: 'Sometimes', value: 2 }, { label: 'Usually', value: 3 }] },
  { id: 'c2', text: 'I tend to avoid arguments.', options: [{ label: 'Disagree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Agree', value: 3 }] },
  { id: 'c3', text: 'I stand my ground when I believe I\'m right.', options: [{ label: 'Rarely', value: 1 }, { label: 'Sometimes', value: 2 }, { label: 'Often', value: 3 }] },
  { id: 'c4', text: 'I prefer to compromise rather than win.', options: [{ label: 'Disagree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Agree', value: 3 }] },
];

const RISK_QUESTIONS = [
  { id: 'r1', text: 'I\'m comfortable making big life changes.', options: [{ label: 'Disagree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Agree', value: 3 }] },
  { id: 'r2', text: 'I prefer a stable routine over new experiences.', options: [{ label: 'Disagree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Agree', value: 3 }] },
  { id: 'r3', text: 'I take calculated risks in relationships.', options: [{ label: 'Rarely', value: 1 }, { label: 'Sometimes', value: 2 }, { label: 'Often', value: 3 }] },
  { id: 'r4', text: 'Uncertainty stresses me out.', options: [{ label: 'Disagree', value: 1 }, { label: 'Neutral', value: 2 }, { label: 'Agree', value: 3 }] },
];

function getQuestions(id: TestId) {
  if (id === 'attachment') return ATTACHMENT_QUESTIONS;
  if (id === 'conflict') return CONFLICT_QUESTIONS;
  return RISK_QUESTIONS;
}

function getResult(id: TestId, scores: number[]): string {
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  if (id === 'attachment') {
    if (avg < 1.8) return 'Secure';
    if (avg < 2.4) return 'Anxious';
    return 'Avoidant';
  }
  if (id === 'conflict') {
    if (avg >= 2.2) return 'Collaborative';
    if (avg >= 1.6) return 'Avoidant';
    return 'Competitive';
  }
  if (id === 'risk') {
    if (avg >= 2.2) return 'High';
    if (avg >= 1.6) return 'Moderate';
    return 'Low';
  }
  return 'Unknown';
}

function resultKey(id: TestId): keyof NonNullable<import('../types').User['psychResults']> {
  if (id === 'attachment') return 'attachmentStyle';
  if (id === 'conflict') return 'conflictStyle';
  return 'riskTolerance';
}

export function PsychologicalTestsPage() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [activeTest, setActiveTest] = useState<TestId | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const test = activeTest ? TESTS.find((t) => t.id === activeTest) : null;
  const questions = activeTest ? getQuestions(activeTest) : [];
  const currentQ = questions[index];

  const handleAnswer = (value: number) => {
    const next = [...answers, value];
    setAnswers(next);
    if (index + 1 >= questions.length) {
      const result = getResult(activeTest!, next);
      const key = resultKey(activeTest!);
      updateUser({
        psychResults: {
          ...user?.psychResults,
          [key]: result,
        },
      });
      setActiveTest(null);
      setIndex(0);
      setAnswers([]);
      navigate('/profile');
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (index > 0) {
      setIndex((i) => i - 1);
      setAnswers((a) => a.slice(0, -1));
    } else {
      setActiveTest(null);
      setIndex(0);
      setAnswers([]);
    }
  };

  return (
    <div className="px-4 md:px-6 pb-6">
      <button
        type="button"
        onClick={() => (activeTest ? handleBack() : navigate('/profile'))}
        className="flex items-center gap-2 text-[#a3a3a3] hover:text-white mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {!activeTest ? (
        <>
          <h1 className="text-2xl font-serif font-bold text-white mb-2">Psychological tests</h1>
          <p className="text-[#a3a3a3] text-sm mb-6">Complete a test to see your result on your profile.</p>
          <div className="space-y-3">
            {TESTS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTest(t.id);
                  setIndex(0);
                  setAnswers([]);
                }}
                className="w-full text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <p className="font-medium text-white">{t.name}</p>
                <p className="text-sm text-[#a3a3a3] mt-1">{t.description}</p>
                {user?.psychResults?.[resultKey(t.id)] && (
                  <p className="text-xs text-[#d4b483] mt-2">Result: {user.psychResults[resultKey(t.id)]}</p>
                )}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="text-xs font-mono text-[#d4b483] mb-2">{test?.name} — Question {index + 1}/{questions.length}</p>
          <h2 className="text-xl text-[#e5e5e5] font-serif leading-relaxed mb-6">{currentQ?.text}</h2>
          <div className="grid gap-3">
            {currentQ?.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleAnswer(opt.value)}
                className="p-4 rounded-xl border border-white/10 bg-black/20 text-left hover:bg-white/5 hover:border-[#d4b483]/30 text-[#e5e5e5]"
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={handleBack} className="mt-6 text-sm text-[#a3a3a3] hover:text-white">
            ← Previous
          </button>
        </>
      )}
    </div>
  );
}
