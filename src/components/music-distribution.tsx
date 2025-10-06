

"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { CheckCircle, Megaphone, DollarSign, Music, BarChart, Loader2, Rocket, Calendar as CalendarIcon, ChevronLeft, ShieldAlert, DownloadCloud } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar } from 'recharts';
import { BarChart as RechartsBarChart } from 'recharts';
import { useToast } from '@/hooks/use-toast';
import type { Song, ScheduledSong } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { addDays, format, differenceInCalendarDays, startOfDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { Input } from './ui/input';
import { Label } from './ui/label';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';


const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const distributors = [
    {
        name: 'Live Life Distro',
        description: 'Boutique distribution for independent artists. High touch, high quality.',
        fee: '15% of royalties'
    },
    {
        name: 'TuneCore',
        description: 'Flat fee distribution to all major platforms. Keep 100% of your royalties.',
        fee: '$9.99 per single / $29.99 per album'
    },
    {
        name: 'DistroKid',
        description: 'Unlimited uploads for a yearly fee. Known for its speed and simplicity.',
        fee: '$19.99 per year'
    }
];

const chartData = [
  { month: "January", earnings: 186 },
  { month: "February", earnings: 305 },
  { month: "March", earnings: 237 },
  { month: "April", earnings: 73 },
  { month: "May", earnings: 209 },
  { month: "June", earnings: 214 },
]

const chartConfig = {
  earnings: {
    label: "Earnings",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const marketingCampaigns = [
    { id: 'social', name: 'Social Media Blitz', cost: 500, description: 'Boosts your song on all major social platforms.' },
    { id: 'blog', name: 'Blog Outreach', cost: 1000, description: 'Pay popular music blogs to write about your new song.' },
    { id: 'playlist', name: 'Playlist Pitching', cost: 1500, description: 'Pitches your song to major playlist curators.' },
    { id: 'influencer', name: 'Influencer Campaign', cost: 3000, description: 'Gets your song in front of popular content creators.' },
];

function ReleaseDetails({ song, onBack, onScheduleSong, currentDay }: { song: Song, onBack: () => void, onScheduleSong: (song: Song, releaseDay: number) => void, currentDay: number }) {
    const { toast } = useToast();
    const [releaseDayOffset, setReleaseDayOffset] = useState<number | null>(null);
    const [writers, setWriters] = useState(song.credits?.writers || '');
    const [publisher, setPublisher] = useState(song.credits?.publisher || '');

    const handleScheduleRelease = () => {
        if (releaseDayOffset === null) {
            toast({
                variant: 'destructive',
                title: 'Select a Release Option',
                description: 'Please choose when you want to release your song.'
            });
            return;
        }

        const releaseDay = currentDay + releaseDayOffset;
        const songWithCredits = { ...song, credits: { writers, publisher } };
        onScheduleSong(songWithCredits, releaseDay);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <CardTitle>Release Details: {song.title}</CardTitle>
                        <CardDescription>Finalize the details before sending your song to the world.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="release-date">Release Date</Label>
                    <div className="flex flex-wrap gap-2">
                        <Button variant={releaseDayOffset === 1 ? "default" : "outline"} onClick={() => setReleaseDayOffset(1)}>In 24 Hours</Button>
                        <Button variant={releaseDayOffset === 7 ? "default" : "outline"} onClick={() => setReleaseDayOffset(7)}>In 7 Days</Button>
                        <Button variant={releaseDayOffset === 14 ? "default" : "outline"} onClick={() => setReleaseDayOffset(14)}>In 14 Days</Button>
                        <Button variant={releaseDayOffset === 30 ? "default" : "outline"} onClick={() => setReleaseDayOffset(30)}>In 30 Days</Button>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Credits & Rights</h3>
                    <div className="space-y-2">
                        <Label htmlFor="writers">Writers</Label>
                        <Input id="writers" placeholder="e.g., John Doe, Jane Smith" value={writers} onChange={(e) => setWriters(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="publisher">Publisher</Label>
                        <Input id="publisher" placeholder="e.g., Your Music Publishing" value={publisher} onChange={(e) => setPublisher(e.target.value)} />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button onClick={handleScheduleRelease} disabled={releaseDayOffset === null}>
                        <Rocket className="w-4 h-4 mr-2" />
                        Schedule Release
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

interface DistributionDashboardProps {
  partnerName: string;
  unreleasedSongs: Song[];
  releasedSongs: Song[];
  scheduledSongs: ScheduledSong[];
  currentDay: number;
  onScheduleSong: (song: Song, releaseDay: number) => void;
  onTakeDownSong: (songTitle: string) => void;
  onRunCampaign: (songTitle: string, campaignId: string, cost: number) => void;
  onBack: () => void;
}

function DistributionDashboard({ partnerName, unreleasedSongs, releasedSongs, scheduledSongs, currentDay, onScheduleSong, onTakeDownSong, onRunCampaign, onBack }: DistributionDashboardProps) {
    const { toast } = useToast();
    const [runningCampaigns, setRunningCampaigns] = useState<string[]>([]);
    const [songToEdit, setSongToEdit] = useState<Song | null>(null);
    const [selectedSongForCampaign, setSelectedSongForCampaign] = useState<Record<string, string>>({});


    const handleRunCampaign = (campaignId: string, cost: number) => {
        const songTitle = selectedSongForCampaign[campaignId];
        if (!songTitle) {
            toast({
                variant: 'destructive',
                title: 'No Song Selected',
                description: 'Please select a song to run the campaign for.',
            });
            return;
        }

        onRunCampaign(songTitle, campaignId, cost);
        setRunningCampaigns(prev => [...prev, campaignId]);
        
        // Simulate campaign ending after a few seconds for UI feedback
        setTimeout(() => {
             setRunningCampaigns(prev => prev.filter(id => id !== campaignId));
        }, 7000);
    }
    
    if (songToEdit) {
        return <ReleaseDetails song={songToEdit} onBack={() => setSongToEdit(null)} onScheduleSong={onScheduleSong} currentDay={currentDay} />;
    }

    const availableToRelease = unreleasedSongs.filter(s => !s.leaked);
    const leakedSongs = unreleasedSongs.filter(s => s.leaked);
    
    return (
        <Card className="bg-background/50">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <CardTitle>Distribution Dashboard</CardTitle>
                        <CardDescription>Managing your releases with <span className="font-bold text-primary">{partnerName}</span>.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="releases">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="releases"><Music className="w-4 h-4 mr-2" />Releases</TabsTrigger>
                        <TabsTrigger value="leaked"><ShieldAlert className="w-4 h-4 mr-2" />Leaked</TabsTrigger>
                        <TabsTrigger value="marketing"><Megaphone className="w-4 h-4 mr-2" />Marketing</TabsTrigger>
                        <TabsTrigger value="royalties"><DollarSign className="w-4 h-4 mr-2" />Royalties</TabsTrigger>
                    </TabsList>
                    <TabsContent value="releases" className="mt-4 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Schedule a Release</CardTitle>
                                <CardDescription>Select a song to distribute to streaming platforms.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {availableToRelease.length > 0 ? (
                                    <div className="border rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Genre</TableHead>
                                                    <TableHead className="text-right">Action</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {availableToRelease.map((song) => (
                                                    <TableRow key={song.title}>
                                                        <TableCell className="font-medium">{song.title}</TableCell>
                                                        <TableCell>{song.genre}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="ghost" size="sm" onClick={() => setSongToEdit(song)}>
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
                                        <p className="text-muted-foreground">You have no unreleased songs to distribute.</p>
                                        <p className="text-xs">Go to the "Create" tab to write some music!</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Live Releases</CardTitle>
                                <CardDescription>Manage your songs currently on streaming platforms.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {releasedSongs.length > 0 ? (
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
                                                {releasedSongs.map((song) => (
                                                    <TableRow key={song.title}>
                                                        <TableCell className="font-medium">{song.title}</TableCell>
                                                        <TableCell>{song.streams?.toLocaleString() || 0}</TableCell>
                                                        <TableCell className="text-right">
                                                            <AlertDialog>
                                                                <AlertDialogTrigger asChild>
                                                                    <Button variant="destructive" size="sm">
                                                                        <DownloadCloud className="w-4 h-4 mr-2" />
                                                                        Take Down
                                                                    </Button>
                                                                </AlertDialogTrigger>
                                                                <AlertDialogContent>
                                                                    <AlertDialogHeader>
                                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                        <AlertDialogDescription>
                                                                            Taking down "{song.title}" will remove it from all streaming platforms and stop all royalty generation. This action cannot be undone.
                                                                        </AlertDialogDescription>
                                                                    </AlertDialogHeader>
                                                                    <AlertDialogFooter>
                                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                        <AlertDialogAction onClick={() => onTakeDownSong(song.title)}>Confirm Takedown</AlertDialogAction>
                                                                    </AlertDialogFooter>
                                                                </AlertDialogContent>
                                                            </AlertDialog>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground">No songs are currently live.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>


                        <Card>
                            <CardHeader>
                                <CardTitle>Scheduled Releases</CardTitle>
                                <CardDescription>Your upcoming releases.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {scheduledSongs.length > 0 ? (
                                    <div className="border rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Cover</TableHead>
                                                    <TableHead>Release Day</TableHead>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Genre</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {scheduledSongs.sort((a,b) => a.releaseDay - b.releaseDay).map((item) => (
                                                    <TableRow key={item.song.title}>
                                                         <TableCell>
                                                            <Image 
                                                                src={item.song.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''} 
                                                                alt={item.song.title}
                                                                width={40}
                                                                height={40}
                                                                className="w-10 h-10 object-cover rounded-md"
                                                            />
                                                        </TableCell>
                                                        <TableCell>Day {item.releaseDay}</TableCell>
                                                        <TableCell className="font-medium">{item.song.title}</TableCell>
                                                        <TableCell>{item.song.genre}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground">No songs scheduled for release.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="leaked" className="mt-4 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Leaked Songs</CardTitle>
                                <CardDescription>Songs that have been leaked online. You can choose to release them immediately.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {leakedSongs.length > 0 ? (
                                    <div className="border rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Genre</TableHead>
                                                    <TableHead className="text-right">Action</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {leakedSongs.map((song) => (
                                                    <TableRow key={song.title}>
                                                        <TableCell className="font-medium">{song.title}</TableCell>
                                                        <TableCell>{song.genre}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="destructive" size="sm" onClick={() => setSongToEdit(song)}>
                                                                <Rocket className="w-4 h-4 mr-2" />
                                                                Rush Release
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground">No songs have been leaked. Your security is holding up!</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="marketing" className="mt-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            {marketingCampaigns.map(campaign => (
                                <Card key={campaign.id} className="flex flex-col">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{campaign.name}</CardTitle>
                                        <CardDescription>{campaign.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex flex-col flex-grow justify-between gap-4 pt-4">
                                        <div className="space-y-2">
                                            <Label htmlFor={`song-select-${campaign.id}`}>Select a song to promote</Label>
                                            <Select
                                                value={selectedSongForCampaign[campaign.id] || ''}
                                                onValueChange={(value) => {
                                                    setSelectedSongForCampaign(prev => ({...prev, [campaign.id]: value}))
                                                }}
                                            >
                                                <SelectTrigger id={`song-select-${campaign.id}`}>
                                                    <SelectValue placeholder="Select a song" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {releasedSongs.length > 0 ? (
                                                        releasedSongs.map(song => (
                                                            <SelectItem key={song.title} value={song.title}>{song.title}</SelectItem>
                                                        ))
                                                    ) : (
                                                        <div className="p-2 text-sm text-muted-foreground">No released songs available.</div>
                                                    )}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <p className="font-bold text-primary">${campaign.cost.toLocaleString()}</p>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                     <Button 
                                                        className="mt-4 w-full" 
                                                        variant="outline"
                                                        disabled={runningCampaigns.includes(campaign.id) || !selectedSongForCampaign[campaign.id]}
                                                    >
                                                        {runningCampaigns.includes(campaign.id) ? (
                                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                        ) : (
                                                            <Megaphone className="w-4 h-4 mr-2" />
                                                        )}
                                                        {runningCampaigns.includes(campaign.id) ? 'Running...' : 'Select Package'}
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                    <AlertDialogTitle>Confirm Marketing Campaign</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Are you sure you want to purchase the "{campaign.name}" package for "${campaign.cost.toLocaleString()}" for the song "{selectedSongForCampaign[campaign.id]}"? This action cannot be undone.
                                                    </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleRunCampaign(campaign.id, campaign.cost)}>
                                                        Run Campaign
                                                    </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="royalties" className="mt-4">
                         <Card>
                            <CardHeader>
                                <CardTitle>Royalty Tracking</CardTitle>
                                <CardDescription>January - June 2024</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                                    <RechartsBarChart accessibilityLayer data={chartData}>
                                        <Bar dataKey="earnings" fill="var(--color-earnings)" radius={4} />
                                        <ChartTooltip
                                            cursor={false}
                                            content={<ChartTooltipContent hideLabel />}
                                        />
                                    </RechartsBarChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
};

interface MusicDistributionProps {
    unreleasedSongs: Song[];
    releasedSongs: Song[];
    scheduledSongs: ScheduledSong[];
    onScheduleSong: (song: Song, releaseDay: number) => void;
    onTakeDownSong: (songTitle: string) => void;
    currentDay: number;
    onSetDistributor: (distributorName: string) => void;
    distributor?: string;
    distributorSubscriptionEndDay?: number;
    onRunCampaign: (songTitle: string, campaignId: string, cost: number) => void;
}

export default function MusicDistribution({ unreleasedSongs, releasedSongs, scheduledSongs, onScheduleSong, onTakeDownSong, currentDay, onSetDistributor, distributor, distributorSubscriptionEndDay, onRunCampaign }: MusicDistributionProps) {
  const [selectedDistributor, setSelectedDistributor] = useState<string | null>(distributor || null);
  
  const handleSelectPartner = (name: string) => {
    onSetDistributor(name);
    setSelectedDistributor(name);
  };

  // This effect ensures that if the distributor is cleared from the main state (e.g., subscription expires),
  // this component's view resets.
  useState(() => {
      setSelectedDistributor(distributor || null);
  });

  const handleBackToSelection = () => {
    // This function is for UI navigation and doesn't clear the partnership
    setSelectedDistributor(null);
  };
  
  if (selectedDistributor && distributor) {
    return <DistributionDashboard 
        partnerName={selectedDistributor} 
        unreleasedSongs={unreleasedSongs} 
        releasedSongs={releasedSongs}
        scheduledSongs={scheduledSongs} 
        onScheduleSong={onScheduleSong}
        onTakeDownSong={onTakeDownSong}
        currentDay={currentDay}
        onRunCampaign={onRunCampaign}
        onBack={() => setSelectedDistributor(null)} // Go back to selection without ending partnership
    />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Music Distribution</CardTitle>
        <CardDescription>Choose a partner to release your music to the world's biggest streaming platforms.</CardDescription>
        {distributor && distributorSubscriptionEndDay && (
            <CardDescription className="pt-2 text-primary">
                Your partnership with {distributor} ends on Day {distributorSubscriptionEndDay}.
            </CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {distributors.map((distro, index) => (
            <Card key={index} className="flex flex-col md:flex-row items-start p-4 gap-4">
                <div className="flex-grow">
                    <h3 className="font-bold text-lg">{distro.name}</h3>
                    <p className="text-sm text-muted-foreground">{distro.description}</p>
                    <p className="text-sm font-semibold mt-2">Fee: {distro.fee}</p>
                </div>
                <div className="w-full md:w-auto flex-shrink-0">
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" className="w-full" disabled={!!distributor && distributor !== distro.name}>
                                {distributor === distro.name ? (<><CheckCircle className="w-4 h-4 mr-2" />Manage Partnership</>) : (<><CheckCircle className="w-4 h-4 mr-2" />Select Partner</>)}
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Confirm Partnership</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to partner with {distro.name}? Their fee is {distro.fee}. This partnership will last for 28 days.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleSelectPartner(distro.name)}>Confirm</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
