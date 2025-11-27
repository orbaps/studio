'use server';

/**
 * @fileOverview Summarizes access logs using GenAI to identify potential security issues.
 *
 * - summarizeAccessLogs - A function that takes access logs as input and returns a summarized analysis.
 * - SummarizeAccessLogsInput - The input type for the summarizeAccessLogs function.
 * - SummarizeAccessLogsOutput - The return type for the summarizeAccessLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAccessLogsInputSchema = z.object({
  accessLogs: z
    .string()
    .describe('A string containing the access logs to be summarized.'),
});
export type SummarizeAccessLogsInput = z.infer<typeof SummarizeAccessLogsInputSchema>;

const SummarizeAccessLogsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the access logs, highlighting any unusual patterns or security issues.'
    ),
});
export type SummarizeAccessLogsOutput = z.infer<typeof SummarizeAccessLogsOutputSchema>;

export async function summarizeAccessLogs(
  input: SummarizeAccessLogsInput
): Promise<SummarizeAccessLogsOutput> {
  return summarizeAccessLogsFlow(input);
}

const summarizeAccessLogsPrompt = ai.definePrompt({
  name: 'summarizeAccessLogsPrompt',
  input: {schema: SummarizeAccessLogsInputSchema},
  output: {schema: SummarizeAccessLogsOutputSchema},
  prompt: `You are an AI assistant that specializes in summarizing access logs.

  Analyze the following access logs and provide a concise summary, highlighting any potential security issues such as unusual access times, frequent failed attempts, or unrecognized faces.

  Access Logs:
  {{accessLogs}}
  `,
});

const summarizeAccessLogsFlow = ai.defineFlow(
  {
    name: 'summarizeAccessLogsFlow',
    inputSchema: SummarizeAccessLogsInputSchema,
    outputSchema: SummarizeAccessLogsOutputSchema,
  },
  async input => {
    const {output} = await summarizeAccessLogsPrompt(input);
    return output!;
  }
);
