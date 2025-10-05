
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Disc, Mic, Music, User } from 'lucide-react';
import type { ArtistPersona, Song } from '@/lib/types';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';

interface MusicCreationProps {
  persona: ArtistPersona;
  onSongSaved: (song: Song) => void;
}

const genres = ['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Country', 'Indie', 'Jazz', 'Classical'];
const producers = ['Rick Rubin', 'Max Martin', 'Pharrell Williams', 'Linda Perry', 'Dr. Dre', 'Brian Eno', 'Self-produced'];
const collaborationArtists = [
    { id: 1, name: 'Vex', genre: 'Synthwave' },
    { id: 2, name: 'Luna', genre: 'Dream Pop' },
    { id: 3, name: 'Blade', genre: 'UK Drill' },
    { id: 4, name: 'Burna Boy', genre: 'Afro-Fusion' },
    { id: 5, name: 'Stellara', genre: 'Cosmic Funk' },
    { id: 6, name: 'DJ Riff', genre: 'Hip-Hop' },
    { id: 7, name: 'Zara Larsson', genre: 'Pop' },
    { id: 8, name: 'Jimin', genre: 'K-Pop' },
    { id: 9, name: 'J Balvin', genre: 'Reggaeton' },
    { id: 10, name: 'Tems', genre: 'Alt-R&B' },
    { id: 11, name: 'Dave', genre: 'UK Hip-Hop' }
];

export default function MusicCreation({ persona, onSongSaved }: MusicCreationProps) {
  const { toast } = useToast();
  const [songTitle, setSongTitle] = useState('');
  const [songGenre, setSongGenre] = useState('');
  const [songProducer, setSongProducer] = useState('');
  const [featuredArtist, setFeaturedArtist] = useState('');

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
      featuredArtist: featuredArtist && featuredArtist !== 'none' ? featuredArtist : undefined,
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
    setFeaturedArtist('');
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
        
        <div className="space-y-2">
            <Label className="flex items-center gap-2"><Mic /> Featured Artist (Optional)</Label>
            <Select onValueChange={setFeaturedArtist} value={featuredArtist}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a featured artist" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {collaborationArtists.map(a => <SelectItem key={a.id} value={a.name}>{a.name} ({a.genre})</SelectItem>)}
                </SelectContent>
            </Select>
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
