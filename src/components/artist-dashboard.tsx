"use client";

import { Guitar, Map, BarChart4, Users, ListMusic, Rocket, CalendarDays } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ArtistPersona, Song } from '@/lib/types';
import MusicCreation from './music-creation';
import TourManager from './tour-manager';
import PerformanceSim from './performance-sim';
import FanManagement from './fan-management';
import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';

interface ArtistDashboardProps {
  persona: ArtistPersona;
}

const dailyEvents = [
    "A popular blog wrote a review of your last song!",
    "You got a shoutout from a bigger artist on social media!",
    "A new producer wants to collaborate.",
    "You're feeling particularly inspired to write today.",
    "A local radio station played your song.",
    "Your merchandise is selling out fast!",
];

export default function ArtistDashboard({ persona }: ArtistDashboardProps) {
  const [songs, setSongs] = useState<Song[]>([]);
  const { toast } = useToast();
  const [currentDay, setCurrentDay] = useState(1);

  const handleSongSaved = (song: Song) => {
    setSongs(prevSongs => [...prevSongs, song]);
  };

  const handleReleaseSong = (songTitle: string) => {
    toast({
        title: "Song Released!",
        description: `"${songTitle}" is now available to the world!`,
    });
    setSongs(prevSongs => prevSongs.filter(s => s.title !== songTitle));
  }

  const handleNextDay = () => {
    setCurrentDay(prevDay => prevDay + 1);
    
    // Trigger a random event
    const randomEvent = dailyEvents[Math.floor(Math.random() * dailyEvents.length)];
    toast({
        title: `Day ${currentDay + 1}: Event`,
        description: randomEvent,
    });
  };

  return (
    <div className="space-y-8">
      <Card className="border-primary/20 shadow-lg shadow-primary/10">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline text-4xl text-primary">{persona.name}</CardTitle>
                <CardDescription className="text-lg">{persona.genre} | {persona.popularity}</CardDescription>
            </div>
            <div className="text-right">
                <div className="font-bold text-xl">Day {currentDay}</div>
                <Button onClick={handleNextDay} size="sm" className="mt-2">
                    <CalendarDays className="w-4 h-4 mr-2" />
                    Next Day
                </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="music" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-card border">
          <TabsTrigger value="music"><Guitar className="w-4 h-4 mr-2" />Create</TabsTrigger>
          <TabsTrigger value="unreleased"><ListMusic className="w-4 h-4 mr-2" />Unreleased</TabsTrigger>
          <TabsTrigger value="tour"><Map className="w-4 h-4 mr-2" />Tour</TabsTrigger>
          <TabsTrigger value="performance"><BarChart4 className="w-4 h-4 mr-2" />Performance</TabsTrigger>
          <TabsTrigger value="fans"><Users className="w-4 h-4 mr-2" />Fans</TabsTrigger>
        </TabsList>
        <TabsContent value="music">
          <MusicCreation persona={persona} onSongSaved={handleSongSaved} />
        </TabsContent>
        <TabsContent value="unreleased">
            <Card>
                <CardHeader>
                    <CardTitle>Unreleased Songs</CardTitle>
                    <CardDescription>Your collection of works in progress and upcoming hits.</CardDescription>
                </CardHeader>
                <CardContent>
                    {songs.length > 0 ? (
                         <div className="border rounded-lg">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Genre</TableHead>
                                    <TableHead>Producer</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {songs.map((song, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="font-medium">{song.title}</TableCell>
                                            <TableCell>{song.genre}</TableCell>
                                            <TableCell>{song.producer}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm" onClick={() => handleReleaseSong(song.title)}>
                                                    <Rocket className="w-4 h-4 mr-2" />
                                                    Release Song
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-muted-foreground">You haven't saved any songs yet. Go to the "Create" tab to get started!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="tour">
          <TourManager persona={persona} />
        </TabsContent>
        <TabsContent value="performance">
          <PerformanceSim />
        </TabsContent>
        <TabsContent value="fans">
            <FanManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
