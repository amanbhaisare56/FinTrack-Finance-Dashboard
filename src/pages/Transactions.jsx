import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionList from '../components/transactions/TransactionList';

export default function Transactions() {
  return (
    <div>
      <TransactionFilters />
      <TransactionList />
    </div>
  );
}