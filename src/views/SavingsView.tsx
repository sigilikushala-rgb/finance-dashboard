import { SavingsGoals } from '../components/dashboard/SavingsGoals';
import { SavingsGrowthChart } from '../components/dashboard/Charts';
import { PageHeader } from '../components/dashboard/EmptyState';

export function SavingsView() {
  return (
    <div className="space-y-6">
      <PageHeader title="Savings" subtitle="Grow your wealth with goal-based saving" />
      <SavingsGrowthChart />
      <SavingsGoals />
    </div>
  );
}
