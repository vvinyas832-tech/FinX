'use server';

/**
 * @fileOverview Provides personalized savings advice based on user's financial data.
 *
 * - getPersonalizedSavingsAdvice - A function that returns personalized savings advice.
 * - SavingsAdviceInput - The input type for the getPersonalizedSavingsAdvice function.
 * - SavingsAdviceOutput - The return type for the getPersonalizedSavingsAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SavingsAdviceInputSchema = z.object({
  income: z.number().describe('The user monthly income.'),
  expenses: z.number().describe('The user monthly expenses.'),
  savingsGoals: z.string().describe('The user savings goals.'),
});
export type SavingsAdviceInput = z.infer<typeof SavingsAdviceInputSchema>;

const SavingsAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized financial advice.'),
});
export type SavingsAdviceOutput = z.infer<typeof SavingsAdviceOutputSchema>;

export async function getPersonalizedSavingsAdvice(input: SavingsAdviceInput): Promise<SavingsAdviceOutput> {
  return getPersonalizedSavingsAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getPersonalizedSavingsAdvicePrompt',
  input: {schema: SavingsAdviceInputSchema},
  output: {schema: SavingsAdviceOutputSchema},
  prompt: `You are a personal finance advisor. Based on the user's income, expenses, and savings goals, provide personalized advice on how to save more effectively.

Income: {{income}}
Expenses: {{expenses}}
Savings Goals: {{savingsGoals}}

Provide specific and actionable recommendations.
`,
});

const getPersonalizedSavingsAdviceFlow = ai.defineFlow(
  {
    name: 'getPersonalizedSavingsAdviceFlow',
    inputSchema: SavingsAdviceInputSchema,
    outputSchema: SavingsAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
