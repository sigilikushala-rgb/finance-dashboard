import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Sparkles } from 'lucide-react';
import { insights } from '../../data/mock';
import { classNames } from '../../lib/format';
import { Card, CardHeader } from '../ui';
import type { LucideIcon } from 'lucide-react';

function getIcon(name: string): LucideIcon {
  return (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Sparkles;
}

const TAG_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  alert: { bg: 'bg-rose-500/10', text: 'text-rose-500', label: 'Alert' },
  win: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', label: 'Win' },
  tip: { bg: 'bg-blue-500/10', text: 'text-blue-500', label: 'Tip' },
};

export function AiInsights() {
  return (
    <Card>
      <CardHeader
        title="AI Financial Insights"
        subtitle="Personalized recommendations powered by AI"
        action={
          <span className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500/20 to-blue-500/20 px-2.5 py-1 text-[10px] font-semibold text-violet-500">
            <Sparkles className="h-3 w-3" /> AI
          </span>
        }
      />
      <div className="space-y-3">
        {insights.map((ins, i) => {
          const Icon = getIcon(ins.icon);
          const style = TAG_STYLES[ins.tag];
          return (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-3 rounded-xl border border-slate-500/10 bg-slate-500/5 p-3.5"
            >
              <div className={classNames('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', style.bg, style.text)}>
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{ins.title}</p>
                  <span className={classNames('rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase', style.bg, style.text)}>
                    {style.label}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{ins.body}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
