// src/ai/flows/property-recommendations.ts
'use server';
/**
 * @fileOverview A property recommendation AI agent.
 *
 * - propertyRecommendations - A function that handles the property recommendations process.
 * - PropertyRecommendationsInput - The input type for the propertyRecommendations function.
 * - PropertyRecommendationsOutput - The return type for the propertyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PropertyRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('The preferences of the user for property investment.'),
  historicalData: z.string().describe('The historical investment data of the user.'),
});
export type PropertyRecommendationsInput = z.infer<typeof PropertyRecommendationsInputSchema>;

const PropertyRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('The list of recommended properties based on the user preferences and historical data.'),
});
export type PropertyRecommendationsOutput = z.infer<typeof PropertyRecommendationsOutputSchema>;

export async function propertyRecommendations(input: PropertyRecommendationsInput): Promise<PropertyRecommendationsOutput> {
  return propertyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'propertyRecommendationsPrompt',
  input: {schema: PropertyRecommendationsInputSchema},
  output: {schema: PropertyRecommendationsOutputSchema},
  prompt: `You are an expert real estate investment advisor.

You will use the user preferences and historical data to provide personalized property investment recommendations.

User Preferences: {{{userPreferences}}}
Historical Data: {{{historicalData}}}

Recommendations:`, // Use Handlebars to insert the data into the prompt
});

const propertyRecommendationsFlow = ai.defineFlow(
  {
    name: 'propertyRecommendationsFlow',
    inputSchema: PropertyRecommendationsInputSchema,
    outputSchema: PropertyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
