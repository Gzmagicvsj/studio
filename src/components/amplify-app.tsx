
"use client";

import { Home, Library, Play, Pause, Search, SkipBack, SkipForward, Maximize2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';
import type { ArtistPersona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from './ui/progress';

interface AmplifyAppProps {
  persona: ArtistPersona;
}

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const playlists = [
  { name: 'Cybernetic Dreams', image: getPlaceholderImage('studio-session') },
  { name: 'Indie Drive', image: getPlaceholderImage('on-the-road') },
  { name: 'Top Hits', image: { imageUrl: 'https://picsum.photos/seed/tophits/300/300' } },
  { name: 'Chill Vibes', image: { imageUrl: 'https://picsum.photos/seed/chill/300/300' } },
  { name: `This is ${"Vex"}`, image: getPlaceholderImage('persona') },
];

const madeForYou = [
  { name: 'Daily Mix 1', description: 'Vex, Luna, and more', image: { imageUrl: 'https://picsum.photos/seed/mix1/300/300' } },
  { name: 'Daily Mix 2', description: 'Synthwave and more', image: { imageUrl: 'https://picsum.photos/seed/mix2/300/300' } },
  { name: 'Discover Weekly', description: 'Your weekly mixtape of fresh music.', image: { imageUrl: 'https://picsum.photos/seed/discover/300/300' } },
];

export default function AmplifyApp({ persona }: AmplifyAppProps) {
  return (
    <div className="w-full max-w-md mx-auto bg-[#121212] text-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
      {/* Main Content */}
      <div className="flex-grow overflow-y-auto p-4 space-y-8">
        <h1 className="text-3xl font-bold">Listen Now</h1>

        <div>
          <h2 className="text-xl font-bold mb-4">Good afternoon</h2>
          <div className="grid grid-cols-2 gap-4">
            {playlists.slice(0, 4).map((playlist, index) => (
              playlist.image && (
                <Card key={index} className="bg-[#2a2a2a] border-0 flex items-center gap-2 overflow-hidden cursor-pointer hover:bg-[#3a3a3a] transition-colors">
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
      </div>

      {/* Now Playing Bar */}
      <div className="bg-zinc-800 p-2 border-t border-zinc-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Image src="https://picsum.photos/seed/nowplaying/64" alt="Cybernetic Dreams" width={48} height={48} className="w-12 h-12 rounded-md" />
            <div>
              <p className="font-semibold text-sm">Neon Pulse</p>
              <p className="text-xs text-zinc-400">Vex</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Pause className="w-8 h-8" />
          </div>
        </div>
         <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-zinc-400">1:24</span>
            <Progress value={40} className="h-1 bg-zinc-600 [&>div]:bg-white" />
            <span className="text-xs text-zinc-400">3:30</span>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-[#1a1a1a] p-2 flex justify-around items-center border-t border-zinc-800">
        <button className="flex flex-col items-center text-white gap-1">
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
      </div>
    </div>
  );
}

    