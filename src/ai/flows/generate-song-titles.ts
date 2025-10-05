'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating song titles based on an artist's persona and genre.
 *
 * The flow takes an artist's persona and genre as input and returns a list of generated song titles.
 *
 * - `generateSongTitles`: An async function that takes `GenerateSongTitlesInput` and returns `GenerateSongTitlesOutput`.
 * - `GenerateSongTitlesInput`: Input type for the `generateSongTitles` function, including artist persona and genre.
 * - `GenerateSongTitlesOutput`: Output type for the `generateSongTitles` function, a list of song titles.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSongTitlesInputSchema = z.object({
  artistName: z.string().describe('The name of the artist.'),
  artistGenre: z.string().describe('The musical genre of the artist.'),
  artistBackstory: z.string().describe('The backstory of the artist.'),
  artistStyle: z.string().describe('The visual style of the artist.'),
  numberOfTitles: z.number().describe('The number of song titles to generate.'),
});
export type GenerateSongTitlesInput = z.infer<typeof GenerateSongTitlesInputSchema>;

const GenerateSongTitlesOutputSchema = z.object({
  songTitles: z.array(z.string()).describe('A list of generated song titles.'),
});
export type GenerateSongTitlesOutput = z.infer<typeof GenerateSongTitlesOutputSchema>;

export async function generateSongTitles(input: GenerateSongTitlesInput): Promise<GenerateSongTitlesOutput> {
  return generateSongTitlesFlow(input);
}

const generateSongTitlesPrompt = ai.definePrompt({
  name: 'generateSongTitlesPrompt',
  input: {schema: GenerateSongTitlesInputSchema},
  output: {schema: GenerateSongTitlesOutputSchema},
  prompt: `You are a creative music producer helping artists generate song titles.

  Based on the artist's persona, including their name, genre, backstory, and visual style, generate a list of song titles.
  The song titles should be appropriate for the artist's genre and reflect their backstory and style.

  Artist Name: {{{artistName}}}
  Artist Genre: {{{artistGenre}}}
  Artist Backstory: {{{artistBackstory}}}
  Artist Style: {{{artistStyle}}}
  Number of Titles: {{{numberOfTitles}}}

  Here are some example of song titles in this genre:
  - Title 1
  - Title 2
  - Title 3

  Please provide {{numberOfTitles}} song titles that fit the artist's persona and style.
  Format the output as a JSON array of strings.
  `,
});

const generateSongTitlesFlow = ai.defineFlow(
  {
    name: 'generateSongTitlesFlow',
    inputSchema: GenerateSongTitlesInputSchema,
    outputSchema: GenerateSongTitlesOutputSchema,
  },
  async input => {
    const {output} = await generateSongTitlesPrompt(input);
    return output!;
  }
);
