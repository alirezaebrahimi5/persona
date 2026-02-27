import { useNavigate } from 'react-router-dom';
import type { User, MatchInsight } from '../types';
import { MOCK_PROFILE_ANALYTICS } from '../mock/data';
import { useFeed } from '../context/FeedContext';
import { useBookmark } from '../context/BookmarkContext';
import { X, TrendingUp, Shield, Bookmark } from 'lucide-react';

interface ProfileModalProps {
  user: User;
  onClose: () => void;
  matchInsight?: MatchInsight;
}

export function ProfileModal({ user, onClose, matchInsight }: ProfileModalProps) {
  const navigate = useNavigate();
  const { signals } = useFeed();
  const { isProfileBookmarked, isMatchBookmarked, toggleProfile, toggleMatch } = useBookmark();
  const theirSignals = signals.filter((s) => s.authorId === user.id);
  const analytics = MOCK_PROFILE_ANALYTICS;
  const isMatch = !!matchInsight;
  const bookmarked = isMatch ? isMatchBookmarked(user.id) : isProfileBookmarked(user.id);
  const toggleBookmark = () => (isMatch ? toggleMatch(user.id) : toggleProfile(user.id));

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-lg max-h-[85vh] overflow-auto rounded-t-3xl sm:rounded-3xl bg-[#141414] border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between p-4 border-b border-white/10 bg-[#141414] z-10">
          <h2 className="text-lg font-serif font-bold text-white">Profile</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleBookmark}
              className="p-2 rounded-xl hover:bg-white/10 text-[#a3a3a3] transition-colors"
              title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-[var(--color-gold)] text-[var(--color-gold)]' : ''}`} />
            </button>
            <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-[#a3a3a3]">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full border-2 border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 flex items-center justify-center overflow-hidden shrink-0">
              {user.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl font-serif font-bold text-[var(--color-gold)]">{user.username.slice(0, 1)}</span>
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-serif font-bold text-white">{user.username}</h3>
              <p className="text-[var(--color-gold)] font-mono">{user.mbti}</p>
              {user.bio && <p className="text-sm text-[#e5e5e5] mt-1">{user.bio}</p>}
            </div>
          </div>

          {/* Appearance: hair, eyes, body, height, weight, gender */}
          {(user.hairColor || user.eyeColor || user.bodyType || user.height || user.weight || user.gender) && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Appearance</p>
              <div className="grid grid-cols-2 gap-2 text-sm text-[#e5e5e5]">
                {user.gender && <div><span className="text-[#737373]">Gender</span><br />{user.gender}</div>}
                {user.height && <div><span className="text-[#737373]">Height</span><br />{user.height}</div>}
                {user.weight && <div><span className="text-[#737373]">Weight</span><br />{user.weight}</div>}
                {user.bodyType && <div><span className="text-[#737373]">Body type</span><br />{user.bodyType}</div>}
                {user.hairColor && <div><span className="text-[#737373]">Hair</span><br />{user.hairColor}</div>}
                {user.eyeColor && <div><span className="text-[#737373]">Eyes</span><br />{user.eyeColor}</div>}
              </div>
            </div>
          )}

          {/* Dating-app style profile sections */}
          {user.aboutMe && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">About</p>
              <p className="text-sm text-[#e5e5e5] leading-relaxed">{user.aboutMe}</p>
            </div>
          )}
          {(user.lookingFor || user.relationshipGoal) && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Basics</p>
              <div className="flex flex-wrap gap-2">
                {user.lookingFor && <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#e5e5e5] text-sm">{user.lookingFor}</span>}
                {user.relationshipGoal && <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#e5e5e5] text-sm">{user.relationshipGoal}</span>}
              </div>
            </div>
          )}
          {user.hobbies && user.hobbies.length > 0 && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Hobbies</p>
              <div className="flex flex-wrap gap-2">
                {user.hobbies.map((h) => (
                  <span key={h} className="px-3 py-1.5 rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)] text-sm border border-[var(--color-gold)]/20">{h}</span>
                ))}
              </div>
            </div>
          )}
          {(user.favoriteBooks || user.favoriteMovies || (user.interests && user.interests.length > 0)) && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Favorites & interests</p>
              <div className="space-y-1.5 text-sm text-[#e5e5e5]">
                {user.favoriteBooks && <p><span className="text-[#737373]">Books:</span> {user.favoriteBooks}</p>}
                {user.favoriteMovies && <p><span className="text-[#737373]">Movies:</span> {user.favoriteMovies}</p>}
                {user.interests && user.interests.length > 0 && <p><span className="text-[#737373]">Interests:</span> {user.interests.join(', ')}</p>}
              </div>
            </div>
          )}
          {(user.location || user.occupation || user.education || user.drinking || user.smoking || user.exercise || user.religion || (user.languages && user.languages.length > 0)) && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Lifestyle</p>
              <div className="grid grid-cols-2 gap-2 text-sm text-[#e5e5e5]">
                {user.location && <div><span className="text-[#737373]">Location</span><br />{user.location}</div>}
                {user.occupation && <div><span className="text-[#737373]">Work</span><br />{user.occupation}</div>}
                {user.education && <div><span className="text-[#737373]">Education</span><br />{user.education}</div>}
                {user.drinking && <div><span className="text-[#737373]">Drinking</span><br />{user.drinking}</div>}
                {user.smoking && <div><span className="text-[#737373]">Smoking</span><br />{user.smoking}</div>}
                {user.exercise && <div><span className="text-[#737373]">Exercise</span><br />{user.exercise}</div>}
                {user.religion && <div><span className="text-[#737373]">Religion</span><br />{user.religion}</div>}
                {user.languages && user.languages.length > 0 && <div><span className="text-[#737373]">Languages</span><br />{user.languages.join(', ')}</div>}
              </div>
            </div>
          )}
          {user.gallery && user.gallery.length > 0 && (
            <div>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Gallery</p>
              <div className="grid grid-cols-3 gap-2">
                {user.gallery.map((url, i) => (
                  <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-white/5">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {matchInsight ? (
            <>
              <div className="p-4 rounded-2xl bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/30">
                <p className="text-xs font-mono text-[var(--color-gold)] uppercase tracking-wider mb-1">Compatibility with you</p>
                <p className="text-4xl font-bold text-[var(--color-gold)]">{matchInsight.compatibilityScore}%</p>
              </div>
              {matchInsight.reasoning.length > 0 && (
                <div>
                  <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">Why you might match</p>
                  <ul className="space-y-2">
                    {matchInsight.reasoning.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[#e5e5e5]">
                        <span className="text-[var(--color-gold)] mt-0.5">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">Potential</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                    <Shield className="w-8 h-8 text-[var(--color-gold)]/80" />
                    <div>
                      <p className="text-2xl font-bold text-white">{matchInsight.stabilityPotential}%</p>
                      <p className="text-xs text-[#a3a3a3]">Stability</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-[var(--color-gold)]/80" />
                    <div>
                      <p className="text-2xl font-bold text-white">{matchInsight.growthPotential}%</p>
                      <p className="text-xs text-[#a3a3a3]">Growth</p>
                    </div>
                  </div>
                </div>
              </div>
              {matchInsight.dimensionScores && matchInsight.dimensionScores.length > 0 && (
                <div>
                  <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-3">Alignment by dimension</p>
                  <div className="space-y-3">
                    {matchInsight.dimensionScores.map(({ label, score }) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[#a3a3a3]">{label}</span>
                          <span className="text-[var(--color-gold)] font-mono">{score}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--color-gold)]/70 transition-all duration-500"
                            style={{ width: `${score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-lg font-bold text-white">{analytics.depthScore}%</p>
                <p className="text-xs text-[#a3a3a3]">Depth</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-sm font-medium text-white">{analytics.stabilityPotential}%</p>
                <p className="text-xs text-[#a3a3a3]">Stability</p>
              </div>
            </div>
          )}

          {theirSignals.length > 0 && (
            <>
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">Signals</p>
              <div className="space-y-2">
                {theirSignals.slice(0, 3).map((s) => (
                  <div key={s.id} className="p-3 rounded-xl bg-white/5 border border-white/10">
                    {s.prompt ? <p className="text-xs text-[var(--color-gold)] font-mono mb-1">{s.prompt}</p> : null}
                    <p className="text-sm text-[#e5e5e5] line-clamp-2">{s.body}</p>
                  </div>
                ))}
              </div>
            </>
          )}
          <button
            type="button"
            onClick={() => { onClose(); navigate(`/profile/${user.id}`); }}
            className="w-full py-3 rounded-xl bg-[var(--color-gold)]/20 text-[var(--color-gold)] border border-[var(--color-gold)]/30"
          >
            Open full profile
          </button>
        </div>
      </div>
    </div>
  );
}
