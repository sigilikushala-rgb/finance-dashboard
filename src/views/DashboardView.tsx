import { motion } from 'framer-motion';
import { KpiGrid } from '../components/dashboard/KpiCard';
import { QuickActions } from '../components/dashboard/QuickActions';
import { IncomeExpenseChart, MonthlySpendingChart, ExpenseCategoryChart } from '../components/dashboard/Charts';
import { BudgetTracker } from '../components/dashboard/BudgetTracker';
import { UpcomingBills } from '../components/dashboard/UpcomingBills';
import { AiInsights } from '../components/dashboard/AiInsights';
import { FinancialHealthScore } from '../components/dashboard/FinancialHealthScore';
import { PageHeader } from '../components/dashboard/EmptyState';
import { kpis } from '../data/mock';
import { Button } from '../components/ui';
import { useToast } from '../context/ToastContext';
import { Download, RefreshCw } from 'lucide-react';

export function DashboardView() {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" subtitle="Welcome back, Aarav — here's your financial overview">
        <Button variant="outline" size="md" onClick={() => toast({ type: 'info', title: 'Refreshing data…' })}>
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
        <Button size="md" onClick={() => toast({ type: 'success', title: 'Report downloaded' })}>
          <Download className="h-4 w-4" /> Export
        </Button>
      </PageHeader>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <QuickActions />
      </motion.div>

      <KpiGrid kpis={kpis} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <IncomeExpenseChart />
        <MonthlySpendingChart />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FinancialHealthScore />
        </div>
        <ExpenseCategoryChart />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <BudgetTracker />
        <UpcomingBills />
        <AiInsights />
      </div>
    </div>
  );
}
