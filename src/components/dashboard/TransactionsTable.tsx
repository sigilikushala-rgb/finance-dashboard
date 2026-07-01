import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Download,
  Inbox,
  Filter,
  X,
} from 'lucide-react';
import { transactions as allTx, type Transaction } from '../../data/mock';
import { formatINR, formatDate, classNames } from '../../lib/format';
import { Badge, Button, Card } from '../ui';
import { useToast } from '../../context/ToastContext';

type SortKey = 'date' | 'merchant' | 'amount' | 'status';
type SortDir = 'asc' | 'desc';

const STATUS_VARIANT: Record<Transaction['status'], 'success' | 'warning' | 'error'> = {
  completed: 'success',
  pending: 'warning',
  failed: 'error',
};

const CATEGORIES = ['All', 'Income', 'Shopping', 'Food & Dining', 'Transport', 'Entertainment', 'Utilities', 'Health', 'Groceries', 'Insurance'];
const STATUSES = ['All', 'completed', 'pending', 'failed'];

export function TransactionsTable() {
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const pageSize = 8;

  const filtered = useMemo(() => {
    let rows = allTx.filter((t) => {
      const matchesQuery =
        !query ||
        t.merchant.toLowerCase().includes(query.toLowerCase()) ||
        t.category.toLowerCase().includes(query.toLowerCase()) ||
        t.method.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === 'All' || (category === 'Income' ? t.type === 'credit' : t.category === category);
      const matchesStatus = status === 'All' || t.status === status;
      return matchesQuery && matchesCat && matchesStatus;
    });
    rows = [...rows].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'amount') cmp = a.amount - b.amount;
      else if (sortKey === 'date') cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      else cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return rows;
  }, [query, category, status, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, totalPages);
  const pageRows = filtered.slice((current - 1) * pageSize, current * pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />;
    return sortDir === 'asc' ? <ArrowUp className="h-3.5 w-3.5 accent-text" /> : <ArrowDown className="h-3.5 w-3.5 accent-text" />;
  };

  const exportCSV = () => {
    const headers = ['Date', 'Merchant', 'Category', 'Type', 'Amount', 'Status', 'Method'];
    const rows = filtered.map((t) => [t.date, t.merchant, t.category, t.type, t.amount, t.status, t.method]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast({ type: 'success', title: 'CSV exported', description: `${filtered.length} transactions downloaded` });
  };

  const exportPDF = () => {
    // Lightweight: open a printable HTML window
    const win = window.open('', '_blank');
    if (!win) {
      toast({ type: 'error', title: 'Popup blocked', description: 'Allow popups to export PDF' });
      return;
    }
    const rowsHtml = filtered
      .map(
        (t) =>
          `<tr><td>${formatDate(t.date)}</td><td>${t.merchant}</td><td>${t.category}</td><td>${t.type}</td><td style="text-align:right">${formatINR(t.amount)}</td><td>${t.status}</td></tr>`,
      )
      .join('');
    win.document.write(`
      <html><head><title>Transactions Report</title>
      <style>body{font-family:Inter,sans-serif;padding:32px;color:#0f172a}h1{font-size:22px}table{width:100%;border-collapse:collapse;margin-top:16px;font-size:12px}th,td{padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:left}th{background:#f8fafc;font-weight:600}</style>
      </head><body><h1>Transactions Report</h1><p>Generated on ${new Date().toLocaleString('en-IN')} • ${filtered.length} records</p>
      <table><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Type</th><th style="text-align:right">Amount</th><th>Status</th></tr></thead><tbody>${rowsHtml}</tbody></table>
      <script>setTimeout(()=>window.print(),300)</script>
      </body></html>`);
    win.document.close();
    toast({ type: 'success', title: 'PDF ready', description: 'Use the print dialog to save as PDF' });
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setStatus('All');
    setPage(1);
  };

  const activeFilters = (category !== 'All' ? 1 : 0) + (status !== 'All' ? 1 : 0);

  return (
    <Card className="overflow-hidden p-0">
      {/* Toolbar */}
      <div className="border-b border-slate-500/10 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search merchant, category, method…"
              className="h-10 w-full rounded-xl border border-slate-500/10 bg-slate-500/5 pl-9 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500/30 dark:text-white"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowFilters((s) => !s)} className="relative">
              <Filter className="h-4 w-4" /> Filters
              {activeFilters > 0 && (
                <span className="accent-bg ml-1 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white">
                  {activeFilters}
                </span>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={exportCSV}>
              <Download className="h-4 w-4" /> CSV
            </Button>
            <Button variant="outline" size="sm" onClick={exportPDF}>
              <FileText className="h-4 w-4" /> PDF
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-400">Category</label>
                  <select
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setPage(1);
                    }}
                    className="h-9 w-full rounded-xl border border-slate-500/10 bg-slate-500/5 px-3 text-sm text-slate-700 outline-none dark:text-slate-200"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-400">Status</label>
                  <select
                    value={status}
                    onChange={(e) => {
                      setStatus(e.target.value);
                      setPage(1);
                    }}
                    className="h-9 w-full rounded-xl border border-slate-500/10 bg-slate-500/5 px-3 text-sm text-slate-700 outline-none dark:text-slate-200"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="capitalize">{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              {activeFilters > 0 && (
                <button
                  onClick={resetFilters}
                  className="mt-2 flex items-center gap-1 text-xs font-medium accent-text"
                >
                  <X className="h-3 w-3" /> Clear filters
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-500/10 text-xs uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3 font-semibold">
                <button onClick={() => toggleSort('date')} className="flex items-center gap-1.5 hover:text-slate-600 dark:hover:text-slate-200">
                  Date <SortIcon col="date" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">
                <button onClick={() => toggleSort('merchant')} className="flex items-center gap-1.5 hover:text-slate-600 dark:hover:text-slate-200">
                  Merchant <SortIcon col="merchant" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Method</th>
              <th className="px-4 py-3 text-right font-semibold">
                <button onClick={() => toggleSort('amount')} className="ml-auto flex items-center gap-1.5 hover:text-slate-600 dark:hover:text-slate-200">
                  Amount <SortIcon col="amount" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">
                <button onClick={() => toggleSort('status')} className="flex items-center gap-1.5 hover:text-slate-600 dark:hover:text-slate-200">
                  Status <SortIcon col="status" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {pageRows.map((t, i) => (
                <motion.tr
                  key={t.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.02 }}
                  className="border-b border-slate-500/5 transition-colors hover:bg-slate-500/5"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-slate-500 dark:text-slate-400">{formatDate(t.date, { day: '2-digit', month: 'short' })}</td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{t.merchant}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{t.category}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{t.method}</td>
                  <td className={classNames('whitespace-nowrap px-4 py-3 text-right font-semibold', t.type === 'credit' ? 'text-emerald-500' : 'text-slate-900 dark:text-white')}>
                    {t.type === 'credit' ? '+' : '-'}{formatINR(t.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_VARIANT[t.status]}>{t.status}</Badge>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>

        {pageRows.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-500/10">
              <Inbox className="h-7 w-7 text-slate-400" />
            </div>
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">No transactions found</p>
            <p className="mt-1 text-xs text-slate-400">Try adjusting your search or filters</p>
            <Button variant="subtle" size="sm" onClick={resetFilters} className="mt-4">Clear filters</Button>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filtered.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-500/10 px-4 py-3 sm:flex-row">
          <p className="text-xs text-slate-400">
            Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{(current - 1) * pageSize + 1}</span>–
            <span className="font-semibold text-slate-700 dark:text-slate-200">{Math.min(current * pageSize, filtered.length)}</span> of{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length}</span>
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={current === 1}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-500/10 disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={classNames(
                  'h-8 min-w-8 rounded-lg px-2 text-xs font-medium transition-colors',
                  p === current ? 'accent-bg text-white' : 'text-slate-500 hover:bg-slate-500/10',
                )}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={current === totalPages}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-500/10 disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}
