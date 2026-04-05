import { createContext, useContext, useReducer, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

const AppContext = createContext(null);

const initialState = {
  transactions: [],
  role: 'admin',
  darkMode: true,
  filters: { search:'', category:'all', type:'all', sortBy:'date_desc', month:'all' }
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TRANSACTIONS': return { ...state, transactions: action.payload };
    case 'ADD_TRANSACTION': return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'UPDATE_TRANSACTION': return { ...state, transactions: state.transactions.map(t=>t.id===action.payload.id?action.payload:t) };
    case 'DELETE_TRANSACTION': return { ...state, transactions: state.transactions.filter(t=>t.id!==action.payload) };
    case 'SET_ROLE': return { ...state, role: action.payload };
    case 'SET_DARK': return { ...state, darkMode: action.payload };
    case 'TOGGLE_DARK': return { ...state, darkMode: !state.darkMode };
    case 'SET_FILTER': return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS': return { ...state, filters: initialState.filters };
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('fintrack_transactions');
    const savedRole = localStorage.getItem('fintrack_role');
    const savedDark = localStorage.getItem('fintrack_dark');

    dispatch({ type:'SET_TRANSACTIONS', payload: saved ? JSON.parse(saved) : mockTransactions });
    if (savedRole) dispatch({ type:'SET_ROLE', payload: savedRole });
    if (savedDark !== null) dispatch({ type:'SET_DARK', payload: savedDark === 'true' });
  }, []);

  // Persist transactions
  useEffect(() => {
    if (state.transactions.length > 0)
      localStorage.setItem('fintrack_transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  // Persist role
  useEffect(() => {
    localStorage.setItem('fintrack_role', state.role);
  }, [state.role]);

  // Apply dark mode class
  useEffect(() => {
    localStorage.setItem('fintrack_dark', String(state.darkMode));
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  const addTransaction = (tx) => dispatch({ type:'ADD_TRANSACTION', payload:{ ...tx, id:`tx_${Date.now()}` } });
  const updateTransaction = (tx) => dispatch({ type:'UPDATE_TRANSACTION', payload: tx });
  const deleteTransaction = (id) => dispatch({ type:'DELETE_TRANSACTION', payload: id });
  const setRole = (role) => dispatch({ type:'SET_ROLE', payload: role });
  const toggleDarkMode = () => dispatch({ type:'TOGGLE_DARK' });
  const setFilter = (f) => dispatch({ type:'SET_FILTER', payload: f });
  const resetFilters = () => dispatch({ type:'RESET_FILTERS' });

  return (
    <AppContext.Provider value={{ ...state, addTransaction, updateTransaction, deleteTransaction, setRole, toggleDarkMode, setFilter, resetFilters }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}