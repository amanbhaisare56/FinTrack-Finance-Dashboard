import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

const MONTHS = [
  { value: 'all', label: 'All Months' }, { value: '2026-04', label: 'April 2026' },
  { value: '2026-03', label: 'March 2026' }, { value: '2026-02', label: 'February 2026' },
  { value: '2026-01', label: 'January 2026' }, { value: '2025-12', label: 'December 2025' },
  { value: '2025-11', label: 'November 2025' },
];

const sel = "bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400 transition-colors";

export default function TransactionFilters() {
  const { filters, setFilter, resetFilters } = useApp();
  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-4 mb-4 transition-colors duration-200">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-44">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input type="text" placeholder="Search transactions..." value={filters.search} onChange={e => setFilter({ search: e.target.value })}
            className="w-full pl-9 pr-4 py-2 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-700 dark:text-slate-300 text-sm placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors" />
        </div>
        <select value={filters.type} onChange={e => setFilter({ type: e.target.value })} className={sel}>
          <option value="all">All Types</option><option value="income">Income</option><option value="expense">Expense</option>
        </select>
        <select value={filters.category} onChange={e => setFilter({ category: e.target.value })} className={sel}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filters.month || 'all'} onChange={e => setFilter({ month: e.target.value })} className={sel}>
          {MONTHS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
        </select>
        <select value={filters.sortBy} onChange={e => setFilter({ sortBy: e.target.value })} className={sel}>
          <option value="date_desc">Newest First</option><option value="date_asc">Oldest First</option>
          <option value="amount_desc">Highest Amount</option><option value="amount_asc">Lowest Amount</option>
        </select>
        <button onClick={resetFilters} className="px-3 py-2 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 text-sm rounded-lg hover:border-gray-300 dark:hover:border-slate-600 hover:text-gray-700 dark:hover:text-slate-300 transition-all">
          Reset
        </button>
      </div>
    </div>
  );
}