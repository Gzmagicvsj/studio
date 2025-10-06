"use server";

import { generateSongTitles, GenerateSongTitlesInput } from "@/ai/flows/generate-song-titles";
import { generateTourEvents, GenerateTourEventsInput } from "@/ai/flows/generate-tour-events";
import { generateLyrics, GenerateLyricsInput } from "@/ai/flows/generate-lyrics";

export async function handleGenerateSongTitles(input: GenerateSongTitlesInput) {
  try {
    const result = await generateSongTitles(input);
    return result;
  } catch (error) {
    console.error("Error generating song titles:", error);
    return { error: "Failed to generate song titles." };
  }
}

export async function handleGenerateTourEvents(input: GenerateTourEventsInput) {
    try {
        const result = await generateTourEvents(input);
        return result;
    } catch (error) {
        console.error("Error generating tour events:", error);
        return { error: "Failed to generate tour events." };
    }
}

export async function handleGenerateLyrics(input: GenerateLyricsInput) {
  try {
    const result = await generateLyrics(input);
    return result;
  } catch (error) {
    console.error("Error generating lyrics:", error);
    return { error: "Failed to generate lyrics." };
  }
}
