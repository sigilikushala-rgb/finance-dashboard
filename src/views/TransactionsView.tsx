import { TransactionsTable } from '../components/dashboard/TransactionsTable';
import { PageHeader } from '../components/dashboard/EmptyState';

export function TransactionsView() {
  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" subtitle="Search, filter, and export all your transactions" />
      <TransactionsTable />
    </div>
  );
}
