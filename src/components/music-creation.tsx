

"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Disc, Mic, Music, User, Library, Image as ImageIcon, Sparkles, Loader2, BookOpen, Palette } from 'lucide-react';
import type { ArtistPersona, Song, CollaborationArtist } from '@/lib/types';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Combobox } from '@/components/ui/combobox';
import Image from 'next/image';
import { Textarea } from './ui/textarea';
import { handleGenerateLyrics } from '@/app/actions';

interface MusicCreationProps {
  persona: ArtistPersona;
  onSongSaved: (song: Song) => void;
  collaborationArtists: CollaborationArtist[];
}

const genres = ['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Country', 'Indie', 'Jazz', 'Classical'];
const producers = ['Rick Rubin', 'Max Martin', 'Pharrell Williams', 'Linda Perry', 'Dr. Dre', 'Brian Eno', 'Self-produced'];

export default function MusicCreation({ persona, onSongSaved, collaborationArtists }: MusicCreationProps) {
  const { toast } = useToast();
  const [songTitle, setSongTitle] = useState('');
  const [songAlbum, setSongAlbum] = useState('');
  const [songGenre, setSongGenre] = useState(persona.genre);
  const [songProducer, setSongProducer] = useState('');
  const [featuredArtist, setFeaturedArtist] = useState('');
  const [coverArt, setCoverArt] = useState<string | null>(null);
  const [backstory, setBackstory] = useState('');
  const [visualStyle, setVisualStyle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCoverArtChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverArt(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveSong = async () => {
    if (!songTitle || !songGenre || !songProducer || !backstory || !visualStyle) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please fill out all fields to generate and save the song.',
        });
        return;
    }

    setIsGenerating(true);

    const lyricsResult = await handleGenerateLyrics({
      artistName: persona.name,
      genre: songGenre,
      songTitle: songTitle,
      artistBackstory: backstory,
      visualStyle: visualStyle,
    });
    
    setIsGenerating(false);

    if (lyricsResult.error || !lyricsResult.lyrics) {
        toast({
            variant: 'destructive',
            title: 'Lyrics Generation Failed',
            description: lyricsResult.error || 'Could not generate lyrics for the song.',
        });
        return;
    }


    const newSong: Song = {
      title: songTitle,
      album: songAlbum,
      genre: songGenre,
      producer: songProducer,
      featuredArtist: featuredArtist && featuredArtist !== 'none' ? featuredArtist : undefined,
      duration: `${Math.floor(Math.random() * 3) + 2}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      coverArt: coverArt || undefined,
      lyrics: lyricsResult.lyrics,
      backstory: backstory,
      visualStyle: visualStyle,
    };
    
    onSongSaved(newSong);
    
    toast({
        title: 'Song Saved!',
        description: `"${songTitle}" has been written and added to your unreleased songs.`,
    });

    // Reset form
    setSongTitle('');
    setSongAlbum('');
    setSongProducer('');
    setFeaturedArtist('');
    setCoverArt(null);
    setBackstory('');
    setVisualStyle('');
  };

  const artistOptions = [
    { value: 'none', label: 'None' },
    ...collaborationArtists.map(a => ({ value: a.name, label: `${a.name} (${a.genre})` }))
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Songwriting Studio</CardTitle>
        <CardDescription>Craft your next hit single. Fill in the details and let the AI help you write the lyrics.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Disc /> Song Title</Label>
                <Input 
                    placeholder="Enter your song title" 
                    value={songTitle}
                    onChange={(e) => setSongTitle(e.target.value)}
                />
            </div>
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Library /> Album Name (Optional)</Label>
                <Input 
                    placeholder="Enter album name" 
                    value={songAlbum}
                    onChange={(e) => setSongAlbum(e.target.value)}
                />
            </div>
        </div>
        
        <div className="space-y-2">
          <Label className="flex items-center gap-2"><BookOpen /> Artist Backstory</Label>
          <Textarea 
            placeholder="e.g., A heartbroken wanderer searching for meaning..."
            value={backstory}
            onChange={(e) => setBackstory(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center gap-2"><Palette /> Visual Style</Label>
          <Input 
            placeholder="e.g., Neon-soaked cityscapes, vintage film grain"
            value={visualStyle}
            onChange={(e) => setVisualStyle(e.target.value)}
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
            <Combobox
                options={artistOptions}
                selectedValue={featuredArtist}
                onSelectValue={setFeaturedArtist}
                placeholder="Select a featured artist"
                searchPlaceholder="Search artists..."
            />
        </div>

        <div className="space-y-2">
            <Label className="flex items-center gap-2"><ImageIcon /> Cover Art (Optional)</Label>
            <div className="flex items-center gap-4">
              <Input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleCoverArtChange}
                  className="flex-grow"
              />
              {coverArt && (
                <Image 
                  src={coverArt} 
                  alt="Cover art preview" 
                  width={64} 
                  height={64} 
                  className="w-16 h-16 object-cover rounded-md" 
                />
              )}
            </div>
        </div>

        <div className="flex justify-end pt-4">
            <Button onClick={handleSaveSong} disabled={isGenerating} className="bg-primary text-primary-foreground hover:bg-primary/90">
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {isGenerating ? 'Generating Lyrics...' : 'Generate & Save Song'}
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
