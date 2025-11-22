'use server';

/**
 * @fileOverview Provides personalized financial advice to improve a user's budget.
 *
 * - suggestBudgetImprovements - A function that suggests budget improvements based on financial data and goals.
 * - SuggestBudgetImprovementsInput - The input type for the suggestBudgetImprovements function.
 * - SuggestBudgetImprovementsOutput - The return type for the suggestBudgetImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBudgetImprovementsInputSchema = z.object({
  income: z.number().describe('Total monthly income.'),
  expenses: z.record(z.string(), z.number()).describe('A map of expense categories to monthly amounts.'),
  savingsGoals: z.number().describe('The desired monthly savings amount.'),
  financialGoals: z.string().describe('The user specified financial goals, such as buying a house or paying off debt.'),
});
export type SuggestBudgetImprovementsInput = z.infer<typeof SuggestBudgetImprovementsInputSchema>;

const SuggestBudgetImprovementsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of suggestions for improving the budget.'),
  summary: z.string().describe('A summary of the budget improvements.'),
});
export type SuggestBudgetImprovementsOutput = z.infer<typeof SuggestBudgetImprovementsOutputSchema>;

export async function suggestBudgetImprovements(input: SuggestBudgetImprovementsInput): Promise<SuggestBudgetImprovementsOutput> {
  return suggestBudgetImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBudgetImprovementsPrompt',
  input: {schema: SuggestBudgetImprovementsInputSchema},
  output: {schema: SuggestBudgetImprovementsOutputSchema},
  prompt: `You are a financial advisor. Based on the user's income, expenses, savings goals, and financial goals, provide suggestions for improving their budget.

  Income: {{income}}
  Expenses: {{#each expenses}}{{@key}}: {{this}}
  {{/each}}
  Savings Goals: {{savingsGoals}}
  Financial Goals: {{financialGoals}}

  Provide a summary and suggestions for improving the budget, such as reducing expenses or increasing income.
  Format suggestions as a numbered list.
  `,
});

const suggestBudgetImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestBudgetImprovementsFlow',
    inputSchema: SuggestBudgetImprovementsInputSchema,
    outputSchema: SuggestBudgetImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
