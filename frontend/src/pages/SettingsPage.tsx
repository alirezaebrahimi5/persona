import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, LogOut } from 'lucide-react';

export function SettingsPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div className="px-4 md:px-6 pb-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#a3a3a3] hover:text-white mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h1 className="text-2xl font-serif font-bold text-white mb-2">Settings</h1>
      <p className="text-[#a3a3a3] text-sm mb-8">
        Account and app preferences.
      </p>

      <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-4 text-left text-[#a3a3a3] hover:bg-white/5 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
