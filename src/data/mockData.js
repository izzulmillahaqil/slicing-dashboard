// 1. Menu Sidebar (sesuai urutan Bankku di Figma)
export const sidebarMenus = [
  { id: 'dashboard', label: 'Dashboard', icon: 'Home', pageTitle: 'Overview' },
  { id: 'transactions', label: 'Transactions', icon: 'Receipt', pageTitle: 'Transactions' },
  { id: 'accounts', label: 'Accounts', icon: 'User', pageTitle: 'Accounts' },
  { id: 'investments', label: 'Investments', icon: 'TrendingUp', pageTitle: 'Investments' },
  { id: 'credit-cards', label: 'Credit Cards', icon: 'CreditCard', pageTitle: 'Credit Cards' },
  { id: 'loans', label: 'Loans', icon: 'HandCoins', pageTitle: 'Loans' },
  { id: 'services', label: 'Services', icon: 'Wrench', pageTitle: 'Services' },
  { id: 'privileges', label: 'My Privileges', icon: 'Lightbulb', pageTitle: 'My Privileges' },
  { id: 'setting', label: 'Setting', icon: 'Settings', pageTitle: 'Setting' },
]

// 2. Data Kartu (My Cards)
export const myCards = [
  {
    id: 1,
    variant: 'primary',
    balance: '$5,756',
    holder: 'Eddy Cusuma',
    validThru: '12/22',
    number: '3778 **** **** 1234',
  },
  {
    id: 2,
    variant: 'secondary',
    balance: '$5,756',
    holder: 'Eddy Cusuma',
    validThru: '12/22',
    number: '3778 **** **** 1234',
  },
]

// 3. Data Recent Transaction
export const recentTransactions = [
  {
    id: 1,
    title: 'Deposit from my Card',
    date: '28 January 2021',
    amount: '-$850',
    isPositive: false,
    iconType: 'card',
  },
  {
    id: 2,
    title: 'Deposit Paypal',
    date: '25 January 2021',
    amount: '+$2,500',
    isPositive: true,
    iconType: 'paypal',
  },
  {
    id: 3,
    title: 'Jemi Wilson',
    date: '21 January 2021',
    amount: '+$5,400',
    isPositive: true,
    iconType: 'dollar',
  },
]
// 4. Data Weekly Activity (Grouped Bar Chart)
export const weeklyActivityData = {
  labels: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  deposit: [240, 120, 260, 370, 220, 240, 320],
  withdraw: [470, 340, 330, 480, 150, 390, 390],
}

// 5. Data Expense Statistics (Pie Chart)
export const expenseStatisticsData = [
  { label: 'Entertainment', value: 30, color: '#343c6a', offset: 14 },
  { label: 'Bill Expense', value: 15, color: '#fc7900', offset: 12 },
  { label: 'Others', value: 35, color: '#1814f3', offset: 6 },
  { label: 'Investment', value: 20, color: '#fa00ff', offset: 12 },
]

// 6. Data Kontak Quick Transfer
export const quickTransferContacts = [
  { id: 1, name: 'Livia Bator', role: 'CEO', initials: 'LB', avatarBg: 'bg-[#e8eeff] text-[#2d60ff]' },
  { id: 2, name: 'Randy Press', role: 'Director', initials: 'RP', avatarBg: 'bg-[#fff2d9] text-[#ff9f1c]' },
  { id: 3, name: 'Workman', role: 'Designer', initials: 'WM', avatarBg: 'bg-[#dcfaf8] text-[#16dbcc]' },
]

// 7. Data Balance History (Smooth Area Chart)
export const balanceHistoryData = {
  // Label kosong dipakai sebagai titik lengkungan antara bulan
  labels: ['Jul', '', 'Aug', '', 'Sep', '', 'Oct', '', 'Nov', '', 'Dec', '', 'Jan', ''],
  values: [110, 310, 230, 450, 410, 740, 210, 540, 220, 590, 550, 610, 600, 550],
}

// 8. Data KPI Loans
export const loanStats = [
  { id: 1, label: 'Personal Loans', value: '$50,000', icon: 'User', bgClass: 'bg-[#e7edff]', textClass: 'text-[#396aff]' },
  { id: 2, label: 'Corporate Loans', value: '$100,000', icon: 'Briefcase', bgClass: 'bg-[#fff5d9]', textClass: 'text-[#ffbb38]' },
  { id: 3, label: 'Business Loans', value: '$500,000', icon: 'BarChart3', bgClass: 'bg-[#ffe0eb]', textClass: 'text-[#ff82ac]' },
  { id: 4, label: 'Custom Loans', value: 'Choose Money', icon: 'Wrench', bgClass: 'bg-[#dcfaf8]', textClass: 'text-[#16dbcc]' },
]

// 9. Data Tabel Active Loans Overview
export const activeLoans = [
  { slNo: '01.', loanMoney: '$100,000', leftToRepay: '$40,500', duration: '8 Months', interestRate: '12%', installment: '$2,000 / month', isHighlighted: true },
  { slNo: '02.', loanMoney: '$500,000', leftToRepay: '$250,000', duration: '36 Months', interestRate: '10%', installment: '$8,000 / month', isHighlighted: false },
  { slNo: '03.', loanMoney: '$900,000', leftToRepay: '$40,500', duration: '12 Months', interestRate: '12%', installment: '$5,000 / month', isHighlighted: false },
  { slNo: '04.', loanMoney: '$50,000', leftToRepay: '$40,500', duration: '25 Months', interestRate: '5%', installment: '$2,000 / month', isHighlighted: false },
  { slNo: '05.', loanMoney: '$50,000', leftToRepay: '$40,500', duration: '5 Months', interestRate: '16%', installment: '$10,000 / month', isHighlighted: false },
  { slNo: '06.', loanMoney: '$80,000', leftToRepay: '$25,500', duration: '14 Months', interestRate: '8%', installment: '$2,000 / month', isHighlighted: false },
  { slNo: '07.', loanMoney: '$12,000', leftToRepay: '$5,500', duration: '9 Months', interestRate: '10%', installment: '$500 / month', isHighlighted: false },
  { slNo: '08.', loanMoney: '$160,000', leftToRepay: '$100,800', duration: '3 Months', interestRate: '12%', installment: '$900 / month', isHighlighted: false },
]

// 10. Data Default Halaman Setting
export const userProfileSettings = {
  fullName: 'Charlene Reed',
  userName: 'Charlene Reed',
  email: 'charlenereed@gmail.com',
  password: '**********',
  dob: '25 January 1990',
  presentAddress: 'San Jose, California, USA',
  permanentAddress: 'San Jose, California, USA',
  city: 'San Jose',
  postalCode: '45962',
  country: 'USA',
  currency: 'USD',
  timeZone: '(GMT-12:00) International Date Line West',
}