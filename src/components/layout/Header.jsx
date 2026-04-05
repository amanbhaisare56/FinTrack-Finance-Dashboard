import { useApp } from '../../context/AppContext';
import { exportToCSV } from '../../utils/helpers';

const TITLES = { dashboard: 'Dashboard Overview', transactions: 'Transactions', insights: 'Financial Insights' };
const SUBS = { dashboard: 'Your financial summary at a glance', transactions: 'Track and manage all transactions', insights: 'Deep dive into spending patterns' };

export default function Header({ activePage, onMenuClick }) {
  const { transactions, role, darkMode, toggleDarkMode } = useApp();

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-6 fixed top-0 right-0 left-0 lg:left-52 z-20 transition-colors duration-200">
      <div className="flex items-center gap-3">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>

        <div>
          <h1 className="text-gray-900 dark:text-slate-100 font-semibold text-base md:text-lg leading-tight">
            {TITLES[activePage]}
          </h1>
          <p className="text-gray-400 dark:text-slate-500 text-xs hidden sm:block">{SUBS[activePage]}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <span className={`hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${role === 'admin'
          ? 'bg-amber-50 dark:bg-amber-400/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-400/30'
          : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 border-gray-200 dark:border-slate-700'}`}>
          {role === 'admin' ? '👑 ADMIN' : '👁️ VIEWER'}
        </span>

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-all"
        >
          {darkMode ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>

        <button
          onClick={() => exportToCSV(transactions)}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 text-xs font-medium transition-all"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
          Export CSV
        </button>

        <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 text-xs font-bold flex-shrink-0">AK</div>
      </div>
    </header>
  );
}