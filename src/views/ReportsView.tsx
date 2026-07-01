import { FileText, Download, FileSpreadsheet, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Card, Button, Badge } from '../components/ui';
import { PageHeader } from '../components/dashboard/EmptyState';
import { useToast } from '../context/ToastContext';
import { compactINR } from '../lib/format';
import { monthlySeries } from '../data/mock';

const reports = [
  { id: 'r1', name: 'Monthly Statement', period: 'June 2026', size: '1.2 MB', type: 'PDF' },
  { id: 'r2', name: 'Tax Summary', period: 'FY 2025-26', size: '890 KB', type: 'PDF' },
  { id: 'r3', name: 'Investment Report', period: 'Q2 2026', size: '2.4 MB', type: 'PDF' },
  { id: 'r4', name: 'Expense Breakdown', period: 'June 2026', size: '640 KB', type: 'CSV' },
  { id: 'r5', name: 'Savings Report', period: 'H1 2026', size: '1.8 MB', type: 'PDF' },
];

export function ReportsView() {
  const { toast } = useToast();
  const totalIncome = monthlySeries.reduce((s, m) => s + m.income, 0);
  const totalExpense = monthlySeries.reduce((s, m) => s + m.expense, 0);
  const netSavings = totalIncome - totalExpense;

  return (
    <div className="space-y-6">
      <PageHeader title="Reports" subtitle="Generate and download financial reports">
        <Button onClick={() => toast({ type: 'success', title: 'Report generated', description: 'Check your downloads' })}>
          <FileText className="h-4 w-4" /> Generate Report
        </Button>
      </PageHeader>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Total Income (YTD)</p>
              <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{compactINR(totalIncome)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
              <TrendingDown className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Total Expense (YTD)</p>
              <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{compactINR(totalExpense)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Net Savings (YTD)</p>
              <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{compactINR(netSavings)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Reports list */}
      <Card className="p-0">
        <div className="border-b border-slate-500/10 p-4">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">Available Reports</h3>
        </div>
        <div className="divide-y divide-slate-500/5">
          {reports.map((r) => (
            <div key={r.id} className="flex items-center gap-3 p-4 transition-colors hover:bg-slate-500/5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${r.type === 'PDF' ? 'bg-rose-500/15 text-rose-500' : 'bg-emerald-500/15 text-emerald-500'}`}>
                {r.type === 'PDF' ? <FileText className="h-5 w-5" /> : <FileSpreadsheet className="h-5 w-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{r.name}</p>
                <p className="text-[11px] text-slate-400">{r.period} • {r.size} • {r.type}</p>
              </div>
              <Badge variant="neutral">{r.type}</Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast({ type: 'success', title: 'Downloading report', description: r.name })}
              >
                <Download className="h-4 w-4" /> Download
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
