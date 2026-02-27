import { useState, useRef, useEffect } from 'react';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = CURRENT_YEAR - 100;
const MAX_YEAR = CURRENT_YEAR - 18;

function getDaysInMonth(year: number, month: number) {
  const d = new Date(year, month + 1, 0);
  return d.getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

interface BirthdayPickerProps {
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function BirthdayPicker({ value, onChange, placeholder = 'Select birthday', className = '' }: BirthdayPickerProps) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(() => {
    if (value) return parseInt(value.slice(0, 4), 10);
    return CURRENT_YEAR - 30;
  });
  const [month, setMonth] = useState(() => {
    if (value) return parseInt(value.slice(5, 7), 10) - 1;
    return 0;
  });
  const [day, setDay] = useState<number | null>(() => {
    if (value) return parseInt(value.slice(8, 10), 10);
    return null;
  });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const handleSelectDay = (d: number) => {
    setDay(d);
    const ym = `${year}-${String(month + 1).padStart(2, '0')}`;
    const dd = String(d).padStart(2, '0');
    onChange(`${ym}-${dd}`);
  };

  const displayValue = value
    ? (() => {
        const [y, m, d] = value.split('-');
        return `${MONTHS[parseInt(m, 10) - 1]} ${d}, ${y}`;
      })()
    : '';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-left text-white placeholder:text-white/20 focus:outline-none focus:border-[#d4b483]/50 ${className}`}
      >
        {displayValue || placeholder}
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-2 z-50 min-w-[280px] p-4 rounded-xl bg-[#171717] border border-white/10 shadow-xl">
          <div className="flex gap-2 mb-3">
            <select
              value={month}
              onChange={(e) => setMonth(parseInt(e.target.value, 10))}
              className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#d4b483]/50"
            >
              {MONTHS.map((m, i) => (
                <option key={m} value={i}>{m}</option>
              ))}
            </select>
            <select
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value, 10))}
              className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#d4b483]/50"
            >
              {Array.from({ length: MAX_YEAR - MIN_YEAR + 1 }, (_, i) => MAX_YEAR - i).map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-3">
            {['S','M','T','W','T','F','S'].map((d) => (
              <span key={d} className="text-center text-xs text-[#737373] py-1">{d}</span>
            ))}
            {days.map((d, i) => (
              d === null ? (
                <span key={`e-${i}`} />
              ) : (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleSelectDay(d)}
                  className={`py-2 rounded-lg text-sm transition-colors ${
                    day === d
                      ? 'bg-[#d4b483]/30 text-[#d4b483]'
                      : 'text-[#e5e5e5] hover:bg-white/10'
                  }`}
                >
                  {d}
                </button>
              )
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-sm text-[#a3a3a3] hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-lg text-sm bg-[#d4b483]/20 text-[#d4b483] border border-[#d4b483]/30"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
