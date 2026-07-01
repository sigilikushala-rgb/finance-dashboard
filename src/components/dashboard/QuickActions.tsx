import { motion } from 'framer-motion';
import { Plus, ArrowUpRight, ArrowDownLeft, CreditCard, FileText, PiggyBank } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ACTIONS = [
  { id: 'send', label: 'Send', icon: ArrowUpRight, color: 'from-blue-500 to-indigo-500' },
  { id: 'request', label: 'Request', icon: ArrowDownLeft, color: 'from-emerald-500 to-teal-500' },
  { id: 'pay', label: 'Pay Bill', icon: CreditCard, color: 'from-amber-500 to-orange-500' },
  { id: 'invest', label: 'Invest', icon: PiggyBank, color: 'from-violet-500 to-purple-500' },
  { id: 'report', label: 'Report', icon: FileText, color: 'from-rose-500 to-pink-500' },
  { id: 'add', label: 'Add', icon: Plus, color: 'from-cyan-500 to-blue-500' },
];

export function QuickActions() {
  const { toast } = useToast();
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {ACTIONS.map((a, i) => {
        const Icon = a.icon;
        return (
          <motion.button
            key={a.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toast({ type: 'info', title: `${a.label} action`, description: 'Demo flow — wire to your feature' })}
            className="glass group flex flex-col items-center gap-2 rounded-2xl p-3 shadow-soft transition-shadow hover:shadow-glow"
          >
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${a.color} text-white shadow-soft transition-transform group-hover:scale-110`}>
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">{a.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
