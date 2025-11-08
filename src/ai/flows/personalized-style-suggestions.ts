'use server';

/**
 * @fileOverview AI flow for generating personalized clothing style suggestions based on user preferences and Vastra's collections.
 *
 * This file defines:
 * - `generateStyleSuggestions`: An async function that takes user preferences as input and returns personalized clothing style suggestions.
 * - `StyleSuggestionsInput`: The input type for the `generateStyleSuggestions` function, representing user preferences.
 * - `StyleSuggestionsOutput`: The output type for the `generateStyleSuggestions` function, representing the AI-generated style suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StyleSuggestionsInputSchema = z.object({
  stylePreferences: z
    .string()
    .describe(
      'A description of the user style preferences, including preferred colors, styles, and any specific items they are looking for.'
    ),
  occasion: z
    .string()
    .describe(
      'The occasion the user is dressing for (e.g., casual, business, formal).'     
    ),
  budget: z
    .string()
    .describe(
      'The user specified budget for the outfit.'
    ),
});

export type StyleSuggestionsInput = z.infer<typeof StyleSuggestionsInputSchema>;

const StyleSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      item: z.string().describe('A suggested clothing item.'),
      description: z
        .string()
        .describe('A description of why this item is suitable.'),
    })
  ).describe('A list of clothing suggestions based on the user preferences.'),
  reasoning: z.string().describe('The AI reasoning for the suggested items.'),
});

export type StyleSuggestionsOutput = z.infer<typeof StyleSuggestionsOutputSchema>;

export async function generateStyleSuggestions(
  input: StyleSuggestionsInput
): Promise<StyleSuggestionsOutput> {
  return styleSuggestionsFlow(input);
}

const styleSuggestionsPrompt = ai.definePrompt({
  name: 'styleSuggestionsPrompt',
  input: {schema: StyleSuggestionsInputSchema},
  output: {schema: StyleSuggestionsOutputSchema},
  prompt: `You are a personal stylist for Vastra, a sustainable clothing brand. Vastra's tagline is \"Wear with Pride\".

  Based on the user's style preferences and the occasion, suggest clothing items from Vastra's sustainable collections.

  Style Preferences: {{{stylePreferences}}}
  Occasion: {{{occasion}}}
  Budget: {{{budget}}}

  Provide a list of suggested clothing items with a description of why each item is suitable. Also include your reasoning for the suggestions.
  Focus on clothing from Vastra's brand.
  Ensure that the suggestions align with Vastra's mission of sustainability.
`,
});

const styleSuggestionsFlow = ai.defineFlow(
  {
    name: 'styleSuggestionsFlow',
    inputSchema: StyleSuggestionsInputSchema,
    outputSchema: StyleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await styleSuggestionsPrompt(input);
    return output!;
  }
);
