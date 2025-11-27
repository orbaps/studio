'use server';

/**
 * @fileOverview Enrolls a new face for facial recognition using GenAI.
 *
 * - enrollNewFace - A function to enroll a new face.
 * - EnrollNewFaceInput - The input type for the enrollNewFace function.
 * - EnrollNewFaceOutput - The return type for the enrollNewFace function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnrollNewFaceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user to enroll, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected the expected format string
    ),
  userName: z.string().describe('The name of the user to enroll.'),
});

export type EnrollNewFaceInput = z.infer<typeof EnrollNewFaceInputSchema>;

const EnrollNewFaceOutputSchema = z.object({
  faceEncoding: z.string().describe('The generated face encoding for the user.'),
});

export type EnrollNewFaceOutput = z.infer<typeof EnrollNewFaceOutputSchema>;

export async function enrollNewFace(input: EnrollNewFaceInput): Promise<EnrollNewFaceOutput> {
  return enrollNewFaceFlow(input);
}

const enrollNewFacePrompt = ai.definePrompt({
  name: 'enrollNewFacePrompt',
  input: {schema: EnrollNewFaceInputSchema},
  output: {schema: EnrollNewFaceOutputSchema},
  prompt: `You are an expert in facial recognition and encoding.

  Generate a robust face encoding from the provided image of the user.

  User Name: {{{userName}}}
  Photo: {{media url=photoDataUri}}

  Return only the face encoding as a string.
  `,
});

const enrollNewFaceFlow = ai.defineFlow(
  {
    name: 'enrollNewFaceFlow',
    inputSchema: EnrollNewFaceInputSchema,
    outputSchema: EnrollNewFaceOutputSchema,
  },
  async input => {
    const {output} = await enrollNewFacePrompt(input);
    return output!;
  }
);
