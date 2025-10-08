

"use client";

import { Home, Library, Music, Search, User, ArrowLeft, Play, Clock, Plus, Download, MoreHorizontal, Heart, Shuffle, Shirt } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';
import type { ArtistPersona, Song, ReleaseProject, MerchItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from './ui/progress';
import { useState, memo, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { MoreHorizontal as MoreHorizontalIcon, Radio } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, addDays } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';


interface AmplifyAppProps {
  persona: ArtistPersona;
  releasedSongs: Song[];
  scheduledSongs: (ReleaseProject & { releaseDay: number; preOrderLink: string; })[];
  monthlyListeners: number;
  unreleasedProjects: ReleaseProject[];
  currentDay: number;
  merch: MerchItem[];
}

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
}

const npcSongs = [
  { id: 1001, title: 'Cybernetic Dreams', artist: 'Vex', album: 'Neon Dystopia', streams: 15_234_567, duration: '3:45' },
  { id: 1002, title: 'Starlight', artist: 'Luna', album: 'Celestial Echoes', streams: 25_876_123, duration: '4:10' },
  { id: 1003, title: 'Neon Pulse', artist: 'Vex', album: 'Neon Dystopia', streams: 8_765_432, duration: '3:15' },
  { id: 1004, title: 'Ocean Deep', artist: 'Luna', album: 'Celestial Echoes', streams: 18_098_765, duration: '5:02' },
  { id: 1005, title: 'Rogue AI', artist: 'Vex', album: 'Neon Dystopia', streams: 5_123_456, duration: '2:55' },
  { id: 1006, title: 'Galactic Tide', artist: 'Stellara', album: 'Starfall', streams: 12_345_678, duration: '3:30' },
  { id: 1007, title: 'Sunset Drive', artist: 'Sunset Cruise', album: 'Coastlines', streams: 22_987_654, duration: '4:05' },
  { id: 1008, title: 'Midnight City', artist: 'M83', album: 'Hurry Up, We\'re Dreaming', streams: 987_654_321, duration: '5:25'},
];

type Playlist = {
    name: string;
    description?: string;
    image: { imageUrl: string } | undefined;
    songs: (Song | typeof npcSongs[0])[];
}

const playlists: Playlist[] = [
    { name: 'Today\'s Top Hits', image: { imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb25jZXJ0fGVufDB8fHx8MTc2MDMzNzU1NXww&ixlib=rb-4.1.0&q=80&w=1080' }, songs: [...npcSongs].sort((a,b) => b.streams - a.streams) },
    { name: 'RapCaviar', image: { imageUrl: 'https://images.unsplash.com/photo-1593113646773-462751a7c758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyYXBwZXJ8ZW58MHx8fHwxNzYwMzM3NjA3fDA&ixlib=rb-4.1.0&q=80&w=1080' }, songs: npcSongs.filter(s => ['Vex', 'DJ Riff'].includes(s.artist)) },
    { name: 'Rock This', image: { imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyb2NrJTIwYmFuZHxlbnwwfHx8fDE3NjAzMzc2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080' }, songs: npcSongs },
    { name: 'New Music Friday', image: { imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpb3xlbnwwfHx8fDE3NjAzMzc2ODV8&ixlib=rb-4.1.0&q=80&w=1080' }, songs: npcSongs.slice(0,5) },
    { name: 'Rock Classics', image: { imageUrl: 'https://images.unsplash.com/photo-1516271897435-0c7159868728?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwcm9jayUyMGJhbmR8ZW58MHx8fHwxNzYwMzM3ODQwfDA&ixlib=rb-4.1.0&q=80&w=1080' }, songs: npcSongs.slice(2,6) },
    { name: 'Viva Latino', image: { imageUrl: 'https://images.unsplash.com/photo-1599839578943-7b64a2530353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxsYXRpbiUyMG11c2ljaWFufGVufDB8fHx8fDE3NjAzMzc4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080' }, songs: npcSongs.filter(s => s.artist === 'Luna') },
    { name: 'Hot Country', image: { imageUrl: 'https://images.unsplash.com/photo-1549468057-5b7fa1a41d7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb3VudHJ5JTIwbXVzaWN8ZW58MHx8fHwxNzYwMzM3OTMxfDA&ixlib=rb-4.1.0&q=80&w=1080' }, songs: [] },
];

const madeForYou: Playlist[] = [
  { name: 'Daily Mix 1', description: 'Vex, Luna, and more', image: { imageUrl: 'https://picsum.photos/seed/mix1/300/300' }, songs: npcSongs.slice(0,4) },
  { name: 'Daily Mix 2', description: 'Synthwave and more', image: { imageUrl: 'https://picsum.photos/seed/mix2/300/300' }, songs: npcSongs.slice(4,8) },
  { name: 'Discover Weekly', description: 'Your weekly mixtape of fresh music.', image: { imageUrl: 'https://picsum.photos/seed/discover/300/300' }, songs: [...npcSongs].reverse() },
  { name: 'Release Radar', description: 'Catch all the latest music from artists you follow.', image: { imageUrl: 'https://picsum.photos/seed/radar/300/300' }, songs: npcSongs.slice(1,5) },
  { name: 'On Repeat', description: 'Songs you can\'t get enough of right now.', image: { imageUrl: 'https://picsum.photos/seed/repeat/300/300' }, songs: npcSongs.slice(3,7) },
];

const AmplifySingleView = memo(function AmplifySingleView({
    project,
    persona,
    onBack,
    currentDay,
    onNavigateToProfile
}: {
    project: ReleaseProject | Playlist;
    persona: ArtistPersona;
    onBack: () => void;
    currentDay: number;
    onNavigateToProfile: (artistName: string) => void;
}) {
    const artistImage = getPlaceholderImage('persona');
    const releaseDate = useMemo(() => {
        const startDate = new Date(2022, 6, 1);
        const date = addDays(startDate, currentDay - 1);
        return format(date, "d MMMM yyyy");
    }, [currentDay]);

    const totalDuration = useMemo(() => {
        const totalSeconds = project.songs.reduce((acc, song) => {
            const duration = song.duration || '0:00';
            const parts = duration.split(':');
            return acc + (parseInt(parts[0]) * 60) + parseInt(parts[1]);
        }, 0);
        return Math.ceil(totalSeconds / 60);
    }, [project.songs]);
    
    const isReleaseProject = 'type' in project;
    const projectTitle = 'title' in project ? project.title : project.name;
    const coverArt = 'coverArt' in project ? project.coverArt : ('image' in project && project.image ? project.image.imageUrl : undefined);
    
    let artistName: string;
    let artistAvatar: string | undefined;

    if (isReleaseProject) {
        artistName = persona.name;
        artistAvatar = artistImage?.imageUrl;
    } else {
        artistName = "Amplify";
        artistAvatar = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png";
    }

    return (
        <div className="h-full overflow-y-auto bg-gradient-to-b from-primary/30 to-background text-white">
             <div className="relative h-72">
                 <Image
                    src={coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                    alt={projectTitle || 'Project Cover'}
                    className="object-cover w-full h-full"
                    fill
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-70" />
                <Button onClick={onBack} variant="ghost" size="icon" className="absolute top-4 left-4 bg-black/30 hover:bg-black/50 rounded-full z-10">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
            </div>

            <div className="p-4 space-y-4 -mt-16 relative">
                 <h1 className="text-3xl font-bold">{projectTitle}</h1>
                 <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                         {artistAvatar && <AvatarImage src={artistAvatar} alt={artistName} />}
                        <AvatarFallback>{artistName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <p className="font-semibold text-sm">{artistName}</p>
                </div>
                 <p className="text-xs text-muted-foreground">
                    {isReleaseProject ? `${project.type} • ${new Date().getFullYear()}`: "Playlist"}
                </p>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Plus className="w-6 h-6" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Download className="w-6 h-6" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="w-6 h-6" />
                    </Button>
                     <div className="flex-grow flex justify-end items-center gap-4">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <Shuffle className="w-6 h-6" />
                        </Button>
                        <Button size="icon" className="w-14 h-14 bg-primary text-black hover:bg-primary/90 rounded-full shadow-lg shadow-primary/30">
                            <Play className="w-7 h-7 fill-black" />
                        </Button>
                    </div>
                </div>
                

                <div className="space-y-2 pt-2">
                    {project.songs.map((song, index) => (
                        <div key={`${(song as any).id}-${index}`} className="grid grid-cols-[1fr_auto] items-center gap-4 py-2">
                            <div>
                                <p className="font-semibold truncate">{song.title}</p>
                                <p className="text-sm text-muted-foreground truncate">{(song as any).artist || persona.name}</p>
                            </div>
                            <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                        </div>
                    ))}
                </div>
                
                <div className="text-xs text-muted-foreground pt-4">
                    <p>{releaseDate}</p>
                    <p>{project.songs.length} songs, {totalDuration} min</p>
                </div>

                 <div className="flex items-center gap-4 pt-4 cursor-pointer" onClick={() => onNavigateToProfile(artistName)}>
                    <Avatar className="w-10 h-10">
                        {artistAvatar && <AvatarImage src={artistAvatar} alt={artistName} />}
                        <AvatarFallback>{artistName.charAt(0)}</AvatarFallback>
                    </Avatar>
                     <div>
                        <p className="text-xs text-muted-foreground">{isReleaseProject ? "Artist" : "Curator"}</p>
                        <p className="font-semibold">{artistName}</p>
                    </div>
                </div>

            </div>
        </div>
    );
});


const AmplifyPlaylistView = memo(function AmplifyPlaylistView({ playlist, onBack }: { playlist: Playlist, onBack: () => void }) {
    return (
        <div className="p-4 space-y-6 bg-gradient-to-b from-primary/30 to-background h-full overflow-y-auto">
            <div className="relative h-60 w-full flex flex-col justify-end items-center p-4 text-center">
                <Button onClick={onBack} variant="ghost" size="icon" className="absolute top-2 left-2 bg-black/30 hover:bg-black/50">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                 {playlist.image && (
                    <Image
                        src={playlist.image.imageUrl}
                        alt={playlist.name}
                        className="object-cover shadow-2xl"
                        width={160}
                        height={160}
                    />
                )}
                <div className="space-y-2 mt-4">
                    <h1 className="text-2xl font-bold text-white">{playlist.name}</h1>
                    {playlist.description && <p className="text-sm text-white/80">{playlist.description}</p>}
                     <p className="text-xs text-white/60">{playlist.songs.length} songs</p>
                </div>
            </div>

             <div className="flex items-center justify-between">
                <div className="flex items-center text-muted-foreground gap-2">
                    <Button variant="ghost" size="icon"><Plus className="w-6 h-6" /></Button>
                    <Button variant="ghost" size="icon"><Download className="w-6 h-6" /></Button>
                    <Button variant="ghost" size="icon"><MoreHorizontal className="w-6 h-6" /></Button>
                </div>
                <Button size="icon" className="w-14 h-14 bg-primary text-black hover:bg-primary/90 rounded-full shadow-lg shadow-primary/30">
                    <Play className="w-7 h-7 fill-black" />
                </Button>
            </div>

            <div className="space-y-2">
                {playlist.songs.map((song, index) => (
                    <div key={`${(song as any).id}-${(song as any).title}`} className="flex items-center gap-4 hover:bg-muted/50 p-2 rounded-md cursor-pointer text-sm">
                        <Image src={playlist.image?.imageUrl || ''} alt={(song as any).album || ''} width={40} height={40} className="w-10 h-10 object-cover rounded-sm" />
                        <div className="flex-grow truncate">
                            <p className="font-semibold truncate text-foreground">{song.title}</p>
                            <p className="text-xs text-muted-foreground truncate">{(song as any).artist}</p>
                        </div>
                        <MoreHorizontal className="w-5 h-5 text-muted-foreground"/>
                    </div>
                ))}
            </div>
        </div>
    );
});

const AmplifyArtistProfile = memo(function AmplifyArtistProfile({ persona, songs, monthlyListeners, onNavigateToSingle, onBack, allProjects, merch }: { persona: ArtistPersona, songs: Song[], monthlyListeners: number, onNavigateToSingle: (project: ReleaseProject | Playlist) => void, onBack: () => void, allProjects: ReleaseProject[], merch: MerchItem[] }) {
    const artistImage = getPlaceholderImage('persona');
    const popularSongs = [...songs].sort((a, b) => (b.streams || 0) - (a.streams || 0));

    // Combine all available playlists and filter for those featuring the artist's songs.
    const allPlaylists = [...playlists, ...madeForYou];
    const artistSongIds = new Set(songs.map(s => s.id));
    const featuredPlaylists = allPlaylists.filter(p => 
        p.songs.some(s => artistSongIds.has((s as Song).id))
    );

    const findProjectForSong = (songId: number) => {
        let project = allProjects.find(p => p.songs.some(s => s.id === songId));
        if (project) return project;
        
        const song = songs.find(s => s.id === songId);
        if (song) {
            return {
                id: song.id,
                title: song.title,
                type: 'Album',
                songs: [song],
                coverArt: song.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl,
            } as ReleaseProject;
        }
        return null;
    };
    
    return (
        <div className="h-full overflow-y-auto bg-gradient-to-b from-primary/30 to-background">
            <div className="relative h-72">
                {artistImage && (
                    <Image
                        src={artistImage.imageUrl}
                        alt={persona.name}
                        className="object-cover w-full h-full"
                        fill
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
                <Button onClick={onBack} variant="ghost" size="icon" className="absolute top-4 left-4 bg-black/30 hover:bg-black/50 rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                 <div className="absolute bottom-4 left-4">
                    <h1 className="text-5xl font-bold text-white">{persona.name}</h1>
                </div>
            </div>

            <div className="p-4 space-y-6">
                 <p className="text-sm text-muted-foreground">{formatNumber(monthlyListeners)} monthly listeners</p>
                
                <div className="flex items-center gap-4">
                    <Button variant="outline" className="rounded-full border-muted-foreground text-foreground h-8 px-4 text-sm">Follow</Button>
                    <MoreHorizontal className="w-6 h-6 text-muted-foreground" />
                    <div className="flex-grow flex justify-end">
                        <Button size="icon" className="w-14 h-14 bg-primary text-black hover:bg-primary/90 rounded-full shadow-lg shadow-primary/30">
                            <Play className="w-7 h-7 fill-black ml-1" />
                        </Button>
                    </div>
                </div>
                
                <Tabs defaultValue="music" className="w-full">
                    <TabsList>
                        <TabsTrigger value="music">Music</TabsTrigger>
                        <TabsTrigger value="events">Events</TabsTrigger>
                        <TabsTrigger value="merch">Merch</TabsTrigger>
                    </TabsList>
                    <TabsContent value="music" className="mt-4">
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold">Popular</h2>
                            {popularSongs.length > 0 ? (
                                popularSongs.slice(0, 4).map((song, index) => {
                                    const project = findProjectForSong(song.id);
                                    return (
                                        <div key={`${song.id}-${index}`} className="flex items-center gap-4 hover:bg-muted/50 p-2 rounded-md cursor-pointer" onClick={() => project && onNavigateToSingle(project)}>
                                            <span className="w-6 text-center text-muted-foreground">{index + 1}</span>
                                            <Image 
                                                src={project?.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                                                alt={song.title} 
                                                width={40} 
                                                height={40} 
                                                className="w-10 h-10 object-cover rounded-sm"
                                            />
                                            <div className="flex-grow">
                                                <p className="font-semibold">{song.title}</p>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{song.streams ? formatNumber(song.streams) : 'N/A'}</p>
                                            <MoreHorizontalIcon className="w-5 h-5 text-muted-foreground" />
                                        </div>
                                    )
                                })
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p>No songs released yet.</p>
                                    <p className="text-xs">Release songs from the "Unreleased" tab to see them here.</p>
                                </div>
                            )}
                        </div>
                         {allProjects.length > 0 && (
                            <div className="space-y-4 mt-6">
                                <h2 className="text-xl font-bold">Discography</h2>
                                <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                                    {allProjects.map((project, index) => (
                                        <div key={`${project.id}-${index}`} className="w-40 shrink-0 cursor-pointer" onClick={() => onNavigateToSingle(project)}>
                                            <Image src={project.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''} alt={project.title} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                                            <h3 className="font-bold mt-2 truncate">{project.title}</h3>
                                            <p className="text-xs text-muted-foreground truncate">{project.type} • {new Date().getFullYear()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {featuredPlaylists.length > 0 && (
                             <div className="space-y-4 mt-6">
                                <h2 className="text-xl font-bold">Featuring {persona.name}</h2>
                                <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                                    {featuredPlaylists.map((playlist, index) => (
                                        playlist.image && (
                                            <div key={`${playlist.name}-${index}`} className="w-40 shrink-0 cursor-pointer" onClick={() => onNavigateToSingle(playlist)}>
                                                <Image src={playlist.image.imageUrl} alt={playlist.name} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                                                <h3 className="font-bold mt-2 truncate">{playlist.name}</h3>
                                                <p className="text-xs text-muted-foreground truncate">{playlist.description || 'Playlist'}</p>
                                            </div>
                                        )
                                    ))}
                                </div>
                            </div>
                        )}
                    </TabsContent>
                    <TabsContent value="events" className="mt-4">
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No upcoming events.</p>
                            <p className="text-xs">Plan a tour to see events here.</p>
                        </div>
                    </TabsContent>
                     <TabsContent value="merch" className="mt-4">
                        {merch.length > 0 ? (
                             <div className="grid grid-cols-2 gap-4">
                                {merch.map((item) => (
                                    <Card key={item.id} className="overflow-hidden">
                                        <div className="aspect-square bg-muted flex items-center justify-center">
                                            <Image src={item.image || getPlaceholderImage('new-merch')?.imageUrl || ''} alt={item.name} width={200} height={200} className="w-full h-full object-cover" />
                                        </div>
                                        <CardContent className="p-3">
                                            <h3 className="font-bold truncate">{item.name}</h3>
                                            <p className="text-sm font-semibold">${item.price}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-muted-foreground">
                                <p>No merchandise available.</p>
                                <p className="text-xs">Go to the "More" tab to create your first merch item!</p>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
});


const AmplifyHome = memo(function AmplifyHome({ persona, onNavigateToProfile, onNavigateToPlaylist, onNavigateToSingle, scheduledSongs, allPlayerProjects }: { persona: ArtistPersona, onNavigateToProfile: () => void, onNavigateToPlaylist: (playlist: Playlist) => void, onNavigateToSingle: (project: ReleaseProject) => void, scheduledSongs: (ReleaseProject & { releaseDay: number; preOrderLink: string; })[], allPlayerProjects: ReleaseProject[] }) {
    const thisIsArtistPlaylist = { name: `This is ${persona.name}`, image: getPlaceholderImage('persona'), songs: [] };
    const allPlaylists: (Playlist | typeof thisIsArtistPlaylist)[] = [thisIsArtistPlaylist, ...playlists];

    const handleCardClick = (item: Playlist | ReleaseProject) => {
        if ('type' in item) { // It's a ReleaseProject
            onNavigateToSingle(item);
        } else { // It's a Playlist
             if (item.name === thisIsArtistPlaylist.name) {
                onNavigateToProfile();
            } else {
                onNavigateToPlaylist(item as Playlist);
            }
        }
    };
    
    return (
        <div className="space-y-8 p-4 bg-background">
            <h1 className="text-3xl font-bold">Listen Now</h1>
            
            {scheduledSongs.length > 0 && (
                 <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 border-0 p-4 flex items-center gap-4">
                    <Image 
                        src={scheduledSongs[0].coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                        alt={scheduledSongs[0].title} 
                        width={64} 
                        height={64} 
                        className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-grow">
                        <p className="text-xs font-semibold">NEW {scheduledSongs[0].type.toUpperCase()} PRE-SAVE</p>
                        <p className="font-bold text-lg">{scheduledSongs[0].title}</p>
                        <p className="text-sm">Coming Day {scheduledSongs[0].releaseDay}</p>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent text-white border-white">Pre-Save</Button>
                </Card>
            )}

            <div>
                <h2 className="text-xl font-bold mb-4">Good afternoon</h2>
                <div className="grid grid-cols-2 gap-4">
                    {allPlaylists.slice(0, 6).map((playlist, index) => (
                        playlist.image && (
                            <Card 
                                key={index} 
                                className="bg-secondary border-0 flex items-center gap-2 overflow-hidden cursor-pointer hover:bg-secondary/80 transition-colors"
                                onClick={() => handleCardClick(playlist as Playlist)}
                            >
                                <Image src={playlist.image.imageUrl} alt={playlist.name} width={64} height={64} className="w-16 h-16 object-cover" />
                                <p className="font-semibold text-sm flex-1 pr-2">{playlist.name}</p>
                            </Card>
                        )
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Made for {persona.name}</h2>
                <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                    {madeForYou.map((item, index) => (
                        <div key={index} className="w-40 shrink-0 cursor-pointer" onClick={() => onNavigateToPlaylist(item)}>
                            {item.image && <Image src={item.image.imageUrl} alt={item.name} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />}
                            <h3 className="font-bold mt-2 truncate">{item.name}</h3>
                            <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Charts</h2>
                <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                    {playlists.map((item, index) => (
                         item.image && (
                            <div key={index} className="w-40 shrink-0 cursor-pointer" onClick={() => onNavigateToPlaylist(item)}>
                                <Image src={item.image.imageUrl} alt={item.name} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                                <h3 className="font-bold mt-2 truncate">{item.name}</h3>
                            </div>
                        )
                    ))}
                </div>
            </div>
        </div>
    );
});

const AmplifyApp = memo(function AmplifyApp({ persona, releasedSongs, scheduledSongs, monthlyListeners, unreleasedProjects, currentDay, merch }: AmplifyAppProps) {
  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'playlist' | 'single'>('home');
  const [selectedProject, setSelectedProject] = useState<ReleaseProject | Playlist | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);


  const handleNavigateToPlaylist = (playlist: Playlist) => {
    setSelectedProject(playlist);
    setCurrentView('single');
  };

  const handleNavigateToSingle = (project: ReleaseProject | Playlist) => {
    setSelectedProject(project);
    setCurrentView('single');
  };
  
  const handleNavigateToProfile = (artistName?: string) => {
    if (artistName && artistName !== persona.name) {
        // In a real app, you'd fetch this artist's data. For now, we can't show their profile.
        console.log(`Navigate to ${artistName}'s profile (not implemented for NPCs)`);
        if (artistName !== 'Amplify') return; // Prevent navigation for other artists
    }
    setCurrentView('profile');
    setSelectedArtist(persona.name);
  }

  const resetView = () => {
    setCurrentView('home');
    setSelectedProject(null);
    setSelectedArtist(null);
  };
  
  const allProjects = useMemo(() => {
    const releasedSongIds = new Set(releasedSongs.map(s => s.id));
    
    // Combine unreleased and scheduled projects
    const allDefinedProjects = [...unreleasedProjects, ...scheduledSongs];

    // Filter projects to only include those where all songs have been released
    const fullyReleasedProjects = allDefinedProjects.filter(p => p.songs.every(s => releasedSongIds.has(s.id)));

    return fullyReleasedProjects;
}, [releasedSongs, unreleasedProjects, scheduledSongs]);



  const renderContent = () => {
    switch (currentView) {
      case 'profile':
        return <AmplifyArtistProfile persona={persona} songs={releasedSongs} monthlyListeners={monthlyListeners} onNavigateToSingle={handleNavigateToSingle} allProjects={allProjects} onBack={resetView} merch={merch} />;
      case 'single':
        return selectedProject && <AmplifySingleView project={selectedProject} persona={persona} onBack={resetView} currentDay={currentDay} onNavigateToProfile={handleNavigateToProfile}/>;
      case 'home':
      default:
        return <AmplifyHome persona={persona} onNavigateToProfile={() => handleNavigateToProfile()} onNavigateToPlaylist={handleNavigateToPlaylist} onNavigateToSingle={handleNavigateToSingle} scheduledSongs={scheduledSongs} allPlayerProjects={allProjects} />;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-background text-foreground rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
      {/* Main Content */}
      <div className="flex-grow overflow-y-auto">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-gradient-to-t from-black to-background p-2 flex justify-around items-center border-t border-border">
        <button 
          onClick={resetView} 
          className={cn(
            'flex flex-col items-center gap-1 w-20',
            currentView === 'home' ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-muted-foreground gap-1 w-20">
          <Search className="w-6 h-6" />
          <span className="text-xs">Search</span>
        </button>
        <button className="flex flex-col items-center text-muted-foreground gap-1 w-20">
          <Library className="w-6 h-6" />
          <span className="text-xs">Your Library</span>
        </button>
        <button 
          onClick={() => handleNavigateToProfile()}
          className={cn(
            'flex flex-col items-center gap-1 w-20',
            currentView === 'profile' ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          <User className="w-6 h-6" />
          <span className="text-xs">Profile</span>
        </button>
      </div>
    </div>
  );
});

export default AmplifyApp;

    