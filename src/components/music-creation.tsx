"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Disc, Music, User, Wand2 } from 'lucide-react';
import type { ArtistPersona, Song } from '@/lib/types';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface MusicCreationProps {
  persona: ArtistPersona;
  onSongSaved: (song: Song) => void;
}

const genres = ['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Country', 'Indie', 'Jazz', 'Classical'];
const producers = ['Rick Rubin', 'Max Martin', 'Pharrell Williams', 'Linda Perry', 'Dr. Dre', 'Brian Eno', 'Self-produced'];

export default function MusicCreation({ persona, onSongSaved }: MusicCreationProps) {
  const { toast } = useToast();
  const [songTitle, setSongTitle] = useState('');
  const [songGenre, setSongGenre] = useState('');
  const [songProducer, setSongProducer] = useState('');

  const handleSaveSong = () => {
    if (!songTitle || !songGenre || !songProducer) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please fill out the title, genre, and producer to save the song.',
        });
        return;
    }

    const newSong: Song = {
      title: songTitle,
      genre: songGenre,
      producer: songProducer,
    };
    
    onSongSaved(newSong);
    
    toast({
        title: 'Song Saved!',
        description: `"${songTitle}" has been added to your unreleased songs.`,
    });

    // Reset form
    setSongTitle('');
    setSongGenre('');
    setSongProducer('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Songwriting Studio</CardTitle>
        <CardDescription>Craft your next hit single from scratch.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
            <Label className="flex items-center gap-2"><Disc /> Song Title</Label>
            <Input 
                placeholder="Enter your song title" 
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
            />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Music /> Genre</Label>
                <Select onValueChange={setSongGenre} value={songGenre}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a genre" />
                    </SelectTrigger>
                    <SelectContent>
                        {genres.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><User /> Producer</Label>
                <Select onValueChange={setSongProducer} value={songProducer}>
                     <SelectTrigger>
                        <SelectValue placeholder="Select a producer" />
                    </SelectTrigger>
                    <SelectContent>
                        {producers.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
        </div>

        <div className="flex justify-end pt-4">
            <Button onClick={handleSaveSong} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Save Song
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// We need a Label component for the inputs. Since it's not exported from the form component, let's create a simple one here.
const Label = ({ className, ...props }: React.ComponentProps<'label'>) => {
    return <label className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`} {...props} />
}
