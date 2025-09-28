// Summarize Analysis History Flow
'use server';

/**
 * @fileOverview Summarizes the analysis history for the current session.
 *
 * - summarizeAnalysisHistory - A function that summarizes the analysis history.
 * - SummarizeAnalysisHistoryInput - The input type for the summarizeAnalysisHistory function.
 * - SummarizeAnalysisHistoryOutput - The return type for the summarizeAnalysisHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAnalysisHistoryInputSchema = z.array(z.string()).describe('An array of analysis history entries.');
export type SummarizeAnalysisHistoryInput = z.infer<typeof SummarizeAnalysisHistoryInputSchema>;

const SummarizeAnalysisHistoryOutputSchema = z.string().describe('A summarized analysis of the analysis history.');
export type SummarizeAnalysisHistoryOutput = z.infer<typeof SummarizeAnalysisHistoryOutputSchema>;

export async function summarizeAnalysisHistory(input: SummarizeAnalysisHistoryInput): Promise<SummarizeAnalysisHistoryOutput> {
  return summarizeAnalysisHistoryFlow(input);
}

const summarizeAnalysisHistoryPrompt = ai.definePrompt({
  name: 'summarizeAnalysisHistoryPrompt',
  input: {schema: SummarizeAnalysisHistoryInputSchema},
  output: {schema: SummarizeAnalysisHistoryOutputSchema},
  prompt: `You are an AI assistant that summarizes a list of previous cryptocurrency analysis history entries into a coherent summary for the user to recall recent opportunities.

Analysis History:
{{#each this}}
- {{{this}}}
{{/each}}

Summary:`,
});

const summarizeAnalysisHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeAnalysisHistoryFlow',
    inputSchema: SummarizeAnalysisHistoryInputSchema,
    outputSchema: SummarizeAnalysisHistoryOutputSchema,
  },
  async input => {
    const {output} = await summarizeAnalysisHistoryPrompt(input);
    return output!;
  }
);
