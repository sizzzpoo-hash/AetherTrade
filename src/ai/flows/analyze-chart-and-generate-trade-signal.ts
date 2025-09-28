'use server';
/**
 * @fileOverview Analyzes a cryptocurrency chart and generates trade signals.
 *
 * - analyzeChartAndGenerateTradeSignal - A function that analyzes the chart and provides trade signals.
 * - AnalyzeChartAndGenerateTradeSignalInput - The input type for the analyzeChartAndGenerateTradeSignal function.
 * - AnalyzeChartAndGenerateTradeSignalOutput - The return type for the analyzeChartAndGenerateTradeSignal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeChartAndGenerateTradeSignalInputSchema = z.object({
  chartDataUri: z
    .string()
    .describe(
      "A snapshot of the cryptocurrency chart as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  coinType: z.string().describe('The type of cryptocurrency coin to analyze.'),
});
export type AnalyzeChartAndGenerateTradeSignalInput = z.infer<typeof AnalyzeChartAndGenerateTradeSignalInputSchema>;

const AnalyzeChartAndGenerateTradeSignalOutputSchema = z.object({
  analysisSummary: z.string().describe('A summary of the chart analysis.'),
  tradeSignal: z.object({
    entryPriceRange: z.string().describe('The recommended entry price range.'),
    takeProfitLevels: z.array(z.string()).describe('The recommended take profit levels.'),
    stopLoss: z.string().describe('The recommended stop loss level.'),
  }).describe('Trade signal details based on the analysis.'),
});
export type AnalyzeChartAndGenerateTradeSignalOutput = z.infer<typeof AnalyzeChartAndGenerateTradeSignalOutputSchema>;

export async function analyzeChartAndGenerateTradeSignal(input: AnalyzeChartAndGenerateTradeSignalInput): Promise<AnalyzeChartAndGenerateTradeSignalOutput> {
  return analyzeChartAndGenerateTradeSignalFlow(input);
}

const analyzeChartAndGenerateTradeSignalPrompt = ai.definePrompt({
  name: 'analyzeChartAndGenerateTradeSignalPrompt',
  input: {schema: AnalyzeChartAndGenerateTradeSignalInputSchema},
  output: {schema: AnalyzeChartAndGenerateTradeSignalOutputSchema},
  prompt: `You are an expert cryptocurrency trader specializing in candlestick chart pattern analysis. You are not creative and stick to the information.

Analyze the provided candlestick chart image for {{coinType}} and provide a summary of your analysis.

Based on your analysis, provide a potential trade signal with the following details:
- Entry Price Range: The price range to consider entering a trade.
- Take Profit Levels: Specific price levels to take profits.
- Stop Loss: The price level to set a stop loss.

Chart Image: {{media url=chartDataUri}}

Ensure the analysis and trade signal are accurate and based on the chart data. Provide the analysis and trade signal in the following JSON format:
\n{
  "analysisSummary": "summary",
  "tradeSignal": {
    "entryPriceRange": "price range",
    "takeProfitLevels": ["price", "price"],
    "stopLoss": "price"
  }
}
`,
});

const analyzeChartAndGenerateTradeSignalFlow = ai.defineFlow(
  {
    name: 'analyzeChartAndGenerateTradeSignalFlow',
    inputSchema: AnalyzeChartAndGenerateTradeSignalInputSchema,
    outputSchema: AnalyzeChartAndGenerateTradeSignalOutputSchema,
  },
  async input => {
    const {output} = await analyzeChartAndGenerateTradeSignalPrompt(input);
    return output!;
  }
);
