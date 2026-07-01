import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  Command,
  Calendar,
  Check,
  Palette,
} from 'lucide-react';
import { useTheme, type AccentTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { notifications, user } from '../../data/mock';
import { relativeTime, classNames } from '../../lib/format';

interface TopbarProps {
  onOpenMobileSidebar: () => void;
  onOpenCommand: () => void;
  dateRange: string;
  onOpenDateRange: () => void;
}

const ACCENT_OPTIONS: { id: AccentTheme; label: string; color: string }[] = [
  { id: 'blue', label: 'Blue', color: '#3366ff' },
  { id: 'purple', label: 'Purple', color: '#8b5cf6' },
  { id: 'emerald', label: 'Emerald', color: '#10b981' },
];

export function Topbar({ onOpenMobileSidebar, onOpenCommand, dateRange, onOpenDateRange }: TopbarProps) {
  const { mode, toggleMode, accent, setAccent } = useTheme();
  const { toast } = useToast();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) setThemeOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-500/10 bg-white/70 px-4 backdrop-blur-xl dark:bg-slate-950/60 lg:px-6">
      {/* Mobile menu */}
      <button
        onClick={onOpenMobileSidebar}
        className="rounded-xl p-2 text-slate-600 hover:bg-slate-500/10 dark:text-slate-300 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <button
        onClick={onOpenCommand}
        className="group flex h-10 flex-1 items-center gap-2.5 rounded-xl border border-slate-500/10 bg-slate-500/5 px-3.5 text-sm text-slate-400 transition-colors hover:border-slate-500/20 max-w-md"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search transactions, reports…</span>
        <span className="sm:hidden">Search…</span>
        <kbd className="ml-auto hidden items-center gap-0.5 rounded-md bg-slate-500/10 px-1.5 py-0.5 text-[10px] font-medium sm:flex">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        {/* Date range */}
        <button
          onClick={onOpenDateRange}
          className="hidden items-center gap-2 rounded-xl border border-slate-500/10 bg-slate-500/5 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-500/10 dark:text-slate-300 md:flex"
        >
          <Calendar className="h-4 w-4" />
          {dateRange}
        </button>

        {/* Theme accent picker */}
        <div className="relative" ref={themeRef}>
          <button
            onClick={() => setThemeOpen((o) => !o)}
            className="rounded-xl p-2 text-slate-600 hover:bg-slate-500/10 dark:text-slate-300"
            aria-label="Theme customization"
          >
            <Palette className="h-5 w-5" />
          </button>
          <AnimatePresence>
            {themeOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                className="glass absolute right-0 top-12 z-50 w-44 rounded-2xl p-2 shadow-soft"
              >
                <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Accent theme
                </p>
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setAccent(opt.id);
                      toast({ type: 'success', title: `${opt.label} theme applied` });
                      setThemeOpen(false);
                    }}
                    className={classNames(
                      'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition-colors',
                      accent === opt.id
                        ? 'bg-slate-500/10 text-slate-900 dark:text-white'
                        : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
                    )}
                  >
                    <span className="h-4 w-4 rounded-full" style={{ backgroundColor: opt.color }} />
                    {opt.label}
                    {accent === opt.id && <Check className="ml-auto h-4 w-4 accent-text" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleMode}
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-500/10 dark:text-slate-300"
          aria-label="Toggle dark mode"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mode === 'dark' ? (
              <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <Sun className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <Moon className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative rounded-xl p-2 text-slate-600 hover:bg-slate-500/10 dark:text-slate-300"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">
                {unread}
              </span>
            )}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                className="glass absolute right-0 top-12 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl shadow-soft"
              >
                <div className="flex items-center justify-between border-b border-slate-500/10 px-4 py-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</p>
                  <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-500">
                    {unread} new
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={classNames(
                        'flex gap-3 border-b border-slate-500/5 px-4 py-3 transition-colors hover:bg-slate-500/5',
                        !n.read && 'bg-slate-500/5',
                      )}
                    >
                      <span className={classNames('mt-1.5 h-2 w-2 shrink-0 rounded-full', n.read ? 'bg-slate-300' : 'accent-bg')} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{n.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{n.body}</p>
                        <p className="mt-1 text-[10px] text-slate-400">{relativeTime(n.time)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    toast({ type: 'info', title: 'All notifications marked as read' });
                    setNotifOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-xs font-medium accent-text hover:bg-slate-500/5"
                >
                  Mark all as read
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-slate-500/10"
            aria-label="User profile"
          >
            <div className="accent-bg flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white">
              {user.initials}
            </div>
            <span className="hidden text-sm font-medium text-slate-700 dark:text-slate-200 sm:inline">
              {user.name.split(' ')[0]}
            </span>
          </button>
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                className="glass absolute right-0 top-12 z-50 w-56 rounded-2xl p-2 shadow-soft"
              >
                <div className="border-b border-slate-500/10 px-3 py-2.5">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                  <p className="truncate text-xs text-slate-400">{user.email}</p>
                </div>
                <div className="py-1">
                  {['My Profile', 'Account Settings', 'Billing & Plan', 'Help & Support'].map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        toast({ type: 'info', title: item });
                        setProfileOpen(false);
                      }}
                      className="w-full rounded-xl px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-500/10 dark:text-slate-300"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    toast({ type: 'warning', title: 'Logged out', description: 'See you soon, Aarav!' });
                    setProfileOpen(false);
                  }}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-500 hover:bg-rose-500/10"
                >
                  Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
