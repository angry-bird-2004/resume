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
  const spentPct =
    demoState.income > 0 ? Math.min(100, Math.round((totalSpent / demoState.income) * 100)) : 0;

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
    <ModalWrapper onClose={onClose} maxWidth="max-w-lg">
      <div className="space-y-1 pr-10">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border"
          style={{
            background: 'var(--bg-pill)',
            borderColor: 'var(--border-accent)',
            color: 'var(--accent-soft)',
          }}
        >
          LIVE REACT DEMO · LOCALSTORAGE
        </span>
        <h3 className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
          Smart Budget Tracker
        </h3>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <label htmlFor="budget-income" className="font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
            Budget ($):
          </label>
          <input
            id="budget-income"
            type="number"
            min="0"
            value={demoState.income}
            onChange={(e) => handleIncomeChange(e.target.value)}
            className="surface-input w-28 px-2.5 py-1.5 rounded-xl font-mono font-bold text-xs"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {['USD', 'PKR'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              className={`px-3 py-1.5 rounded-lg font-mono font-bold cursor-pointer transition-all ${
                currency === code ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {code}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            title="Reset demo"
            className="btn-secondary p-1.5 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 text-center font-mono">
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/25">
          <p className="text-[10px] text-emerald-400 font-semibold">INCOME</p>
          <p className="text-xs sm:text-sm font-extrabold truncate mt-0.5">{formatMoney(demoState.income)}</p>
        </div>
        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-400/25">
          <p className="text-[10px] text-rose-400 font-semibold">SPENT</p>
          <p className="text-xs sm:text-sm font-extrabold truncate mt-0.5">{formatMoney(totalSpent)}</p>
        </div>
        <div className="p-3 rounded-2xl bg-violet-500/10 border border-violet-400/25">
          <p className="text-[10px] text-violet-400 font-semibold">BALANCE</p>
          <p className={`text-xs sm:text-sm font-extrabold truncate mt-0.5 ${remaining < 0 ? 'text-rose-400' : ''}`}>
            {formatMoney(remaining)}
          </p>
        </div>
      </div>

      {/* Breakdown Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
          <span>Budget Usage</span>
          <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{spentPct}%</span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden border" style={{ background: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}>
          <div
            className={`h-full rounded-full transition-all duration-300 bg-gradient-to-r ${
              spentPct >= 90 ? 'from-rose-500 to-orange-400' : 'from-violet-500 via-indigo-500 to-sky-400'
            }`}
            style={{ width: `${spentPct}%` }}
          />
        </div>
      </div>

      {/* Add Form */}
      <form
        onSubmit={handleAddExpense}
        className="space-y-2.5 p-4 rounded-2xl border"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
          Add Simulated Expense (USD)
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            placeholder="e.g., Domain Hosting"
            className="surface-input w-full sm:w-2/3 px-3 py-2.5 rounded-xl text-xs"
          />
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}
            placeholder="$ Amount"
            className="surface-input w-full sm:w-1/3 px-3 py-2.5 rounded-xl text-xs font-mono"
          />
        </div>
        {error && <p className="text-[11px] text-rose-400 font-semibold">{error}</p>}
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl btn-primary font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Expense
        </button>
      </form>

      {/* Expense List */}
      <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
        {demoState.expenses.length === 0 ? (
          <p className="text-xs font-mono text-center py-4" style={{ color: 'var(--text-muted)' }}>
            No expenses added yet.
          </p>
        ) : (
          demoState.expenses.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <span className="font-medium truncate">{item.title}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono font-bold text-rose-400">-{formatMoney(item.amount)}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteExpense(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1 rounded-lg opacity-60 hover:opacity-100 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
        Changes persist in browser LocalStorage. {currency === 'PKR' ? `(1 USD = ${PKR_RATE} PKR demo rate)` : ''}
      </p>
    </ModalWrapper>
  );
}
