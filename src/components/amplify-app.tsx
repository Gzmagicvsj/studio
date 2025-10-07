

"use client";

import { Home, Library, Music, Search, User, ArrowLeft, Play, Clock, Plus, Download, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';
import type { ArtistPersona, Song, ReleaseProject } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from './ui/progress';
import { useState, memo, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { MoreHorizontal as MoreHorizontalIcon, Radio } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, addDays } from 'date-fns';


interface AmplifyAppProps {
  persona: ArtistPersona;
  releasedSongs: Song[];
  scheduledSongs: (ReleaseProject & { releaseDay: number; preOrderLink: string; })[];
  monthlyListeners: number;
  unreleasedProjects: ReleaseProject[];
  currentDay: number;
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
    songs: typeof npcSongs;
}

const playlists: Playlist[] = [
    { name: 'Top 100: Global', image: { imageUrl: 'https://picsum.photos/seed/top100/300/300' }, songs: [...npcSongs].sort((a,b) => b.streams - a.streams) },
    { name: 'Top Albums: USA', image: { imageUrl: 'https://picsum.photos/seed/topalbums/300/300' }, songs: [...npcSongs] },
    { name: 'New Music Friday', image: { imageUrl: 'https://picsum.photos/seed/newmusic/300/300' }, songs: npcSongs.slice(0,5) },
    { name: 'Cybernetic Dreams', image: getPlaceholderImage('studio-session'), songs: npcSongs.filter(s => s.artist === 'Vex') },
    { name: 'Indie Drive', image: getPlaceholderImage('on-the-road'), songs: npcSongs.slice(2,6) },
    { name: 'Chill Vibes', image: { imageUrl: 'https://picsum.photos/seed/chill/300/300' }, songs: npcSongs.filter(s => s.artist === 'Luna') },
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
    currentDay
}: {
    project: ReleaseProject;
    persona: ArtistPersona;
    onBack: () => void;
    currentDay: number;
}) {
    const artistImage = getPlaceholderImage('persona');
    const releaseDate = useMemo(() => {
        const startDate = new Date(2022, 6, 1);
        const date = addDays(startDate, currentDay - 1); // Assuming the project was released today for demo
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

    return (
        <div className="h-full overflow-y-auto bg-gradient-to-b from-primary/50 to-background">
            <div className="relative h-80 flex flex-col justify-between p-4">
                <Image
                    src={project.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                    alt={project.title}
                    className="object-cover w-full h-full absolute inset-0 -z-10 opacity-30"
                    fill
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent -z-10" />

                <div className="flex justify-between items-center">
                    <Button onClick={onBack} variant="ghost" size="icon" className="bg-black/30 hover:bg-black/50 rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </div>
                <div className="flex items-end gap-4">
                     <Image
                        src={project.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                        alt={project.title}
                        width={128} height={128} className="w-32 h-32 object-cover rounded-md shadow-2xl"
                    />
                    <div>
                        <h1 className="text-2xl font-bold">{project.title}</h1>
                        <div className="flex items-center gap-2 mt-2">
                            <Avatar className="w-6 h-6">
                                {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                                <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <p className="font-semibold text-sm">{persona.name}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {project.type} • {new Date().getFullYear()} • {project.songs.length} songs, {totalDuration} min
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-4 relative">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Heart className="w-6 h-6" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Download className="w-6 h-6" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="w-6 h-6" />
                    </Button>
                     <div className="flex-grow flex justify-end">
                        <Button size="icon" className="w-14 h-14 bg-primary text-black hover:bg-primary/90 rounded-full shadow-lg shadow-primary/30">
                            <Play className="w-7 h-7 fill-black" />
                        </Button>
                    </div>
                </div>
                

                <div className="space-y-2 pt-2">
                    {project.songs.map((song, index) => (
                        <div key={`${song.id}-${index}`} className="grid grid-cols-[1fr_auto] items-center gap-4 py-2">
                            <div>
                                <p className="font-semibold truncate">{song.title}</p>
                                <p className="text-sm text-muted-foreground truncate">{persona.name}</p>
                            </div>
                            <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                        </div>
                    ))}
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
                    <div key={`${song.id}-${song.title}`} className="flex items-center gap-4 hover:bg-muted/50 p-2 rounded-md cursor-pointer text-sm">
                        <Image src={playlist.image?.imageUrl || ''} alt={song.album} width={40} height={40} className="w-10 h-10 object-cover rounded-sm" />
                        <div className="flex-grow truncate">
                            <p className="font-semibold truncate text-foreground">{song.title}</p>
                            <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                        </div>
                        <MoreHorizontal className="w-5 h-5 text-muted-foreground"/>
                    </div>
                ))}
            </div>
        </div>
    );
});

const AmplifyArtistProfile = memo(function AmplifyArtistProfile({ persona, songs, monthlyListeners, scheduledSongs, onNavigateToSingle, allProjects, onBack }: { persona: ArtistPersona, songs: Song[], monthlyListeners: number, scheduledSongs: (ReleaseProject & { releaseDay: number; preOrderLink: string; })[], onNavigateToSingle: (project: ReleaseProject) => void, allProjects: ReleaseProject[], onBack: () => void }) {
    const artistImage = getPlaceholderImage('persona');
    const popularSongs = [...songs].sort((a, b) => (b.streams || 0) - (a.streams || 0));

    const findProjectForSong = (songId: number) => {
        return allProjects.find(p => p.songs.some(s => s.id === songId));
    };

    const releasedProjects = useMemo(() => {
        const releasedSongIds = new Set(songs.map(s => s.id));
        const projectsWithReleasedSongs = allProjects
            .map(p => {
                const releasedSongsInProject = p.songs.filter(s => releasedSongIds.has(s.id));
                const originalProject = allProjects.find(ap => ap.id === p.id);
                const allSongsInProjectReleased = originalProject && releasedSongsInProject.length > 0 && releasedSongsInProject.length === originalProject.songs.length;
                
                return { ...p, songs: releasedSongsInProject, allSongsReleased: allSongsInProjectReleased };
            })
            .filter(p => p.songs.length > 0 && p.allSongsReleased);
        
        const projectIds = new Set();
        return projectsWithReleasedSongs.filter(p => {
            if (projectIds.has(p.id)) return false;
            projectIds.add(p.id);
            return true;
        });
    }, [allProjects, songs]);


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

                {releasedProjects.length > 0 && (
                     <div className="space-y-4">
                        <h2 className="text-xl font-bold">Albums & EPs</h2>
                        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                            {releasedProjects.map((project) => (
                                 <div key={project.id} className="w-40 shrink-0 cursor-pointer" onClick={() => onNavigateToSingle(project)}>
                                    <Image src={project.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''} alt={project.title} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                                    <h3 className="font-bold mt-2 truncate">{project.title}</h3>
                                    <p className="text-xs text-muted-foreground truncate">{project.type} • {new Date().getFullYear()}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
});


const AmplifyHome = memo(function AmplifyHome({ persona, onNavigateToProfile, onNavigateToPlaylist, scheduledSongs }: { persona: ArtistPersona, onNavigateToProfile: () => void, onNavigateToPlaylist: (playlist: Playlist) => void, scheduledSongs: (ReleaseProject & { releaseDay: number; preOrderLink: string; })[] }) {
    const thisIsArtistPlaylist = { name: `This is ${persona.name}`, image: getPlaceholderImage('persona'), songs: [] };
    const allPlaylists: (Playlist | typeof thisIsArtistPlaylist)[] = [thisIsArtistPlaylist, ...playlists];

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
                                onClick={() => {
                                    if (playlist.name === thisIsArtistPlaylist.name) {
                                        onNavigateToProfile();
                                    } else {
                                        onNavigateToPlaylist(playlist as Playlist);
                                    }
                                }}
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

const AmplifyApp = memo(function AmplifyApp({ persona, releasedSongs, scheduledSongs, monthlyListeners, unreleasedProjects, currentDay }: AmplifyAppProps) {
  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'playlist' | 'single'>('home');
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [selectedProject, setSelectedProject] = useState<ReleaseProject | null>(null);

  const handleNavigateToPlaylist = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    setCurrentView('playlist');
  };

  const handleNavigateToSingle = (project: ReleaseProject) => {
    setSelectedProject(project);
    setCurrentView('single');
  };

  const resetView = () => {
    setCurrentView('home');
    setSelectedPlaylist(null);
    setSelectedProject(null);
  };
  
  const allProjects = useMemo(() => {
    const songIdToProjectMap = new Map<number, ReleaseProject>();

    // Index all songs from unreleased and scheduled projects
    [...unreleasedProjects, ...scheduledSongs].forEach(p => {
        p.songs.forEach(s => {
            songIdToProjectMap.set(s.id, p);
        });
    });

    // Create standalone projects for any released song not in a project
    const standaloneProjects: ReleaseProject[] = releasedSongs
        .filter(s => !songIdToProjectMap.has(s.id))
        .map(song => ({
            id: song.id, // Use song id as project id
            title: song.title,
            type: 'Single',
            songs: [song],
            coverArt: song.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl,
        }));
    
    const uniqueProjectIds = new Set<number>();
    const allKnownProjects = [...unreleasedProjects, ...scheduledSongs];
    const uniqueProjects = allKnownProjects.filter(p => {
        if(uniqueProjectIds.has(p.id)) return false;
        uniqueProjectIds.add(p.id);
        return true;
    });

    // Also include projects that are fully released
    const releasedSongIds = new Set(releasedSongs.map(s => s.id));
    const fullyReleasedProjects = [...unreleasedProjects, ...scheduledSongs, ...standaloneProjects]
        .filter(p => p.songs.every(s => releasedSongIds.has(s.id)));


    return [...standaloneProjects, ...uniqueProjects, ...fullyReleasedProjects].filter((p, index, self) => index === self.findIndex(t => t.id === p.id));
  }, [unreleasedProjects, scheduledSongs, releasedSongs]);


  const renderContent = () => {
    switch (currentView) {
      case 'profile':
        return <AmplifyArtistProfile persona={persona} songs={releasedSongs} monthlyListeners={monthlyListeners} scheduledSongs={scheduledSongs} onNavigateToSingle={handleNavigateToSingle} allProjects={allProjects} onBack={resetView} />;
      case 'playlist':
        return selectedPlaylist && <AmplifyPlaylistView playlist={selectedPlaylist} onBack={resetView} />;
      case 'single':
        return selectedProject && <AmplifySingleView project={selectedProject} persona={persona} onBack={resetView} currentDay={currentDay} />;
      case 'home':
      default:
        return <AmplifyHome persona={persona} onNavigateToProfile={() => setCurrentView('profile')} onNavigateToPlaylist={handleNavigateToPlaylist} scheduledSongs={scheduledSongs} />;
    }
  };

  const nowPlayingSong = releasedSongs.length > 0 ? [...releasedSongs].sort((a, b) => (b.streams || 0) - (a.streams || 0))[0] : null;

  return (
    <div className="w-full max-w-md mx-auto bg-background text-foreground rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
      {/* Main Content */}
      <div className="flex-grow overflow-y-auto">
        {renderContent()}
      </div>

      {/* Now Playing Bar */}
      <div className="bg-zinc-800 p-2 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Image src={nowPlayingSong?.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || "https://picsum.photos/seed/nowplaying/64"} alt={nowPlayingSong?.title || 'Your First Hit'} width={48} height={48} className="w-12 h-12 rounded-md" />
            <div>
              <p className="font-semibold text-sm">{nowPlayingSong?.title || 'Your First Hit'}</p>
              <p className="text-xs text-muted-foreground">{persona.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Play className="w-6 h-6" />
          </div>
        </div>
        <Progress value={30} className="h-1 mt-2 [&>div]:bg-foreground" />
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
          onClick={() => setCurrentView('profile')}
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
