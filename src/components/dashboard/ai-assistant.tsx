
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sparkles } from "lucide-react";
import { AIAction } from "./ai-action";
import {
  analyzeSpendingHabits,
  type AnalyzeSpendingHabitsOutput,
} from "@/ai/flows/analyze-spending-habits";
import {
  getPersonalizedSavingsAdvice,
  type SavingsAdviceOutput,
} from "@/ai/flows/get-personalized-savings-advice";
import {
  summarizeFinancialData,
  type SummarizeFinancialDataOutput,
} from "@/ai/flows/summarize-financial-data";
import {
  suggestBudgetImprovements,
  type SuggestBudgetImprovementsOutput,
} from "@/ai/flows/suggest-budget-improvements";
import { Input } from "../ui/input";
import React from "react";
import { Label } from "../ui/label";
import { Transaction } from "@/lib/types";

interface AIAssistantProps {
  data: {
    income: number;
    expenses: number;
    savings: number;
    savingsGoal: number;
    expensesByCategory: Record<string, number>;
    allTransactions: Transaction[];
  };
}

export function AIAssistant({ data }: AIAssistantProps) {
  const [financialGoal, setFinancialGoal] = React.useState("Save for a vacation");
  const noData = data.income === 0 && data.expenses === 0;
  const allTransactions = data.allTransactions || [];

  return (
    <div>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>Summarize Financials</AccordionTrigger>
            <AccordionContent>
              <AIAction
                title="Financial Summary"
                description="Get a quick summary of your current financial state."
                action={summarizeFinancialData}
                inputData={{
                  income: data.income,
                  expenses: data.expenses,
                  savings: data.savings,
                }}
                renderResult={(result: SummarizeFinancialDataOutput) => <p>{result.summary}</p>}
                disabled={noData}
              />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Analyze Spending</AccordionTrigger>
            <AccordionContent>
              <AIAction
                title="Spending Analysis"
                description="Understand your spending habits and get tips to reduce expenses."
                action={analyzeSpendingHabits}
                inputData={{
                  income: data.income,
                  expenses: allTransactions
                    .filter((t) => t.type === "expense")
                    .map((t) => ({ category: t.category, amount: t.amount })),
                  savingsGoals: data.savingsGoal,
                }}
                renderResult={(result: AnalyzeSpendingHabitsOutput) => (
                  <>
                    <p>{result.summary}</p>
                    <ul className="mt-2 list-disc pl-5">
                      {result.recommendations.map((rec, i) => (
                        <li key={i}>{rec}</li>
                      ))}
                    </ul>
                  </>
                )}
                disabled={noData}
              />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Improve Budget</AccordionTrigger>
            <AccordionContent>
              <AIAction
                title="Budget Improvement"
                description="Receive suggestions to optimize your budget based on your goals."
                action={suggestBudgetImprovements}
                inputData={{
                  income: data.income,
                  expenses: data.expensesByCategory,
                  savingsGoals: data.savingsGoal,
                  financialGoals: financialGoal,
                }}
                renderResult={(result: SuggestBudgetImprovementsOutput) => (
                  <>
                    <p>{result.summary}</p>
                    <ul className="mt-2 list-disc pl-5">
                      {result.suggestions.map((sug, i) => (
                        <li key={i}>{sug}</li>
                      ))}
                    </ul>
                  </>
                )}
                disabled={noData}
              >
                <div className="space-y-2">
                    <Label htmlFor="financial-goal">Main Financial Goal</Label>
                    <Input id="financial-goal" value={financialGoal} onChange={(e) => setFinancialGoal(e.target.value)} />
                </div>
              </AIAction>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>Get Savings Advice</AccordionTrigger>
            <AccordionContent>
              <AIAction
                title="Personalized Savings Advice"
                description="Discover new strategies to save more effectively."
                action={getPersonalizedSavingsAdvice}
                inputData={{
                  income: data.income,
                  expenses: data.expenses,
                  savingsGoals: `My goal is to save ₹${data.savingsGoal} per month.`,
                }}
                renderResult={(result: SavingsAdviceOutput) => <p>{result.advice}</p>}
                disabled={noData}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
    </div>
  );
}
