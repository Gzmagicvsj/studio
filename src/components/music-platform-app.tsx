

"use client";

import { Home, Library, Music, Search, User, ArrowLeft, Radio, Mic, ListMusic, Play } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';
import type { ArtistPersona, Song } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState, memo, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';
import { Waveform } from './waveform';
import { Progress } from './ui/progress';

type Platform = "Apple Music" | "Amazon Music" | "YouTube Music" | "SoundCloud";

interface MusicPlatformAppProps {
  platform: Platform;
  persona: ArtistPersona;
  allSongs: (Song & { artist?: string })[];
  monthlyListeners: number;
}

const platformThemes: Record<Platform, {
    bg: string;
    text: string;
    accent: string;
    secondaryText: string;
    cardBg: string;
    nowPlayingBg: string;
    headerStyle: 'light' | 'dark';
}> = {
    "Apple Music": {
        bg: 'bg-white',
        text: 'text-black',
        accent: 'text-pink-600',
        secondaryText: 'text-gray-500',
        cardBg: 'bg-gray-100',
        nowPlayingBg: 'bg-gray-100',
        headerStyle: 'light',
    },
    "Amazon Music": {
        bg: 'bg-gray-900',
        text: 'text-white',
        accent: 'text-cyan-400',
        secondaryText: 'text-gray-400',
        cardBg: 'bg-gray-800',
        nowPlayingBg: 'bg-gray-800',
        headerStyle: 'dark',
    },
    "YouTube Music": {
        bg: 'bg-black',
        text: 'text-white',
        accent: 'text-red-500',
        secondaryText: 'text-gray-400',
        cardBg: 'bg-zinc-900',
        nowPlayingBg: 'bg-zinc-900',
        headerStyle: 'dark',
    },
    "SoundCloud": {
        bg: 'bg-zinc-800',
        text: 'text-white',
        accent: 'text-orange-500',
        secondaryText: 'text-gray-400',
        cardBg: 'bg-zinc-900',
        nowPlayingBg: 'bg-zinc-900',
        headerStyle: 'dark',
    },
};

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
}

const MusicPlatformApp = memo(function MusicPlatformApp({ platform, persona, allSongs, monthlyListeners }: MusicPlatformAppProps) {
  const [currentView, setCurrentView] = useState<'home' | 'profile'>('home');
  const theme = platformThemes[platform];

  const popularSongs = useMemo(() => 
    [...allSongs].sort((a, b) => (b.streams || 0) - (a.streams || 0))
  , [allSongs]);
  
  const releasedSongs = useMemo(() => allSongs.filter(s => s.artist === persona.name), [allSongs, persona.name]);

  const artistImage = getPlaceholderImage('persona');
  
  const nowPlayingSong = popularSongs.length > 0 ? popularSongs[0] : null;

  const HomeView = () => (
    <div className={cn("p-4 space-y-6", theme.text)}>
        <h1 className="text-3xl font-bold">Listen Now</h1>
        
        <div>
            <h2 className="text-xl font-bold mb-4">Recently Played</h2>
            <div className={cn("gap-4", platform === 'SoundCloud' ? 'space-y-3' : 'grid grid-cols-2')}>
                {popularSongs.slice(0, 4).map((song) => (
                    platform === 'SoundCloud' ? (
                        <div key={song.id} className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('profile')}>
                             <Image 
                                src={song.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                                alt={song.title}
                                width={64}
                                height={64}
                                className="w-16 h-16 object-cover rounded-md"
                            />
                            <div>
                                <p className="font-semibold text-sm truncate">{song.title}</p>
                                <p className={cn("text-xs truncate", theme.secondaryText)}>{song.artist || persona.name}</p>
                            </div>
                        </div>
                    ) : (
                        <div key={song.id} className="cursor-pointer" onClick={() => setCurrentView('profile')}>
                            <Image 
                                src={song.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                                alt={song.title}
                                width={160}
                                height={160}
                                className="w-full h-auto object-cover rounded-md aspect-square"
                            />
                            <p className="font-semibold text-sm mt-1 truncate">{song.title}</p>
                            <p className={cn("text-xs truncate", theme.secondaryText)}>{song.artist || persona.name}</p>
                        </div>
                    )
                ))}
            </div>
        </div>

        <div>
            <h2 className="text-xl font-bold mb-4">Made For You</h2>
             <div className="flex gap-4 overflow-x-auto pb-2">
                <div className="w-40 shrink-0">
                    <Image src="https://picsum.photos/seed/foryou1/300/300" alt="Mix 1" width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                    <h3 className="font-bold mt-2 truncate">Your Mix 1</h3>
                </div>
                 <div className="w-40 shrink-0">
                    <Image src="https://picsum.photos/seed/foryou2/300/300" alt="Mix 2" width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                    <h3 className="font-bold mt-2 truncate">Discover Weekly</h3>
                </div>
            </div>
        </div>

    </div>
  );

  const ProfileView = () => (
    <div className={cn("space-y-6", theme.text)}>
        <div className={cn("relative w-full flex flex-col justify-end rounded-lg overflow-hidden", platform === 'SoundCloud' ? 'h-32' : 'h-48 p-4')}>
            <Button onClick={() => setCurrentView('home')} variant="ghost" size="icon" className={cn("absolute top-2 left-2 z-10 rounded-full", theme.headerStyle === 'dark' ? 'bg-black/30 hover:bg-black/50 text-white' : 'bg-white/30 hover:bg-white/50 text-black')}>
                <ArrowLeft className="w-5 h-5" />
            </Button>
            {getPlaceholderImage('hero') && (
                <Image
                    src={getPlaceholderImage('hero')!.imageUrl}
                    alt={persona.name}
                    className="object-cover w-full h-full absolute inset-0 -z-10"
                    fill
                />
            )}
            <div className={cn("absolute inset-0", platform === 'SoundCloud' ? 'bg-black/40' : 'bg-gradient-to-t from-black/70 to-transparent')} />

             {platform === 'SoundCloud' ? (
                <div className="relative p-4 flex items-end gap-4">
                     <Avatar className="w-20 h-20 border-2 border-white">
                        {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                        <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h1 className="text-2xl font-bold text-white relative">{persona.name}</h1>
                </div>
             ) : (
                <h1 className="text-4xl font-bold text-white relative">{persona.name}</h1>
             )}
        </div>
        
        <div className="px-4">
            <div className="flex items-center justify-between">
                <p className={cn("text-sm", theme.secondaryText)}>{formatNumber(monthlyListeners)} monthly listeners</p>
                <Button size="sm" variant="outline" className={cn("rounded-full", theme.headerStyle === 'dark' ? 'text-white border-white bg-transparent' : 'text-black border-black bg-transparent')}>Follow</Button>
            </div>

            <Separator className={cn("my-4", theme.headerStyle === 'dark' ? 'bg-zinc-700' : 'bg-gray-200')} />

            <div>
                <h2 className="text-xl font-bold mb-4">Popular</h2>
                <div className="space-y-3">
                {releasedSongs.length > 0 ? releasedSongs.map((song, index) => (
                    <div key={song.id} className="flex items-center gap-4">
                        <span className={cn("w-6 text-center", theme.secondaryText)}>{index + 1}</span>
                        <Image 
                            src={song.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                            alt={song.title}
                            width={48}
                            height={48}
                            className="w-12 h-12 object-cover rounded-md"
                        />
                        <div className="flex-grow">
                            <p className="font-semibold">{song.title}</p>
                            <p className={cn("text-xs", theme.secondaryText)}>{formatNumber(song.streams || 0)}</p>
                        </div>
                    </div>
                )) : (
                    <p className={cn("text-center py-4", theme.secondaryText)}>No music released on this platform yet.</p>
                )}
                </div>
            </div>
        </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'profile':
        return <ProfileView />;
      case 'home':
      default:
        return <HomeView />;
    }
  };
  
  const navIcons = {
    "Apple Music": [<Home className="w-6 h-6" />, <ListMusic className="w-6 h-6" />, <Radio className="w-6 h-6" />, <Search className="w-6 h-6" />],
    "Amazon Music": [<Home className="w-6 h-6" />, <Search className="w-6 h-6" />, <Mic className="w-6 h-6" />, <Library className="w-6 h-6" />],
    "YouTube Music": [<Home className="w-6 h-6" />, <Search className="w-6 h-6" />, <Library className="w-6 h-6" />],
    "SoundCloud": [<Home className="w-6 h-6" />, <Library className="w-6 h-6" />, <User className="w-6 h-6" />],
  };
  
  const navLabels = {
    "Apple Music": ["Listen Now", "Browse", "Radio", "Search"],
    "Amazon Music": ["Home", "Find", "Alexa", "Library"],
    "YouTube Music": ["Home", "Explore", "Library"],
    "SoundCloud": ["Home", "Library", "You"],
  };

  return (
    <div className={cn("w-full max-w-md mx-auto rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]", theme.bg, theme.text)}>
      <div className="flex-grow overflow-y-auto pb-20">
        {renderContent()}
      </div>

       {/* Now Playing Bar */}
      {nowPlayingSong && (
        <div className={cn("fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto border-t", theme.nowPlayingBg, theme.headerStyle === 'dark' ? 'border-zinc-800' : 'border-gray-200')}>
            {platform === 'SoundCloud' ? (
                <div className="p-2">
                    <div className="flex items-center gap-2">
                        <Image 
                            src={nowPlayingSong.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                            alt={nowPlayingSong.title}
                            width={40}
                            height={40}
                            className="w-10 h-10 object-cover rounded-md"
                        />
                        <div className="flex-grow overflow-hidden">
                            <p className="text-xs truncate text-gray-400">{nowPlayingSong.artist || persona.name}</p>
                            <p className="text-sm font-semibold truncate">{nowPlayingSong.title}</p>
                            <Waveform className={theme.accent} />
                        </div>
                    </div>
                </div>
            ) : platform === 'YouTube Music' ? (
                <div>
                     <div className="p-2 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                             <Image 
                                src={nowPlayingSong.coverArt || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                                alt={nowPlayingSong.title}
                                width={40}
                                height={40}
                                className="w-10 h-10 object-cover"
                            />
                            <div>
                                <p className="text-sm font-semibold truncate">{nowPlayingSong.title}</p>
                                <p className={cn("text-xs truncate", theme.secondaryText)}>{nowPlayingSong.artist || persona.name}</p>
                            </div>
                         </div>
                          <Button size="icon" variant="ghost" className="text-white">
                            <Play className="w-6 h-6" />
                        </Button>
                     </div>
                     <Progress value={33} className={cn("h-1 rounded-none [&>div]:bg-red-500", theme.nowPlayingBg)} />
                </div>
            ) : null}
        </div>
      )}


      {/* Bottom Navigation */}
      <div className={cn("fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-2 flex justify-around items-center border-t", theme.headerStyle === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-gray-100 border-gray-200')}>
        {navIcons[platform].map((icon, index) => (
            <button 
              key={index}
              onClick={() => {
                const label = navLabels[platform][index];
                if (label === 'You' || label === 'Profile') {
                    setCurrentView('profile');
                } else {
                    setCurrentView('home');
                }
              }}
              className={cn(
                'flex flex-col items-center gap-1 w-20',
                (currentView === 'home' && (navLabels[platform][index] === 'Home' || navLabels[platform][index] === 'Listen Now' || navLabels[platform][index] === 'Explore')) || (currentView === 'profile' && (navLabels[platform][index] === 'You' || navLabels[platform][index] === 'Profile'))
                  ? theme.accent
                  : theme.secondaryText
              )}
            >
              {icon}
              <span className="text-xs">{navLabels[platform][index]}</span>
            </button>
        ))}
      </div>
    </div>
  );
});

export default MusicPlatformApp;

    