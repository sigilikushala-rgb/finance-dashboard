import {
  IncomeExpenseChart,
  MonthlySpendingChart,
  ExpenseCategoryChart,
  SavingsGrowthChart,
  InvestmentAllocationChart,
  CashFlowChart,
} from '../components/dashboard/Charts';
import { PageHeader } from '../components/dashboard/EmptyState';

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="Deep dive into your financial patterns and trends" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <IncomeExpenseChart />
        <MonthlySpendingChart />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SavingsGrowthChart />
        <InvestmentAllocationChart />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ExpenseCategoryChart />
        <CashFlowChart />
      </div>
    </div>
  );
}
