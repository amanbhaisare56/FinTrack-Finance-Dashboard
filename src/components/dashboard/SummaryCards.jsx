import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { computeSummary, formatCurrency, getMonthKey } from '../../utils/helpers';

function Card({ label, value, sub, positive, topColor, icon }) {
  return (
    <div className={`bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 ${topColor}`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-gray-500 dark:text-slate-500 text-xs font-medium uppercase tracking-wider">{label}</span>
        <span className="p-1.5 bg-gray-100 dark:bg-slate-800 rounded-lg text-gray-400 dark:text-slate-400">{icon}</span>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-1">{value}</div>
      <div className={`text-xs flex items-center gap-1 ${positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}>
        <span>{positive ? '↑' : '↓'}</span>
        <span>{sub}</span>
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();
  const { income, expenses, balance, savingsRate } = useMemo(() => computeSummary(transactions), [transactions]);

  const now = new Date();
  const curKey = getMonthKey(now.toISOString());
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevKey = getMonthKey(prev.toISOString());

  const cur = useMemo(() => computeSummary(transactions.filter(t => t.date.startsWith(curKey))), [transactions, curKey]);
  const prv = useMemo(() => computeSummary(transactions.filter(t => t.date.startsWith(prevKey))), [transactions, prevKey]);

  const incChg = prv.income > 0 ? ((cur.income - prv.income) / prv.income * 100).toFixed(1) : 0;
  const expChg = prv.expenses > 0 ? ((cur.expenses - prv.expenses) / prv.expenses * 100).toFixed(1) : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
      <Card label="Total Balance" value={formatCurrency(balance)} sub="All-time net position"
        positive={balance >= 0} topColor="border-t-2 border-t-amber-400"
        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>} />
      <Card label="Total Income" value={formatCurrency(income)} sub={`${Math.abs(incChg)}% vs last month`}
        positive={Number(incChg) >= 0}
        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12l7-7 7 7" /></svg>} />
      <Card label="Total Expenses" value={formatCurrency(expenses)} sub={`${Math.abs(expChg)}% vs last month`}
        positive={Number(expChg) <= 0}
        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7 7 7-7" /></svg>} />
      <Card label="Savings Rate" value={`${savingsRate.toFixed(1)}%`}
        sub={savingsRate >= 20 ? 'Great saving habit!' : 'Try to save more'} positive={savingsRate >= 20}
        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>} />
    </div>
  );
}