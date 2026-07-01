import { motion } from 'framer-motion';
import { RadialBar, RadialBarChart, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { Heart, Shield, TrendingUp, PiggyBank } from 'lucide-react';
import { Card, CardHeader } from '../ui';

const score = 78;

const factors = [
  { label: 'Savings Rate', value: 92, icon: PiggyBank, color: '#10b981' },
  { label: 'Debt Management', value: 68, icon: Shield, color: '#3366ff' },
  { label: 'Investment Growth', value: 84, icon: TrendingUp, color: '#f59e0b' },
  { label: 'Emergency Fund', value: 61, icon: Heart, color: '#f43f5e' },
];

export function FinancialHealthScore() {
  const data = [{ name: 'score', value: score, fill: 'rgb(var(--accent))' }];
  const rating = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Work';

  return (
    <Card>
      <CardHeader title="Financial Health Score" subtitle="Overall financial wellness" />
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="72%"
              outerRadius="100%"
              data={data}
              startAngle={90}
              endAngle={90 - (score / 100) * 360}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar background={{ fill: 'rgba(148,163,184,0.15)' }} dataKey="value" cornerRadius={20} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl font-bold text-slate-900 dark:text-white"
            >
              {score}
            </motion.p>
            <p className="text-xs font-medium accent-text">{rating}</p>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3">
          {factors.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="rounded-xl border border-slate-500/10 bg-slate-500/5 p-3"
              >
                <div className="mb-1.5 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ backgroundColor: `${f.color}20`, color: f.color }}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{f.label}</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-display text-lg font-bold text-slate-900 dark:text-white">{f.value}</span>
                  <span className="text-[10px] text-slate-400">/100</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-500/15">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.value}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.06 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: f.color }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
