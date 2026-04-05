import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

export default function TransactionForm({ editTransaction, onClose }) {
  const { addTransaction, updateTransaction } = useApp();
  const [form, setForm] = useState({ description: '', amount: '', category: 'Food', type: 'expense', date: new Date().toISOString().split('T')[0] });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTransaction) setForm({ description: editTransaction.description, amount: String(editTransaction.amount), category: editTransaction.category, type: editTransaction.type, date: editTransaction.date });
  }, [editTransaction]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter valid amount';
    if (!form.date) e.date = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const tx = { ...form, amount: Number(form.amount), ...(editTransaction ? { id: editTransaction.id } : {}) };
    editTransaction ? updateTransaction(tx) : addTransaction(tx);
    onClose();
  };

  const ic = (f) => `w-full bg-gray-100 dark:bg-slate-800 border ${errors[f] ? 'border-rose-400' : 'border-gray-200 dark:border-slate-700'} text-gray-800 dark:text-slate-300 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-amber-400 transition-all`;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="p-5 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-gray-900 dark:text-slate-100 font-semibold text-lg">{editTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-400 dark:text-slate-400 transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-gray-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Type</label>
            <div className="flex rounded-lg bg-gray-100 dark:bg-slate-800 p-1 border border-gray-200 dark:border-slate-700">
              {['expense', 'income'].map(t => (
                <button key={t} type="button" onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded-md text-sm font-medium capitalize transition-all ${form.type === t
                    ? t === 'expense' ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-500 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30' : 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30'
                    : 'text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300'}`}>
                  {t === 'expense' ? '↓ Expense' : '↑ Income'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-gray-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Description</label>
            <input type="text" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="e.g. Salary, Groceries..." className={ic('description')} />
            {errors.description && <p className="text-rose-500 text-xs mt-1">{errors.description}</p>}
          </div>
          <div>
            <label className="text-gray-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Amount (₹)</label>
            <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0" min="1" className={ic('amount')} />
            {errors.amount && <p className="text-rose-500 text-xs mt-1">{errors.amount}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className={ic('category')}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-gray-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Date</label>
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className={ic('date')} />
              {errors.date && <p className="text-rose-500 text-xs mt-1">{errors.date}</p>}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 rounded-lg text-sm font-medium hover:border-gray-300 transition-all">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 bg-amber-400 text-slate-950 rounded-lg text-sm font-semibold hover:bg-amber-300 transition-all">
              {editTransaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}