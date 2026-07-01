import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Receipt,
  Wallet,
  PiggyBank,
  TrendingUp,
  CreditCard,
  FileText,
  Settings,
  Search,
  Moon,
  Sun,
  Command,
  CornerDownLeft,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { classNames } from '../lib/format';

export interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: typeof LayoutDashboard;
  action: () => void;
  keywords?: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'savings', label: 'Savings', icon: PiggyBank },
  { id: 'investments', label: 'Investments', icon: TrendingUp },
  { id: 'wallet', label: 'Wallet', icon: CreditCard },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function CommandPalette({ open, onClose, onNavigate }: Props) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const { mode, toggleMode } = useTheme();

  const items: CommandItem[] = useMemo(() => {
    const nav: CommandItem[] = NAV_ITEMS.map((n) => ({
      id: n.id,
      label: n.label,
      group: 'Navigation',
      icon: n.icon,
      action: () => onNavigate(n.id),
    }));
    const actions: CommandItem[] = [
      {
        id: 'toggle-theme',
        label: `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`,
        group: 'Actions',
        icon: mode === 'dark' ? Sun : Moon,
        action: toggleMode,
      },
    ];
    return [...nav, ...actions];
  }, [mode, toggleMode, onNavigate]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.keywords ?? '').toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((a) => Math.min(filtered.length - 1, a + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[active];
        if (item) {
          item.action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, filtered, active, onClose]);

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/40 p-4 pt-[15vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-xl overflow-hidden rounded-2xl shadow-glow"
          >
            <div className="flex items-center gap-3 border-b border-slate-500/10 px-4 py-3">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
              <kbd className="hidden items-center gap-1 rounded-md bg-slate-500/10 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:flex">
                ESC
              </kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-slate-400">No results found</p>
              ) : (
                filtered.map((item, idx) => {
                  const showGroup = item.group !== lastGroup;
                  lastGroup = item.group;
                  const Icon = item.icon;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {item.group}
                        </p>
                      )}
                      <button
                        onMouseEnter={() => setActive(idx)}
                        onClick={() => {
                          item.action();
                          onClose();
                        }}
                        className={classNames(
                          'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                          active === idx
                            ? 'accent-bg text-white'
                            : 'text-slate-700 hover:bg-slate-500/10 dark:text-slate-200',
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="flex-1">{item.label}</span>
                        {active === idx && <CornerDownLeft className="h-3.5 w-3.5 opacity-70" />}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            <div className="flex items-center justify-between border-t border-slate-500/10 px-4 py-2.5 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3" /> Command Palette
              </span>
              <span className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
