import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { filterTransactions, formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import TransactionForm from './TransactionForm';

const PER_PAGE = 10;

function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#94A3B8';
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium"
      style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>
      {category}
    </span>
  );
}

export default function TransactionList() {
  const { transactions, filters, role, deleteTransaction } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [page, setPage] = useState(1);
  const [delId, setDelId] = useState(null);

  const filtered = useMemo(() => filterTransactions(transactions, filters), [transactions, filters]);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const openAdd = () => { setEditTx(null); setShowForm(true); };
  const openEdit = (tx) => { setEditTx(tx); setShowForm(true); };

  return (
    <>
      <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors duration-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-slate-800">
          <div>
            <span className="text-gray-900 dark:text-slate-100 font-semibold">{filtered.length} transactions</span>
            <span className="text-gray-400 dark:text-slate-500 text-sm ml-2">({transactions.length} total)</span>
          </div>
          {role === 'admin' && (
            <button onClick={openAdd} className="flex items-center gap-2 bg-amber-400 text-slate-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-amber-300 transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
              Add Transaction
            </button>
          )}
        </div>

        {paginated.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-gray-500 dark:text-slate-500 font-medium">No transactions found</p>
            <p className="text-gray-400 dark:text-slate-600 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-slate-800">
                  {['Date', 'Description', 'Category', 'Type', 'Amount', ...(role === 'admin' ? ['Actions'] : [])].map(h => (
                    <th key={h} className={`px-5 py-3 text-gray-500 dark:text-slate-500 text-xs font-medium uppercase tracking-wider ${h === 'Amount' || h === 'Actions' ? 'text-right' : 'text-left'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map(tx => (
                  <tr key={tx.id} className="border-b border-gray-100 dark:border-slate-800/60 hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-3.5 text-gray-500 dark:text-slate-400 text-sm whitespace-nowrap">{formatDate(tx.date)}</td>
                    <td className="px-5 py-3.5 text-gray-800 dark:text-slate-200 text-sm font-medium max-w-xs truncate">{tx.description}</td>
                    <td className="px-5 py-3.5"><CategoryBadge category={tx.category} /></td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${tx.type === 'income' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-50 dark:bg-rose-500/10 text-rose-500 dark:text-rose-400'}`}>
                        {tx.type === 'income' ? '↑' : '↓'} {tx.type}
                      </span>
                    </td>
                    <td className={`px-5 py-3.5 text-right font-semibold text-sm whitespace-nowrap ${tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    {role === 'admin' && (
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEdit(tx)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg text-gray-400 dark:text-slate-500 hover:text-amber-500 dark:hover:text-amber-400 transition-all">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                          </button>
                          <button onClick={() => setDelId(tx.id)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg text-gray-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 transition-all">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" /></svg>
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-200 dark:border-slate-800">
            <span className="text-gray-400 dark:text-slate-500 text-sm">Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1.5 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 text-sm rounded-lg disabled:opacity-40 hover:border-gray-300 dark:hover:border-slate-600 transition-all">← Prev</button>
              <span className="text-gray-500 dark:text-slate-400 text-sm">{page}/{totalPages}</span>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-3 py-1.5 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 text-sm rounded-lg disabled:opacity-40 hover:border-gray-300 dark:hover:border-slate-600 transition-all">Next →</button>
            </div>
          </div>
        )}
      </div>

      {showForm && <TransactionForm editTransaction={editTx} onClose={() => { setShowForm(false); setEditTx(null); }} />}

      {delId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 max-w-sm w-full mx-4">
            <div className="text-2xl mb-3">🗑️</div>
            <h3 className="text-gray-900 dark:text-slate-100 font-semibold text-lg mb-2">Delete Transaction?</h3>
            <p className="text-gray-500 dark:text-slate-400 text-sm mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDelId(null)} className="flex-1 py-2.5 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 rounded-lg text-sm font-medium transition-all">Cancel</button>
              <button onClick={() => { deleteTransaction(delId); setDelId(null); }} className="flex-1 py-2.5 bg-rose-50 dark:bg-rose-500/20 border border-rose-200 dark:border-rose-500/30 text-rose-500 dark:text-rose-400 rounded-lg text-sm font-medium transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}