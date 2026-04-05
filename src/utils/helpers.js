export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(Math.abs(amount));

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });

export const getMonthKey = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
};

export const computeSummary = (transactions) => {
  const income = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expenses = transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? (balance / income * 100) : 0;
  return { income, expenses, balance, savingsRate };
};

export const computeMonthlyData = (transactions) => {
  const monthly = {};
  transactions.forEach(t => {
    const key = getMonthKey(t.date);
    if (!monthly[key]) monthly[key] = { month:key, income:0, expenses:0 };
    if (t.type==='income') monthly[key].income += t.amount;
    else monthly[key].expenses += t.amount;
  });
  const sorted = Object.values(monthly).sort((a,b)=>a.month.localeCompare(b.month));
  sorted.forEach(m => {
    m.label = new Date(m.month+'-01').toLocaleDateString('en-IN',{month:'short',year:'2-digit'});
  });
  return sorted;
};

export const computeCategoryData = (transactions) => {
  const totals = {};
  transactions.filter(t=>t.type==='expense').forEach(t => {
    totals[t.category] = (totals[t.category]||0) + t.amount;
  });
  const total = Object.values(totals).reduce((s,v)=>s+v,0);
  return Object.entries(totals)
    .map(([name,value]) => ({ name, value, percentage: total>0 ? Math.round(value/total*100) : 0 }))
    .sort((a,b)=>b.value-a.value);
};

export const filterTransactions = (transactions, filters) => {
  let result = [...transactions];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    );
  }
  if (filters.category !== 'all') result = result.filter(t=>t.category===filters.category);
  if (filters.type !== 'all') result = result.filter(t=>t.type===filters.type);
  if (filters.month && filters.month !== 'all') result = result.filter(t=>t.date.startsWith(filters.month));

  switch (filters.sortBy) {
    case 'date_asc': result.sort((a,b)=>a.date.localeCompare(b.date)); break;
    case 'amount_desc': result.sort((a,b)=>b.amount-a.amount); break;
    case 'amount_asc': result.sort((a,b)=>a.amount-b.amount); break;
    default: result.sort((a,b)=>b.date.localeCompare(a.date));
  }
  return result;
};

export const exportToCSV = (transactions) => {
  const headers = ['Date','Description','Category','Type','Amount'];
  const rows = transactions.map(t=>[t.date,t.description,t.category,t.type,t.type==='income'?t.amount:-t.amount]);
  const csv = [headers,...rows].map(r=>r.join(',')).join('\n');
  const blob = new Blob([csv],{type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'fintrack_transactions.csv'; a.click();
  URL.revokeObjectURL(url);
};