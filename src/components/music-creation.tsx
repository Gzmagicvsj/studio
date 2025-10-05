"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import type { ArtistPersona } from '@/lib/types';
import { handleGenerateSongTitles } from '@/app/actions';
import { Textarea } from '@/components/ui/textarea';

interface MusicCreationProps {
  persona: ArtistPersona;
}

export default function MusicCreation({ persona }: MusicCreationProps) {
  const { toast } = useToast();
  const [isLoadingTitles, setIsLoadingTitles] = useState(false);
  const [songTitles, setSongTitles] = useState<string[]>([]);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  const generateTitles = async () => {
    setIsLoadingTitles(true);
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
            <Card className="bg-background">
                <CardHeader>
                    <CardTitle className="text-primary">{selectedTitle || 'Untitled'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <Textarea
                        placeholder="Write your lyrics here..."
                        className="resize-y min-h-[240px] font-mono text-sm"
                    />
                </CardContent>
            </Card>
        </div>
      </CardContent>
    </Card>
  );
}
