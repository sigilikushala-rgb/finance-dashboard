import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardHeader } from '../ui';
import { compactINR, formatINR } from '../../lib/format';
import {
  monthlySeries,
  expenseCategories,
  savingsGrowth,
  investments,
  cashFlow,
} from '../../data/mock';

const axisStyle = { fontSize: 11, fill: '#94a3b8' };
const gridStyle = 'rgba(148,163,184,0.12)';

function ChartTooltip({ active, payload, label, formatter }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-3 py-2 shadow-soft">
      {label && <p className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">{label}</p>}
      {payload.map((p: any, i: number) => (
        <p key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color || p.payload?.color }} />
          {p.name}: <span className="font-semibold">{formatter ? formatter(p.value) : p.value}</span>
        </p>
      ))}
    </div>
  );
}

export function IncomeExpenseChart() {
  return (
    <Card>
      <CardHeader title="Income vs Expense" subtitle="Monthly comparison over the year" />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlySeries} margin={{ top: 8, right: 8, bottom: 0, left: -8 }}>
            <defs>
              <linearGradient id="g-income" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="g-expense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStyle} vertical={false} />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => compactINR(v)} tick={axisStyle} axisLine={false} tickLine={false} width={48} />
            <Tooltip content={<ChartTooltip formatter={formatINR} />} />
            <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={2.5} fill="url(#g-income)" />
            <Area type="monotone" dataKey="expense" name="Expense" stroke="#f43f5e" strokeWidth={2.5} fill="url(#g-expense)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function MonthlySpendingChart() {
  return (
    <Card>
      <CardHeader title="Monthly Spending" subtitle="Total outflow per month" />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlySeries} margin={{ top: 8, right: 8, bottom: 0, left: -8 }}>
            <defs>
              <linearGradient id="g-bar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity={1} />
                <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStyle} vertical={false} />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => compactINR(v)} tick={axisStyle} axisLine={false} tickLine={false} width={48} />
            <Tooltip cursor={{ fill: 'rgba(148,163,184,0.08)' }} content={<ChartTooltip formatter={formatINR} />} />
            <Bar dataKey="expense" name="Spending" fill="url(#g-bar)" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function ExpenseCategoryChart() {
  return (
    <Card>
      <CardHeader title="Expense Categories" subtitle="Where your money goes" />
      <div className="flex h-72 items-center">
        <ResponsiveContainer width="55%" height="100%">
          <PieChart>
            <Pie
              data={expenseCategories}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={2}
              stroke="none"
            >
              {expenseCategories.map((c) => (
                <Cell key={c.name} fill={c.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip formatter={formatINR} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {expenseCategories.map((c) => (
            <div key={c.name} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                {c.name}
              </span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{compactINR(c.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function SavingsGrowthChart() {
  return (
    <Card>
      <CardHeader title="Savings Growth" subtitle="Cumulative savings trend" />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={savingsGrowth} margin={{ top: 8, right: 8, bottom: 0, left: -8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStyle} vertical={false} />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => compactINR(v)} tick={axisStyle} axisLine={false} tickLine={false} width={48} />
            <Tooltip content={<ChartTooltip formatter={formatINR} />} />
            <Line
              type="monotone"
              dataKey="savings"
              name="Savings"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={{ r: 3, fill: '#f59e0b' }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function InvestmentAllocationChart() {
  return (
    <Card>
      <CardHeader title="Investment Allocation" subtitle="Portfolio distribution" />
      <div className="flex h-72 items-center">
        <ResponsiveContainer width="55%" height="100%">
          <PieChart>
            <Pie
              data={investments}
              dataKey="allocation"
              nameKey="name"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={2}
              stroke="none"
            >
              {investments.map((inv) => (
                <Cell key={inv.id} fill={inv.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip formatter={(v: number) => `${v}%`} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {investments.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: inv.color }} />
                {inv.name}
              </span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{inv.allocation}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function CashFlowChart() {
  return (
    <Card>
      <CardHeader title="Cash Flow" subtitle="Weekly inflow vs outflow" />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={cashFlow} outerRadius={90}>
            <PolarGrid stroke={gridStyle} />
            <PolarAngleAxis dataKey="name" tick={axisStyle} />
            <Radar name="Inflow" dataKey="inflow" stroke="#10b981" fill="#10b981" fillOpacity={0.3} strokeWidth={2} />
            <Radar name="Outflow" dataKey="outflow" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.25} strokeWidth={2} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Tooltip content={<ChartTooltip formatter={formatINR} />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
