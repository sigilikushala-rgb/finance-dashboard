export type Trend = 'up' | 'down' | 'flat';

export interface Kpi {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number; // percentage
  trend: Trend;
  icon: string; // lucide icon name
  accent: string; // tailwind gradient classes
  spark: number[];
}

export interface Transaction {
  id: string;
  date: string; // ISO
  merchant: string;
  category: string;
  type: 'credit' | 'debit';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  method: string;
}

export interface Budget {
  id: string;
  category: string;
  spent: number;
  limit: number;
  color: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  saved: number;
  deadline: string;
  icon: string;
}

export interface Investment {
  id: string;
  name: string;
  type: string;
  value: number;
  allocation: number; // percent
  returnPct: number;
  risk: 'Low' | 'Moderate' | 'High';
  color: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
  paid: boolean;
  icon: string;
}

export interface Insight {
  id: string;
  title: string;
  body: string;
  tag: 'tip' | 'alert' | 'win';
  icon: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: 'transaction' | 'bill' | 'goal' | 'system';
}

export interface MonthlyPoint {
  month: string;
  income: number;
  expense: number;
  savings: number;
}

export interface CategoryPoint {
  name: string;
  value: number;
  color: string;
}

export interface CashFlowPoint {
  name: string;
  inflow: number;
  outflow: number;
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const kpis: Kpi[] = [
  {
    id: 'balance',
    label: 'Total Balance',
    value: 1842500,
    prefix: '₹',
    delta: 8.2,
    trend: 'up',
    icon: 'Wallet',
    accent: 'from-blue-500 to-indigo-500',
    spark: [12, 18, 14, 22, 19, 26, 24, 31, 28, 35, 33, 42],
  },
  {
    id: 'income',
    label: 'Monthly Income',
    value: 248000,
    prefix: '₹',
    delta: 5.4,
    trend: 'up',
    icon: 'ArrowDownLeft',
    accent: 'from-emerald-500 to-teal-500',
    spark: [20, 22, 21, 24, 23, 26, 25, 28, 27, 30, 29, 32],
  },
  {
    id: 'expense',
    label: 'Monthly Expenses',
    value: 132400,
    prefix: '₹',
    delta: -3.1,
    trend: 'down',
    icon: 'ArrowUpRight',
    accent: 'from-rose-500 to-pink-500',
    spark: [30, 28, 32, 26, 29, 24, 27, 22, 25, 20, 23, 18],
  },
  {
    id: 'savings',
    label: 'Savings',
    value: 115600,
    prefix: '₹',
    delta: 12.7,
    trend: 'up',
    icon: 'PiggyBank',
    accent: 'from-amber-500 to-orange-500',
    spark: [8, 10, 9, 12, 11, 14, 13, 16, 15, 18, 17, 20],
  },
  {
    id: 'networth',
    label: 'Net Worth',
    value: 6428000,
    prefix: '₹',
    delta: 6.9,
    trend: 'up',
    icon: 'Diamond',
    accent: 'from-violet-500 to-purple-500',
    spark: [40, 42, 45, 44, 48, 47, 51, 50, 54, 53, 57, 60],
  },
  {
    id: 'credit',
    label: 'Credit Score',
    value: 812,
    suffix: '',
    delta: 2.1,
    trend: 'up',
    icon: 'Gauge',
    accent: 'from-cyan-500 to-blue-500',
    spark: [760, 770, 775, 782, 790, 795, 800, 805, 808, 810, 811, 812],
  },
];

export const monthlySeries: MonthlyPoint[] = months.map((m, i) => {
  const income = 200000 + i * 4200 + (i % 3 === 0 ? 8000 : 0);
  const expense = 150000 - i * 1400 + (i % 4 === 0 ? 5000 : 0);
  return { month: m, income, expense, savings: income - expense };
});

export const expenseCategories: CategoryPoint[] = [
  { name: 'Housing', value: 42000, color: '#3366ff' },
  { name: 'Food & Dining', value: 28500, color: '#10b981' },
  { name: 'Transport', value: 12400, color: '#f59e0b' },
  { name: 'Shopping', value: 18900, color: '#f43f5e' },
  { name: 'Entertainment', value: 9800, color: '#8b5cf6' },
  { name: 'Utilities', value: 7600, color: '#06b6d4' },
  { name: 'Health', value: 6200, color: '#ec4899' },
  { name: 'Other', value: 7000, color: '#64748b' },
];

export const savingsGrowth: MonthlyPoint[] = months.map((m, i) => ({
  month: m,
  income: 50000 + i * 4200,
  expense: 0,
  savings: 50000 + i * 4200,
}));

export const investments: Investment[] = [
  { id: 'inv1', name: 'Large Cap Equity', type: 'Mutual Fund', value: 1820000, allocation: 38, returnPct: 14.2, risk: 'High', color: '#3366ff' },
  { id: 'inv2', name: 'PPF', type: 'Fixed Income', value: 950000, allocation: 20, returnPct: 7.1, risk: 'Low', color: '#10b981' },
  { id: 'inv3', name: 'Gold ETF', type: 'Commodity', value: 640000, allocation: 13, returnPct: 9.8, risk: 'Moderate', color: '#f59e0b' },
  { id: 'inv4', name: 'Mid Cap Fund', type: 'Mutual Fund', value: 720000, allocation: 15, returnPct: 18.4, risk: 'High', color: '#8b5cf6' },
  { id: 'inv5', name: 'NPS', type: 'Retirement', value: 410000, allocation: 9, returnPct: 8.5, risk: 'Low', color: '#06b6d4' },
  { id: 'inv6', name: 'Crypto', type: 'Digital Asset', value: 230000, allocation: 5, returnPct: 22.6, risk: 'High', color: '#f43f5e' },
];

export const cashFlow: CashFlowPoint[] = ['W1', 'W2', 'W3', 'W4'].map((w, i) => ({
  name: w,
  inflow: 62000 - i * 2000 + (i === 2 ? 8000 : 0),
  outflow: 38000 + i * 1500,
}));

export const transactions: Transaction[] = [
  { id: 't1', date: '2026-06-28', merchant: 'Amazon India', category: 'Shopping', type: 'debit', amount: 4299, status: 'completed', method: 'HDFC Credit Card' },
  { id: 't2', date: '2026-06-27', merchant: 'Salary Credit', category: 'Income', type: 'credit', amount: 248000, status: 'completed', method: 'ICICI Bank' },
  { id: 't3', date: '2026-06-26', merchant: 'Swiggy', category: 'Food & Dining', type: 'debit', amount: 540, status: 'completed', method: 'UPI' },
  { id: 't4', date: '2026-06-25', merchant: 'Uber', category: 'Transport', type: 'debit', amount: 320, status: 'completed', method: 'UPI' },
  { id: 't5', date: '2026-06-24', merchant: 'Netflix', category: 'Entertainment', type: 'debit', amount: 649, status: 'completed', method: 'HDFC Credit Card' },
  { id: 't6', date: '2026-06-23', merchant: 'Big Bazaar', category: 'Groceries', type: 'debit', amount: 3240, status: 'pending', method: 'Debit Card' },
  { id: 't7', date: '2026-06-22', merchant: 'Freelance Project', category: 'Income', type: 'credit', amount: 45000, status: 'completed', method: 'NEFT' },
  { id: 't8', date: '2026-06-21', merchant: 'Electricity Bill', category: 'Utilities', type: 'debit', amount: 2180, status: 'completed', method: 'Auto Pay' },
  { id: 't9', date: '2026-06-20', merchant: 'Zomato', category: 'Food & Dining', type: 'debit', amount: 890, status: 'completed', method: 'UPI' },
  { id: 't10', date: '2026-06-19', merchant: 'Myntra', category: 'Shopping', type: 'debit', amount: 2999, status: 'failed', method: 'HDFC Credit Card' },
  { id: 't11', date: '2026-06-18', merchant: 'Petrol Pump', category: 'Transport', type: 'debit', amount: 2500, status: 'completed', method: 'Debit Card' },
  { id: 't12', date: '2026-06-17', merchant: 'Dividend Payout', category: 'Income', type: 'credit', amount: 3200, status: 'completed', method: 'Demat' },
  { id: 't13', date: '2026-06-16', merchant: 'BookMyShow', category: 'Entertainment', type: 'debit', amount: 1200, status: 'completed', method: 'UPI' },
  { id: 't14', date: '2026-06-15', merchant: 'Amazon Prime', category: 'Entertainment', type: 'debit', amount: 1499, status: 'completed', method: 'HDFC Credit Card' },
  { id: 't15', date: '2026-06-14', merchant: 'Apollo Pharmacy', category: 'Health', type: 'debit', amount: 760, status: 'completed', method: 'UPI' },
  { id: 't16', date: '2026-06-13', merchant: 'Rent Transfer', category: 'Housing', type: 'debit', amount: 28000, status: 'completed', method: 'NEFT' },
  { id: 't17', date: '2026-06-12', merchant: 'Starbucks', category: 'Food & Dining', type: 'debit', amount: 450, status: 'completed', method: 'UPI' },
  { id: 't18', date: '2026-06-11', merchant: 'Refund - Flipkart', category: 'Shopping', type: 'credit', amount: 1299, status: 'completed', method: 'HDFC Credit Card' },
  { id: 't19', date: '2026-06-10', merchant: 'Jio Recharge', category: 'Utilities', type: 'debit', amount: 399, status: 'completed', method: 'UPI' },
  { id: 't20', date: '2026-06-09', merchant: 'Gym Membership', category: 'Health', type: 'debit', amount: 1500, status: 'pending', method: 'Auto Pay' },
  { id: 't21', date: '2026-06-08', merchant: 'IRCTC', category: 'Transport', type: 'debit', amount: 1850, status: 'completed', method: 'Debit Card' },
  { id: 't22', date: '2026-06-07', merchant: 'Interest Payout', category: 'Income', type: 'credit', amount: 8400, status: 'completed', method: 'Savings A/C' },
  { id: 't23', date: '2026-06-06', merchant: 'Croma', category: 'Shopping', type: 'debit', amount: 12999, status: 'completed', method: 'HDFC Credit Card' },
  { id: 't24', date: '2026-06-05', merchant: 'Dominos', category: 'Food & Dining', type: 'debit', amount: 699, status: 'completed', method: 'UPI' },
  { id: 't25', date: '2026-06-04', merchant: 'Broadband Bill', category: 'Utilities', type: 'debit', amount: 1199, status: 'completed', method: 'Auto Pay' },
  { id: 't26', date: '2026-06-03', merchant: 'Decathlon', category: 'Shopping', type: 'debit', amount: 3499, status: 'completed', method: 'Debit Card' },
  { id: 't27', date: '2026-06-02', merchant: 'Consulting Fee', category: 'Income', type: 'credit', amount: 22000, status: 'completed', method: 'NEFT' },
  { id: 't28', date: '2026-06-01', merchant: 'LIC Premium', category: 'Insurance', type: 'debit', amount: 4500, status: 'completed', method: 'Auto Pay' },
];

export const budgets: Budget[] = [
  { id: 'b1', category: 'Housing', spent: 28000, limit: 30000, color: '#3366ff' },
  { id: 'b2', category: 'Food & Dining', spent: 12400, limit: 15000, color: '#10b981' },
  { id: 'b3', category: 'Transport', spent: 4800, limit: 6000, color: '#f59e0b' },
  { id: 'b4', category: 'Shopping', spent: 18900, limit: 12000, color: '#f43f5e' },
  { id: 'b5', category: 'Entertainment', spent: 3348, limit: 5000, color: '#8b5cf6' },
  { id: 'b6', category: 'Utilities', spent: 3778, limit: 5000, color: '#06b6d4' },
];

export const savingsGoals: SavingsGoal[] = [
  { id: 'g1', name: 'Emergency Fund', target: 300000, saved: 184000, deadline: '2026-12-31', icon: 'Shield' },
  { id: 'g2', name: 'Goa Vacation', target: 80000, saved: 52000, deadline: '2026-11-15', icon: 'Plane' },
  { id: 'g3', name: 'New MacBook', target: 200000, saved: 145000, deadline: '2026-09-30', icon: 'Laptop' },
  { id: 'g4', name: 'Home Down Payment', target: 1500000, saved: 620000, deadline: '2027-06-30', icon: 'Home' },
];

export const bills: Bill[] = [
  { id: 'bill1', name: 'Electricity', amount: 2180, dueDate: '2026-07-05', category: 'Utilities', paid: false, icon: 'Zap' },
  { id: 'bill2', name: 'Credit Card', amount: 12400, dueDate: '2026-07-08', category: 'Card', paid: false, icon: 'CreditCard' },
  { id: 'bill3', name: 'Broadband', amount: 1199, dueDate: '2026-07-04', category: 'Utilities', paid: false, icon: 'Wifi' },
  { id: 'bill4', name: 'Mobile Recharge', amount: 399, dueDate: '2026-07-03', category: 'Utilities', paid: false, icon: 'Smartphone' },
  { id: 'bill5', name: 'Gym', amount: 1500, dueDate: '2026-07-10', category: 'Health', paid: false, icon: 'Dumbbell' },
  { id: 'bill6', name: 'Netflix', amount: 649, dueDate: '2026-06-28', category: 'Entertainment', paid: true, icon: 'Play' },
];

export const insights: Insight[] = [
  {
    id: 'i1',
    title: 'Spending alert on Shopping',
    body: 'You have exceeded your Shopping budget by 57% this month. Consider pausing discretionary purchases until July.',
    tag: 'alert',
    icon: 'AlertTriangle',
  },
  {
    id: 'i2',
    title: 'Savings rate is excellent',
    body: 'Your savings rate is 46.6% — well above the recommended 20%. You are on track to hit your Emergency Fund goal by October.',
    tag: 'win',
    icon: 'Trophy',
  },
  {
    id: 'i3',
    title: 'Rebalance your portfolio',
    body: 'Equity allocation is at 53% vs your target of 45%. Rebalancing could reduce volatility risk ahead of Q3.',
    tag: 'tip',
    icon: 'Lightbulb',
  },
  {
    id: 'i4',
    title: 'Upcoming bill reminder',
    body: 'Your Credit Card payment of ₹12,400 is due in 8 days. Schedule it now to avoid late fees.',
    tag: 'tip',
    icon: 'BellRing',
  },
];

export const notifications: NotificationItem[] = [
  { id: 'n1', title: 'Salary credited', body: '₹2,48,000 received from Acme Corp', time: '2026-06-27T09:12:00', read: false, type: 'transaction' },
  { id: 'n2', title: 'Bill due soon', body: 'Electricity bill ₹2,180 due on Jul 5', time: '2026-06-26T18:30:00', read: false, type: 'bill' },
  { id: 'n3', title: 'Goal milestone', body: 'You reached 80% of your Goa Vacation goal!', time: '2026-06-25T14:05:00', read: false, type: 'goal' },
  { id: 'n4', title: 'Investment update', body: 'Large Cap Equity gained 2.4% this week', time: '2026-06-24T11:45:00', read: true, type: 'system' },
  { id: 'n5', title: 'Large transaction', body: '₹12,999 spent at Croma on Electronics', time: '2026-06-06T16:20:00', read: true, type: 'transaction' },
];

export const monthlyGoals = [
  { id: 'mg1', label: 'Save ₹1,00,000', done: true },
  { id: 'mg2', label: 'Invest ₹50,000 in SIP', done: true },
  { id: 'mg3', label: 'Reduce dining spend by 15%', done: false },
  { id: 'mg4', label: 'Review insurance policies', done: false },
  { id: 'mg5', label: 'Build 6-month emergency fund', done: false },
];

export const notes = [
  { id: 'no1', text: 'Renew car insurance before July 15', color: 'amber' },
  { id: 'no2', text: 'Tax-saving: invest ₹50k in ELSS before March', color: 'blue' },
  { id: 'no3', text: 'Check home loan interest rate with bank', color: 'emerald' },
];

export const user = {
  name: 'Aarav Mehta',
  email: 'aarav.mehta@finture.app',
  initials: 'AM',
  plan: 'Premium',
};
