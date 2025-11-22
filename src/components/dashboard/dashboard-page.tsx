
"use client";

import * as React from "react";
import { FinancialSummary } from "@/components/dashboard/financial-summary";
import { TransactionsManager } from "@/components/dashboard/transactions-manager";
import { SavingsManager } from "@/components/dashboard/savings-manager";
import { AIAssistantFab } from "@/components/dashboard/ai-assistant-fab";
import { useAppContext } from "@/context/app-context";

export default function DashboardPage() {
  const {
    transactions,
    addTransaction,
    savingsGoal,
    setSavingsGoal,
    totalIncome,
    totalExpenses,
    netSavings,
    expensesByCategory,
  } = useAppContext();


  const aiData = {
    income: totalIncome,
    expenses: totalExpenses,
    savings: netSavings,
    savingsGoal: savingsGoal,
    expensesByCategory,
    allTransactions: transactions,
  };

  return (
    <div className="mx-auto grid max-w-7xl auto-rows-max items-start gap-8 lg:grid-cols-3">
      <div className="grid gap-8 lg:col-span-2">
        <FinancialSummary
          income={totalIncome}
          expenses={totalExpenses}
          savings={netSavings}
        />
        <TransactionsManager
          transactions={transactions}
          addTransaction={addTransaction}
        />
      </div>
      <div className="grid gap-8 lg:col-span-1">
        <SavingsManager
          savingsGoal={savingsGoal}
          onGoalChange={setSavingsGoal}
          currentSavings={netSavings}
        />
      </div>
      <AIAssistantFab data={aiData} />
    </div>
  );
}
