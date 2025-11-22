'use server';

/**
 * @fileOverview Analyzes user spending habits and provides recommendations for expense reduction.
 *
 * - analyzeSpendingHabits - A function that initiates the spending analysis process.
 * - AnalyzeSpendingHabitsInput - The input type for the analyzeSpendingHabits function, including income, expenses, and savings goals.
 * - AnalyzeSpendingHabitsOutput - The return type for the analyzeSpendingHabits function, providing insights and recommendations.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSpendingHabitsInputSchema = z.object({
  income: z.number().describe('Total monthly income.'),
  expenses: z.array(
    z.object({
      category: z.string().describe('Category of the expense.'),
      amount: z.number().describe('Amount spent on the expense.'),
    })
  ).describe('List of monthly expenses with categories and amounts.'),
  savingsGoals: z.number().describe('Desired monthly savings amount.'),
});
export type AnalyzeSpendingHabitsInput = z.infer<typeof AnalyzeSpendingHabitsInputSchema>;

const AnalyzeSpendingHabitsOutputSchema = z.object({
  summary: z.string().describe('A summary of the spending analysis.'),
  recommendations: z.array(z.string()).describe('Specific recommendations for reducing expenses.'),
});
export type AnalyzeSpendingHabitsOutput = z.infer<typeof AnalyzeSpendingHabitsOutputSchema>;

export async function analyzeSpendingHabits(input: AnalyzeSpendingHabitsInput): Promise<AnalyzeSpendingHabitsOutput> {
  return analyzeSpendingHabitsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSpendingHabitsPrompt',
  input: {schema: AnalyzeSpendingHabitsInputSchema},
  output: {schema: AnalyzeSpendingHabitsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's spending habits and provide a summary and recommendations on how to reduce expenses.

  Income: {{{income}}}
  Expenses:
  {{#each expenses}}
  - Category: {{category}}, Amount: {{amount}}
  {{/each}}
  Savings Goals: {{{savingsGoals}}}
  
  Provide a concise summary of their financial situation and specific, actionable recommendations for reducing expenses to meet their savings goals. Be direct and helpful.
  `,
});

const analyzeSpendingHabitsFlow = ai.defineFlow(
  {
    name: 'analyzeSpendingHabitsFlow',
    inputSchema: AnalyzeSpendingHabitsInputSchema,
    outputSchema: AnalyzeSpendingHabitsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
