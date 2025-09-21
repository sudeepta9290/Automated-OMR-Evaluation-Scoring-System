'use server';

/**
 * @fileOverview This file defines a Genkit flow to enhance the clarity of bubble detection on scanned OMR sheets using generative AI.
 *
 * - enhanceBubbleDetection - A function that takes an OMR sheet image and enhances bubble clarity.
 * - EnhanceBubbleDetectionInput - The input type for the enhanceBubbleDetection function.
 * - EnhanceBubbleDetectionOutput - The return type for the enhanceBubbleDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceBubbleDetectionInputSchema = z.object({
  omrSheetDataUri: z
    .string()
    .describe(
      "A scanned OMR sheet image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type EnhanceBubbleDetectionInput = z.infer<typeof EnhanceBubbleDetectionInputSchema>;

const EnhanceBubbleDetectionOutputSchema = z.object({
  enhancedOmrSheetDataUri: z
    .string()
    .describe("The enhanced OMR sheet image as a data URI with improved bubble clarity."),
});
export type EnhanceBubbleDetectionOutput = z.infer<typeof EnhanceBubbleDetectionOutputSchema>;

export async function enhanceBubbleDetection(
  input: EnhanceBubbleDetectionInput
): Promise<EnhanceBubbleDetectionOutput> {
  return enhanceBubbleDetectionFlow(input);
}

const enhanceBubbleDetectionPrompt = ai.definePrompt({
  name: 'enhanceBubbleDetectionPrompt',
  input: {schema: EnhanceBubbleDetectionInputSchema},
  output: {schema: EnhanceBubbleDetectionOutputSchema},
  prompt: [
    {
      media: {url: '{{omrSheetDataUri}}'},
    },
    {
      text: 'Enhance the clarity of the bubbles in this OMR sheet image, especially focusing on areas where the image quality is poor, make sure to make the bubbles more defined and clear.',
    },
  ],
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const enhanceBubbleDetectionFlow = ai.defineFlow(
  {
    name: 'enhanceBubbleDetectionFlow',
    inputSchema: EnhanceBubbleDetectionInputSchema,
    outputSchema: EnhanceBubbleDetectionOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.omrSheetDataUri}},
        {
          text: 'Enhance the clarity of the bubbles in this OMR sheet image, especially focusing on areas where the image quality is poor. Make the bubbles more defined and clear.',
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media) {
      throw new Error('No enhanced image was returned.');
    }

    return {enhancedOmrSheetDataUri: media.url!};
  }
);
