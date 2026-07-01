import { BudgetTracker } from '../components/dashboard/BudgetTracker';
import { ExpenseCategoryChart, MonthlySpendingChart } from '../components/dashboard/Charts';
import { PageHeader } from '../components/dashboard/EmptyState';
import { Button } from '../components/ui';
import { useToast } from '../context/ToastContext';
import { Plus } from 'lucide-react';

export function BudgetView() {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <PageHeader title="Budget" subtitle="Plan, track, and optimize your monthly spending">
        <Button onClick={() => toast({ type: 'info', title: 'Create budget', description: 'Set up a new budget category' })}>
          <Plus className="h-4 w-4" /> New Budget
        </Button>
      </PageHeader>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BudgetTracker />
        <MonthlySpendingChart />
      </div>
      <ExpenseCategoryChart />
    </div>
  );
}
