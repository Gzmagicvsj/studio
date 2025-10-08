

"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { ArtistPersona, Song, Video, RecordDeal } from '@/lib/types';
import { Video as VideoIcon, Film, ChevronLeft, DollarSign, Clapperboard, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';

interface VideoProductionProps {
    releasedSongs: Song[];
    videos: Video[];
    money: number;
    persona: ArtistPersona;
    currentDeal: RecordDeal | null;
    onShootVideo: (song: Song, director: string, budget: number, channel: string, cost: number) => void;
}

const directors = [
    { id: 'diy', name: 'DIY', cost: 0, quality: 'Low' },
    { id: 'indie', name: 'Indie Director', cost: 5000, quality: 'Medium' },
    { id: 'hot', name: 'Hot Newcomer', cost: 20000, quality: 'High' },
    { id: 'alist', name: 'A-List Director', cost: 100000, quality: 'Excellent' }
];

const channels = [
    { id: 'personal', name: (personaName: string) => `${personaName}`, cost: 0, description: 'Release on your own VidStream channel.' },
    { id: 'originals', name: () => 'VidStream Originals', cost: 50000, description: 'Submit to the official VidStream channel for major promotion.' }
];

function VideoDetailsScreen({ song, money, persona, onBack, onConfirm, currentDeal }: { song: Song, money: number, persona: ArtistPersona, onBack: () => void, onConfirm: (director: string, budget: number, channel: string, totalCost: number) => void, currentDeal: RecordDeal | null }) {
    const [directorId, setDirectorId] = useState('diy');
    const [budget, setBudget] = useState(1000);
    const [channelId, setChannelId] = useState('personal');
    const { toast } = useToast();

    const hasDirectorPerk = currentDeal?.perks?.includes('guaranteed_alist_director');

    const dynamicDirectors = useMemo(() => {
        if (hasDirectorPerk) {
            return directors.map(d => d.id === 'alist' ? { ...d, cost: 0 } : d);
        }
        return directors;
    }, [hasDirectorPerk]);

    const selectedDirector = dynamicDirectors.find(d => d.id === directorId)!;
    const selectedChannel = channels.find(c => c.id === channelId)!;
    
    const isLabelFunded = !!currentDeal;
    let totalCost = selectedDirector.cost + selectedChannel.cost + budget;
    if (isLabelFunded) {
        totalCost = 0;
    }


    const handleConfirm = () => {
        const actualCost = selectedDirector.cost + selectedChannel.cost + budget;
        if (!isLabelFunded && money < actualCost) {
            toast({
                variant: 'destructive',
                title: 'Insufficient Funds',
                description: `You need $${actualCost.toLocaleString()} but only have $${money.toLocaleString()}.`
            });
            return;
        }
        onConfirm(selectedDirector.name, budget, selectedChannel.name(persona.name), actualCost);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <CardTitle>Video Details: {song.title}</CardTitle>
                        <CardDescription>Plan the production for your music video.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-8">
                {/* Director Selection */}
                <div className="space-y-4">
                    <Label className="flex items-center gap-2 text-lg font-semibold"><Clapperboard /> Director</Label>
                    <RadioGroup value={directorId} onValueChange={setDirectorId}>
                        {dynamicDirectors.map(dir => {
                            const isFreePerk = dir.id === 'alist' && hasDirectorPerk;
                            const originalCost = directors.find(d => d.id === dir.id)!.cost;
                            return (
                                <Card key={dir.id} className="p-4 flex items-center justify-between">
                                    <Label htmlFor={`dir-${dir.id}`} className="flex flex-col gap-1 cursor-pointer">
                                        <span className="font-bold">{dir.name}</span>
                                        <span className="text-sm text-muted-foreground">Quality: {dir.quality}</span>
                                    </Label>
                                    <div className="text-right">
                                         <div className="flex items-center gap-2">
                                            {isFreePerk ? (
                                                <Badge variant="secondary" className="bg-green-500/20 text-green-300">Free with Label</Badge>
                                            ): isLabelFunded ? (
                                                <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">Covered by Label</Badge>
                                            ) : null}
                                            <p className={`font-semibold ${(isFreePerk || isLabelFunded) ? 'line-through text-muted-foreground' : ''}`}>
                                                ${originalCost.toLocaleString()}
                                            </p>
                                            <RadioGroupItem value={dir.id} id={`dir-${dir.id}`} />
                                        </div>
                                    </div>
                                </Card>
                            )
                        })}
                    </RadioGroup>
                </div>

                {/* Budget Slider */}
                <div className="space-y-4">
                    <Label htmlFor="budget" className="flex items-center gap-2 text-lg font-semibold"><DollarSign /> Production Budget</Label>
                    <div className="flex items-center gap-4">
                        <Slider
                            id="budget"
                            min={1000}
                            max={200000}
                            step={1000}
                            value={[budget]}
                            onValueChange={(value) => setBudget(value[0])}
                        />
                        <span className="font-bold w-24 text-right">${budget.toLocaleString()}</span>
                    </div>
                </div>

                {/* Channel Selection */}
                <div className="space-y-4">
                    <Label className="flex items-center gap-2 text-lg font-semibold"><Users /> Channel</Label>
                     <RadioGroup value={channelId} onValueChange={setChannelId}>
                        {channels.map(chan => {
                            const originalCost = chan.cost;
                             return (
                                <Card key={chan.id} className="p-4 flex items-center justify-between">
                                    <Label htmlFor={`chan-${chan.id}`} className="flex flex-col gap-1 cursor-pointer">
                                        <span className="font-bold">{chan.name(persona.name)}</span>
                                        <span className="text-sm text-muted-foreground">{chan.description}</span>
                                    </Label>
                                    <div className="text-right">
                                        <div className="flex items-center gap-2">
                                            {isLabelFunded && originalCost > 0 && <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">Covered by Label</Badge>}
                                            <p className={`font-semibold ${isLabelFunded && originalCost > 0 ? 'line-through text-muted-foreground' : ''}`}>
                                                ${originalCost.toLocaleString()}
                                            </p>
                                            <RadioGroupItem value={chan.id} id={`chan-${chan.id}`} />
                                        </div>
                                    </div>
                                </Card>
                            );
                        })}
                    </RadioGroup>
                </div>

                {/* Summary & Confirmation */}
                <div className="border-t pt-6 space-y-4">
                     <h3 className="text-lg font-bold">Production Summary</h3>
                     <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Director ({selectedDirector.name})</span>
                        <span>${isLabelFunded ? 0 : selectedDirector.cost.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Production Budget</span>
                        <span>${isLabelFunded ? 0 : budget.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Channel Submission ({selectedChannel.name(persona.name)})</span>
                        <span>${isLabelFunded ? 0 : selectedChannel.cost.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between text-lg font-bold">
                        <span>Total Cost</span>
                        <span>${totalCost.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-end">
                        <Button onClick={handleConfirm} disabled={!isLabelFunded && money < (selectedDirector.cost + selectedChannel.cost + budget)} className="bg-green-600 hover:bg-green-700">
                           {!isLabelFunded && money < (selectedDirector.cost + selectedChannel.cost + budget) ? "Insufficient Funds" : `Start Production ${isLabelFunded ? "(Funded)" : ""}`}
                        </Button>
                     </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default function VideoProduction({ releasedSongs, videos, money, persona, onShootVideo, currentDeal }: VideoProductionProps) {
  const [songToShoot, setSongToShoot] = useState<Song | null>(null);

  const handleConfirmShoot = (director: string, budget: number, channel: string, cost: number) => {
    if (!songToShoot) return;
    onShootVideo(songToShoot, director, budget, channel, cost);
    setSongToShoot(null);
  };

  const musicVideos = videos.filter(v => v.artistSong !== undefined);

  const uniqueReleasedSongs = releasedSongs.filter((song, index, self) =>
    index === self.findIndex((s) => s.id === song.id)
  );
  
  if (songToShoot) {
      return <VideoDetailsScreen song={songToShoot} money={money} persona={persona} onBack={() => setSongToShoot(null)} onConfirm={handleConfirmShoot} currentDeal={currentDeal} />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Video Production Studio</CardTitle>
        <CardDescription>Create music videos for your released songs to boost their reach.</CardDescription>
         {currentDeal && (
          <CardDescription className="pt-1 text-primary">
            Video production funded by {currentDeal.name}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Shoot a Music Video</CardTitle>
                <CardDescription>Select a released song to create a video for.</CardDescription>
            </CardHeader>
            <CardContent>
                {uniqueReleasedSongs.length > 0 ? (
                     <div className="border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Streams</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {uniqueReleasedSongs.map((song) => (
                                    <TableRow key={`${song.id}-${song.title}`}>
                                        <TableCell className="font-medium">{song.title}</TableCell>
                                        <TableCell>{(song.streams || 0).toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Button 
                                                size="sm" 
                                                variant="outline"
                                                disabled={song.hasVideo}
                                                onClick={() => setSongToShoot(song)}
                                            >
                                                <Film className="w-4 h-4 mr-2" />
                                                {song.hasVideo ? 'Video Exists' : 'Shoot Video'}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        <p>You have no released songs to make a video for.</p>
                    </div>
                )}
            </CardContent>
        </Card>
        
        {musicVideos.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Your Music Videos</CardTitle>
              <CardDescription>Your official music videos on VidStream.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Video Title</TableHead>
                                <TableHead>Views</TableHead>
                                <TableHead>Likes</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {musicVideos.map((video) => (
                                <TableRow key={video.id}>
                                    <TableCell className="font-medium">{video.title}</TableCell>
                                    <TableCell>{video.views.toLocaleString()}</TableCell>
                                    <TableCell>{video.likes.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}

    