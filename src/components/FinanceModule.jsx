import React, { useState } from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  PiggyBank,
  Plus,
  Trash2,
  Building,
  Smartphone,
  CreditCard,
  Target
} from 'lucide-react';

export const FinanceModule = ({
  data,
  onAddAccount,
  onDeleteAccount,
  onAddTransaction,
  onDeleteTransaction,
  onAddSavingsGoal,
  onUpdateSavingsGoalAmount,
  onDeleteSavingsGoal,
}) => {
  const [showAddAccountModal, setShowAddAccountModal] = useState(false);
  const [showAddTransModal, setShowAddTransModal] = useState(false);
  const [showAddGoalModal, setShowAddGoalModal] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');

  // Form states: Account
  const [accountName, setAccountName] = useState('');
  const [accountType, setAccountType] = useState('mobile_money');
  const [accountBalance, setAccountBalance] = useState('');

  // Form states: Transaction
  const [transDescription, setTransDescription] = useState('');
  const [transAmount, setTransAmount] = useState('');
  const [transType, setTransType] = useState('expense');
  const [transCategory, setTransCategory] = useState('Food & Dining');
  const [transAccountId, setTransAccountId] = useState('');

  // Form states: Savings Goal
  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalCurrent, setGoalCurrent] = useState('0');
  const [goalDeadline, setGoalDeadline] = useState('');

  const safeAccounts = data?.accounts || [];
  const safeTransactions = data?.transactions || [];
  const safeSavingsGoals = data?.savingsGoals || [];
  const currencySymbol = data?.user?.currencySymbol || 'KSh';

  const totalBalance = safeAccounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);
  const totalSavings = safeSavingsGoals.reduce((sum, g) => sum + (g.currentAmount || 0), 0);

  const totalIncome = safeTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const totalExpense = safeTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (!accountName.trim()) return;
    onAddAccount({
      name: accountName.trim(),
      type: accountType,
      balance: Number(accountBalance) || 0,
      currency: currencySymbol,
    });
    setAccountName('');
    setAccountBalance('');
    setShowAddAccountModal(false);
  };

  const handleCreateTransaction = (e) => {
    e.preventDefault();
    if (!transDescription.trim() || !transAmount) return;
    onAddTransaction({
      description: transDescription.trim(),
      amount: Number(transAmount),
      type: transType,
      category: transCategory,
      date: new Date().toISOString().split('T')[0],
      accountId: transAccountId || undefined,
    });
    setTransDescription('');
    setTransAmount('');
    setShowAddTransModal(false);
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!goalTitle.trim() || !goalTarget) return;
    onAddSavingsGoal({
      title: goalTitle.trim(),
      targetAmount: Number(goalTarget),
      currentAmount: Number(goalCurrent) || 0,
      deadline: goalDeadline.trim() || 'Ongoing',
      category: 'personal',
    });
    setGoalTitle('');
    setGoalTarget('');
    setGoalCurrent('0');
    setGoalDeadline('');
    setShowAddGoalModal(false);
  };

  const handleDepositToGoal = (e) => {
    e.preventDefault();
    if (!depositAmount || !selectedGoalId) return;
    const goal = safeSavingsGoals.find((g) => g.id === selectedGoalId);
    if (goal) {
      const newAmount = (goal.currentAmount || 0) + Number(depositAmount);
      onUpdateSavingsGoalAmount(selectedGoalId, newAmount);
    }
    setDepositAmount('');
    setSelectedGoalId(null);
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header & Actions */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Finance & Wealth</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Track liquid balances, expenses, and savings targets.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddTransModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-2xs"
          >
            <Plus className="w-4 h-4" />
            <span>Transaction</span>
          </button>
          <button
            onClick={() => setShowAddGoalModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700/60 transition-colors shadow-2xs"
          >
            <Plus className="w-4 h-4" />
            <span>Goal</span>
          </button>
        </div>
      </div>

      {/* 2. Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 rounded-2xl shadow-2xs space-y-1 transition-colors">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Liquid Balance</span>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {currencySymbol} {totalBalance.toLocaleString()}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Across {safeAccounts.length} {safeAccounts.length === 1 ? 'account' : 'accounts'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 rounded-2xl shadow-2xs space-y-1 transition-colors">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Savings</span>
          <div className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {currencySymbol} {totalSavings.toLocaleString()}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Across {safeSavingsGoals.length} {safeSavingsGoals.length === 1 ? 'goal' : 'goals'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 rounded-2xl shadow-2xs space-y-1 transition-colors">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Cash Flow</span>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {totalIncome >= totalExpense ? '+' : '-'} {currencySymbol} {Math.abs(totalIncome - totalExpense).toLocaleString()}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            In: {currencySymbol}{totalIncome.toLocaleString()} • Out: {currencySymbol}{totalExpense.toLocaleString()}
          </div>
        </div>
      </div>

      {/* 3. Main Grid: Transactions & Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Columns: Transactions & Accounts */}
        <div className="lg:col-span-2 space-y-5">
          {/* Recent Transactions */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                Recent Transactions
              </h3>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {safeTransactions.length} logged
              </span>
            </div>

            <div className="space-y-2">
              {safeTransactions.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  No transactions yet. Click "+ Transaction" to record your first entry.
                </div>
              ) : (
                safeTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                          tx.type === 'income'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {tx.type === 'income' ? (
                          <ArrowDownLeft className="w-4 h-4" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100">{tx.description}</span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                          {tx.category} • {tx.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`font-bold ${
                          tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'} {currencySymbol} {tx.amount.toLocaleString()}
                      </span>
                      <button
                        onClick={() => onDeleteTransaction(tx.id)}
                        className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1 transition-colors"
                        aria-label="Delete transaction"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Accounts Overview */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                Accounts & Wallets
              </h3>
              <button
                onClick={() => setShowAddAccountModal(true)}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                + Add Account
              </button>
            </div>

            {safeAccounts.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                No accounts added yet. Click "+ Add Account" to link your balances.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {safeAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-slate-400 dark:text-slate-500">
                      <span className="font-medium capitalize">{acc.type.replace('_', ' ')}</span>
                      <button
                        onClick={() => onDeleteAccount(acc.id)}
                        className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                        aria-label="Delete account"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">{acc.name}</div>
                    <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                      {currencySymbol} {acc.balance.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: Savings Goals */}
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <PiggyBank className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                  Savings Goals
                </h3>
              </div>
              <button
                onClick={() => setShowAddGoalModal(true)}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                + Goal
              </button>
            </div>

            {safeSavingsGoals.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                No savings goals created. Click "+ Goal" to set a target.
              </div>
            ) : (
              <div className="space-y-3">
                {safeSavingsGoals.map((goal) => {
                  const percent = goal.targetAmount > 0 
                    ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) 
                    : 0;
                  return (
                    <div
                      key={goal.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm truncate">{goal.title}</h4>
                        <span className="font-extrabold text-emerald-600 dark:text-emerald-400 ml-2 shrink-0">{percent}%</span>
                      </div>

                      <div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-emerald-600 dark:bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                          <span>{currencySymbol} {goal.currentAmount.toLocaleString()}</span>
                          <span>Target: {currencySymbol} {goal.targetAmount.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700">
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">{goal.deadline || 'Ongoing'}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedGoalId(goal.id)}
                            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                          >
                            + Deposit
                          </button>
                          <button
                            onClick={() => onDeleteSavingsGoal(goal.id)}
                            className="text-slate-300 dark:text-slate-600 hover:text-rose-600 p-1"
                            aria-label="Delete goal"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ADD TRANSACTION MODAL */}
      {showAddTransModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Transaction</h3>
            <form onSubmit={handleCreateTransaction} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Description</label>
                <input
                  type="text"
                  required
                  value={transDescription}
                  onChange={(e) => setTransDescription(e.target.value)}
                  placeholder="e.g. Groceries / Client Payment"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Amount ({currencySymbol})</label>
                  <input
                    type="number"
                    required
                    value={transAmount}
                    onChange={(e) => setTransAmount(e.target.value)}
                    placeholder="2500"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Type</label>
                  <select
                    value={transType}
                    onChange={(e) => setTransType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Category</label>
                <input
                  type="text"
                  value={transCategory}
                  onChange={(e) => setTransCategory(e.target.value)}
                  placeholder="Food & Dining"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddTransModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500"
                >
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD GOAL MODAL */}
      {showAddGoalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">New Savings Goal</h3>
            <form onSubmit={handleCreateGoal} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Goal Title</label>
                <input
                  type="text"
                  required
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="e.g. New Laptop"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Amount ({currencySymbol})</label>
                  <input
                    type="number"
                    required
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(e.target.value)}
                    placeholder="80000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Current Saved</label>
                  <input
                    type="number"
                    value={goalCurrent}
                    onChange={(e) => setGoalCurrent(e.target.value)}
                    placeholder="0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Date</label>
                <input
                  type="text"
                  value={goalDeadline}
                  onChange={(e) => setGoalDeadline(e.target.value)}
                  placeholder="e.g. Dec 2026"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddGoalModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DEPOSIT MODAL */}
      {selectedGoalId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Deposit to Goal</h3>
            <form onSubmit={handleDepositToGoal} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Amount to Add ({currencySymbol})</label>
                <input
                  type="number"
                  required
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="5000"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-base font-bold"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedGoalId(null)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500"
                >
                  Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD ACCOUNT MODAL */}
      {showAddAccountModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Account / Wallet</h3>
            <form onSubmit={handleCreateAccount} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Account Name</label>
                <input
                  type="text"
                  required
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="e.g. M-Pesa / Main Bank"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Type</label>
                  <select
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="mobile_money">Mobile Money</option>
                    <option value="checking">Checking / Bank</option>
                    <option value="cash">Cash</option>
                    <option value="savings">Savings</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Starting Balance</label>
                  <input
                    type="number"
                    value={accountBalance}
                    onChange={(e) => setAccountBalance(e.target.value)}
                    placeholder="0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAccountModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500"
                >
                  Save Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
