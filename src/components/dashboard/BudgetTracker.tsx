import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { budgets } from '../../data/mock';
import { compactINR, classNames } from '../../lib/format';
import { Card, CardHeader, ProgressBar } from '../ui';

export function BudgetTracker() {
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const totalLimit = budgets.reduce((s, b) => s + b.limit, 0);
  const overallPct = Math.round((totalSpent / totalLimit) * 100);

  return (
    <Card>
      <CardHeader
        title="Budget Tracker"
        subtitle={`${compactINR(totalSpent)} of ${compactINR(totalLimit)} spent`}
        action={
          <span
            className={classNames(
              'rounded-full px-2.5 py-1 text-xs font-semibold',
              overallPct > 90 ? 'bg-rose-500/15 text-rose-500' : 'bg-emerald-500/15 text-emerald-500',
            )}
          >
            {overallPct}%
          </span>
        }
      />
      <div className="space-y-4">
        {budgets.map((b, i) => {
          const pct = Math.round((b.spent / b.limit) * 100);
          const over = pct > 100;
          return (
            <div key={b.id}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">{b.category}</span>
                <span className={classNames('font-medium', over ? 'text-rose-500' : 'text-slate-500 dark:text-slate-400')}>
                  {compactINR(b.spent)} / {compactINR(b.limit)}
                </span>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProgressBar
                  value={Math.min(100, pct)}
                  color={over ? '#f43f5e' : b.color}
                />
              </motion.div>
              <div className="mt-1 flex items-center gap-1 text-[10px]">
                {over ? (
                  <span className="flex items-center gap-1 text-rose-500">
                    <AlertTriangle className="h-3 w-3" /> Over budget by {pct - 100}%
                  </span>
                ) : pct > 80 ? (
                  <span className="flex items-center gap-1 text-amber-500">
                    <AlertTriangle className="h-3 w-3" /> {100 - pct}% remaining
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-emerald-500">
                    <CheckCircle2 className="h-3 w-3" /> On track
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
