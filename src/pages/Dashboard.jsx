import SummaryCards from '../components/dashboard/SummaryCards';
import BalanceTrend from '../components/dashboard/BalanceTrend';
import SpendingBreakdown from '../components/dashboard/SpendingBreakdown';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionList from '../components/transactions/TransactionList';

export default function Dashboard() {
  return (
    <div>
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-3"><BalanceTrend /></div>
        <div className="lg:col-span-2"><SpendingBreakdown /></div>
      </div>
      <h2 className="text-slate-100 font-semibold text-base mb-3">Recent Transactions</h2>
      <TransactionFilters />
      <TransactionList />
    </div>
  );
}