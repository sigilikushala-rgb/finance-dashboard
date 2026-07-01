import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { investments } from '../../data/mock';
import { compactINR, classNames } from '../../lib/format';
import { Card, CardHeader, Button, Badge } from '../ui';
import { useToast } from '../../context/ToastContext';

const RISK_VARIANT: Record<string, 'success' | 'warning' | 'error'> = {
  Low: 'success',
  Moderate: 'warning',
  High: 'error',
};

export function InvestmentCards() {
  const { toast } = useToast();
  const total = investments.reduce((s, i) => s + i.value, 0);

  return (
    <Card>
      <CardHeader
        title="Investments"
        subtitle={`Portfolio value ${compactINR(total)}`}
        action={
          <Button size="sm" variant="subtle" onClick={() => toast({ type: 'info', title: 'Investment explorer', description: 'Browse funds & assets' })}>
            <Plus className="h-4 w-4" /> Invest
          </Button>
        }
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {investments.map((inv, i) => {
          const positive = inv.returnPct >= 0;
          return (
            <motion.div
              key={inv.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="relative overflow-hidden rounded-2xl border border-slate-500/10 bg-slate-500/5 p-4"
            >
              <div
                className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 blur-2xl"
                style={{ backgroundColor: inv.color }}
              />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{inv.name}</p>
                  <p className="text-[11px] text-slate-400">{inv.type}</p>
                </div>
                <Badge variant={RISK_VARIANT[inv.risk]}>{inv.risk}</Badge>
              </div>
              <p className="relative mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">{compactINR(inv.value)}</p>
              <div className="relative mt-2 flex items-center justify-between text-xs">
                <span className="text-slate-400">{inv.allocation}% allocated</span>
                <span className={classNames('flex items-center gap-1 font-semibold', positive ? 'text-emerald-500' : 'text-rose-500')}>
                  {positive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {Math.abs(inv.returnPct)}%
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
