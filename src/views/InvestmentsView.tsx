import { InvestmentCards } from '../components/dashboard/InvestmentCards';
import { InvestmentAllocationChart } from '../components/dashboard/Charts';
import { PageHeader } from '../components/dashboard/EmptyState';

export function InvestmentsView() {
  return (
    <div className="space-y-6">
      <PageHeader title="Investments" subtitle="Monitor and manage your portfolio" />
      <InvestmentAllocationChart />
      <InvestmentCards />
    </div>
  );
}
