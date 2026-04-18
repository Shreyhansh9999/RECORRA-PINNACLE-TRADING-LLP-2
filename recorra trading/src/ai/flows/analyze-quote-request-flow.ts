'use server';
/**
 * @fileOverview An AI agent for analyzing incoming quote requests.
 *
 * - analyzeQuoteRequest - A function that handles the analysis of quote requests.
 * - AnalyzeQuoteRequestInput - The input type for the analyzeQuoteRequest function.
 * - AnalyzeQuoteRequestOutput - The return type for the analyzeQuoteRequest function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeQuoteRequestInputSchema = z.object({
  name: z.string().describe('Name of the person requesting the quote.'),
  phone: z.string().describe('Phone number of the person requesting the quote.'),
  email: z.string().email().describe('Email address of the person requesting the quote.'),
  material: z.string().describe('The type of material requested (e.g., Steel, Aluminum, Copper, Scrap).'),
  quantity: z.string().describe('The quantity of the material requested (e.g., "100 tons", "5000 kg").'),
  location: z.string().describe('The delivery location for the material.'),
  message: z.string().describe('Any additional message or details provided by the requester. This field is critical for identifying urgency.'),
});
export type AnalyzeQuoteRequestInput = z.infer<typeof AnalyzeQuoteRequestInputSchema>;

const AnalyzeQuoteRequestOutputSchema = z.object({
  extractedMaterial: z.string().describe('The type of material extracted from the request. If not explicitly mentioned in the message, use the provided material field.'),
  extractedQuantity: z.string().describe('The quantity of the material extracted from the request. If not explicitly mentioned in the message, use the provided quantity field.'),
  extractedLocation: z.string().describe('The delivery location extracted from the request. If not explicitly mentioned in the message, use the provided location field.'),
  isUrgent: z.boolean().describe('True if the request indicates urgency (e.g., keywords like "urgent", "asap", "immediate", specific tight deadlines, or unusually large quantities needed quickly), otherwise false.'),
  summary: z.string().describe('A brief, concise summary of the quote request, highlighting key requirements and any specific notes from the message.'),
});
export type AnalyzeQuoteRequestOutput = z.infer<typeof AnalyzeQuoteRequestOutputSchema>;

export async function analyzeQuoteRequest(input: AnalyzeQuoteRequestInput): Promise<AnalyzeQuoteRequestOutput> {
  return analyzeQuoteRequestFlow(input);
}

const analyzeQuoteRequestPrompt = ai.definePrompt({
  name: 'analyzeQuoteRequestPrompt',
  input: { schema: AnalyzeQuoteRequestInputSchema },
  output: { schema: AnalyzeQuoteRequestOutputSchema },
  prompt: `You are an AI assistant specialized in analyzing industrial metal quote requests. Your task is to accurately extract key details and determine if the request is urgent, then provide a concise summary.

Analyze the following quote request details:

Requester Name: {{{name}}}
Phone: {{{phone}}}
Email: {{{email}}}
Material Requested: {{{material}}}
Quantity Requested: {{{quantity}}}
Delivery Location: {{{location}}}
Additional Message: {{{message}}}

Carefully read all provided fields, especially the 'Additional Message', to extract precise information for 'extractedMaterial', 'extractedQuantity', and 'extractedLocation'. If these details are not clearly specified within the 'message', default to the values provided in the 'material', 'quantity', and 'location' fields respectively.

Then, based on the entire request, determine if there are any indicators of urgency. Keywords such as "urgent", "asap", "immediate", "deadline", or unusually large quantities with tight delivery expectations are strong indicators of urgency. Set 'isUrgent' to true if any urgency is detected, otherwise false.

Finally, provide a 'summary' that briefly describes the request, including the main material, quantity, location, and any critical notes or specific requirements mentioned in the message.

Your output MUST be a valid JSON object matching the provided schema.`,
});

const analyzeQuoteRequestFlow = ai.defineFlow(
  {
    name: 'analyzeQuoteRequestFlow',
    inputSchema: AnalyzeQuoteRequestInputSchema,
    outputSchema: AnalyzeQuoteRequestOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeQuoteRequestPrompt(input);
    return output!;
  }
);
