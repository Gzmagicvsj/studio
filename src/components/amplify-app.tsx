
"use client";

import { Home, Library, Music, Search, User } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';
import type { ArtistPersona, Song, ScheduledSong } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from './ui/progress';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { MoreHorizontal, Radio } from 'lucide-react';

interface AmplifyAppProps {
  persona: ArtistPersona;
  releasedSongs: Song[];
  scheduledSongs: ScheduledSong[];
  monthlyListeners: number;
}

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const playlists = [
    { name: 'Top 100: Global', image: { imageUrl: 'https://picsum.photos/seed/top100/300/300' } },
    { name: 'Top Albums: USA', image: { imageUrl: 'https://picsum.photos/seed/topalbums/300/300' } },
    { name: 'New Music Friday', image: { imageUrl: 'https://picsum.photos/seed/newmusic/300/300' } },
    { name: 'Cybernetic Dreams', image: getPlaceholderImage('studio-session') },
    { name: 'Indie Drive', image: getPlaceholderImage('on-the-road') },
    { name: 'Chill Vibes', image: { imageUrl: 'https://picsum.photos/seed/chill/300/300' } },
];

const madeForYou = [
  { name: 'Daily Mix 1', description: 'Vex, Luna, and more', image: { imageUrl: 'https://picsum.photos/seed/mix1/300/300' } },
  { name: 'Daily Mix 2', description: 'Synthwave and more', image: { imageUrl: 'https://picsum.photos/seed/mix2/300/300' } },
  { name: 'Discover Weekly', description: 'Your weekly mixtape of fresh music.', image: { imageUrl: 'https://picsum.photos/seed/discover/300/300' } },
  { name: 'Release Radar', description: 'Catch all the latest music from artists you follow.', image: { imageUrl: 'https://picsum.photos/seed/radar/300/300' } },
  { name: 'On Repeat', description: 'Songs you can\'t get enough of right now.', image: { imageUrl: 'https://picsum.photos/seed/repeat/300/300' } },
];

const AmplifyArtistProfile = ({ persona, songs, monthlyListeners, scheduledSongs }: { persona: ArtistPersona, songs: Song[], monthlyListeners: number, scheduledSongs: ScheduledSong[] }) => {
    const artistImage = getPlaceholderImage('persona');

    const formatNumber = (num: number) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toLocaleString();
    }

    return (
        <div className="p-4 space-y-6">
            <div className="relative h-60 w-full">
                {artistImage && (
                    <Image
                        src={artistImage.imageUrl}
                        alt={persona.name}
                        className="object-cover w-full h-full"
                        fill
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                    <p className="text-xs">Verified Artist</p>
                    <h1 className="text-5xl font-bold text-white">{persona.name}</h1>
                    <p className="text-sm text-white/80">{formatNumber(monthlyListeners)} monthly listeners</p>
                </div>
            </div>
            
            {scheduledSongs.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-bold">Upcoming Release</h2>
                    {scheduledSongs.map((item, index) => (
                        <Card key={index} className="bg-[#2a2a2a] border-0 p-4 flex items-center gap-4">
                             <Image 
                                src={getPlaceholderImage('playlist-cover')?.imageUrl || ''} 
                                alt={item.song.title} 
                                width={64} 
                                height={64} 
                                className="w-16 h-16 object-cover rounded-md" 
                            />
                            <div className="flex-grow">
                                <p className="font-semibold">{item.song.title}</p>
                                <p className="text-xs text-muted-foreground">Releasing on Day {item.releaseDay}</p>
                                <a href={`https://${item.preOrderLink}`} target="_blank" rel="noopener noreferrer" className="text-xs text-green-400 hover:underline">{item.preOrderLink}</a>
                            </div>
                            <Button size="sm" variant="outline" className="bg-transparent text-white border-white">Pre-Save</Button>
                        </Card>
                    ))}
                </div>
            )}

            <div className="space-y-4">
                <h2 className="text-xl font-bold">Popular</h2>
                {songs.length > 0 ? (
                    songs.sort((a,b) => (b.streams || 0) - (a.streams || 0)).map((song, index) => (
                        <div key={index} className="flex items-center gap-4 hover:bg-[#2a2a2a] p-2 rounded-md cursor-pointer">
                            <span className="w-6 text-center text-muted-foreground">{index + 1}</span>
                            <div className="flex-grow">
                                <p className="font-semibold">{song.title}</p>
                                <p className="text-xs text-muted-foreground">{song.streams ? song.streams.toLocaleString() : 'N/A'}</p>
                            </div>
                            <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">3:45</span>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        <p>No songs released yet.</p>
                        <p className="text-xs">Release songs from the "Unreleased" tab to see them here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};


const AmplifyHome = ({ persona, onNavigateToProfile, scheduledSongs }: { persona: ArtistPersona, onNavigateToProfile: () => void, scheduledSongs: ScheduledSong[] }) => {
    const thisIsArtistPlaylist = { name: `This is ${persona.name}`, image: getPlaceholderImage('persona') };
    const allPlaylists = [thisIsArtistPlaylist, ...playlists];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Listen Now</h1>
            
            {scheduledSongs.length > 0 && (
                 <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 border-0 p-4 flex items-center gap-4">
                    <Image 
                        src={getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                        alt={scheduledSongs[0].song.title} 
                        width={64} 
                        height={64} 
                        className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-grow">
                        <p className="text-xs font-semibold">NEW SINGLE PRE-SAVE</p>
                        <p className="font-bold text-lg">{scheduledSongs[0].song.title}</p>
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
                                className="bg-[#2a2a2a] border-0 flex items-center gap-2 overflow-hidden cursor-pointer hover:bg-[#3a3a3a] transition-colors"
                                onClick={playlist.name === thisIsArtistPlaylist.name ? onNavigateToProfile : undefined}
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
                <div className="flex gap-4 overflow-x-auto pb-2">
                    {madeForYou.map((item, index) => (
                        <div key={index} className="w-40 shrink-0 cursor-pointer">
                            <Image src={item.image.imageUrl} alt={item.name} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                            <h3 className="font-bold mt-2 truncate">{item.name}</h3>
                            <p className="text-xs text-zinc-400 truncate">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Charts</h2>
                <div className="flex gap-4 overflow-x-auto pb-2">
                    {playlists.map((item, index) => (
                         item.image && (
                            <div key={index} className="w-40 shrink-0 cursor-pointer">
                                <Image src={item.image.imageUrl} alt={item.name} width={160} height={160} className="w-40 h-40 object-cover rounded-md" />
                                <h3 className="font-bold mt-2 truncate">{item.name}</h3>
                            </div>
                        )
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function AmplifyApp({ persona, releasedSongs, scheduledSongs, monthlyListeners }: AmplifyAppProps) {
  const [currentView, setCurrentView] = useState<'home' | 'profile'>('home');

  return (
    <div className="w-full max-w-md mx-auto bg-[#121212] text-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
      {/* Main Content */}
      <div className="flex-grow overflow-y-auto p-4">
        {currentView === 'home' && <AmplifyHome persona={persona} onNavigateToProfile={() => setCurrentView('profile')} scheduledSongs={scheduledSongs} />}
        {currentView === 'profile' && <AmplifyArtistProfile persona={persona} songs={releasedSongs} monthlyListeners={monthlyListeners} scheduledSongs={scheduledSongs} />}
      </div>

      {/* Now Playing Bar */}
      <div className="bg-zinc-800 p-2 border-t border-zinc-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Image src="https://picsum.photos/seed/nowplaying/64" alt="Cybernetic Dreams" width={48} height={48} className="w-12 h-12 rounded-md" />
            <div>
              <p className="font-semibold text-sm">{releasedSongs[0]?.title || 'Your First Hit'}</p>
              <p className="text-xs text-zinc-400">{persona.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-[#1a1a1a] p-2 flex justify-around items-center border-t border-zinc-800">
        <button 
          onClick={() => setCurrentView('home')} 
          className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-white' : 'text-zinc-400'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-zinc-400 gap-1">
          <Search className="w-6 h-6" />
          <span className="text-xs">Search</span>
        </button>
        <button className="flex flex-col items-center text-zinc-400 gap-1">
          <Library className="w-6 h-6" />
          <span className="text-xs">Your Library</span>
        </button>
        <button 
          onClick={() => setCurrentView('profile')}
          className={`flex flex-col items-center gap-1 ${currentView === 'profile' ? 'text-white' : 'text-zinc-400'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-xs">Profile</span>
        </button>
      </div>
    </div>
  );
}
