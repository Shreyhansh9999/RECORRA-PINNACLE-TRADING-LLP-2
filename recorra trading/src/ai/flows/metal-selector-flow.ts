'use server';
/**
 * @fileOverview An AI-driven tool for SREE RECORRA PINNACLE TRADING LLP to suggest optimal metal types.
 *
 * - suggestMetals - A function that handles the metal selection process based on industrial requirements.
 * - IndustrialRequirementsInput - The input type for the suggestMetals function.
 * - SuggestedMetalsOutput - The return type for the suggestMetals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IndustrialRequirementsInputSchema = z.object({
  requirements: z
    .string()
    .describe(
      'Natural language description of industrial requirements, desired properties, and applications.'
    ),
});
export type IndustrialRequirementsInput = z.infer<
  typeof IndustrialRequirementsInputSchema
>;

const SuggestedMetalsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      name: z.string().describe('The name of the suggested metal type.'),
      properties:
        z.string().describe('Key properties and characteristics of the metal.'),
      applications:
        z.string().describe('Common and ideal applications of the metal.'),
      reason: z
        .string()
        .describe(
          'Why this metal is suitable for the given industrial requirements.'
        ),
    })
  ),
});
export type SuggestedMetalsOutput = z.infer<
  typeof SuggestedMetalsOutputSchema
>;

export async function suggestMetals(
  input: IndustrialRequirementsInput
): Promise<SuggestedMetalsOutput> {
  return metalSelectorFlow(input);
}

const metalCatalog = `
SREE RECORRA PINNACLE TRADING LLP specializes in the following metal types. Here's a brief overview:

1.  **Steel**:
    *   **Properties**: High tensile strength, ductility, malleability, cost-effective, good weldability, magnetic. Can be alloyed for specific properties (e.g., stainless steel for corrosion resistance, carbon steel for hardness).
    *   **Applications**: Construction (beams, rebar), automotive, machinery, tools, pipes, appliances, infrastructure. Extremely versatile.

2.  **Aluminum**:
    *   **Properties**: Lightweight, excellent corrosion resistance, high strength-to-weight ratio, good electrical and thermal conductivity, non-magnetic, recyclable. Softer than steel.
    *   **Applications**: Aerospace, automotive (lighter components), packaging (cans, foils), construction (window frames, roofing), electrical conductors, consumer goods.

3.  **Copper**:
    *   **Properties**: Excellent electrical and thermal conductivity, highly ductile and malleable, corrosion resistant, antimicrobial properties, distinctive reddish-brown color.
    *   **Applications**: Electrical wiring, plumbing, roofing, heat exchangers, industrial machinery, telecommunications, coinage, decorative items.

4.  **Scrap Metals (Ferrous & Non-Ferrous)**:
    *   **Properties**: Recycled materials from various sources, environmentally friendly, cost-effective raw material. Properties vary widely based on the specific type of scrap (steel scrap, aluminum scrap, copper scrap, etc.).
    *   **Applications**: Used as raw material for foundries and smelters to produce new metals, reducing demand for virgin resources and energy consumption.

5.  **Other Industrial Metals**: (This category covers specialized metals like Zinc, Lead, Nickel, Tin, etc., available upon request for specific industrial needs)
    *   **Properties**: Varies greatly depending on the specific metal. May offer specialized properties like extreme corrosion resistance, high-temperature performance, specific density, etc.
    *   **Applications**: Galvanizing (zinc), batteries (lead), alloying agents (nickel), coatings (tin), specialized industrial processes, and other niche industrial requirements.
`;

const metalSelectorPrompt = ai.definePrompt({
  name: 'metalSelectorPrompt',
  input: {schema: IndustrialRequirementsInputSchema},
  output: {schema: SuggestedMetalsOutputSchema},
  prompt: `You are an expert metal selection assistant for SREE RECORRA PINNACLE TRADING LLP. Your goal is to help potential clients find the optimal metal types for their industrial requirements.

Here is our catalog of available metal types and their general characteristics:
${metalCatalog}

Based on the client's industrial requirements provided below, suggest 1-3 optimal metal types from the catalog. For each suggestion, provide its name, key properties, ideal applications, and a brief reason why it's suitable for the given requirements. If no specific metal from the catalog is a perfect fit, suggest the closest options or 'Other Industrial Metals' and explain why.

Client's Industrial Requirements: {{{requirements}}}`,
});

const metalSelectorFlow = ai.defineFlow(
  {
    name: 'metalSelectorFlow',
    inputSchema: IndustrialRequirementsInputSchema,
    outputSchema: SuggestedMetalsOutputSchema,
  },
  async input => {
    const {output} = await metalSelectorPrompt(input);
    return output!;
  }
);
