import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { RightSidebar } from './components/layout/RightSidebar';
import { CommandPalette } from './components/CommandPalette';
import { DateRangePicker } from './components/dashboard/DateRangePicker';
import { DashboardView } from './views/DashboardView';
import { AnalyticsView } from './views/AnalyticsView';
import { TransactionsView } from './views/TransactionsView';
import { BudgetView } from './views/BudgetView';
import { SavingsView } from './views/SavingsView';
import { InvestmentsView } from './views/InvestmentsView';
import { WalletView } from './views/WalletView';
import { ReportsView } from './views/ReportsView';
import { SettingsView } from './views/SettingsView';
import { PanelRightOpen } from 'lucide-react';
import { classNames } from './lib/format';

function AppShell() {
  const [view, setView] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [dateRange, setDateRange] = useState('This Month');
  const [loading, setLoading] = useState(true);

  // Simulate initial data load for skeletons
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Command palette shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <DashboardView />;
      case 'analytics': return <AnalyticsView />;
      case 'transactions': return <TransactionsView />;
      case 'budget': return <BudgetView />;
      case 'savings': return <SavingsView />;
      case 'investments': return <InvestmentsView />;
      case 'wallet': return <WalletView />;
      case 'reports': return <ReportsView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <Sidebar
        active={view}
        onNavigate={setView}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileSidebar}
        onCloseMobile={() => setMobileSidebar(false)}
      />

      <div className={classNames('transition-all duration-300', collapsed ? 'lg:pl-[76px]' : 'lg:pl-64')}>
        <div className={rightOpen ? 'xl:pr-80' : ''}>
          <Topbar
            onOpenMobileSidebar={() => setMobileSidebar(true)}
            onOpenCommand={() => setCmdOpen(true)}
            dateRange={dateRange}
            onOpenDateRange={() => setDateOpen(true)}
          />

          <main className="px-4 py-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {loading && view === 'dashboard' ? (
                  <div className="space-y-6">
                    <div className="h-10 w-64 rounded-xl bg-slate-500/10" />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="glass h-44 rounded-2xl p-5">
                          <div className="skeleton h-11 w-11 rounded-xl" />
                          <div className="skeleton mt-4 h-3 w-20" />
                          <div className="skeleton mt-2 h-7 w-28" />
                          <div className="skeleton mt-3 h-12 w-full" />
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      <div className="glass h-96 rounded-2xl p-5"><div className="skeleton h-full w-full" /></div>
                      <div className="glass h-96 rounded-2xl p-5"><div className="skeleton h-full w-full" /></div>
                    </div>
                  </div>
                ) : (
                  renderView()
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      <RightSidebar open={rightOpen} onClose={() => setRightOpen(false)} />

      {/* Right sidebar toggle (floating) */}
      {!rightOpen && (
        <button
          onClick={() => setRightOpen(true)}
          className="fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full accent-bg text-white shadow-glow transition-transform hover:scale-110 xl:flex"
          aria-label="Open activity panel"
        >
          <PanelRightOpen className="h-5 w-5" />
        </button>
      )}

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} onNavigate={setView} />
      <DateRangePicker open={dateOpen} onClose={() => setDateOpen(false)} value={dateRange} onChange={setDateRange} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </ThemeProvider>
  );
}
