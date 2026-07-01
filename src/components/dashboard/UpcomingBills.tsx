import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { CheckCircle2, Clock } from 'lucide-react';
import { bills } from '../../data/mock';
import { formatINR, classNames } from '../../lib/format';
import { Card, CardHeader, Button } from '../ui';
import { useToast } from '../../context/ToastContext';
import type { LucideIcon } from 'lucide-react';

function getIcon(name: string): LucideIcon {
  return (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Receipt;
}

function daysUntil(date: string): number {
  return Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
}

export function UpcomingBills() {
  const { toast } = useToast();
  const sorted = [...bills].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <Card>
      <CardHeader title="Upcoming Bills" subtitle="Stay on top of your payments" />
      <div className="space-y-2.5">
        {sorted.map((bill, i) => {
          const Icon = getIcon(bill.icon);
          const days = daysUntil(bill.dueDate);
          return (
            <motion.div
              key={bill.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className={classNames(
                'flex items-center gap-3 rounded-xl border border-slate-500/10 p-3 transition-colors',
                bill.paid ? 'bg-emerald-500/5' : 'bg-slate-500/5',
              )}
            >
              <div
                className={classNames(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                  bill.paid ? 'bg-emerald-500/15 text-emerald-500' : 'accent-bg text-white',
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{bill.name}</p>
                <p className="flex items-center gap-1 text-[11px] text-slate-400">
                  {bill.paid ? (
                    <><CheckCircle2 className="h-3 w-3 text-emerald-500" /> Paid</>
                  ) : (
                    <><Clock className="h-3 w-3" /> Due in {days} day{days !== 1 ? 's' : ''}</>
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{formatINR(bill.amount)}</p>
                {!bill.paid && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="mt-0.5 px-2 py-1 text-[11px] accent-text"
                    onClick={() => toast({ type: 'success', title: 'Payment scheduled', description: `${bill.name} • ${formatINR(bill.amount)}` })}
                  >
                    Pay now
                  </Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
