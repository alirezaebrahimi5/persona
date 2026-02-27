import type { User } from '../types';

interface PersonalDetailsProps {
  user: User;
  /** Compact: one line or few chips. Full: full section. */
  variant?: 'compact' | 'full';
}

export function PersonalDetails({ user, variant = 'full' }: PersonalDetailsProps) {
  const hasAny =
    user.lookingFor ||
    user.relationshipGoal ||
    (user.hobbies && user.hobbies.length > 0) ||
    user.favoriteBooks ||
    user.favoriteMovies ||
    user.interests?.length ||
    user.occupation ||
    user.education ||
    user.height ||
    user.drinking ||
    user.smoking;

  if (!hasAny) return null;

  if (variant === 'compact') {
    const parts: string[] = [];
    if (user.lookingFor) parts.push(user.lookingFor);
    if (user.relationshipGoal) parts.push(user.relationshipGoal);
    if (user.hobbies && user.hobbies.length > 0) parts.push(user.hobbies.slice(0, 2).join(', '));
    if (user.favoriteBooks) parts.push(`Books: ${user.favoriteBooks.slice(0, 30)}${user.favoriteBooks.length > 30 ? '…' : ''}`);
    if (user.occupation) parts.push(user.occupation);
    if (parts.length === 0) return null;
    return (
      <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#a3a3a3]">
        {parts.slice(0, 4).map((p, i) => (
          <span key={i}>{p}</span>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">Personal & favorites</p>
      <div className="space-y-2 text-sm">
        {user.lookingFor && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Looking for:</span> {user.lookingFor}</p>
        )}
        {user.relationshipGoal && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Relationship goal:</span> {user.relationshipGoal}</p>
        )}
        {user.hobbies && user.hobbies.length > 0 && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Hobbies:</span> {user.hobbies.join(', ')}</p>
        )}
        {user.interests && user.interests.length > 0 && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Interests:</span> {user.interests.join(', ')}</p>
        )}
        {user.favoriteBooks && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Favorite books:</span> {user.favoriteBooks}</p>
        )}
        {user.favoriteMovies && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Favorite movies:</span> {user.favoriteMovies}</p>
        )}
        {(user.occupation || user.education || user.height) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#e5e5e5]">
            {user.occupation && <span><span className="text-[#737373]">Work:</span> {user.occupation}</span>}
            {user.education && <span><span className="text-[#737373]">Education:</span> {user.education}</span>}
            {user.height && <span><span className="text-[#737373]">Height:</span> {user.height}</span>}
          </div>
        )}
        {(user.drinking || user.smoking || user.religion) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#e5e5e5]">
            {user.drinking && <span><span className="text-[#737373]">Drinking:</span> {user.drinking}</span>}
            {user.smoking && <span><span className="text-[#737373]">Smoking:</span> {user.smoking}</span>}
            {user.religion && <span><span className="text-[#737373]">Religion:</span> {user.religion}</span>}
          </div>
        )}
        {user.languages && user.languages.length > 0 && (
          <p className="text-[#e5e5e5]"><span className="text-[#737373]">Languages:</span> {user.languages.join(', ')}</p>
        )}
      </div>
    </div>
  );
}
