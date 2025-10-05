// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview Generates tour events, venues, and fan engagement opportunities based on the artist's popularity and genre.
 *
 * - generateTourEvents - A function that handles the generation of tour events.
 * - GenerateTourEventsInput - The input type for the generateTourEvents function.
 * - GenerateTourEventsOutput - The return type for the generateTourEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTourEventsInputSchema = z.object({
  artistName: z.string().describe('The name of the music artist.'),
  artistGenre: z.string().describe('The genre of music the artist performs.'),
  artistPopularity: z
    .string()
    .describe(
      'A description of the artist popularity, such as rising star, local act, global superstar.'
    ),
});
export type GenerateTourEventsInput = z.infer<typeof GenerateTourEventsInputSchema>;

const GenerateTourEventsOutputSchema = z.object({
  tourEvents: z
    .array(
      z.object({
        eventName: z.string().describe('The name of the tour event.'),
        venue: z.string().describe('The venue where the event will be held.'),
        fanEngagementOpportunities: z
          .array(z.string())
          .describe('Opportunities for fan engagement at the event.'),
      })
    )
    .describe('A list of tour events, venues, and fan engagement opportunities.'),
});

export type GenerateTourEventsOutput = z.infer<typeof GenerateTourEventsOutputSchema>;

export async function generateTourEvents(
  input: GenerateTourEventsInput
): Promise<GenerateTourEventsOutput> {
  return generateTourEventsFlow(input);
}

const generateTourEventsPrompt = ai.definePrompt({
  name: 'generateTourEventsPrompt',
  input: {schema: GenerateTourEventsInputSchema},
  output: {schema: GenerateTourEventsOutputSchema},
  prompt: `You are a tour manager for a music artist.

Based on the artist's name, genre, and popularity, generate a list of tour events, venues, and fan engagement opportunities.

Artist Name: {{{artistName}}}
Artist Genre: {{{artistGenre}}}
Artist Popularity: {{{artistPopularity}}}

Consider the artist's genre and popularity when generating the events, venues, and fan engagement opportunities.  For example, a rising star in the pop genre might play smaller venues and have more meet-and-greets, while a global superstar in the rock genre might play stadiums and have more elaborate stage productions.

Ensure that the generated output is diverse and takes into account the target demographic of the specified genre.
`, 
});

const generateTourEventsFlow = ai.defineFlow(
  {
    name: 'generateTourEventsFlow',
    inputSchema: GenerateTourEventsInputSchema,
    outputSchema: GenerateTourEventsOutputSchema,
  },
  async input => {
    const {output} = await generateTourEventsPrompt(input);
    return output!;
  }
);
