import { useNavigate } from 'react-router-dom';
import { MOCK_USERS } from '../mock/data';
import { motion } from 'motion/react';

const people = MOCK_USERS.filter((u) => u.id !== 'me');

// Position dots around a radar circle (mock "distance" and "angle")
function getRadarPosition(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const radius = 35 + (index % 3) * 15;
  return {
    x: 50 + (radius / 55) * Math.cos(angle) * 45,
    y: 50 + (radius / 55) * Math.sin(angle) * 45,
    radius,
  };
}

export function FindPage() {
  const navigate = useNavigate();

  return (
    <div className="px-4 md:px-6 pb-6 flex flex-col items-center">
      <h2 className="text-2xl font-serif font-bold text-white mb-2 w-full text-left">
        Find nearby
      </h2>
      <p className="text-[#a3a3a3] text-sm mb-6 w-full text-left">
        Radar of minds by distance and compatibility. Tap a dot to view profile.
      </p>
      <div className="relative w-72 h-72 mb-8">
        {/* Radar circles */}
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="15" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          {/* Center you */}
          <circle cx="50" cy="50" r="4" fill="#d4b483" opacity="0.8" />
          {people.map((user, i) => {
            const { x, y } = getRadarPosition(i, people.length);
            return (
              <g
                key={user.id}
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/profile/${user.id}`)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#d4b483"
                  fillOpacity="0.4"
                  className="hover:fill-[#d4b483] hover:fill-opacity-80 transition-opacity"
                />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="w-full space-y-2">
        <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
          Nearby
        </p>
        {people.slice(0, 5).map((user) => (
          <motion.button
            key={user.id}
            type="button"
            onClick={() => navigate(`/profile/${user.id}`)}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-left"
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-12 h-12 rounded-full bg-[#d4b483]/20 flex items-center justify-center shrink-0 text-[#d4b483] font-serif font-bold">
              {user.username.slice(0, 1)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white">{user.username}</p>
              <p className="text-xs text-[#d4b483] font-mono">{user.mbti}</p>
            </div>
            <p className="text-xs text-[#a3a3a3]">{user.depthScore ?? 0}% match</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
