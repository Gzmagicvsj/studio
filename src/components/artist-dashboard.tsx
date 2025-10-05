

"use client";

import { Guitar, Map, BarChart4, Users, ListMusic, Rocket, CalendarDays, CalendarCheck, Check, X, Menu, Building, Smartphone, Wifi, BatteryFull, Instagram, UploadCloud, Music, Radio, Podcast, Play, Video as VideoIcon, Film } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ArtistPersona, Song, GameEvent, Property, ArtistStatus, ScheduledSong, GameState, Video } from '@/lib/types';
import MusicCreation from './music-creation';
import TourManager from './tour-manager';
import PerformanceSim from './performance-sim';
import FanManagement from './fan-management';
import { useState, useEffect, useCallback, memo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from './ui/sheet';
import PropertyMarket from './property-market';
import SocialFeed, { type SocialPost } from './social-feed';
import MusicDistribution from './music-distribution';
import AmplifyApp from './amplify-app';
import VidStreamApp from './vidstream-app';
import VideoProduction from './video-production';


interface ArtistDashboardProps {
  persona: ArtistPersona;
  initialState: GameState;
  onStateChange: (newState: GameState) => void;
}

const potentialEvents = [
    "A popular blog wants to write a review of your last song.",
    "You got a shoutout from a bigger artist on social media!",
    "A new producer wants to collaborate.",
    "A local radio station wants to interview you.",
    "You've been invited to perform at a small local festival.",
    "A brand wants to feature your song in an ad.",
];

const statusTiers = {
    'Unknown Artist':    { followers: 10,     streams: 50,     earnings: 100,  nextFollowerGoal: 1000 },
    'Local Act':         { followers: 100,    streams: 500,    earnings: 1000, nextFollowerGoal: 5000 },
    'Rising Star':       { followers: 1000,   streams: 5000,   earnings: 5000, nextFollowerGoal: 50000 },
    'Established Act':   { followers: 5000,  streams: 25000,  earnings: 10000, nextFollowerGoal: 250000 },
    'Mainstream Artist': { followers: 10000,  streams: 50000,  earnings: 25000, nextFollowerGoal: 1000000 },
    'Global Superstar':  { followers: 100000, streams: 500000, earnings: 100000, nextFollowerGoal: Infinity },
};

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const ArtistDashboard = memo(function ArtistDashboard({ persona, initialState, onStateChange }: ArtistDashboardProps) {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const { toast } = useToast();
  const [currentTime, setCurrentTime] = useState('');
  const [currentApp, setCurrentApp] = useState<'home' | 'stagegram' | 'amplify' | 'vidstream'>('home');
  
  useEffect(() => {
    onStateChange(gameState);
  }, [gameState, onStateChange]);


  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleSongSaved = useCallback((song: Song) => {
    setGameState(prev => ({...prev, songs: [...prev.songs, song]}));
  }, []);

  const handleShootVideo = useCallback((songTitle: string) => {
    const multiplier = statusTiers[gameState.artistStatus];
    const newVideo: Video = {
      songTitle,
      views: Math.floor(Math.random() * multiplier.streams * 100) + (multiplier.streams * 20),
      likes: Math.floor(Math.random() * multiplier.streams * 10) + (multiplier.streams * 2),
      comments: [],
    };
    setGameState(prev => ({
      ...prev,
      videos: [...prev.videos, newVideo]
    }));
  }, [gameState.artistStatus]);


  const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

  const handleScheduleSong = useCallback((songTitle: string, releaseDay: number) => {
    const songToSchedule = gameState.songs.find(s => s.title === songTitle);
    if (!songToSchedule) return;

    const preOrderLink = `${slugify(persona.name)}.ink/${slugify(songToSchedule.title)}`;
    
    const newScheduledSong = { song: songToSchedule, releaseDay, preOrderLink };
    
    const newPost: SocialPost = {
        id: Date.now(),
        user: { name: persona.name, avatar: 'persona' },
        caption: `BIG NEWS! My new single "${songToSchedule.title}" is coming out on Day ${releaseDay}. Pre-save it now! Let's get this to #1! ${preOrderLink}`,
        likes: 0,
        comments: [],
    };

    setGameState(prev => ({
        ...prev,
        scheduledSongs: [...prev.scheduledSongs, newScheduledSong],
        songs: prev.songs.filter(s => s.title !== songTitle),
        socialPosts: [newPost, ...prev.socialPosts]
    }));

    toast({
      title: 'Song Scheduled!',
      description: `"${songTitle}" is scheduled for release on Day ${releaseDay}. Pre-order link is live!`,
    });
  }, [gameState.songs, persona.name, toast]);

  const handleNextDay = useCallback(() => {
    setGameState(prev => {
        let newGameState = {...prev};
        const newDay = newGameState.currentDay + 1;
        newGameState.currentDay = newDay;

        // Check for and release scheduled songs
        const songsToReleaseToday = newGameState.scheduledSongs.filter(s => s.releaseDay === newDay);
        if (songsToReleaseToday.length > 0) {
            songsToReleaseToday.forEach(scheduledSong => {
                const multiplier = statusTiers[newGameState.artistStatus];
                const earnings = Math.floor(Math.random() * multiplier.earnings) + (multiplier.earnings / 2);
                newGameState.accumulatedRoyalties += earnings;

                toast({
                    title: "Song Released!",
                    description: `"${scheduledSong.song.title}" is out! Royalties of $${earnings.toLocaleString()} will be paid out at the end of the month.`,
                });

                const newStreamCount = Math.floor(Math.random() * multiplier.streams * 50) + (multiplier.streams * 10);
                const songWithStreams = { ...scheduledSong.song, streams: newStreamCount };
                newGameState.releasedSongs = [...newGameState.releasedSongs, songWithStreams];
            });
            newGameState.scheduledSongs = newGameState.scheduledSongs.filter(s => s.releaseDay !== newDay);
        }

        const multiplier = statusTiers[newGameState.artistStatus];
        
        const newFollowers = Math.floor(Math.random() * multiplier.followers) + Math.floor(multiplier.followers / 5);
        const newListeners = Math.floor(Math.random() * multiplier.streams) + Math.floor(multiplier.streams / 5);
        
        newGameState.followers += newFollowers;
        newGameState.monthlyListeners += newListeners;

        // Month-end payout (every 4 weeks / 28 days)
        if (newDay % 28 === 0) {
            newGameState.money += newGameState.accumulatedRoyalties;
            toast({
                title: "Payday!",
                description: `You received $${newGameState.accumulatedRoyalties.toLocaleString()} in royalties for the month.`,
                className: "bg-accent text-accent-foreground border-accent",
            });
            newGameState.accumulatedRoyalties = 0;
        }

        // Check for status upgrade
        const currentTier = statusTiers[newGameState.artistStatus];
        const nextStatusIndex = Object.keys(statusTiers).indexOf(newGameState.artistStatus) + 1;
        if (nextStatusIndex < Object.keys(statusTiers).length) {
            const nextStatusName = Object.keys(statusTiers)[nextStatusIndex] as ArtistStatus;
            if (newGameState.followers >= currentTier.nextFollowerGoal) {
                newGameState.artistStatus = nextStatusName;
                toast({
                    title: "Status Upgrade!",
                    description: `Congratulations! You are now a ${nextStatusName}!`,
                    className: "bg-accent text-accent-foreground border-accent",
                });
            }
        }
        
        newGameState.releasedSongs = newGameState.releasedSongs.map(song => {
            const dailyStreams = Math.floor(Math.random() * multiplier.streams * 0.1) + (multiplier.streams * 0.05);
            const royaltyShare = dailyStreams * 0.005; // Example royalty rate
            newGameState.accumulatedRoyalties += royaltyShare;
            return {
                ...song,
                streams: (song.streams || 0) + dailyStreams,
            };
        });

        // Daily video views increase
        newGameState.videos = newGameState.videos.map(video => {
            const dailyViews = Math.floor(Math.random() * multiplier.streams * 0.2) + (multiplier.streams * 0.1);
             return {
                ...video,
                views: video.views + dailyViews,
             }
        });
        
        if (Math.random() > 0.5) {
            const randomEventDescription = potentialEvents[Math.floor(Math.random() * potentialEvents.length)];
            const newEvent: GameEvent = {
                id: Date.now(),
                day: newDay,
                description: randomEventDescription,
                status: 'new'
            };
            newGameState.events = [newEvent, ...newGameState.events];
            toast({
                title: `New Event on Day ${newDay}!`,
                description: "Check the Events tab for a new opportunity.",
            });
        } else {
            toast({
                title: `Day ${newDay}`,
                description: `Gained ${newFollowers.toLocaleString()} followers and ${newListeners.toLocaleString()} new listeners.`,
            });
        }
        return newGameState;
    });
  }, [toast]);

  const handleEventResponse = useCallback((eventId: number, response: 'accepted' | 'declined') => {
    const event = gameState.events.find(e => e.id === eventId);
    if (!event) return;

    let eventToastDescription = `You've ${response} the event.`;
    
    let moneyGained = 0;

    if (response === 'accepted') {
      const multiplier = statusTiers[gameState.artistStatus];
      const earnings = Math.floor(Math.random() * multiplier.earnings * 2) + multiplier.earnings;
      moneyGained = earnings;
      eventToastDescription += ` You earned $${earnings.toLocaleString()}.`;
    }

    setGameState(prev => ({
        ...prev,
        events: prev.events.map(e => e.id === eventId ? { ...e, status: response } : e),
        money: prev.money + moneyGained,
    }));

    toast({
        title: `Event ${response.charAt(0).toUpperCase() + response.slice(1)}`,
        description: eventToastDescription,
    });
  }, [gameState.events, gameState.artistStatus, toast]);

  const handleBuyProperty = useCallback((property: Property) => {
    if (gameState.money >= property.price) {
        setGameState(prev => ({
            ...prev,
            money: prev.money - property.price,
            ownedProperties: [...prev.ownedProperties, property],
        }));
        toast({
            title: "Property Purchased!",
            description: `Congratulations on your new ${property.name}!`,
        });
    } else {
        toast({
            variant: "destructive",
            title: "Insufficient Funds",
            description: `You can't afford the ${property.name}.`,
        });
    }
  }, [gameState.money, toast]);


  const { songs, releasedSongs, videos, currentDay, events, money, ownedProperties, followers, monthlyListeners, artistStatus, scheduledSongs, socialPosts } = gameState;
  const newEventCount = events.filter(e => e.status === 'new').length;
  const [activeTab, setActiveTab] = useState('music');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const AppIcon = ({ name, icon, bgColor, onClick }: { name: string, icon: React.ReactNode, bgColor: string, onClick?: () => void }) => (
    <div 
        onClick={onClick}
        className="flex flex-col items-center gap-1 cursor-pointer group"
    >
        <div className={`w-16 h-16 rounded-xl ${bgColor} flex items-center justify-center transition-transform group-hover:scale-110`}>
            {icon}
        </div>
        <span className="text-white text-xs font-semibold shadow-black [text-shadow:_0_1px_2px_var(--tw-shadow-color)]">{name}</span>
    </div>
  );

  const PhoneHomeScreen = ({ onOpenApp }: { onOpenApp: (app: 'stagegram' | 'amplify' | 'vidstream') => void }) => (
    <div className="bg-black w-full max-w-md mx-auto rounded-3xl border-8 border-zinc-800 shadow-2xl overflow-hidden">
      <div className="p-2 bg-black flex justify-between items-center text-white text-xs">
          <span className="font-bold">{currentTime}</span>
          <div className="w-1/3 h-6 bg-black rounded-full absolute left-1/2 -translate-x-1/2"></div>
          <div className="flex items-center gap-1">
              <Wifi size={14} />
              <BatteryFull size={14} />
          </div>
      </div>
      <div className="h-[700px] bg-cover bg-center p-4 flex flex-col justify-between" style={{backgroundImage: "url('https://picsum.photos/seed/phonebg/400/700')"}}>
          <div className="grid grid-cols-4 gap-4">
              <AppIcon name="StageGram" icon={<Instagram className="w-10 h-10 text-white" />} bgColor="bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600" onClick={() => onOpenApp('stagegram')} />
              <AppIcon name="Amplify" icon={<Music className="w-10 h-10 text-white" />} bgColor="bg-green-500" onClick={() => onOpenApp('amplify')} />
              <AppIcon name="VidStream" icon={<VideoIcon className="w-10 h-10 text-white" />} bgColor="bg-red-600" onClick={() => onOpenApp('vidstream')} />
              <AppIcon name="Beatwave" icon={<Radio className="w-10 h-10 text-white" />} bgColor="bg-blue-500" />
              <AppIcon name="SoundScape" icon={<Podcast className="w-10 h-10 text-white" />} bgColor="bg-orange-500" />
          </div>
          <div className="bg-white/20 backdrop-blur-md p-2 rounded-2xl grid grid-cols-4 gap-2">
              {/* Dock Icons */}
          </div>
      </div>
    </div>
  );

  const DashboardContent = () => (
    <>
      <TabsContent value="music" forceMount hidden={activeTab !== 'music'}>
        <MusicCreation persona={persona} onSongSaved={handleSongSaved} />
      </TabsContent>
      <TabsContent value="video" forceMount hidden={activeTab !== 'video'}>
          <VideoProduction releasedSongs={releasedSongs} videos={videos} onShootVideo={handleShootVideo} />
      </TabsContent>
      <TabsContent value="unreleased" forceMount hidden={activeTab !== 'unreleased'}>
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
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {songs.map((song, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{song.title}</TableCell>
                        <TableCell>{song.genre}</TableCell>
                        <TableCell>{song.producer}</TableCell>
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
      <TabsContent value="events" forceMount hidden={activeTab !== 'events'}>
        <Card>
          <CardHeader>
            <CardTitle>Career Events</CardTitle>
            <CardDescription>Opportunities and happenings in your music career.</CardDescription>
          </CardHeader>
          <CardContent>
            {events.length > 0 ? (
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Day</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {events.map((event) => (
                      <TableRow key={event.id}>
                        <TableCell>{event.day}</TableCell>
                        <TableCell className="font-medium">{event.description}</TableCell>
                        <TableCell>
                          <Badge variant={event.status === 'new' ? 'secondary' : event.status === 'accepted' ? 'default' : 'destructive'}>
                            {event.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          {event.status === 'new' ? (
                            <>
                              <Button size="sm" variant="outline" onClick={() => handleEventResponse(event.id, 'accepted')}>
                                <Check className="w-4 h-4 mr-2" /> Accept
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => handleEventResponse(event.id, 'declined')}>
                                <X className="w-4 h-4 mr-2" /> Decline
                              </Button>
                            </>
                          ) : (
                            <span className="text-xs text-muted-foreground">Responded</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No new events. Keep making music to get noticed!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="tour" forceMount hidden={activeTab !== 'tour'}>
        <TourManager persona={persona} artistStatus={artistStatus} />
      </TabsContent>
       <TabsContent value="properties" forceMount hidden={activeTab !== 'properties'}>
        <PropertyMarket money={money} ownedProperties={ownedProperties} onBuyProperty={handleBuyProperty} />
      </TabsContent>
       <TabsContent value="phone" forceMount hidden={activeTab !== 'phone'}>
        {currentApp === 'home' && <PhoneHomeScreen onOpenApp={setCurrentApp} />}
        {currentApp === 'stagegram' && (
          <div>
            <Button onClick={() => setCurrentApp('home')} variant="ghost" className="mb-2">
              &larr; Back to Home Screen
            </Button>
            <SocialFeed persona={persona} followers={followers} initialPosts={socialPosts} />
          </div>
        )}
        {currentApp === 'amplify' && (
          <div>
            <Button onClick={() => setCurrentApp('home')} variant="ghost" className="mb-2">
              &larr; Back to Home Screen
            </Button>
            <AmplifyApp 
              persona={persona} 
              releasedSongs={releasedSongs} 
              scheduledSongs={scheduledSongs}
              monthlyListeners={monthlyListeners} 
            />
          </div>
        )}
         {currentApp === 'vidstream' && (
          <div>
            <Button onClick={() => setCurrentApp('home')} variant="ghost" className="mb-2">
              &larr; Back to Home Screen
            </Button>
            <VidStreamApp persona={persona} videos={videos} />
          </div>
        )}
      </TabsContent>
      <TabsContent value="distribution" forceMount hidden={activeTab !== 'distribution'}>
        <MusicDistribution 
            unreleasedSongs={songs} 
            scheduledSongs={scheduledSongs}
            onScheduleSong={handleScheduleSong}
            currentDay={currentDay}
        />
      </TabsContent>
      <TabsContent value="performance" forceMount hidden={activeTab !== 'performance'}>
        <PerformanceSim />
      </TabsContent>
      <TabsContent value="fans" forceMount hidden={activeTab !== 'fans'}>
        <FanManagement />
      </TabsContent>
    </>
  );

  const NavLink = ({ value, icon, children, badgeCount }: { value: string, icon: React.ReactNode, children: React.ReactNode, badgeCount?: number, closeSheet?: () => void }) => {
    const { closeSheet } = (NavLink as any).context || {};
    return (
      <TabsTrigger value={value} className="w-full justify-start gap-2" onClick={() => {
        setActiveTab(value);
        if (closeSheet) closeSheet();
      }}>
        {icon}
        <span>{children}</span>
        {badgeCount !== undefined && badgeCount > 0 && <Badge variant="destructive" className="ml-auto">{badgeCount}</Badge>}
      </TabsTrigger>
    );
  };
  

  const navLinks = (closeSheet?: () => void) => {
    (NavLink as any).context = { closeSheet };
    return (
        <TabsList
          orientation="vertical"
          className="bg-transparent border-none p-0 h-auto w-full flex flex-col items-start gap-1"
          aria-orientation="vertical"
        >
          <NavLink value="music" icon={<Guitar />}>Create</NavLink>
          <NavLink value="video" icon={<Film />}>Video</NavLink>
          <NavLink value="unreleased" icon={<ListMusic />}>Unreleased</NavLink>
          <NavLink value="distribution" icon={<UploadCloud />}>Distribution</NavLink>
          <NavLink value="events" icon={<CalendarCheck />} badgeCount={newEventCount}>Events</NavLink>
          <NavLink value="tour" icon={<Map />}>Tour</NavLink>
          <NavLink value="properties" icon={<Building />}>Properties</NavLink>
          <NavLink value="phone" icon={<Smartphone />}>Phone</NavLink>
          <NavLink value="performance" icon={<BarChart4 />}>Performance</NavLink>
          <NavLink value="fans" icon={<Users />}>Fans</NavLink>
        </TabsList>
    );
  };
  
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    if (activeTab === 'phone') {
      setCurrentApp('home');
    }
  }, [activeTab]);

  const weekNumber = Math.floor((currentDay - 1) / 7) + 1;
  const dayName = daysOfWeek[(currentDay - 1) % 7];

  return (
    <Tabs defaultValue="music" value={activeTab} onValueChange={setActiveTab} className="w-full">
      <div className="md:grid md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] gap-6 md:gap-8">
        <aside className="hidden md:flex flex-col gap-4 py-4 md:py-6">
          <header className="px-2">
            <h2 className="text-2xl font-bold tracking-tight text-primary font-headline">{persona.name}</h2>
            <p className="text-muted-foreground">{persona.genre} | {artistStatus}</p>
          </header>
          <nav className="flex flex-col gap-4">
            {navLinks()}
          </nav>
        </aside>

        <main className="py-4 md:py-6 space-y-6">
          <div className="flex items-center justify-between gap-4 md:border-b md:pb-4">
            <div className="md:hidden">
              <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px] p-0">
                  <SheetHeader className="p-4 border-b">
                    <SheetTitle className="text-2xl font-bold tracking-tight text-primary font-headline text-left">{persona.name}</SheetTitle>
                    <SheetDescription className="text-left">
                      {persona.genre} | {artistStatus}
                    </SheetDescription>
                  </SheetHeader>
                  <nav className="flex flex-col gap-1 p-2">
                    {navLinks(() => setIsSheetOpen(false))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
            <div className="flex items-center gap-4">
                {isClient && (
                    <div className="font-bold text-lg bg-card px-4 py-2 rounded-lg">
                        ${money.toLocaleString()}
                    </div>
                )}
                <div className="font-bold text-lg hidden md:block">
                    {dayName}, Week {weekNumber}
                </div>
               <Button onClick={handleNextDay} size="sm">
                <CalendarDays className="w-4 h-4 mr-2" />
                Next Day
              </Button>
            </div>
          </div>
          <DashboardContent />
        </main>
      </div>
    </Tabs>
  );
});
export default ArtistDashboard;
