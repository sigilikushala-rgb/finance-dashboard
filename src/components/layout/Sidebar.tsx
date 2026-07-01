import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Receipt,
  Wallet,
  PiggyBank,
  TrendingUp,
  CreditCard,
  FileText,
  Settings,
  ChevronLeft,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { classNames } from '../../lib/format';
import { user } from '../../data/mock';

interface SidebarProps {
  active: string;
  onNavigate: (view: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'savings', label: 'Savings', icon: PiggyBank },
  { id: 'investments', label: 'Investments', icon: TrendingUp },
  { id: 'wallet', label: 'Wallet', icon: CreditCard },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ active, onNavigate, collapsed, onToggleCollapse, mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          aria-hidden
        />
      )}

      <aside
        className={classNames(
          'fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-slate-500/10 bg-white/80 backdrop-blur-xl transition-all duration-300 dark:bg-slate-950/70 lg:z-30',
          collapsed ? 'w-[76px]' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        {/* Logo */}
        <div className={classNames('flex h-16 items-center gap-2.5 px-4', collapsed && 'justify-center px-0')}>
          <div className="accent-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-soft">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display text-lg font-bold leading-none text-slate-900 dark:text-white">Finture</p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">Finance Suite</p>
            </div>
          )}
        </div>

        {/* Collapse toggle (desktop) */}
        <button
          onClick={onToggleCollapse}
          className="absolute -right-3 top-20 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-500/10 bg-white text-slate-500 shadow-soft hover:accent-text dark:bg-slate-800 lg:flex"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft className={classNames('h-3.5 w-3.5 transition-transform', collapsed && 'rotate-180')} />
        </button>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 no-scrollbar">
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile();
                }}
                className={classNames(
                  'group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                  isActive
                    ? 'accent-bg text-white shadow-soft'
                    : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
                  collapsed && 'justify-center px-0',
                )}
                title={collapsed ? item.label : undefined}
              >
                {isActive && !collapsed && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 -z-10 rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className={classNames('border-t border-slate-500/10 p-3', collapsed && 'px-2')}>
          <div className={classNames('flex items-center gap-3 rounded-xl p-2', collapsed && 'justify-center')}>
            <div className="accent-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
              {user.initials}
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                <p className="truncate text-[11px] text-slate-400">{user.plan} plan</p>
              </div>
            )}
            {!collapsed && (
              <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-500/10" aria-label="Logout">
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
