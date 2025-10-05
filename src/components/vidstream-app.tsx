
"use client";

import Image from 'next/image';
import { ThumbsUp, ThumbsDown, Share, Download, MessageCircle, ChevronDown, User, Search, Home, Video, Music } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import type { ArtistPersona } from '@/lib/types';

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
};

const suggestedVideos = [
    { id: 1, title: "How to Write a Hit Song (In 10 Minutes)", channel: "MusicTheoryPro", views: "1.2M", thumbnail: "https://picsum.photos/seed/vid1/320/180" },
    { id: 2, title: "The Rise of Indie Pop: A Documentary", channel: "IndieVibes", views: "780K", thumbnail: "https://picsum.photos/seed/vid2/320/180" },
    { id: 3, title: "Live at The Grand Arena - Full Concert", channel: "Vex", views: "2.5M", thumbnail: "https://picsum.photos/seed/vid3/320/180" },
    { id: 4, title: "Studio Session: Creating 'Neon Pulse'", channel: "Vex", views: "980K", thumbnail: "https://picsum.photos/seed/vid4/320/180" },
    { id: 5, title: "My Top 5 Tips for Aspiring Artists", channel: "Luna", views: "500K", thumbnail: "https://picsum.photos/seed/vid5/320/180" },
];

const comments = [
    { id: 1, user: "SynthwaveFan", avatar: "https://i.pravatar.cc/150?u=musiclover", text: "This is a masterpiece! The visuals are stunning." },
    { id: 2, user: "ProducerPro", avatar: "https://i.pravatar.cc/150?u=superfan", text: "The production quality on this is insane. What DAW are you using?" },
    { id: 3, user: "StarlightDreamer", avatar: "https://i.pravatar.cc/150?u=nycfan", text: "Vex never misses! Every track is a banger." },
];

export default function VidStreamApp({ persona }: { persona: ArtistPersona }) {
    const video = {
        title: "Cybernetic Dreams - Official Music Video",
        channel: "Vex",
        views: 2_345_678,
        likes: 156_000,
        subscribers: 1_200_000,
        description: "The official music video for 'Cybernetic Dreams' from the album Neon Dystopia. Directed by Visionary Films. Listen to the full album: amplify.music/vex/neon-dystopia",
        music: {
            song: 'Cybernetic Dreams',
            artist: 'Vex',
            licensedTo: 'Amplify Music (on behalf of Vex); UMG Publishing, and 2 Music Rights Societies',
            licenseId: 'HRA987213012'
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-black text-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
            {/* Main Content */}
            <div className="flex-grow overflow-y-auto">
                {/* Video Player */}
                <div className="relative aspect-video bg-black flex items-center justify-center">
                    <Image src="https://picsum.photos/seed/mainvid/400/225" layout="fill" objectFit="cover" alt="Video thumbnail" />
                    <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="p-3 space-y-3">
                    {/* Video Info */}
                    <h1 className="text-xl font-bold">{video.title}</h1>
                    <p className="text-xs text-zinc-400">{formatNumber(video.views)} views</p>

                    {/* Channel Info */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src="https://i.pravatar.cc/150?u=vex" />
                                <AvatarFallback>V</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{video.channel}</p>
                                <p className="text-xs text-zinc-400">{formatNumber(video.subscribers)} subscribers</p>
                            </div>
                        </div>
                        <Button size="sm" className="bg-white text-black rounded-full px-4 hover:bg-zinc-200">Subscribe</Button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        <Button className="bg-[#272727] rounded-full px-4 h-9 flex-shrink-0">
                            <ThumbsUp className="w-4 h-4 mr-2" /> {formatNumber(video.likes)}
                        </Button>
                        <Button className="bg-[#272727] rounded-full px-4 h-9 flex-shrink-0">
                            <ThumbsDown className="w-4 h-4" />
                        </Button>
                        <Button className="bg-[#272727] rounded-full px-4 h-9 flex-shrink-0">
                            <Share className="w-4 h-4 mr-2" /> Share
                        </Button>
                        <Button className="bg-[#272727] rounded-full px-4 h-9 flex-shrink-0">
                            <Download className="w-4 h-4 mr-2" /> Download
                        </Button>
                    </div>

                    {/* Description */}
                    <div className="bg-[#272727] p-3 rounded-lg text-sm space-y-3">
                        <p>{video.description}</p>
                        <Separator className="bg-zinc-600" />
                        <div>
                            <h3 className="font-bold flex items-center gap-2"><Music className="w-4 h-4" /> Music in this video</h3>
                            <div className="text-xs text-zinc-400 pl-6 pt-1">
                                <p><span className="font-semibold text-zinc-300">Song:</span> {video.music.song}</p>
                                <p><span className="font-semibold text-zinc-300">Artist:</span> {video.music.artist}</p>
                                <p><span className="font-semibold text-zinc-300">Licensed to:</span> {video.music.licensedTo}</p>
                                <p><span className="font-semibold text-zinc-300">VidStream song ID:</span> {video.music.licenseId}</p>
                            </div>
                        </div>
                    </div>

                    {/* Comments */}
                    <div>
                        <div className="flex justify-between items-center">
                           <h2 className="font-bold">Comments</h2>
                           <ChevronDown className="w-5 h-5 text-zinc-400" />
                        </div>
                        <div className="flex items-center gap-3 mt-3">
                             <Avatar className="w-8 h-8">
                                <AvatarImage src="https://i.pravatar.cc/150?u=myuser" />
                                <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <Input placeholder="Add a comment..." className="bg-transparent border-0 border-b rounded-none focus:ring-0" />
                        </div>
                    </div>
                    
                    <Separator className="bg-zinc-700 my-4" />

                    {/* Suggested Videos */}
                    <div className="space-y-2">
                        {suggestedVideos.map(item => (
                            <div key={item.id} className="flex gap-3 cursor-pointer">
                                <Image src={item.thumbnail} width={160} height={90} alt={item.title} className="w-40 h-auto rounded-lg" />
                                <div>
                                    <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
                                    <p className="text-xs text-zinc-400">{item.channel}</p>
                                    <p className="text-xs text-zinc-400">{item.views} views</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-black p-2 flex justify-around items-center border-t border-zinc-800">
                <button className="flex flex-col items-center gap-1 text-white">
                    <Home className="w-6 h-6" />
                    <span className="text-xs">Home</span>
                </button>
                <button className="flex flex-col items-center text-zinc-400 gap-1">
                    <Video className="w-6 h-6" />
                    <span className="text-xs">Shorts</span>
                </button>
                 <button className="flex flex-col items-center text-zinc-400 gap-1">
                    <User className="w-6 h-6" />
                    <span className="text-xs">You</span>
                </button>
            </div>
        </div>
    );
}
