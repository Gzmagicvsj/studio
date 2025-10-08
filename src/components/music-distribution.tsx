
"use client";

import * as React from 'react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { CheckCircle, Megaphone, DollarSign, Music, BarChart, Loader2, Rocket, ChevronLeft, ShieldAlert, DownloadCloud, Package, XCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar } from 'recharts';
import { BarChart as RechartsBarChart } from 'recharts';
import { useToast } from '@/hooks/use-toast';
import type { Song, ReleaseProject, RecordDeal } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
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
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Badge } from './ui/badge';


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

function ReleaseDetails({ project, onBack, onScheduleRelease, currentDay, currentDeal }: { project: ReleaseProject, onBack: () => void, onScheduleRelease: (project: ReleaseProject, releaseDay: number) => void, currentDay: number, currentDeal: RecordDeal | null }) {
    const { toast } = useToast();
    const [releaseDayOffset, setReleaseDayOffset] = useState<number | null>(null);
    const [writers, setWriters] = useState('');
    const [publisher, setPublisher] = useState(currentDeal ? `${currentDeal.name} Publishing` : '');

    const handleScheduleRelease = () => {
        if (releaseDayOffset === null) {
            toast({
                variant: 'destructive',
                title: 'Select a Release Option',
                description: 'Please choose when you want to release your project.'
            });
            return;
        }

        if (!writers || !publisher) {
            toast({
                variant: 'destructive',
                title: 'Missing Credits',
                description: 'Please fill out both Writers and Publisher fields.'
            });
            return;
        }

        const releaseDay = currentDay + releaseDayOffset;
        // Add credits to each song in the project
        const songsWithCredits = project.songs.map(song => ({
            ...song,
            credits: { writers, publisher }
        }));
        const projectWithCredits = { ...project, songs: songsWithCredits };
        
        onScheduleRelease(projectWithCredits, releaseDay);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <CardTitle>Release Details: {project.title}</CardTitle>
                        <CardDescription>Finalize the details before sending your {project.type} to the world.</CardDescription>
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
                     <p className="text-xs text-muted-foreground">These credits will be applied to all songs in this project.</p>
                    <div className="space-y-2">
                        <Label htmlFor="writers">Writers</Label>
                        <Input id="writers" placeholder="e.g., John Doe, Jane Smith" value={writers} onChange={(e) => setWriters(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="publisher">Publisher</Label>
                        <Input id="publisher" placeholder="e.g., Your Music Publishing" value={publisher} onChange={(e) => setPublisher(e.target.value)} disabled={!!currentDeal} />
                        {currentDeal && <p className="text-xs text-muted-foreground">Publisher is set by your label, {currentDeal.name}.</p>}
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
  unreleasedProjects: ReleaseProject[];
  releasedSongs: Song[];
  scheduledProjects: (ReleaseProject & { releaseDay: number })[];
  currentDay: number;
  onScheduleRelease: (project: ReleaseProject, releaseDay: number) => void;
  onTakeDownSong: (songTitle: string) => void;
  onBack: () => void;
  onCancelSubscription: () => void;
  currentDeal: RecordDeal | null;
}

function DistributionDashboard({ partnerName, unreleasedSongs, unreleasedProjects, releasedSongs, scheduledProjects, currentDay, onScheduleRelease, onTakeDownSong, onBack, onCancelSubscription, currentDeal }: DistributionDashboardProps) {
    const [projectToEdit, setProjectToEdit] = useState<ReleaseProject | null>(null);
    
    const handleReleaseSingle = (song: Song) => {
        const singleProject: ReleaseProject = {
            id: song.id, // Use song id for temporary project
            title: song.title,
            type: 'Album', // Singles are released as albums with one track on some platforms
            songs: [song],
            coverArt: getPlaceholderImage('playlist-cover')?.imageUrl,
        };
        setProjectToEdit(singleProject);
    };

    if (projectToEdit) {
        return <ReleaseDetails project={projectToEdit} onBack={() => setProjectToEdit(null)} onScheduleRelease={onScheduleRelease} currentDay={currentDay} currentDeal={currentDeal} />;
    }
    
    const songsInProjects = unreleasedProjects.flatMap(p => p.songs.map(s => s.id));
    const standaloneUnreleasedSongs = unreleasedSongs.filter(s => !songsInProjects.includes(s.id));

    // Ensure releasedSongs are unique before rendering
    const uniqueReleasedSongs = releasedSongs.filter((song, index, self) =>
        index === self.findIndex((s) => s.id === song.id)
    );

    return (
        <Card className="bg-background/50">
            <CardHeader>
                <div className="flex items-center gap-2 justify-between">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={onBack}>
                            <ChevronLeft className="w-5 h-5" />
                        </Button>
                        <div>
                            <CardTitle>Distribution Dashboard</CardTitle>
                            <CardDescription>Managing your releases with <span className="font-bold text-primary">{partnerName}</span>.</CardDescription>
                        </div>
                    </div>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                                <XCircle className="w-4 h-4 mr-2" />
                                Cancel
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Cancel Partnership?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to end your partnership with {partnerName}? Your songs will remain on streaming platforms, but you will need to select a new distributor to release new music.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Keep Partnership</AlertDialogCancel>
                                <AlertDialogAction onClick={onCancelSubscription}>End Partnership</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="releases">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="releases"><Package className="w-4 h-4 mr-2" />Projects</TabsTrigger>
                        <TabsTrigger value="stats"><BarChart className="w-4 h-4 mr-2" />Stats</TabsTrigger>
                        <TabsTrigger value="royalties"><DollarSign className="w-4 h-4 mr-2" />Royalties</TabsTrigger>
                    </TabsList>
                    <TabsContent value="releases" className="mt-4 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Schedule a Project Release</CardTitle>
                                <CardDescription>Select a project to distribute to streaming platforms.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {unreleasedProjects.length > 0 ? (
                                    <div className="border rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Type</TableHead>
                                                    <TableHead>Tracks</TableHead>
                                                    <TableHead className="text-right">Action</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {unreleasedProjects.map((project) => (
                                                    <TableRow key={project.id}>
                                                        <TableCell className="font-medium">{project.title}</TableCell>
                                                        <TableCell>{project.type}</TableCell>
                                                        <TableCell>{project.songs.length}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="ghost" size="sm" onClick={() => setProjectToEdit(project)}>
                                                                <Rocket className="w-4 h-4 mr-2" />
                                                                Release Project
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground">You have no unreleased projects to distribute.</p>
                                        <p className="text-xs">Go to the "Create" tab to compile an album, EP, or mixtape!</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardHeader>
                                <CardTitle>Schedule a Single Release</CardTitle>
                                <CardDescription>Release a standalone unreleased song.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {standaloneUnreleasedSongs.length > 0 ? (
                                    <div className="border rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead className="text-right">Action</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {standaloneUnreleasedSongs.map((song) => (
                                                    <TableRow key={song.id}>
                                                        <TableCell className="font-medium">{song.title}</TableCell>
                                                        <TableCell>{song.leaked && <Badge variant="destructive">Leaked</Badge>}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="ghost" size="sm" onClick={() => handleReleaseSingle(song)}>
                                                                <Rocket className="w-4 h-4 mr-2" />
                                                                Release Single
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground">You have no standalone unreleased songs.</p>
                                        <p className="text-xs">Go to the "Create" tab to write a new song!</p>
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
                                {uniqueReleasedSongs.length > 0 ? (
                                    <Accordion type="multiple" className="w-full">
                                        {[...unreleasedProjects, ...scheduledProjects].map(p => (
                                            p.songs.some(s => uniqueReleasedSongs.find(rs => rs.id === s.id)) && (
                                            <AccordionItem key={`live-${p.id}`} value={`project-${p.id}`}>
                                                <AccordionTrigger>
                                                    <div className="flex items-center gap-4">
                                                        <Image 
                                                            src={p.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                                                            alt={p.title}
                                                            width={40}
                                                            height={40}
                                                            className="w-10 h-10 object-cover rounded-md"
                                                        />
                                                        <div>
                                                            <p className="font-semibold text-left">{p.title}</p>
                                                            <p className="text-xs text-muted-foreground text-left">{p.type}</p>
                                                        </div>
                                                    </div>
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <Table>
                                                        <TableHeader>
                                                            <TableRow>
                                                                <TableHead>Title</TableHead>
                                                                <TableHead>Streams</TableHead>
                                                                <TableHead className="text-right">Action</TableHead>
                                                            </TableRow>
                                                        </TableHeader>
                                                        <TableBody>
                                                            {p.songs.map((song) => {
                                                                const releasedVersion = uniqueReleasedSongs.find(s => s.id === song.id);
                                                                if (!releasedVersion) return null;
                                                                return (
                                                                    <TableRow key={song.id}>
                                                                        <TableCell className="font-medium">{song.title}</TableCell>
                                                                        <TableCell>{releasedVersion.streams?.toLocaleString() || 0}</TableCell>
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
                                                                )
                                                            })}
                                                        </TableBody>
                                                    </Table>
                                                </AccordionContent>
                                            </AccordionItem>
                                            )
                                        ))}
                                    </Accordion>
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
                                {scheduledProjects.length > 0 ? (
                                    <div className="border rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Cover</TableHead>
                                                    <TableHead>Release Day</TableHead>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Type</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {scheduledProjects.sort((a,b) => a.releaseDay - b.releaseDay).map((item) => (
                                                    <TableRow key={item.id}>
                                                         <TableCell>
                                                            <Image 
                                                                src={item.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''} 
                                                                alt={item.title}
                                                                width={40}
                                                                height={40}
                                                                className="w-10 h-10 object-cover rounded-md"
                                                            />
                                                        </TableCell>
                                                        <TableCell>Day {item.releaseDay}</TableCell>
                                                        <TableCell className="font-medium">{item.title}</TableCell>
                                                        <TableCell>{item.type}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground">No projects scheduled for release.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="stats" className="mt-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Song Performance</CardTitle>
                                <CardDescription>Here's how your songs are performing on streaming platforms.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {uniqueReleasedSongs.length > 0 ? (
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Song Title</TableHead>
                                                <TableHead className="text-right">Total Streams</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {uniqueReleasedSongs.sort((a,b) => (b.streams || 0) - (a.streams || 0)).map(song => (
                                                <TableRow key={song.id}>
                                                    <TableCell className="font-medium">{song.title}</TableCell>
                                                    <TableCell className="text-right">{(song.streams || 0).toLocaleString()}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                ) : (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <p>No released songs to show stats for.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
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
    unreleasedProjects: ReleaseProject[];
    releasedSongs: Song[];
    scheduledProjects: (ReleaseProject & { releaseDay: number })[];
    onScheduleRelease: (project: ReleaseProject, releaseDay: number) => void;
    onTakeDownSong: (songTitle: string) => void;
    currentDay: number;
    onSetDistributor: (distributorName: string) => void;
    distributor?: string;
    distributorSubscriptionEndDay?: number;
    onCancelSubscription: () => void;
    currentDeal: RecordDeal | null;
}

export default function MusicDistribution({ unreleasedSongs, unreleasedProjects, releasedSongs, scheduledProjects, onScheduleRelease, onTakeDownSong, currentDay, onSetDistributor, distributor, distributorSubscriptionEndDay, onCancelSubscription, currentDeal }: MusicDistributionProps) {
  const [selectedDistributor, setSelectedDistributor] = useState<string | null>(distributor || null);
  
  const handleSelectPartner = (name: string) => {
    onSetDistributor(name);
    setSelectedDistributor(name);
  };
  
  // This effect ensures that if the distributor is cleared from the main state (e.g., subscription expires),
  // this component's view resets.
  React.useEffect(() => {
      setSelectedDistributor(distributor || null);
  }, [distributor]);
  
  if (selectedDistributor && distributor) {
    return <DistributionDashboard 
        partnerName={selectedDistributor}
        unreleasedSongs={unreleasedSongs} 
        unreleasedProjects={unreleasedProjects} 
        releasedSongs={releasedSongs}
        scheduledProjects={scheduledProjects} 
        onScheduleRelease={onScheduleRelease}
        onTakeDownSong={onTakeDownSong}
        currentDay={currentDay}
        onBack={() => setSelectedDistributor(null)} // Go back to selection without ending partnership
        onCancelSubscription={onCancelSubscription}
        currentDeal={currentDeal}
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

    