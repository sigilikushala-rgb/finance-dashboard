import { motion } from 'framer-motion';
import {
  X,
  TrendingUp,
  TrendingDown,
  Target,
  StickyNote,
  Bell,
} from 'lucide-react';
import { expenseCategories, monthlyGoals, notes, notifications } from '../../data/mock';
import { compactINR, classNames, relativeTime } from '../../lib/format';
import { ProgressBar } from '../ui';

interface RightSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function RightSidebar({ open, onClose }: RightSidebarProps) {
  const totalSpend = expenseCategories.reduce((s, c) => s + c.value, 0);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm xl:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={classNames(
          'fixed right-0 top-0 z-50 flex h-screen w-80 flex-col border-l border-slate-500/10 bg-white/80 backdrop-blur-xl transition-transform duration-300 dark:bg-slate-950/70 xl:z-30',
          open ? 'translate-x-0' : 'translate-x-full xl:translate-x-0',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-500/10 px-5">
          <p className="font-display text-base font-semibold text-slate-900 dark:text-white">Activity</p>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-500/10 xl:hidden"
            aria-label="Close panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Spending breakdown */}
          <section>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Spending by Category</h4>
            <div className="space-y-3">
              {expenseCategories.slice(0, 5).map((c, i) => {
                const pct = (c.value / totalSpend) * 100;
                return (
                  <div key={c.name}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                        {c.name}
                      </span>
                      <span className="font-medium text-slate-700 dark:text-slate-200">{compactINR(c.value)}</span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.7, delay: i * 0.05, ease: 'easeOut' }}
                      className="h-1.5 rounded-full"
                      style={{ backgroundColor: c.color }}
                    />
                  </div>
                );
              })}
            </div>
          </section>

          {/* Monthly goals */}
          <section>
            <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Target className="h-3.5 w-3.5" /> Monthly Goals
            </h4>
            <div className="space-y-2">
              {monthlyGoals.map((g) => (
                <div key={g.id} className="flex items-center gap-2.5">
                  <span
                    className={classNames(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[10px]',
                      g.done
                        ? 'accent-bg border-transparent text-white'
                        : 'border-slate-400/40 text-transparent',
                    )}
                  >
                    ✓
                  </span>
                  <span
                    className={classNames(
                      'text-sm',
                      g.done ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200',
                    )}
                  >
                    {g.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Recent notifications */}
          <section>
            <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Bell className="h-3.5 w-3.5" /> Recent Activity
            </h4>
            <div className="space-y-2.5">
              {notifications.slice(0, 4).map((n) => (
                <div key={n.id} className="flex gap-2.5">
                  <div
                    className={classNames(
                      'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                      n.type === 'transaction' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-blue-500/15 text-blue-500',
                    )}
                  >
                    {n.type === 'transaction' ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-100">{n.title}</p>
                    <p className="truncate text-[11px] text-slate-400">{n.body}</p>
                    <p className="text-[10px] text-slate-400">{relativeTime(n.time)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Notes */}
          <section>
            <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <StickyNote className="h-3.5 w-3.5" /> Quick Notes
            </h4>
            <div className="space-y-2">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className={classNames(
                    'rounded-xl border-l-2 bg-slate-500/5 px-3 py-2 text-xs text-slate-700 dark:text-slate-200',
                    n.color === 'amber' && 'border-amber-500',
                    n.color === 'blue' && 'border-blue-500',
                    n.color === 'emerald' && 'border-emerald-500',
                  )}
                >
                  {n.text}
                </div>
              ))}
            </div>
          </section>

          {/* Goal progress mini */}
          <section>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Savings Progress</h4>
            <div className="glass rounded-xl p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-300">Emergency Fund</span>
                <span className="font-semibold accent-text">61%</span>
              </div>
              <ProgressBar value={61} />
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}
