"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2, MusicNote } from 'lucide-react';
import type { ArtistPersona } from '@/lib/types';
import { handleGenerateSongTitles, handleGenerateLyrics } from '@/app/actions';

interface MusicCreationProps {
  persona: ArtistPersona;
}

export default function MusicCreation({ persona }: MusicCreationProps) {
  const { toast } = useToast();
  const [isLoadingTitles, setIsLoadingTitles] = useState(false);
  const [isLoadingLyrics, setIsLoadingLyrics] = useState(false);
  const [songTitles, setSongTitles] = useState<string[]>([]);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [lyrics, setLyrics] = useState<string | null>(null);

  const generateTitles = async () => {
    setIsLoadingTitles(true);
    setLyrics(null);
    setSelectedTitle(null);
    const result = await handleGenerateSongTitles({
        artistName: persona.name,
        artistGenre: persona.genre,
        artistBackstory: persona.backstory,
        artistStyle: persona.style,
        numberOfTitles: 5
    });

    if (result.error || !result.songTitles) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not generate song titles.',
      });
    } else {
      setSongTitles(result.songTitles);
    }
    setIsLoadingTitles(false);
  };

  const generateLyrics = async () => {
    if (!selectedTitle) {
        toast({ variant: 'destructive', title: 'Please select a song title first.'});
        return;
    }
    setIsLoadingLyrics(true);
    setLyrics(null);
    const result = await handleGenerateLyrics({
        artistName: persona.name,
        genre: persona.genre,
        songTitle: selectedTitle,
        artistBackstory: persona.backstory,
        visualStyle: persona.style,
    });

    if (result.error || !result.lyrics) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: result.error || 'Could not generate lyrics.',
        });
    } else {
        setLyrics(result.lyrics);
    }
    setIsLoadingLyrics(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Music Creation Studio</CardTitle>
        <CardDescription>Generate song ideas and write lyrics for your next hit.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">1. Generate Song Titles</h3>
            <Button onClick={generateTitles} disabled={isLoadingTitles} className="bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoadingTitles ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Titles
            </Button>
            {songTitles.length > 0 && (
                <Card>
                    <CardContent className="p-4">
                        <RadioGroup onValueChange={setSelectedTitle} value={selectedTitle || ''}>
                            <div className="space-y-2">
                                {songTitles.map((title, index) => (
                                    <div key={index} className="flex items-center space-x-2">
                                        <RadioGroupItem value={title} id={`title-${index}`} />
                                        <Label htmlFor={`title-${index}`} className="font-normal">{title}</Label>
                                    </div>
                                ))}
                            </div>
                        </RadioGroup>
                    </CardContent>
                </Card>
            )}
        </div>
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">2. Write Lyrics</h3>
             <Button onClick={generateLyrics} disabled={!selectedTitle || isLoadingLyrics}>
                {isLoadingLyrics ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MusicNote className="mr-2 h-4 w-4" />}
                Generate Lyrics
            </Button>
            {lyrics && (
                <Card className="bg-background">
                    <CardHeader>
                        <CardTitle className="text-primary">{selectedTitle}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-60">
                            <p className="whitespace-pre-wrap font-mono text-sm">{lyrics}</p>
                        </ScrollArea>
                    </CardContent>
                </Card>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
