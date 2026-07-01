import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Plus, Target } from 'lucide-react';
import { savingsGoals } from '../../data/mock';
import { compactINR, formatDate, classNames } from '../../lib/format';
import { Card, CardHeader, Button, ProgressBar } from '../ui';
import { useToast } from '../../context/ToastContext';
import type { LucideIcon } from 'lucide-react';

function getIcon(name: string): LucideIcon {
  return (Icons as unknown as Record<string, LucideIcon>)[name] ?? Target;
}

export function SavingsGoals() {
  const { toast } = useToast();
  return (
    <Card>
      <CardHeader
        title="Savings Goals"
        subtitle="Track progress towards your targets"
        action={
          <Button size="sm" variant="subtle" onClick={() => toast({ type: 'info', title: 'Add new goal', description: 'Goal builder coming soon' })}>
            <Plus className="h-4 w-4" /> New
          </Button>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {savingsGoals.map((g, i) => {
          const Icon = getIcon(g.icon);
          const pct = Math.round((g.saved / g.target) * 100);
          return (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-slate-500/10 bg-slate-500/5 p-4"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="accent-bg flex h-10 w-10 items-center justify-center rounded-xl text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{g.name}</p>
                  <p className="text-[11px] text-slate-400">Due {formatDate(g.deadline, { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                </div>
                <span className={classNames('text-sm font-bold', pct >= 100 ? 'text-emerald-500' : 'accent-text')}>{pct}%</span>
              </div>
              <ProgressBar value={pct} />
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">{compactINR(g.saved)} saved</span>
                <span className="text-slate-400">of {compactINR(g.target)}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
