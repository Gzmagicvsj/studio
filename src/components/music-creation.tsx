
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Disc, Mic, Music, User, Library, Image as ImageIcon, Save, PackagePlus, ListMusic } from 'lucide-react';
import type { ArtistPersona, Song, CollaborationArtist, ReleaseProject } from '@/lib/types';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Combobox } from '@/components/ui/combobox';
import Image from 'next/image';
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';

interface MusicCreationProps {
  persona: ArtistPersona;
  unreleasedSongs: Song[];
  releasedSongs: Song[];
  onSongSaved: (song: Song) => void;
  onProjectCreated: (project: ReleaseProject) => void;
  collaborationArtists: CollaborationArtist[];
}

const genres = ['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Country', 'Indie', 'Jazz', 'Classical'];
const producers = ['Rick Rubin', 'Max Martin', 'Pharrell Williams', 'Linda Perry', 'Dr. Dre', 'Brian Eno', 'Self-produced'];
const projectTypes = ['Album', 'EP', 'Mixtape'];

function CreateSongForm({ persona, onSongSaved, collaborationArtists }: Pick<MusicCreationProps, 'persona' | 'onSongSaved' | 'collaborationArtists'>) {
    const { toast } = useToast();
    const [songTitle, setSongTitle] = useState('');
    const [songGenre, setSongGenre] = useState(persona.genre);
    const [songProducer, setSongProducer] = useState('');
    const [featuredArtist, setFeaturedArtist] = useState('');

    const handleSaveSong = () => {
        if (!songTitle || !songGenre || !songProducer) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please fill out Song Title, Genre, and Producer to save the song.',
            });
            return;
        }

        const newSong: Song = {
            id: Date.now(),
            title: songTitle,
            genre: songGenre,
            producer: songProducer,
            featuredArtist: featuredArtist && featuredArtist !== 'none' ? featuredArtist : undefined,
            duration: `${Math.floor(Math.random() * 3) + 2}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
            lyrics: '',
        };
        
        onSongSaved(newSong);
        
        toast({
            title: 'Song Saved!',
            description: `"${songTitle}" has been written and added to your unreleased songs.`,
        });

        // Reset form
        setSongTitle('');
        setSongProducer('');
        setFeaturedArtist('');
    };

    const artistOptions = [
        { value: 'none', label: 'None' },
        ...collaborationArtists.map(a => ({ value: a.name, label: `${a.name} (${a.genre})` }))
    ];

    return (
        <div className="space-y-6">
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
                <Combobox
                    options={artistOptions}
                    selectedValue={featuredArtist}
                    onSelectValue={setFeaturedArtist}
                    placeholder="Select a featured artist"
                    searchPlaceholder="Search artists..."
                />
            </div>

            <div className="flex justify-end pt-4">
                <Button onClick={handleSaveSong} className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Save className="mr-2 h-4 w-4" />
                    Save Song
                </Button>
            </div>
        </div>
    );
}

function CreateProjectForm({ unreleasedSongs, releasedSongs, onProjectCreated }: { unreleasedSongs: Song[], releasedSongs: Song[], onProjectCreated: (project: ReleaseProject) => void }) {
    const { toast } = useToast();
    const [projectTitle, setProjectTitle] = useState('');
    const [projectType, setProjectType] = useState<ReleaseProject['type']>('Album');
    const [selectedSongs, setSelectedSongs] = useState<number[]>([]);
    const [coverArt, setCoverArt] = useState<string | null>(null);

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

    const toggleSongSelection = (songId: number) => {
        setSelectedSongs(prev => 
            prev.includes(songId) 
            ? prev.filter(id => id !== songId)
            : [...prev, songId]
        );
    };

    const handleCreateProject = () => {
        if (!projectTitle || !projectType || selectedSongs.length === 0) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please provide a title, type, and select at least one song.',
            });
            return;
        }

        const allSongs = [...unreleasedSongs, ...releasedSongs];
        const newProject: ReleaseProject = {
            id: Date.now(),
            title: projectTitle,
            type: projectType,
            songs: allSongs.filter(s => selectedSongs.includes(s.id)),
            coverArt: coverArt || undefined,
        };

        onProjectCreated(newProject);

        toast({
            title: 'Project Created!',
            description: `Your ${projectType} "${projectTitle}" is now ready for distribution.`,
        });

        // Reset form
        setProjectTitle('');
        setProjectType('Album');
        setSelectedSongs([]);
        setCoverArt(null);
    };
    
    const SongListItem = ({ song, isSelected, onToggle }: { song: Song; isSelected: boolean; onToggle: (id: number) => void; }) => (
        <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50">
            <div className="flex items-center space-x-2">
                <Checkbox
                    id={`song-${song.id}`}
                    checked={isSelected}
                    onCheckedChange={() => onToggle(song.id)}
                />
                <label htmlFor={`song-${song.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {song.title}
                </label>
            </div>
            <span className="text-xs text-muted-foreground">{song.genre}</span>
        </div>
    );
    
    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="flex items-center gap-2"><Library /> Project Title</Label>
                    <Input 
                        placeholder="e.g., Midnight Voyager" 
                        value={projectTitle}
                        onChange={(e) => setProjectTitle(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label className="flex items-center gap-2"><ListMusic /> Project Type</Label>
                    <Select onValueChange={(val: ReleaseProject['type']) => setProjectType(val)} value={projectType}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a project type" />
                        </SelectTrigger>
                        <SelectContent>
                            {projectTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Music /> Select Songs</Label>
                <Card className="max-h-60 overflow-y-auto">
                    <CardContent className="p-2 space-y-2">
                      {(unreleasedSongs.length === 0 && releasedSongs.length === 0) ? (
                          <p className="p-4 text-center text-sm text-muted-foreground">No songs available. Create some singles first!</p>
                      ) : (
                        <>
                          {unreleasedSongs.length > 0 && (
                            <div>
                                <h4 className="font-semibold px-2 pt-2 text-sm text-muted-foreground">Unreleased</h4>
                                {unreleasedSongs.map(song => (
                                    <SongListItem key={song.id} song={song} isSelected={selectedSongs.includes(song.id)} onToggle={toggleSongSelection} />
                                ))}
                            </div>
                          )}
                          {releasedSongs.length > 0 && (
                            <div>
                                <Separator className="my-2" />
                                <h4 className="font-semibold px-2 text-sm text-muted-foreground">Released</h4>
                                {releasedSongs.map(song => (
                                    <SongListItem key={song.id} song={song} isSelected={selectedSongs.includes(song.id)} onToggle={toggleSongSelection} />
                                ))}
                            </div>
                          )}
                        </>
                      )}
                    </CardContent>
                </Card>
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
                <Button onClick={handleCreateProject}>
                    <PackagePlus className="mr-2 h-4 w-4" />
                    Create Project
                </Button>
            </div>
        </div>
    );
}


export default function MusicCreation({ persona, unreleasedSongs, releasedSongs, onSongSaved, onProjectCreated, collaborationArtists }: MusicCreationProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Songwriting Studio</CardTitle>
        <CardDescription>Craft your next hit single or compile your masterpiece album.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="single">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="single">Create Single</TabsTrigger>
                <TabsTrigger value="project">Create Project</TabsTrigger>
            </TabsList>
            <TabsContent value="single" className="mt-6">
                <CreateSongForm persona={persona} onSongSaved={onSongSaved} collaborationArtists={collaborationArtists} />
            </TabsContent>
            <TabsContent value="project" className="mt-6">
                <CreateProjectForm unreleasedSongs={unreleasedSongs} releasedSongs={releasedSongs} onProjectCreated={onProjectCreated} />
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
