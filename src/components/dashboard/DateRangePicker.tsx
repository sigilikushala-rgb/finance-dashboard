import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check } from 'lucide-react';
import { classNames } from '../../lib/format';

interface Props {
  open: boolean;
  onClose: () => void;
  value: string;
  onChange: (range: string) => void;
}

const RANGES = ['Today', 'This Week', 'This Month', 'Last 3 Months', 'This Year', 'Custom'];

export function DateRangePicker({ open, onClose, value, onChange }: Props) {
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/40 p-4 pt-[15vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-sm rounded-2xl p-4 shadow-glow"
          >
            <div className="mb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 accent-text" />
              <p className="font-display text-base font-semibold text-slate-900 dark:text-white">Select Date Range</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {RANGES.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    onChange(r);
                    onClose();
                  }}
                  className={classNames(
                    'flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors',
                    value === r
                      ? 'accent-bg border-transparent text-white'
                      : 'border-slate-500/10 text-slate-700 hover:bg-slate-500/10 dark:text-slate-200',
                  )}
                >
                  {r}
                  {value === r && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
            <div className="mt-3 border-t border-slate-500/10 pt-3">
              <p className="mb-2 text-xs font-medium text-slate-400">Custom range</p>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="h-9 flex-1 rounded-xl border border-slate-500/10 bg-slate-500/5 px-3 text-xs text-slate-700 outline-none dark:text-slate-200"
                />
                <span className="text-slate-400">→</span>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="h-9 flex-1 rounded-xl border border-slate-500/10 bg-slate-500/5 px-3 text-xs text-slate-700 outline-none dark:text-slate-200"
                />
              </div>
              <button
                onClick={() => {
                  if (customStart && customEnd) {
                    onChange(`${customStart} → ${customEnd}`);
                    onClose();
                  }
                }}
                className="accent-bg mt-2 w-full rounded-xl py-2 text-sm font-medium text-white"
              >
                Apply
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
