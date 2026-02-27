import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFeed } from '../context/FeedContext';
import { useNotif } from '../context/NotifContext';
import { useFollow } from '../context/FollowContext';
import { MOCK_USERS, MOCK_PROFILE_ANALYTICS } from '../mock/data';
import { ArrowLeft, BarChart3, Shield, TrendingUp, Zap, UserPlus, MessageSquare, Heart, Target, Activity, Gauge, Bookmark } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';

export function ProfileViewPage() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { user: me } = useAuth();
  const { signals } = useFeed();
  const { addNotif } = useNotif();
  const { isFollowing, toggleFollow } = useFollow();
  const { isProfileBookmarked, toggleProfile } = useBookmark();
  const [blinked, setBlinked] = useState(false);

  if (userId === 'me' || userId === me?.id) {
    navigate('/profile', { replace: true });
    return null;
  }

  const user = userId ? MOCK_USERS.find((u) => u.id === userId) : null;
  const analytics = MOCK_PROFILE_ANALYTICS;
  const theirSignals = user ? signals.filter((s) => s.authorId === user.id) : [];
  const profileBookmarked = user ? isProfileBookmarked(user.id) : false;

  if (!user) {
    return (
      <div className="px-4 py-8 text-center text-[#a3a3a3]">
        User not found.
        <button type="button" onClick={() => navigate(-1)} className="mt-4 text-[var(--color-gold)] hover:underline">
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 pb-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#a3a3a3] hover:text-[var(--color-text)] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-24 h-24 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center overflow-hidden shrink-0">
          {user.profileImageUrl ? (
            <img src={user.profileImageUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-serif font-bold text-[var(--color-gold)]">{user.username.slice(0, 1)}</span>
          )}
        </div>
        <div className="min-w-0">
          <h1 className="text-2xl font-serif font-bold text-[var(--color-text)]">{user.username}</h1>
          <p className="text-[var(--color-gold)] font-mono">{user.mbti}</p>
          {(user.location || user.birthday) && (
            <p className="text-sm text-[#a3a3a3] mt-1">
              {[user.location, user.birthday ? new Date(user.birthday).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : null].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </div>
      {user.bio && (
        <p className="text-[#e5e5e5] text-sm leading-relaxed mb-6">{user.bio}</p>
      )}

      {/* Dating-app style: About */}
      {user.aboutMe && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">About</h2>
          <p className="text-[#e5e5e5] text-sm leading-relaxed">{user.aboutMe}</p>
        </section>
      )}

      {/* Basics: looking for & relationship goal */}
      {(user.lookingFor || user.relationshipGoal) && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Basics</h2>
          <div className="flex flex-wrap gap-2">
            {user.lookingFor && <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#e5e5e5] text-sm">{user.lookingFor}</span>}
            {user.relationshipGoal && <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#e5e5e5] text-sm">{user.relationshipGoal}</span>}
          </div>
        </section>
      )}

      {/* Hobbies */}
      {user.hobbies && user.hobbies.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Hobbies</h2>
          <div className="flex flex-wrap gap-2">
            {user.hobbies.map((h) => (
              <span key={h} className="px-3 py-1.5 rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)] text-sm border border-[var(--color-gold)]/20">{h}</span>
            ))}
          </div>
        </section>
      )}

      {/* Favorites & interests */}
      {(user.favoriteBooks || user.favoriteMovies || (user.interests && user.interests.length > 0)) && (
        <section className="mb-6">
          <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Favorites & interests</h2>
          <div className="space-y-1.5 text-sm text-[#e5e5e5]">
            {user.favoriteBooks && <p><span className="text-[#737373]">Books:</span> {user.favoriteBooks}</p>}
            {user.favoriteMovies && <p><span className="text-[#737373]">Movies:</span> {user.favoriteMovies}</p>}
            {user.interests && user.interests.length > 0 && <p><span className="text-[#737373]">Interests:</span> {user.interests.join(', ')}</p>}
          </div>
        </section>
      )}

      {/* Lifestyle */}
      {(user.location || user.gender || user.occupation || user.education || user.height || user.weight || user.bodyType || user.hairColor || user.eyeColor || user.drinking || user.smoking || user.exercise || user.religion || (user.languages && user.languages.length > 0)) && (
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

      {/* Gallery */}
      {user.gallery && user.gallery.length > 0 && (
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

      <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3 flex items-center gap-2">
        <BarChart3 className="w-4 h-4" />
        Analytics & psychological data
      </h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-2xl font-bold text-[var(--color-text)]">{analytics.depthScore}%</p>
          <p className="text-xs text-[#a3a3a3]">Depth score</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.attachmentStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Attachment style</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.conflictStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Conflict style</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.riskTolerance}</p>
          <p className="text-xs text-[#a3a3a3]">Risk tolerance</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.emotionalRegulation}</p>
          <p className="text-xs text-[#a3a3a3]">Emotional regulation</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <MessageSquare className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.communicationStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Communication style</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <Heart className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.loveLanguage}</p>
          <p className="text-xs text-[#a3a3a3]">Love language</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.conflictResolution}</p>
          <p className="text-xs text-[#a3a3a3]">Conflict resolution</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.intimacyStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Intimacy style</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <Target className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.decisionMaking}</p>
          <p className="text-xs text-[#a3a3a3]">Decision making</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <Activity className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.stressResponse}</p>
          <p className="text-xs text-[#a3a3a3]">Stress response</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-medium text-[var(--color-text)]">{analytics.trustStyle}</p>
          <p className="text-xs text-[#a3a3a3]">Trust style</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 col-span-2">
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
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-[#a3a3a3] mb-1">Openness</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.opennessScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.opennessScore}%</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-[#a3a3a3] mb-1">Conscientiousness</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.conscientiousnessScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.conscientiousnessScore}%</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-[#a3a3a3] mb-1">Extraversion</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.extraversionScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.extraversionScore}%</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-[#a3a3a3] mb-1">Agreeableness</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.agreeablenessScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.agreeablenessScore}%</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-[#a3a3a3] mb-1">Neuroticism</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1"><div className="h-full rounded-full chart-bar-fill" style={{ width: `${analytics.neuroticismScore}%` }} /></div>
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.neuroticismScore}%</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <Shield className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.stabilityPotential}%</p>
          <p className="text-xs text-[#a3a3a3]">Stability potential</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <TrendingUp className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.growthPotential}%</p>
          <p className="text-xs text-[#a3a3a3]">Growth potential</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <Gauge className="w-5 h-5 text-[var(--color-gold)] mb-1" />
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.compatibilityReadiness}%</p>
          <p className="text-xs text-[#a3a3a3]">Compatibility readiness</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.selfAwarenessScore}%</p>
          <p className="text-xs text-[#a3a3a3]">Self-awareness</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-lg font-bold text-[var(--color-text)]">{analytics.empathyScore}%</p>
          <p className="text-xs text-[#a3a3a3]">Empathy</p>
        </div>
      </div>
      {me && (
        <div className="space-y-3 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => toggleFollow(user.id)}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 font-medium transition-all ${
                isFollowing(user.id)
                  ? 'bg-[var(--color-gold)]/25 text-[var(--color-gold)] border-[var(--color-gold)]/40 hover:bg-[var(--color-gold)]/30'
                  : 'bg-white/10 text-[var(--color-text)] border-white/20 hover:bg-white/15 hover:border-white/30'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              {isFollowing(user.id) ? 'Following' : 'Follow'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (blinked) return;
                addNotif({
                  type: 'blink_sent',
                  fromUserId: me.id,
                  fromUsername: me.username,
                  targetUserId: user.id,
                  targetUsername: user.username,
                });
                setBlinked(true);
              }}
              disabled={blinked}
              className={`flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border-2 transition-all ${
                blinked ? 'bg-white/5 text-[var(--color-text)] opacity-50 border-white/10 cursor-default' : 'bg-[var(--color-gold)]/20 text-[var(--color-gold)] border-[var(--color-gold)]/30 hover:bg-[var(--color-gold)]/30'
              }`}
            >
              <Zap className="w-4 h-4" />
              {blinked ? 'Blinked' : 'Blink'}
            </button>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => toggleProfile(user.id)}
              className={`flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border-2 transition-colors ${
                profileBookmarked ? 'bg-[var(--color-gold)]/20 text-[var(--color-gold)] border-[var(--color-gold)]/30' : 'bg-white/5 text-[var(--color-text)] opacity-80 border-white/10 hover:bg-white/10 hover:text-[var(--color-text)]'
              }`}
              title={profileBookmarked ? 'Remove bookmark' : 'Bookmark profile'}
            >
              <Bookmark className={`w-4 h-4 ${profileBookmarked ? 'fill-[var(--color-gold)]' : ''}`} />
              {profileBookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      )}
      <h2 className="text-sm font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">
        Their signals
      </h2>
      {theirSignals.length === 0 ? (
        <p className="text-[#a3a3a3] text-sm py-4">No signals yet.</p>
      ) : (
        <div className="space-y-3">
          {theirSignals.map((s) => (
            <div key={s.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
              {s.prompt ? <p className="text-xs text-[var(--color-gold)] font-mono mb-1">{s.prompt}</p> : null}
              <p className="text-sm text-[#e5e5e5] line-clamp-2">{s.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
