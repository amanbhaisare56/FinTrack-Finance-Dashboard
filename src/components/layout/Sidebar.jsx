import { useApp } from '../../context/AppContext';

const NAV = [
  {
    id: 'dashboard', label: 'Dashboard',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
  },
  {
    id: 'transactions', label: 'Transactions',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="1" /><path d="M9 12h6M9 16h4" /></svg>
  },
  {
    id: 'insights', label: 'Insights',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
  },
];

export default function Sidebar({ activePage, onNavigate, sidebarOpen, onClose }) {
  const { role, setRole } = useApp();

  return (
    <aside className={`
      w-52 bg-white dark:bg-slate-900
      border-r border-gray-200 dark:border-slate-800
      flex flex-col h-screen fixed left-0 top-0 z-40
      transition-transform duration-300 ease-in-out
      ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      lg:translate-x-0
    `}>
      {/* Logo */}
      <div className="p-5 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-slate-950 font-bold text-sm">₹</div>
          <span className="text-amber-500 dark:text-amber-400 font-semibold text-base tracking-wide">FinTrack</span>
        </div>
        {/* Close button — mobile only */}
        <button
          onClick={onClose}
          className="lg:hidden p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:text-slate-500 dark:hover:text-slate-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <p className="text-gray-400 dark:text-slate-600 text-xs font-medium uppercase tracking-wider px-3 mb-3">Menu</p>
        {NAV.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left
              ${activePage === item.id
                ? 'bg-amber-50 dark:bg-amber-400/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-400/20'
                : 'text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-800 dark:hover:text-slate-200'
              }`}
          >
            <span className={activePage === item.id ? 'text-amber-500 dark:text-amber-400' : 'text-gray-400 dark:text-slate-500'}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-slate-800">
        <p className="text-gray-400 dark:text-slate-600 text-xs font-medium uppercase tracking-wider mb-2">Switch Role</p>
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          className="w-full bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400"
        >
          <option value="admin">👑 Admin</option>
          <option value="viewer">👁️ Viewer</option>
        </select>
        <p className="text-gray-400 dark:text-slate-600 text-xs mt-1.5">
          {role === 'admin' ? 'Can add, edit & delete' : 'Read-only access'}
        </p>
      </div>
    </aside>
  );
}