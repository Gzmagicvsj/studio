

"use client";

import { Guitar, Map, BarChart4, Users, ListMusic, Rocket, CalendarDays, CalendarCheck, Check, X, Menu, Building, Smartphone, Wifi, BatteryFull, Instagram, UploadCloud, Music, Radio, Podcast } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ArtistPersona, Song, GameEvent, Property } from '@/lib/types';
import MusicCreation from './music-creation';
import TourManager from './tour-manager';
import PerformanceSim from './performance-sim';
import FanManagement from './fan-management';
import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from './ui/sheet';
import PropertyMarket from './property-market';
import SocialFeed from './social-feed';
import MusicDistribution from './music-distribution';
import AmplifyApp from './amplify-app';


interface ArtistDashboardProps {
  persona: ArtistPersona;
}

const potentialEvents = [
    "A popular blog wants to write a review of your last song.",
    "You got a shoutout from a bigger artist on social media!",
    "A new producer wants to collaborate.",
    "A local radio station wants to interview you.",
    "You've been invited to perform at a small local festival.",
    "A brand wants to feature your song in an ad.",
];

const popularityMultipliers = {
    'Rising Star': { followers: 100, streams: 500, earnings: 1000 },
    'Established Act': { followers: 1000, streams: 5000, earnings: 10000 },
    'Global Superstar': { followers: 10000, streams: 50000, earnings: 50000 },
};


export default function ArtistDashboard({ persona }: ArtistDashboardProps) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [releasedSongs, setReleasedSongs] = useState<Song[]>([]);
  const { toast } = useToast();
  const [currentDay, setCurrentDay] = useState(1);
  const [events, setEvents] = useState<GameEvent[]>([]);
  const [money, setMoney] = useState(50000);
  const [ownedProperties, setOwnedProperties] = useState<Property[]>([]);
  const [currentTime, setCurrentTime] = useState('');
  const [currentApp, setCurrentApp] = useState<'home' | 'stagegram' | 'amplify'>('home');
  const [followers, setFollowers] = useState(1200);
  const [monthlyListeners, setMonthlyListeners] = useState(15000);


  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleSongSaved = (song: Song) => {
    setSongs(prevSongs => [...prevSongs, song]);
  };

  const handleReleaseSong = (songTitle: string) => {
    const songToRelease = songs.find(s => s.title === songTitle);
    if (!songToRelease) return;

    const multiplier = popularityMultipliers[persona.popularity] || popularityMultipliers['Rising Star'];
    const earnings = Math.floor(Math.random() * multiplier.earnings) + (multiplier.earnings / 2);
    setMoney(prevMoney => prevMoney + earnings);

    toast({
        title: "Song Released!",
        description: `"${songTitle}" is out! You earned $${earnings.toLocaleString()}. It's now live on Amplify.`,
    });

    const newStreamCount = Math.floor(Math.random() * 500000) + 100000;
    const songWithStreams = { ...songToRelease, streams: newStreamCount };

    setReleasedSongs(prevSongs => [...prevSongs, songWithStreams]);
    setSongs(prevSongs => prevSongs.filter(s => s.title !== songTitle));
  }

  const handleNextDay = () => {
    const newDay = currentDay + 1;
    setCurrentDay(newDay);

    const multiplier = popularityMultipliers[persona.popularity] || popularityMultipliers['Rising Star'];
    
    // Update followers and listeners
    const newFollowers = Math.floor(Math.random() * multiplier.followers) + (multiplier.followers / 5);
    const newListeners = Math.floor(Math.random() * multiplier.streams) + (multiplier.streams / 5);
    setFollowers(f => f + newFollowers);
    setMonthlyListeners(l => l + newListeners);

    // Update streams for each released song
    setReleasedSongs(prevSongs => 
        prevSongs.map(song => {
            const dailyStreams = Math.floor(Math.random() * multiplier.streams * 0.1) + (multiplier.streams * 0.05);
            return {
                ...song,
                streams: (song.streams || 0) + dailyStreams,
            };
        })
    );
    
    // 50% chance of a new event
    if (Math.random() > 0.5) {
        const randomEventDescription = potentialEvents[Math.floor(Math.random() * potentialEvents.length)];
        const newEvent: GameEvent = {
            id: Date.now(),
            day: newDay,
            description: randomEventDescription,
            status: 'new'
        };
        setEvents(prevEvents => [newEvent, ...prevEvents]);
        toast({
            title: `New Event on Day ${newDay}!`,
            description: "Check the Events tab for a new opportunity.",
        });
    } else {
        toast({
            title: `Day ${newDay}`,
            description: `Gained ${newFollowers.toLocaleString()} followers and ${newListeners.toLocaleString()} listeners.`,
        });
    }
  };

  const handleEventResponse = (eventId: number, response: 'accepted' | 'declined') => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    let eventToastDescription = `You've ${response} the event.`;

    if (response === 'accepted') {
      const earnings = Math.floor(Math.random() * 5000) + 1000;
      setMoney(prevMoney => prevMoney + earnings);
      eventToastDescription += ` You earned $${earnings.toLocaleString()}.`;
    }

    setEvents(prevEvents => prevEvents.map(e => 
        e.id === eventId ? { ...e, status: response } : e
    ));

    toast({
        title: `Event ${response.charAt(0).toUpperCase() + response.slice(1)}`,
        description: eventToastDescription,
    });
  };

  const handleBuyProperty = (property: Property) => {
    if (money >= property.price) {
        setMoney(m => m - property.price);
        setOwnedProperties(p => [...p, property]);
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
  };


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

  const PhoneHomeScreen = ({ onOpenApp }: { onOpenApp: (app: 'stagegram' | 'amplify') => void }) => (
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
        <TourManager persona={persona} />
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
            <SocialFeed persona={persona} followers={followers} />
          </div>
        )}
        {currentApp === 'amplify' && (
          <div>
            <Button onClick={() => setCurrentApp('home')} variant="ghost" className="mb-2">
              &larr; Back to Home Screen
            </Button>
            <AmplifyApp persona={persona} releasedSongs={releasedSongs} monthlyListeners={monthlyListeners} />
          </div>
        )}
      </TabsContent>
      <TabsContent value="distribution" forceMount hidden={activeTab !== 'distribution'}>
        <MusicDistribution unreleasedSongs={songs} onReleaseSong={handleReleaseSong} />
      </TabsContent>
      <TabsContent value="performance" forceMount hidden={activeTab !== 'performance'}>
        <PerformanceSim />
      </TabsContent>
      <TabsContent value="fans" forceMount hidden={activeTab !== 'fans'}>
        <FanManagement />
      </TabsContent>
    </>
  );

  const NavLink = ({ value, icon, children, badgeCount, closeSheet }: { value: string, icon: React.ReactNode, children: React.ReactNode, badgeCount?: number, closeSheet?: () => void }) => (
    <TabsTrigger value={value} className="w-full justify-start gap-2" onClick={() => {
      setActiveTab(value);
      if (closeSheet) closeSheet();
    }}>
      {icon}
      <span>{children}</span>
      {badgeCount > 0 && <Badge variant="destructive" className="ml-auto">{badgeCount}</Badge>}
    </TabsTrigger>
  );

  const navLinks = (closeSheet?: () => void) => (
    <TabsList
      orientation="vertical"
      className="bg-transparent border-none p-0 h-auto w-full flex flex-col items-start gap-1"
      aria-orientation="vertical"
    >
      <NavLink value="music" icon={<Guitar />} closeSheet={closeSheet}>Create</NavLink>
      <NavLink value="unreleased" icon={<ListMusic />} closeSheet={closeSheet}>Unreleased</NavLink>
      <NavLink value="distribution" icon={<UploadCloud />} closeSheet={closeSheet}>Distribution</NavLink>
      <NavLink value="events" icon={<CalendarCheck />} badgeCount={newEventCount} closeSheet={closeSheet}>Events</NavLink>
      <NavLink value="tour" icon={<Map />} closeSheet={closeSheet}>Tour</NavLink>
      <NavLink value="properties" icon={<Building />} closeSheet={closeSheet}>Properties</NavLink>
      <NavLink value="phone" icon={<Smartphone />} closeSheet={closeSheet}>Phone</NavLink>
      <NavLink value="performance" icon={<BarChart4 />} closeSheet={closeSheet}>Performance</NavLink>
      <NavLink value="fans" icon={<Users />} closeSheet={closeSheet}>Fans</NavLink>
    </TabsList>
  );
  
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    // Reset to home screen when switching to the phone tab
    if (activeTab === 'phone') {
      setCurrentApp('home');
    }
  }, [activeTab]);

  return (
    <Tabs defaultValue="music" value={activeTab} onValueChange={setActiveTab} className="w-full">
      <div className="md:grid md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] gap-6 md:gap-8">
        <aside className="hidden md:flex flex-col gap-4 py-4 md:py-6">
          <header className="px-2">
            <h2 className="text-2xl font-bold tracking-tight text-primary font-headline">{persona.name}</h2>
            <p className="text-muted-foreground">{persona.genre} | {persona.popularity}</p>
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
                      {persona.genre} | {persona.popularity}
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
              <div className="font-bold text-lg hidden md:block">Day {currentDay}</div>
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
}

    