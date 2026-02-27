import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme, THEME_TEMPLATES } from '../context/ThemeContext';
import { ArrowLeft, LogOut, Palette } from 'lucide-react';

function ColorRow({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded-lg border border-white/20 cursor-pointer bg-transparent"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            const v = e.target.value.trim();
            if (/^#[0-9A-Fa-f]{6}$/.test(v) || v.length === 0) onChange(v || value);
          }}
          className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[#e5e5e5] font-mono text-sm"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

export function SettingsPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, setGold, setBackground, setSurface, setTabBarBg, setTextColor, applyTemplate, resetTheme } = useTheme();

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

      <h1 className="text-2xl font-serif font-bold text-[var(--color-text)] mb-2">Settings</h1>
      <p className="text-[#a3a3a3] text-sm mb-8">
        Account and app preferences.
      </p>

      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-text)] mb-2">
          <Palette className="w-5 h-5 text-[var(--color-gold)]" />
          Colors
        </h2>
        <p className="text-[#a3a3a3] text-sm mb-4">
          Customize accent, backgrounds, tab bar, and text. Use a template or pick each color.
        </p>

        <div className="rounded-2xl bg-surface border border-white/10 overflow-hidden divide-y divide-white/10">
          <div className="p-4">
            <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">Default templates</label>
            <div className="flex flex-wrap gap-2">
              {Object.keys(THEME_TEMPLATES).map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => applyTemplate(name)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-[#e5e5e5] transition-colors"
                >
                  <span className="w-4 h-4 rounded-full border border-white/20 shrink-0" style={{ backgroundColor: THEME_TEMPLATES[name].gold }} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 space-y-4">
            <ColorRow label="Accent (gold)" value={theme.gold} onChange={setGold} placeholder="#d4b483" />
            <ColorRow label="Background" value={theme.background} onChange={setBackground} placeholder="#0a0a0a" />
            <ColorRow label="Items / cards background" value={theme.surface} onChange={setSurface} placeholder="#1a1a1a" />
            <ColorRow label="Tab bar background" value={theme.tabBarBg} onChange={setTabBarBg} placeholder="#0a0a0a" />
            <ColorRow label="Text color" value={theme.textColor} onChange={setTextColor} placeholder="#e5e5e5" />
            <button
              type="button"
              onClick={resetTheme}
              className="text-sm text-[var(--color-gold)] hover:underline"
            >
              Reset to default
            </button>
          </div>
        </div>
      </section>

      <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-4 text-left text-[#a3a3a3] hover:bg-white/5 hover:text-[var(--color-text)] transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
