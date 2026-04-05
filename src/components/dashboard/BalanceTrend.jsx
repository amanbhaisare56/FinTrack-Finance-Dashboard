import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { computeMonthlyData, formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-3 shadow-xl">
      <p className="text-gray-500 dark:text-slate-400 text-xs mb-2">{label}</p>
      {payload.map((e, i) => (
        <div key={i} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ background: e.color }}></div>
          <span className="text-gray-600 dark:text-slate-300 capitalize">{e.name}:</span>
          <span className="font-semibold text-gray-900 dark:text-slate-100">{formatCurrency(e.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrend() {
  const { transactions, darkMode } = useApp();
  const data = useMemo(() => computeMonthlyData(transactions), [transactions]);
  const gridColor = darkMode ? '#1E293B' : '#E5E7EB';
  const tickColor = darkMode ? '#64748B' : '#9CA3AF';

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 h-full transition-colors duration-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-gray-900 dark:text-slate-100 font-semibold">Balance Trend</h3>
          <p className="text-gray-400 dark:text-slate-500 text-xs mt-0.5">Monthly income vs expenses</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400">
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>Income
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400">
            <div className="w-2 h-2 rounded-full bg-rose-400"></div>Expenses
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34D399" stopOpacity={0.3} /><stop offset="95%" stopColor="#34D399" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F87171" stopOpacity={0.3} /><stop offset="95%" stopColor="#F87171" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="label" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="income" name="Income" stroke="#34D399" strokeWidth={2} fill="url(#gIncome)" />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#F87171" strokeWidth={2} fill="url(#gExpense)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}