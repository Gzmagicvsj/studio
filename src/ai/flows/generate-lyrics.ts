'use server';
/**
 * @fileOverview Generates song lyrics based on the artist's persona, genre, and song title.
 *
 * - generateLyrics - A function that generates song lyrics.
 * - GenerateLyricsInput - The input type for the generateLyrics function.
 * - GenerateLyricsOutput - The return type for the generateLyrics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLyricsInputSchema = z.object({
  artistName: z.string().describe('The name of the artist.'),
  genre: z.string().describe('The genre of the song.'),
  songTitle: z.string().describe('The title of the song.'),
  artistBackstory: z.string().describe('The backstory of the artist.'),
  visualStyle: z.string().describe('The visual style of the artist.'),
});
export type GenerateLyricsInput = z.infer<typeof GenerateLyricsInputSchema>;

const GenerateLyricsOutputSchema = z.object({
  lyrics: z.string().describe('The generated lyrics for the song.'),
});
export type GenerateLyricsOutput = z.infer<typeof GenerateLyricsOutputSchema>;

export async function generateLyrics(input: GenerateLyricsInput): Promise<GenerateLyricsOutput> {
  return generateLyricsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLyricsPrompt',
  input: {schema: GenerateLyricsInputSchema},
  output: {schema: GenerateLyricsOutputSchema},
  prompt: `You are a professional songwriter. Generate song lyrics based on the following information about the artist and the song:

Artist Name: {{{artistName}}}
Genre: {{{genre}}}
Song Title: {{{songTitle}}}
Artist Backstory: {{{artistBackstory}}}
Visual Style: {{{visualStyle}}}

Write lyrics that are appropriate for the artist persona and the style that they are aiming for. Focus on writing lyrics that tell some sort of story.
`,
});

const generateLyricsFlow = ai.defineFlow(
  {
    name: 'generateLyricsFlow',
    inputSchema: GenerateLyricsInputSchema,
    outputSchema: GenerateLyricsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
