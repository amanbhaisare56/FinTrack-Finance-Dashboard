import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { computeMonthlyData, computeCategoryData, computeSummary, formatCurrency } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-3">
      <p className="text-gray-500 dark:text-slate-400 text-xs mb-1">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="text-sm">
          <span className="text-gray-600 dark:text-slate-300 capitalize">{p.name}: </span>
          <span className="font-semibold text-gray-900 dark:text-slate-100">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

function InsightCard({ icon, title, value, sub, accent }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 transition-colors duration-200">
      <div className="flex items-start gap-3 mb-3">
        <div className={`p-2.5 rounded-xl text-xl ${accent}`}>{icon}</div>
        <div className="flex-1">
          <p className="text-gray-500 dark:text-slate-500 text-xs font-medium uppercase tracking-wider">{title}</p>
          <p className="text-gray-900 dark:text-slate-100 font-bold text-xl mt-1">{value}</p>
        </div>
      </div>
      <p className="text-gray-500 dark:text-slate-400 text-sm">{sub}</p>
    </div>
  );
}

export default function InsightsSection() {
  const { transactions, darkMode } = useApp();
  const monthly = useMemo(() => computeMonthlyData(transactions), [transactions]);
  const categories = useMemo(() => computeCategoryData(transactions), [transactions]);
  const { income, expenses, savingsRate } = useMemo(() => computeSummary(transactions), [transactions]);

  const topCat = categories[0];
  const momChange = useMemo(() => {
    const last2 = monthly.slice(-2);
    return last2.length === 2 && last2[0].expenses > 0
      ? ((last2[1].expenses - last2[0].expenses) / last2[0].expenses * 100).toFixed(1) : 0;
  }, [monthly]);

  const avgDaily = useMemo(() => {
    const exp = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const dates = transactions.map(t => t.date).sort();
    if (dates.length < 2) return exp;
    const days = Math.max(1, (new Date(dates[dates.length - 1]) - new Date(dates[0])) / 86400000);
    return Math.round(exp / days);
  }, [transactions]);

  const health = savingsRate >= 30 ? 'Excellent 🌟' : savingsRate >= 20 ? 'Good 👍' : savingsRate >= 10 ? 'Fair 😐' : 'Needs Work ⚠️';
  const gridColor = darkMode ? '#1E293B' : '#E5E7EB';
  const tickColor = darkMode ? '#64748B' : '#9CA3AF';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard icon="🏆" title="Top Spending Category" value={topCat?.name || 'N/A'}
          sub={topCat ? `${formatCurrency(topCat.value)} · ${topCat.percentage}% of expenses` : 'No expense data'} accent="bg-amber-50 dark:bg-amber-400/10" />
        <InsightCard icon="📅" title="Avg Daily Spend" value={formatCurrency(avgDaily)}
          sub="Based on full transaction history" accent="bg-blue-50 dark:bg-blue-500/10" />
        <InsightCard icon={Number(momChange) >= 0 ? '📈' : '📉'} title="Month-over-Month" value={`${Math.abs(momChange)}%`}
          sub={`Expenses ${Number(momChange) >= 0 ? 'up' : 'down'} vs previous month`} accent={Number(momChange) >= 0 ? 'bg-rose-50 dark:bg-rose-500/10' : 'bg-emerald-50 dark:bg-emerald-500/10'} />
        <InsightCard icon="💪" title="Budget Health" value={health}
          sub={`Savings rate: ${savingsRate.toFixed(1)}%`} accent="bg-purple-50 dark:bg-purple-500/10" />
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 transition-colors duration-200">
        <h3 className="text-gray-900 dark:text-slate-100 font-semibold mb-1">Monthly Comparison</h3>
        <p className="text-gray-400 dark:text-slate-500 text-xs mb-5">Income vs expenses per month</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthly} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income" name="Income" fill="#34D399" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#F87171" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 transition-colors duration-200">
        <h3 className="text-gray-900 dark:text-slate-100 font-semibold mb-1">Category Breakdown</h3>
        <p className="text-gray-400 dark:text-slate-500 text-xs mb-5">All-time spending by category</p>
        {categories.length === 0
          ? <p className="text-gray-400 dark:text-slate-500 text-sm text-center py-4">No data</p>
          : (
            <div className="space-y-4">
              {categories.map((cat, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: CATEGORY_COLORS[cat.name] || '#94A3B8' }}></div>
                      <span className="text-gray-700 dark:text-slate-300 text-sm">{cat.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 dark:text-slate-400 text-sm">{formatCurrency(cat.value)}</span>
                      <span className="text-gray-400 dark:text-slate-500 text-xs w-8 text-right">{cat.percentage}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${cat.percentage}%`, background: CATEGORY_COLORS[cat.name] || '#94A3B8' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}