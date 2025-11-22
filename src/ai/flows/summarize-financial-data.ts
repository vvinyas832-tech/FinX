'use server';

/**
 * @fileOverview Summarizes the user's financial data to provide a quick overview.
 *
 * - summarizeFinancialData - A function that summarizes the financial data.
 * - SummarizeFinancialDataInput - The input type for the summarizeFinancialData function.
 * - SummarizeFinancialDataOutput - The return type for the summarizeFinancialData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFinancialDataInputSchema = z.object({
  income: z.number().describe('Total income.'),
  expenses: z.number().describe('Total expenses.'),
  savings: z.number().describe('Total savings.'),
});
export type SummarizeFinancialDataInput = z.infer<
  typeof SummarizeFinancialDataInputSchema
>;

const SummarizeFinancialDataOutputSchema = z.object({
  summary: z.string().describe('A summary of the financial data.'),
});
export type SummarizeFinancialDataOutput = z.infer<
  typeof SummarizeFinancialDataOutputSchema
>;

export async function summarizeFinancialData(
  input: SummarizeFinancialDataInput
): Promise<SummarizeFinancialDataOutput> {
  return summarizeFinancialDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeFinancialDataPrompt',
  input: {schema: SummarizeFinancialDataInputSchema},
  output: {schema: SummarizeFinancialDataOutputSchema},
  prompt: `You are a financial advisor. Summarize the following financial data:

Income: {{income}}
Expenses: {{expenses}}
Savings: {{savings}}
`,
});

const summarizeFinancialDataFlow = ai.defineFlow(
  {
    name: 'summarizeFinancialDataFlow',
    inputSchema: SummarizeFinancialDataInputSchema,
    outputSchema: SummarizeFinancialDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
