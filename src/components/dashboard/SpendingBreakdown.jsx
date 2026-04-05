import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { computeCategoryData, formatCurrency } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-3 shadow-xl">
      <p className="text-gray-900 dark:text-slate-100 font-semibold text-sm">{d.name}</p>
      <p className="text-gray-500 dark:text-slate-400 text-xs">{formatCurrency(d.value)} · {d.percentage}%</p>
    </div>
  );
};

export default function SpendingBreakdown() {
  const { transactions } = useApp();
  const data = useMemo(() => computeCategoryData(transactions).slice(0, 6), [transactions]);

  if (!data.length) return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 flex items-center justify-center h-full">
      <p className="text-gray-400 dark:text-slate-500 text-sm">No expense data yet</p>
    </div>
  );

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 h-full transition-colors duration-200">
      <h3 className="text-gray-900 dark:text-slate-100 font-semibold mb-1">Spending Breakdown</h3>
      <p className="text-gray-400 dark:text-slate-500 text-xs mb-4">By category · all time</p>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={130} height={130}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={35} outerRadius={60} paddingAngle={2} dataKey="value">
              {data.map((e, i) => <Cell key={i} fill={CATEGORY_COLORS[e.name] || '#94A3B8'} />)}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {data.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[item.name] || '#94A3B8' }}></div>
              <span className="flex-1 text-gray-600 dark:text-slate-300 text-xs truncate">{item.name}</span>
              <span className="text-gray-500 dark:text-slate-400 text-xs font-medium">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}