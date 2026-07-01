import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, type LucideIcon } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import * as Icons from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import { compactINR, formatINR, classNames } from '../../lib/format';
import type { Kpi } from '../../data/mock';

interface KpiCardProps {
  kpi: Kpi;
  index: number;
}

function getIcon(name: string): LucideIcon {
  return (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Wallet;
}

export function KpiCard({ kpi, index }: KpiCardProps) {
  const Icon = getIcon(kpi.icon);
  const animated = useCountUp(kpi.value, 1400);

  const TrendIcon = kpi.trend === 'up' ? TrendingUp : kpi.trend === 'down' ? TrendingDown : Minus;
  const trendColor =
    kpi.trend === 'up' ? 'text-emerald-500' : kpi.trend === 'down' ? 'text-rose-500' : 'text-slate-400';
  const trendBg =
    kpi.trend === 'up' ? 'bg-emerald-500/10' : kpi.trend === 'down' ? 'bg-rose-500/10' : 'bg-slate-500/10';

  const display =
    kpi.id === 'credit' ? Math.round(animated).toLocaleString('en-IN') : formatINR(animated, { compact: animated > 99999 });

  const sparkData = kpi.spark.map((v, i) => ({ i, v }));
  const sparkColor = kpi.trend === 'down' ? '#f43f5e' : 'rgb(var(--accent))';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="glass group relative overflow-hidden rounded-2xl p-5 shadow-soft transition-shadow hover:shadow-glow"
    >
      {/* gradient glow */}
      <div className={classNames('absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-opacity group-hover:opacity-40', kpi.accent)} />

      <div className="relative flex items-start justify-between">
        <div className={classNames('flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-soft', kpi.accent)}>
          <Icon className="h-5 w-5" />
        </div>
        <div className={classNames('flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold', trendBg, trendColor)}>
          <TrendIcon className="h-3.5 w-3.5" />
          {Math.abs(kpi.delta)}%
        </div>
      </div>

      <div className="relative mt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{kpi.label}</p>
        <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
          {kpi.id === 'credit' ? display : display}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">
          {kpi.id === 'credit' ? 'Excellent range' : `≈ ${compactINR(kpi.value)} total`}
        </p>
      </div>

      {/* Sparkline */}
      <div className="relative mt-3 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={`spark-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={sparkColor} stopOpacity={0.4} />
                <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={sparkColor}
              strokeWidth={2}
              fill={`url(#spark-${kpi.id})`}
              isAnimationActive
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function KpiGrid({ kpis }: { kpis: Kpi[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {kpis.map((k, i) => (
        <KpiCard key={k.id} kpi={k} index={i} />
      ))}
    </div>
  );
}
