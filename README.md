# FinTrack — Finance Dashboard

A clean, responsive personal finance dashboard to track income, expenses, and spending patterns.

---

## Tech Stack

React.js · Tailwind CSS v3 · Recharts · Context API · LocalStorage

---

## Key Features

- **Dashboard** — Summary cards (Balance, Income, Expenses, Savings Rate) + Area chart + Donut chart
- **Transactions** — Searchable, filterable, sortable table with pagination (10/page)
- **Insights** — Top spending category, monthly comparison bar chart, category progress bars
- **Role-Based UI** — Admin can add/edit/delete; Viewer gets read-only access
- **Dark / Light Mode** — Toggle from the header, persisted to localStorage
- **Export CSV** — One-click download of all transaction data
- **LocalStorage** — Transactions, role, and theme all survive page refresh

---

## Folder Structure

```
src/
├── context/          # AppContext.jsx — global state (useReducer)
├── data/             # mockData.js — 40 mock transactions + category colors
├── utils/            # helpers.js — formatCurrency, filters, CSV export etc.
├── pages/            # Dashboard.jsx, Transactions.jsx, Insights.jsx
└── components/
    ├── layout/       # Sidebar.jsx, Header.jsx
    ├── dashboard/    # SummaryCards, BalanceTrend, SpendingBreakdown
    ├── transactions/ # TransactionList, TransactionForm, TransactionFilters
    └── insights/     # InsightsSection
```

---

## Getting Started

```bash
# 1. Create project
npx create-vite@latest finance-dashboard --template react
cd finance-dashboard

# 2. Install dependencies
npm install recharts
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

# 3. Create folders
mkdir -p src/context src/data src/utils src/pages
mkdir -p src/components/layout src/components/dashboard
mkdir -p src/components/transactions src/components/insights

# 4. Paste all code files, then run
npm run dev
```

Open → **http://localhost:5173**

---

## Role-Based Access

| Feature | Admin | Viewer |
|---|:---:|:---:|
| View dashboard & insights | ✅ | ✅ |
| Search & filter transactions | ✅ | ✅ |
| Add / Edit / Delete | ✅ | ❌ |
| Export CSV | ✅ | ✅ |

Switch roles using the dropdown at the bottom of the sidebar.

---

## My Approach

Started by mapping out 3 pages (Dashboard, Transactions, Insights) before writing any code. Built a centralized Context API store first so all components share state without prop drilling. Followed a layered build order — context → layout → dashboard → transactions → insights → polish (theme, responsiveness, CSV export).

---

*Built with React + Tailwind + Recharts*
