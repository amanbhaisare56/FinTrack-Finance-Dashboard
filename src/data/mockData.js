export const CATEGORIES = [
  'Food','Transport','Shopping','Entertainment',
  'Healthcare','Utilities','Rent','Salary','Freelance','Investment','Other'
];

export const CATEGORY_COLORS = {
  Food: '#F59E0B', Transport: '#3B82F6', Shopping: '#EF4444',
  Entertainment: '#8B5CF6', Healthcare: '#EC4899', Utilities: '#F97316',
  Rent: '#14B8A6', Salary: '#10B981', Freelance: '#22C55E',
  Investment: '#06B6D4', Other: '#94A3B8'
};

export const mockTransactions = [
  // April 2026
  { id:'tx_001', date:'2026-04-01', description:'Monthly Salary', category:'Salary', type:'income', amount:75000 },
  { id:'tx_002', date:'2026-04-02', description:'Big Bazaar Groceries', category:'Food', type:'expense', amount:3240 },
  { id:'tx_003', date:'2026-04-03', description:'Metro Card Recharge', category:'Transport', type:'expense', amount:500 },
  { id:'tx_004', date:'2026-04-04', description:'Netflix Subscription', category:'Entertainment', type:'expense', amount:649 },
  // March 2026
  { id:'tx_005', date:'2026-03-01', description:'Monthly Salary', category:'Salary', type:'income', amount:75000 },
  { id:'tx_006', date:'2026-03-03', description:'House Rent', category:'Rent', type:'expense', amount:15000 },
  { id:'tx_007', date:'2026-03-08', description:'Swiggy Food Order', category:'Food', type:'expense', amount:1240 },
  { id:'tx_008', date:'2026-03-10', description:'Freelance Project Payment', category:'Freelance', type:'income', amount:18000 },
  { id:'tx_009', date:'2026-03-12', description:'Electricity Bill', category:'Utilities', type:'expense', amount:1850 },
  { id:'tx_010', date:'2026-03-15', description:'Myntra Shopping', category:'Shopping', type:'expense', amount:4500 },
  { id:'tx_011', date:'2026-03-18', description:'Doctor Consultation', category:'Healthcare', type:'expense', amount:800 },
  { id:'tx_012', date:'2026-03-22', description:'Zepto Groceries', category:'Food', type:'expense', amount:2100 },
  { id:'tx_013', date:'2026-03-25', description:'Uber Rides', category:'Transport', type:'expense', amount:1200 },
  { id:'tx_014', date:'2026-03-28', description:'Movie Tickets PVR', category:'Entertainment', type:'expense', amount:1500 },
  // February 2026
  { id:'tx_015', date:'2026-02-01', description:'Monthly Salary', category:'Salary', type:'income', amount:75000 },
  { id:'tx_016', date:'2026-02-03', description:'House Rent', category:'Rent', type:'expense', amount:15000 },
  { id:'tx_017', date:'2026-02-07', description:'Blinkit Groceries', category:'Food', type:'expense', amount:2800 },
  { id:'tx_018', date:'2026-02-14', description:'Valentine Dinner', category:'Food', type:'expense', amount:3500 },
  { id:'tx_019', date:'2026-02-16', description:'Amazon Purchase', category:'Shopping', type:'expense', amount:8200 },
  { id:'tx_020', date:'2026-02-20', description:'Gas Bill', category:'Utilities', type:'expense', amount:950 },
  { id:'tx_021', date:'2026-02-22', description:'Freelance Design Work', category:'Freelance', type:'income', amount:12000 },
  { id:'tx_022', date:'2026-02-25', description:'Medicine Purchase', category:'Healthcare', type:'expense', amount:1200 },
  // January 2026
  { id:'tx_023', date:'2026-01-01', description:'Monthly Salary', category:'Salary', type:'income', amount:75000 },
  { id:'tx_024', date:'2026-01-03', description:'House Rent', category:'Rent', type:'expense', amount:15000 },
  { id:'tx_025', date:'2026-01-10', description:'Reliance Fresh', category:'Food', type:'expense', amount:3600 },
  { id:'tx_026', date:'2026-01-15', description:'Flipkart Sale Shopping', category:'Shopping', type:'expense', amount:12500 },
  { id:'tx_027', date:'2026-01-18', description:'Internet Bill', category:'Utilities', type:'expense', amount:1499 },
  { id:'tx_028', date:'2026-01-25', description:'SIP Investment', category:'Investment', type:'expense', amount:5000 },
  // December 2025
  { id:'tx_029', date:'2025-12-01', description:'Monthly Salary', category:'Salary', type:'income', amount:75000 },
  { id:'tx_030', date:'2025-12-05', description:'House Rent', category:'Rent', type:'expense', amount:15000 },
  { id:'tx_031', date:'2025-12-10', description:'Christmas Shopping', category:'Shopping', type:'expense', amount:15000 },
  { id:'tx_032', date:'2025-12-15', description:'Year-end Freelance Bonus', category:'Freelance', type:'income', amount:25000 },
  { id:'tx_033', date:'2025-12-20', description:'Restaurant Dinner', category:'Food', type:'expense', amount:4500 },
  { id:'tx_034', date:'2025-12-28', description:'Train Tickets', category:'Transport', type:'expense', amount:8500 },
  // November 2025
  { id:'tx_035', date:'2025-11-01', description:'Monthly Salary', category:'Salary', type:'income', amount:75000 },
  { id:'tx_036', date:'2025-11-03', description:'House Rent', category:'Rent', type:'expense', amount:15000 },
  { id:'tx_037', date:'2025-11-12', description:'Swiggy Instamart', category:'Food', type:'expense', amount:2200 },
  { id:'tx_038', date:'2025-11-18', description:'Freelance Website Project', category:'Freelance', type:'income', amount:15000 },
  { id:'tx_039', date:'2025-11-25', description:'Gym Membership', category:'Healthcare', type:'expense', amount:2000 },
  { id:'tx_040', date:'2025-11-28', description:'Mobile Recharge', category:'Utilities', type:'expense', amount:719 },
];