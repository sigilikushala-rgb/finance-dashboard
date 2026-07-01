import { motion } from 'framer-motion';
import { Plus, ArrowUpRight, ArrowDownLeft, CreditCard, MoreHorizontal } from 'lucide-react';
import { Card, CardHeader, Button } from '../components/ui';
import { PageHeader } from '../components/dashboard/EmptyState';
import { useToast } from '../context/ToastContext';
import { formatINR, compactINR } from '../lib/format';
import { transactions } from '../data/mock';

const accounts = [
  { id: 'a1', name: 'HDFC Savings', number: '•••• 4521', balance: 482300, type: 'Savings', color: 'from-blue-500 to-indigo-500' },
  { id: 'a2', name: 'ICICI Salary', number: '•••• 8890', balance: 248000, type: 'Current', color: 'from-emerald-500 to-teal-500' },
  { id: 'a3', name: 'HDFC Credit Card', number: '•••• 7765', balance: -32400, type: 'Credit', color: 'from-rose-500 to-pink-500' },
];

export function WalletView() {
  const { toast } = useToast();
  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Wallet" subtitle="Your accounts and cards in one place">
        <Button onClick={() => toast({ type: 'info', title: 'Add account', description: 'Link a new bank account' })}>
          <Plus className="h-4 w-4" /> Add Account
        </Button>
      </PageHeader>

      {/* Hero balance card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-glow dark:from-slate-800 dark:via-slate-900 dark:to-black"
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/30 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Total Balance</p>
            <p className="mt-1 font-display text-4xl font-bold">{formatINR(totalBalance)}</p>
            <p className="mt-2 text-xs text-slate-400">Across {accounts.length} accounts</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toast({ type: 'info', title: 'Send money' })}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium backdrop-blur hover:bg-white/20"
            >
              <ArrowUpRight className="h-4 w-4" /> Send
            </button>
            <button
              onClick={() => toast({ type: 'info', title: 'Request money' })}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium backdrop-blur hover:bg-white/20"
            >
              <ArrowDownLeft className="h-4 w-4" /> Request
            </button>
          </div>
        </div>
      </motion.div>

      {/* Account cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {accounts.map((acc, i) => (
          <motion.div
            key={acc.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${acc.color} p-5 text-white shadow-soft`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/70">{acc.type}</p>
                <p className="mt-1 text-sm font-semibold">{acc.name}</p>
              </div>
              <CreditCard className="h-6 w-6 opacity-80" />
            </div>
            <p className="mt-6 font-display text-2xl font-bold">{acc.balance < 0 ? '-' : ''}{compactINR(Math.abs(acc.balance))}</p>
            <p className="mt-1 text-xs text-white/70">{acc.number}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent wallet transactions */}
      <Card>
        <CardHeader title="Recent Wallet Activity" subtitle="Latest transactions across accounts" action={<Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>} />
        <div className="space-y-2">
          {transactions.slice(0, 6).map((t) => (
            <div key={t.id} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-slate-500/5">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${t.type === 'credit' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'}`}>
                {t.type === 'credit' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{t.merchant}</p>
                <p className="text-[11px] text-slate-400">{t.method}</p>
              </div>
              <span className={`text-sm font-semibold ${t.type === 'credit' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                {t.type === 'credit' ? '+' : '-'}{formatINR(t.amount)}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
