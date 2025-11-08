'use server';

/**
 * @fileOverview An AI flow to allow users to virtually try on clothes using their phone camera.
 *
 * - virtualTryOn - A function that handles the virtual try-on process.
 * - VirtualTryOnInput - The input type for the virtualTryOn function.
 * - VirtualTryOnOutput - The return type for the virtualTryOn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VirtualTryOnInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  clothingItemDataUri: z
    .string()
    .describe(
      'A photo of the clothing item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  description: z.string().describe('The description of the clothing item.'),
});
export type VirtualTryOnInput = z.infer<typeof VirtualTryOnInputSchema>;

const VirtualTryOnOutputSchema = z.object({
  fitAssessment: z.string().describe('An assessment of the fit of the clothing item on the user.'),
  alternateSuggestions: z.string().describe('Suggestions for alternate clothing items if the fit is not suitable.'),
  generatedImage: z.string().describe('An image of the user virtually trying on the clothes, as a data URI.'),
});
export type VirtualTryOnOutput = z.infer<typeof VirtualTryOnOutputSchema>;

export async function virtualTryOn(input: VirtualTryOnInput): Promise<VirtualTryOnOutput> {
  return virtualTryOnFlow(input);
}

const prompt = ai.definePrompt({
  name: 'virtualTryOnPrompt',
  input: {schema: VirtualTryOnInputSchema},
  output: {schema: VirtualTryOnOutputSchema},
  prompt: `You are an AI fashion stylist that helps users virtually try on clothes.

You will use the user's photo and the clothing item's photo to assess the fit and look of the clothing item on the user.

Provide a fit assessment and suggest alternate clothing items if the fit is not suitable.

Description of the clothing item: {{{description}}}

User Photo: {{media url=photoDataUri}}

Clothing Item Photo: {{media url=clothingItemDataUri}}

Fit Assessment:

Alternate Suggestions:

Generated Image: {{media url=generatedImage}}`,
});

const virtualTryOnFlow = ai.defineFlow(
  {
    name: 'virtualTryOnFlow',
    inputSchema: VirtualTryOnInputSchema,
    outputSchema: VirtualTryOnOutputSchema,
  },
  async input => {
    // Generate an image of the user virtually trying on the clothes.
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: `Generate an image of this user wearing the following clothing item: ${input.description}. The clothing item is shown here: ${input.clothingItemDataUri}`},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // Must provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    // Call the prompt to assess the fit and provide alternate suggestions.
    const {output} = await prompt({
      ...input,
      generatedImage: media?.url ?? '',
    });

    return {
      ...output,
      generatedImage: media?.url ?? '',
    };
  }
);
