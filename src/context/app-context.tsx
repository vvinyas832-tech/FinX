
'use client';

import * as React from 'react';
import type { Transaction } from '@/lib/types';

interface AppContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  savingsGoal: number;
  setSavingsGoal: (goal: number) => void;
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  expensesByCategory: Record<string, number>;
}

const AppContext = React.createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [savingsGoal, setSavingsGoal] = React.useState<number>(500);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [
      ...prev,
      { ...transaction, id: crypto.randomUUID() },
    ]);
  };

  const { totalIncome, totalExpenses, netSavings, expensesByCategory } =
    React.useMemo(() => {
      const income = transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const expenses = transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      const expensesByCategory = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => {
          acc[t.category] = (acc[t.category] || 0) + t.amount;
          return acc;
        }, {} as Record<string, number>);

      return {
        totalIncome: income,
        totalExpenses: expenses,
        netSavings: income - expenses,
        expensesByCategory,
      };
    }, [transactions]);
  
  const value = {
    transactions,
    addTransaction,
    savingsGoal,
    setSavingsGoal,
    totalIncome,
    totalExpenses,
    netSavings,
    expensesByCategory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
