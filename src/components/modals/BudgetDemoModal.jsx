import React, { useState, useEffect } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import ModalWrapper from './ModalWrapper';

const DEMO_STORAGE_KEY = 'saif_budget_demo_v1';
const PKR_RATE = 278;

const DEFAULT_DEMO = {
  income: 1200,
  expenses: [
    { id: 1, title: 'Cloud Hosting', amount: 120 },
    { id: 2, title: 'UI Design Kit', amount: 85 },
    { id: 3, title: 'Domain Renewal', amount: 145 },
  ],
};

export default function BudgetDemoModal({ onClose }) {
  const [demoState, setDemoState] = useState(() => {
    try {
      const saved = localStorage.getItem(DEMO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.income === 'number' && Array.isArray(parsed.expenses)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default
    }
    return DEFAULT_DEMO;
  });

  const [currency, setCurrency] = useState('USD');
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoState));
    } catch {
      // Ignore storage errors
    }
  }, [demoState]);

  const totalSpent = demoState.expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = demoState.income - totalSpent;
  const spentPct = demoState.income > 0 ? Math.min(100, Math.round((totalSpent / demoState.income) * 100)) : 0;

  const formatMoney = (usdValue) => {
    if (currency === 'PKR') {
      return `PKR ${Math.round(usdValue * PKR_RATE).toLocaleString()}`;
    }
    return `$${usdValue.toFixed(2)}`;
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const amt = parseFloat(expAmount);
    if (!expTitle.trim()) {
      setError('Enter an expense name.');
      return;
    }
    if (isNaN(amt) || amt <= 0) {
      setError('Enter a valid amount greater than 0.');
      return;
    }
    setError('');
    setDemoState((prev) => ({
      ...prev,
      expenses: [{ id: Date.now(), title: expTitle.trim(), amount: amt }, ...prev.expenses],
    }));
    setExpTitle('');
    setExpAmount('');
  };

  const handleDeleteExpense = (id) => {
    setDemoState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((item) => item.id !== id),
    }));
  };

  const handleIncomeChange = (val) => {
    const num = parseFloat(val);
    setDemoState((prev) => ({
      ...prev,
      income: isNaN(num) || num < 0 ? 0 : num,
    }));
  };

  const handleReset = () => {
    setDemoState(DEFAULT_DEMO);
    setError('');
  };

  return (
    <ModalWrapper
      onClose={onClose}
      maxWidth="max-w-lg"
      accentShadow="shadow-[6px_6px_0px_#2563EB]"
    >
      <div className="space-y-1 pr-10">
        <span className="inline-block px-2 py-0.5 rounded bg-[#DBEAFE] text-[#1D4ED8] text-[10px] font-mono font-bold">
          LIVE REACT DEMO · LOCALSTORAGE
        </span>
        <h3 className="text-lg sm:text-xl font-black text-[#14171F]">
          Smart Budget Tracker Simulator
        </h3>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <label htmlFor="budget-income" className="font-mono font-bold text-[#14171F]/70">
            Budget ($):
          </label>
          <input
            id="budget-income"
            type="number"
            min="0"
            value={demoState.income}
            onChange={(e) => handleIncomeChange(e.target.value)}
            className="w-28 px-2.5 py-1.5 rounded-lg bg-[#F6F5F0] border-[1.5px] border-[#14171F] font-mono font-bold text-xs"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {['USD', 'PKR'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              className={`px-2.5 py-1 rounded-md font-mono font-bold border-[1.5px] border-[#14171F] cursor-pointer ${
                currency === code ? 'bg-[#14171F] text-white' : 'bg-white text-[#14171F]'
              }`}
            >
              {code}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            title="Reset demo"
            className="p-1.5 rounded-md bg-[#F6F5F0] border-[1.5px] border-[#14171F] hover:bg-[#FDECE8] hover:text-[#E85D3F] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-[#D1FAE5] border-[1.5px] border-[#14171F]">
          <p className="text-[10px] text-[#047857] font-bold">INCOME</p>
          <p className="text-xs sm:text-sm font-black text-[#14171F] truncate">
            {formatMoney(demoState.income)}
          </p>
        </div>
        <div className="p-2.5 rounded-xl bg-[#FDECE8] border-[1.5px] border-[#14171F]">
          <p className="text-[10px] text-[#E85D3F] font-bold">SPENT</p>
          <p className="text-xs sm:text-sm font-black text-[#14171F] truncate">
            {formatMoney(totalSpent)}
          </p>
        </div>
        <div className="p-2.5 rounded-xl bg-[#DBEAFE] border-[1.5px] border-[#14171F]">
          <p className="text-[10px] text-[#1D4ED8] font-bold">BALANCE</p>
          <p
            className={`text-xs sm:text-sm font-black truncate ${
              remaining < 0 ? 'text-[#E85D3F]' : 'text-[#14171F]'
            }`}
          >
            {formatMoney(remaining)}
          </p>
        </div>
      </div>

      {/* Visual Breakdown Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-mono text-[#14171F]/70">
          <span>Budget Usage</span>
          <span className="font-bold">{spentPct}%</span>
        </div>
        <div className="h-3 bg-[#F6F5F0] rounded-full border-[1.5px] border-[#14171F] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              spentPct >= 90 ? 'bg-[#E85D3F]' : 'bg-[#2563EB]'
            }`}
            style={{ width: `${spentPct}%` }}
          />
        </div>
      </div>

      {/* Add Form */}
      <form
        onSubmit={handleAddExpense}
        className="space-y-2 p-3.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F]"
      >
        <p className="text-xs font-bold text-[#14171F]">Add Simulated Expense (USD)</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            placeholder="e.g., Domain Hosting"
            className="w-full sm:w-2/3 px-3 py-2 rounded-lg bg-white border-[1.5px] border-[#14171F] text-xs"
          />
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}
            placeholder="$ Amount"
            className="w-full sm:w-1/3 px-3 py-2 rounded-lg bg-white border-[1.5px] border-[#14171F] text-xs font-mono"
          />
        </div>
        {error && <p className="text-[11px] text-[#E85D3F] font-semibold">{error}</p>}
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs neo-btn inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Expense
        </button>
      </form>

      {/* Expense List */}
      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        {demoState.expenses.length === 0 ? (
          <p className="text-xs font-mono text-[#14171F]/50 text-center py-3">
            No expenses added yet.
          </p>
        ) : (
          demoState.expenses.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-[#14171F]/20 text-xs"
            >
              <span className="font-medium truncate">{item.title}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono font-bold text-[#E85D3F]">
                  -{formatMoney(item.amount)}
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteExpense(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1 rounded text-[#14171F]/50 hover:text-[#E85D3F] hover:bg-[#FDECE8] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="text-[11px] text-[#14171F]/60">
        Changes persist in browser LocalStorage. {currency === 'PKR' ? `(1 USD = ${PKR_RATE} PKR demo rate)` : ''}
      </p>
    </ModalWrapper>
  );
}
