import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFeed } from '../context/FeedContext';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Zap,
  MessageCircle,
  Settings,
  BarChart3,
  Heart,
  Shield,
  TrendingUp,
  Activity,
  MessageSquare,
  Heart as HeartIcon,
  Target,
  Gauge,
  Pencil,
  ImagePlus,
  Trash2,
  Upload,
  Bookmark,
} from 'lucide-react';
import { MOCK_PROFILE_ANALYTICS } from '../mock/data';
import { FloatingTabBar } from '../components/FloatingTabBar';

const LOOKING_FOR_OPTIONS = ['Relationship', 'Something casual', 'Not sure yet', 'Friends first'];
const RELATIONSHIP_GOAL_OPTIONS = ['Long-term partner', 'Marriage', 'Growth together', 'See where it goes'];
const HOBBY_OPTIONS = ['Reading', 'Hiking', 'Cooking', 'Music', 'Gaming', 'Travel', 'Photography', 'Yoga', 'Art', 'Running', 'Movies', 'Writing', 'Dancing', 'Cycling', 'Meditation'];
const DRINKING_OPTIONS = ['Never', 'Socially', 'Regularly', 'Prefer not to say'];
const SMOKING_OPTIONS = ['No', 'Sometimes', 'Yes', 'Prefer not to say'];
const EXERCISE_OPTIONS = ['Never', 'Sometimes', 'Regularly', 'Prefer not to say'];
const EDUCATION_OPTIONS = ['High school', 'Some college', "Bachelor's", "Master's", 'PhD', 'Other', 'Prefer not to say'];
const BODY_TYPE_OPTIONS = ['Slim', 'Athletic', 'Average', 'Heavyset', 'Prefer not to say', 'Other'];
const RELIGION_OPTIONS = ['Christianity', 'Islam', 'Judaism', 'Hinduism', 'Buddhism', 'Atheist', 'Spiritual', 'Prefer not to say', 'Other'];
const LANGUAGE_OPTIONS = ['English', 'Spanish', 'French', 'German', 'Arabic', 'Mandarin', 'Portuguese', 'Hindi', 'Italian', 'Japanese', 'Other'];
const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say', 'Other'];
const HAIR_COLOR_OPTIONS = ['Black', 'Brown', 'Blonde', 'Red', 'Grey', 'Other'];
const EYE_COLOR_OPTIONS = ['Brown', 'Blue', 'Green', 'Hazel', 'Grey', 'Other'];
const MAX_GALLERY = 9;

/** Profile completion: count filled fields out of 21 (image, bio, about, looking, goal, hobbies, interests, books, movies, height, weight, bodyType, location, education, occupation, drinking, smoking, exercise, religion, languages, gallery) */
function getProfileCompletionPercent(user: { profileImageUrl?: string; bio?: string; aboutMe?: string; lookingFor?: string; relationshipGoal?: string; hobbies?: string[]; interests?: string[]; favoriteBooks?: string; favoriteMovies?: string; height?: string; weight?: string; bodyType?: string; location?: string; education?: string; occupation?: string; drinking?: string; smoking?: string; exercise?: string; religion?: string; languages?: string[]; gallery?: string[] } | null): number {
  if (!user) return 0;
  let filled = 0;
  if (user.profileImageUrl?.trim()) filled++;
  if (user.bio?.trim()) filled++;
  if (user.aboutMe?.trim()) filled++;
  if (user.lookingFor?.trim()) filled++;
  if (user.relationshipGoal?.trim()) filled++;
  if (user.hobbies && user.hobbies.length > 0) filled++;
  if (user.interests && user.interests.length > 0) filled++;
  if (user.favoriteBooks?.trim()) filled++;
  if (user.favoriteMovies?.trim()) filled++;
  if (user.height?.trim()) filled++;
  if (user.weight?.trim()) filled++;
  if (user.bodyType?.trim()) filled++;
  if (user.location?.trim()) filled++;
  if (user.education?.trim()) filled++;
  if (user.occupation?.trim()) filled++;
  if (user.drinking?.trim()) filled++;
  if (user.smoking?.trim()) filled++;
  if (user.exercise?.trim()) filled++;
  if (user.religion?.trim()) filled++;
  if (user.languages && user.languages.length > 0) filled++;
  if (user.gallery && user.gallery.length > 0) filled++;
  return Math.round((filled / 21) * 100);
}

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const { signals, myVotes } = useFeed();
  const mySignals = signals.filter((s) => s.authorId === 'me');
  const resonatedCount = Object.values(myVotes).filter((v) => v === 'resonate').length;
  const challengedCount = Object.values(myVotes).filter((v) => v === 'challenge').length;
  const analytics = MOCK_PROFILE_ANALYTICS;

  const [tab, setTab] = useState<'view' | 'edit'>('view');
  const [bio, setBio] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState('');
  const [aboutMe, setAboutMe] = useState('');
  const [lookingFor, setLookingFor] = useState('');
  const [relationshipGoal, setRelationshipGoal] = useState('');
  const [hobbies, setHobbies] = useState<string[]>([]);
  const [interests, setInterests] = useState('');
  const [favoriteBooks, setFavoriteBooks] = useState('');
  const [favoriteMovies, setFavoriteMovies] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bodyType, setBodyType] = useState('');
  const [bodyTypeOther, setBodyTypeOther] = useState('');
  const [gender, setGender] = useState('');
  const [genderOther, setGenderOther] = useState('');
  const [hairColor, setHairColor] = useState('');
  const [eyeColor, setEyeColor] = useState('');
  const [location, setLocation] = useState('');
  const [education, setEducation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [drinking, setDrinking] = useState('');
  const [smoking, setSmoking] = useState('');
  const [exercise, setExercise] = useState('');
  const [religion, setReligion] = useState('');
  const [religionOther, setReligionOther] = useState('');
  const [languages, setLanguages] = useState<string[]>([]);
  const [languageOther, setLanguageOther] = useState('');
  const [gallery, setGallery] = useState<string[]>([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setBio(user.bio ?? '');
      setProfileImageUrl(user.profileImageUrl ?? '');
      setAboutMe(user.aboutMe ?? '');
      setLookingFor(user.lookingFor ?? '');
      setRelationshipGoal(user.relationshipGoal ?? '');
      setHobbies(user.hobbies ?? []);
      setInterests((user.interests ?? []).join(', '));
      setFavoriteBooks(user.favoriteBooks ?? '');
      setFavoriteMovies(user.favoriteMovies ?? '');
      setHeight(user.height ?? '');
      setWeight(user.weight ?? '');
      setBodyType(BODY_TYPE_OPTIONS.includes(user.bodyType ?? '') || !user.bodyType ? (user.bodyType ?? '') : 'Other');
      setBodyTypeOther(BODY_TYPE_OPTIONS.includes(user.bodyType ?? '') || !user.bodyType ? '' : (user.bodyType ?? ''));
      setGender(GENDER_OPTIONS.includes(user.gender ?? '') || !user.gender ? (user.gender ?? '') : 'Other');
      setGenderOther(GENDER_OPTIONS.includes(user.gender ?? '') || !user.gender ? '' : (user.gender ?? ''));
      setHairColor(user.hairColor ?? '');
      setEyeColor(user.eyeColor ?? '');
      setLocation(user.location ?? '');
      setEducation(user.education ?? '');
      setOccupation(user.occupation ?? '');
      setDrinking(user.drinking ?? '');
      setSmoking(user.smoking ?? '');
      setExercise(user.exercise ?? '');
      setReligion(RELIGION_OPTIONS.includes(user.religion ?? '') || !user.religion ? (user.religion ?? '') : 'Other');
      setReligionOther(RELIGION_OPTIONS.includes(user.religion ?? '') || !user.religion ? '' : (user.religion ?? ''));
      setLanguages(user.languages ?? []);
      setGallery(user.gallery ?? []);
    }
  }, [user]);

  const toggleHobby = (h: string) => {
    setHobbies((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));
  };

  const addGalleryUrl = () => {
    const url = newGalleryUrl.trim();
    if (url && gallery.length < MAX_GALLERY) {
      setGallery((prev) => [...prev, url]);
      setNewGalleryUrl('');
    }
  };

  const removeGallery = (i: number) => {
    setGallery((prev) => prev.filter((_, idx) => idx !== i));
  };

  const addLanguage = (lang: string) => {
    if (lang && !languages.includes(lang)) setLanguages((prev) => [...prev, lang]);
  };
  const removeLanguage = (lang: string) => {
    setLanguages((prev) => prev.filter((l) => l !== lang));
  };

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file?.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => setProfileImageUrl(reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file?.type.startsWith('image/') || gallery.length >= MAX_GALLERY) return;
    const reader = new FileReader();
    reader.onload = () => setGallery((prev) => [...prev, reader.result as string]);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSave = () => {
    updateUser({
      bio: bio.trim() || undefined,
      profileImageUrl: profileImageUrl.trim() || undefined,
      aboutMe: aboutMe.trim() || undefined,
      lookingFor: lookingFor || undefined,
      relationshipGoal: relationshipGoal || undefined,
      hobbies: hobbies.length ? hobbies : undefined,
      interests: interests.trim() ? interests.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
      favoriteBooks: favoriteBooks.trim() || undefined,
      favoriteMovies: favoriteMovies.trim() || undefined,
      height: height.trim() || undefined,
      weight: weight.trim() || undefined,
      bodyType: bodyType === 'Other' ? (bodyTypeOther.trim() || 'Other') : (bodyType || undefined),
      gender: gender === 'Other' ? (genderOther.trim() || 'Other') : (gender || undefined),
      hairColor: hairColor || undefined,
      eyeColor: eyeColor || undefined,
      location: location.trim() || undefined,
      education: education || undefined,
      occupation: occupation.trim() || undefined,
      drinking: drinking || undefined,
      smoking: smoking || undefined,
      exercise: exercise || undefined,
      religion: religion === 'Other' ? (religionOther.trim() || 'Other') : (religion || undefined),
      languages: languages.length ? languages.map((l) => (l === 'Other' && languageOther.trim() ? languageOther.trim() : l)) : undefined,
      gallery: gallery.length ? gallery : undefined,
    });
    setSaved(true);
    setTab('view');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="px-4 md:px-6 pb-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#a3a3a3] hover:text-[var(--color-text)] mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <FloatingTabBar
        tabs={[
          { id: 'view', label: 'Profile' },
          { id: 'edit', label: 'Edit profile', icon: Pencil },
        ]}
        activeId={tab}
        onSelect={setTab}
      />

      {tab === 'edit' ? (
        <div className="space-y-6 pb-8 mt-4">
          <h2 className="text-lg font-serif font-bold text-[var(--color-text)]">Personal data & favorites</h2>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Profile photo</label>
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 overflow-hidden shrink-0">
                {profileImageUrl ? <img src={profileImageUrl} alt="" className="w-full h-full object-cover" /> : <span className="w-full h-full flex items-center justify-center text-[#737373] text-xs">Photo</span>}
              </div>
              <label className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-gold)]/20 text-[var(--color-gold)] border border-[var(--color-gold)]/30 text-sm cursor-pointer hover:bg-[var(--color-gold)]/30">
                <Upload className="w-4 h-4" />
                Upload
                <input type="file" accept="image/*" onChange={handleProfileImageUpload} className="sr-only" />
              </label>
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Bio (short tagline)</label>
            <input type="text" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="One line about you" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Location</label>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or region" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">About me</label>
            <textarea value={aboutMe} onChange={(e) => setAboutMe(e.target.value)} rows={3} placeholder="A few lines about you" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Looking for</label>
            <div className="flex flex-wrap gap-2">
              {LOOKING_FOR_OPTIONS.map((opt) => (
                <button key={opt} type="button" onClick={() => setLookingFor(lookingFor === opt ? '' : opt)} className={`px-3 py-1.5 rounded-lg text-sm border ${lookingFor === opt ? 'bg-[var(--color-gold)]/20 border-[var(--color-gold)]/50 text-[var(--color-gold)]' : 'bg-white/5 border-white/10 text-[#a3a3a3]'}`}>{opt}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Relationship goal</label>
            <select value={relationshipGoal} onChange={(e) => setRelationshipGoal(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
              <option value="">Select</option>
              {RELATIONSHIP_GOAL_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Hobbies</label>
            <div className="flex flex-wrap gap-2">
              {HOBBY_OPTIONS.map((opt) => (
                <button key={opt} type="button" onClick={() => toggleHobby(opt)} className={`px-3 py-1.5 rounded-lg text-sm border ${hobbies.includes(opt) ? 'bg-[var(--color-gold)]/20 border-[var(--color-gold)]/50 text-[var(--color-gold)]' : 'bg-white/5 border-white/10 text-[#a3a3a3]'}`}>{opt}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Interests (comma-separated)</label>
            <input type="text" value={interests} onChange={(e) => setInterests(e.target.value)} placeholder="e.g. philosophy, tech" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Favorite books</label>
            <input type="text" value={favoriteBooks} onChange={(e) => setFavoriteBooks(e.target.value)} placeholder="Titles or genres" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Favorite movies / shows</label>
            <input type="text" value={favoriteMovies} onChange={(e) => setFavoriteMovies(e.target.value)} placeholder="Titles or genres" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Height</label>
              <input type="text" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 5'10&quot;" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Weight</label>
              <input type="text" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 70 kg" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Gender</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
              <option value="">Select</option>
              {GENDER_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            {gender === 'Other' && (
              <input type="text" value={genderOther} onChange={(e) => setGenderOther(e.target.value)} placeholder="Specify" className="w-full mt-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Hair color</label>
              <select value={hairColor} onChange={(e) => setHairColor(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
                <option value="">Select</option>
                {HAIR_COLOR_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Eye color</label>
              <select value={eyeColor} onChange={(e) => setEyeColor(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
                <option value="">Select</option>
                {EYE_COLOR_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Body type</label>
              <select value={bodyType} onChange={(e) => setBodyType(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
                <option value="">Select</option>
                {BODY_TYPE_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              {bodyType === 'Other' && (
                <input type="text" value={bodyTypeOther} onChange={(e) => setBodyTypeOther(e.target.value)} placeholder="Specify" className="w-full mt-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
              )}
            </div>
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Education</label>
              <select value={education} onChange={(e) => setEducation(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
                <option value="">Select</option>
                {EDUCATION_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Occupation</label>
            <input type="text" value={occupation} onChange={(e) => setOccupation(e.target.value)} placeholder="Job or field" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Drinking</label>
              <div className="flex flex-wrap gap-2">
                {DRINKING_OPTIONS.map((opt) => (
                  <button key={opt} type="button" onClick={() => setDrinking(drinking === opt ? '' : opt)} className={`rounded-full px-4 py-2 text-sm border transition-colors ${drinking === opt ? 'bg-[#262626] border-[var(--color-gold)]/40 text-[var(--color-gold)]' : 'bg-[#1a1a1a] border-white/10 text-[#a3a3a3] hover:border-white/20'}`}>{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Smoking</label>
              <div className="flex flex-wrap gap-2">
                {SMOKING_OPTIONS.map((opt) => (
                  <button key={opt} type="button" onClick={() => setSmoking(smoking === opt ? '' : opt)} className={`rounded-full px-4 py-2 text-sm border transition-colors ${smoking === opt ? 'bg-[#262626] border-[var(--color-gold)]/40 text-[var(--color-gold)]' : 'bg-[#1a1a1a] border-white/10 text-[#a3a3a3] hover:border-white/20'}`}>{opt}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Exercise</label>
              <div className="flex flex-wrap gap-2">
                {EXERCISE_OPTIONS.map((opt) => (
                  <button key={opt} type="button" onClick={() => setExercise(exercise === opt ? '' : opt)} className={`rounded-full px-4 py-2 text-sm border transition-colors ${exercise === opt ? 'bg-[#262626] border-[var(--color-gold)]/40 text-[var(--color-gold)]' : 'bg-[#1a1a1a] border-white/10 text-[#a3a3a3] hover:border-white/20'}`}>{opt}</button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Religion</label>
            <select value={religion} onChange={(e) => setReligion(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm">
              <option value="">Select</option>
              {RELIGION_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            {religion === 'Other' && (
              <input type="text" value={religionOther} onChange={(e) => setReligionOther(e.target.value)} placeholder="Specify" className="w-full mt-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
            )}
          </div>
          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-1">Languages</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {languages.map((lang) => (
                <span key={lang} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-[#e5e5e5] text-sm">
                  {lang}
                  <button type="button" onClick={() => removeLanguage(lang)} className="hover:text-[var(--color-text)]">×</button>
                </span>
              ))}
            </div>
            <select value="" onChange={(e) => { const v = e.target.value; if (v) addLanguage(v); e.target.value = ''; }} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] text-sm mb-2">
              <option value="">Add a language</option>
              {LANGUAGE_OPTIONS.filter((l) => !languages.includes(l)).map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            {languages.includes('Other') && (
              <input type="text" value={languageOther} onChange={(e) => setLanguageOther(e.target.value)} placeholder="Other (specify)" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[var(--color-text)] placeholder:text-[var(--color-text)]/30 text-sm" />
            )}
            {languages.includes('Other') && languageOther && (
              <p className="text-xs text-[#737373] mt-1">Save to store custom language.</p>
            )}
          </div>

          <h3 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider pt-2 flex items-center gap-2">
            <ImagePlus className="w-4 h-4" />
            Gallery
          </h3>
          <p className="text-xs text-[#737373] mb-2">Upload photos. Shown on your profile and match cards.</p>
          <div className="grid grid-cols-3 gap-2">
            {gallery.map((url, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white/5 group">
                <img src={url} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/placeholder/400/300'; }} />
                <button type="button" onClick={() => removeGallery(i)} className="absolute top-1 right-1 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-[var(--color-text)] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          {gallery.length < MAX_GALLERY && (
            <>
              <div className="flex gap-2 mt-2">
                <input
                  type="url"
                  placeholder="Or add image URL"
                  value={newGalleryUrl}
                  onChange={(e) => setNewGalleryUrl(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-[var(--color-text)] placeholder:text-[#737373]"
                />
                <button type="button" onClick={addGalleryUrl} className="px-4 py-2 rounded-lg bg-[var(--color-gold)]/20 text-[var(--color-gold)] border border-[var(--color-gold)]/30 text-sm hover:bg-[var(--color-gold)]/30">
                  Add
                </button>
              </div>
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-gold)]/20 text-[var(--color-gold)] border border-[var(--color-gold)]/30 text-sm cursor-pointer hover:bg-[var(--color-gold)]/30 mt-2">
                <Upload className="w-4 h-4" />
                Upload photo
                <input type="file" accept="image/*" onChange={handleGalleryUpload} className="sr-only" />
              </label>
            </>
          )}

          <button type="button" onClick={handleSave} className="w-full py-3 rounded-xl bg-[var(--color-gold)] text-[#0a0a0a] font-semibold">
            {saved ? 'Saved' : 'Save profile'}
          </button>
        </div>
      ) : (
        <>
      {/* Profile completion */}
      <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#e5e5e5]">Profile completion</span>
          <span className="text-lg font-bold text-[var(--color-gold)]">{getProfileCompletionPercent(user)}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full chart-bar-fill-70 transition-all duration-300"
            style={{ width: `${getProfileCompletionPercent(user)}%` }}
          />
        </div>
        <p className="text-xs text-[#737373] mt-1.5">Add more in Edit profile to stand out.</p>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-24 h-24 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center overflow-hidden shrink-0">
          {user?.profileImageUrl ? (
            <img src={user.profileImageUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-serif font-bold text-[var(--color-gold)]">
              {user?.username?.slice(0, 1) ?? '?'}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h1 className="text-2xl font-serif font-bold text-[var(--color-text)]">
            {user?.username}
          </h1>
          <p className="text-[var(--color-gold)] font-mono">{user?.mbti}</p>
          {(user?.location || user?.birthday) && (
            <p className="text-sm text-[#a3a3a3] mt-1">
              {[user.location, user.birthday ? new Date(user.birthday).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : null].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </div>
      {user?.bio && (
        <p className="text-[#e5e5e5] text-sm leading-relaxed mb-6 pl-0">{user.bio}</p>
      )}

      {/* Dating-app style sections (same as profile view for others) */}
      {user?.aboutMe && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">About</h2>
          <p className="text-[#e5e5e5] text-sm leading-relaxed">{user.aboutMe}</p>
        </section>
      )}
      {(user?.lookingFor || user?.relationshipGoal) && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Basics</h2>
          <div className="flex flex-wrap gap-2">
            {user.lookingFor && <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#e5e5e5] text-sm">{user.lookingFor}</span>}
            {user.relationshipGoal && <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#e5e5e5] text-sm">{user.relationshipGoal}</span>}
          </div>
        </section>
      )}
      {user?.hobbies && user.hobbies.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Hobbies</h2>
          <div className="flex flex-wrap gap-2">
            {user.hobbies.map((h) => (
              <span key={h} className="px-3 py-1.5 rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)] text-sm border border-[var(--color-gold)]/20">{h}</span>
            ))}
          </div>
        </section>
      )}
      {(user?.favoriteBooks || user?.favoriteMovies || (user?.interests && user.interests.length > 0)) && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Favorites & interests</h2>
          <div className="space-y-1.5 text-sm text-[#e5e5e5]">
            {user.favoriteBooks && <p><span className="text-[#737373]">Books:</span> {user.favoriteBooks}</p>}
            {user.favoriteMovies && <p><span className="text-[#737373]">Movies:</span> {user.favoriteMovies}</p>}
            {user.interests && user.interests.length > 0 && <p><span className="text-[#737373]">Interests:</span> {user.interests.join(', ')}</p>}
          </div>
        </section>
      )}
      {(user?.location || user?.gender || user?.occupation || user?.education || user?.height || user?.weight || user?.bodyType || user?.hairColor || user?.eyeColor || user?.drinking || user?.smoking || user?.exercise || user?.religion || (user?.languages && user.languages.length > 0)) && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Lifestyle & appearance</h2>
          <div className="grid grid-cols-2 gap-3 text-sm text-[#e5e5e5]">
            {user.location && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Location</span>{user.location}</div>}
            {user.gender && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Gender</span>{user.gender}</div>}
            {user.occupation && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Work</span>{user.occupation}</div>}
            {user.education && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Education</span>{user.education}</div>}
            {user.height && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Height</span>{user.height}</div>}
            {user.weight && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Weight</span>{user.weight}</div>}
            {user.bodyType && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Body type</span>{user.bodyType}</div>}
            {user.hairColor && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Hair</span>{user.hairColor}</div>}
            {user.eyeColor && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Eyes</span>{user.eyeColor}</div>}
            {user.drinking && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Drinking</span>{user.drinking}</div>}
            {user.smoking && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Smoking</span>{user.smoking}</div>}
            {user.exercise && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Exercise</span>{user.exercise}</div>}
            {user.religion && <div><span className="text-[#737373] block text-xs uppercase tracking-wider">Religion</span>{user.religion}</div>}
            {user.languages && user.languages.length > 0 && <div className="col-span-2"><span className="text-[#737373] block text-xs uppercase tracking-wider">Languages</span>{user.languages.join(', ')}</div>}
          </div>
        </section>
      )}
      {user?.gallery && user.gallery.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">Gallery</h2>
          <div className="grid grid-cols-3 gap-2">
            {user.gallery.map((url, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-white/5">
                <img src={url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Analytics & psychological data */}
      <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3 flex items-center gap-2">
        <BarChart3 className="w-4 h-4" />
        Analytics & psychological data
      </h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-2xl font-bold text-[var(--color-text)]">{analytics.depthScore}%</p>
          <p className="text-xs text-[#a3a3a3]">Depth score</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{user?.psychResults?.attachmentStyle ?? analytics.attachmentStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Attachment style</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{user?.psychResults?.conflictStyle ?? analytics.conflictStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Conflict style</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{user?.psychResults?.riskTolerance ?? analytics.riskTolerance}</p>
          <p className="text-xs text-[#a3a3a3]">Risk tolerance</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.emotionalRegulation}</p>
          <p className="text-xs text-[#a3a3a3]">Emotional regulation</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <MessageSquare className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.communicationStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Communication style</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <HeartIcon className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.loveLanguage}</p>
          <p className="text-xs text-[#a3a3a3]">Love language</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.conflictResolution}</p>
          <p className="text-xs text-[#a3a3a3]">Conflict resolution</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.intimacyStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Intimacy style</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <Target className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.decisionMaking}</p>
          <p className="text-xs text-[#a3a3a3]">Decision making</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <Activity className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.stressResponse}</p>
          <p className="text-xs text-[#a3a3a3]">Stress response</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.trustStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Trust style</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10 col-span-2" whileHover={{ scale: 1.01 }}>
          <p className="text-xs text-[#a3a3a3] mb-2">MBTI dimensions</p>
          <div className="space-y-2">
            {analytics.mbtiDimensions.map(({ dim, value, pct }) => (
              <div key={dim} className="flex items-center gap-2">
                <span className="text-xs text-[#a3a3a3] w-12">{dim}</span>
                <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full chart-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs text-[var(--color-gold)] font-mono w-8">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-xs text-[#a3a3a3] mb-1">Openness</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.opennessScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.opennessScore}%</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-xs text-[#a3a3a3] mb-1">Conscientiousness</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.conscientiousnessScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.conscientiousnessScore}%</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-xs text-[#a3a3a3] mb-1">Extraversion</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.extraversionScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.extraversionScore}%</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-xs text-[#a3a3a3] mb-1">Agreeableness</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.agreeablenessScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.agreeablenessScore}%</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-xs text-[#a3a3a3] mb-1">Neuroticism</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.neuroticismScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.neuroticismScore}%</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <Shield className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.stabilityPotential}%</p>
          <p className="text-xs text-[#a3a3a3]">Stability potential</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <TrendingUp className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.growthPotential}%</p>
          <p className="text-xs text-[#a3a3a3]">Growth potential</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <Gauge className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.compatibilityReadiness}%</p>
          <p className="text-xs text-[#a3a3a3]">Compatibility readiness</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.selfAwarenessScore}%</p>
          <p className="text-xs text-[#a3a3a3]">Self-awareness</p>
        </motion.div>
        <motion.div className="p-4 rounded-xl bg-white/5 border border-white/10" whileHover={{ scale: 1.02 }}>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.empathyScore}%</p>
          <p className="text-xs text-[#a3a3a3]">Empathy</p>
        </motion.div>
      </div>

      <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">
        Cognitive map
      </h2>
      <div className="grid grid-cols-2 gap-3 mb-8">
        <motion.div
          className="p-4 rounded-xl bg-white/5 border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <Brain className="w-5 h-5 text-[var(--color-gold)] mb-2" />
          <p className="text-2xl font-bold text-[var(--color-text)]">{mySignals.length}</p>
          <p className="text-xs text-[#a3a3a3]">Signals posted</p>
        </motion.div>
        <motion.div
          className="p-4 rounded-xl bg-white/5 border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <Zap className="w-5 h-5 text-[var(--color-gold)] mb-2" />
          <p className="text-2xl font-bold text-[var(--color-text)]">{resonatedCount}</p>
          <p className="text-xs text-[#a3a3a3]">Resonances</p>
        </motion.div>
        <motion.div
          className="p-4 rounded-xl bg-white/5 border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <MessageCircle className="w-5 h-5 text-[var(--color-gold)] mb-2" />
          <p className="text-2xl font-bold text-[var(--color-text)]">{challengedCount}</p>
          <p className="text-xs text-[#a3a3a3]">Challenges</p>
        </motion.div>
        <motion.div
          className="p-4 rounded-xl bg-white/5 border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <Heart className="w-5 h-5 text-[var(--color-gold)] mb-2" />
          <p className="text-2xl font-bold text-[var(--color-text)]">{analytics.depthScore}</p>
          <p className="text-xs text-[#a3a3a3]">Depth score</p>
        </motion.div>
      </div>

      <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">
        Psychological profile
      </h2>
      <p className="text-xs text-[#a3a3a3] mb-3">Complete tests to reveal your style; results show here and to others.</p>
      <button
        type="button"
        onClick={() => navigate('/profile/tests')}
        className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 mb-4 hover:bg-white/10 transition-colors"
      >
        <span className="text-[var(--color-text)]">Take psychological tests</span>
        <ArrowRight className="w-5 h-5 text-[var(--color-gold)]" />
      </button>
      {(user?.psychResults && Object.keys(user.psychResults).length > 0) && (
        <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2 mb-6">
          <p className="text-xs text-[#a3a3a3] mb-2">Your test results</p>
          {Object.entries(user.psychResults).map(([key, value]) => value && (
            <div key={key} className="flex justify-between text-sm">
              <span className="text-[#737373] capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span className="text-[#e5e5e5]">{value}</span>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">
        Your signals
      </h2>
      {mySignals.length === 0 ? (
        <p className="text-[#a3a3a3] text-sm py-4">
          You haven’t posted yet. Add a signal from the feed.
        </p>
      ) : (
        <div className="space-y-3 mb-8">
          {mySignals.map((s) => (
            <div
              key={s.id}
              className="p-4 rounded-xl bg-white/5 border border-white/10"
            >
              {s.prompt ? <p className="text-xs text-[var(--color-gold)] font-mono mb-1">{s.prompt}</p> : null}
              <p className="text-sm text-[#e5e5e5] line-clamp-2">{s.body}</p>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => navigate('/feed', { state: { tab: 'bookmarks' } })}
        className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-left text-[#a3a3a3] hover:bg-white/10 hover:text-[var(--color-text)] transition-colors mt-4"
      >
        <Bookmark className="w-5 h-5 text-[var(--color-gold)]" />
        <span>Saved</span>
      </button>
      <button
        type="button"
        onClick={() => navigate('/settings')}
        className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-left text-[#a3a3a3] hover:bg-white/10 hover:text-[var(--color-text)] transition-colors mt-2"
      >
        <Settings className="w-5 h-5" />
        <span>Settings</span>
      </button>
        </>
      )}
    </div>
  );
}
