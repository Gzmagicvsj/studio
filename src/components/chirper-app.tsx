

"use client";

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, MessageCircle, Repeat, Heart, BarChart2, Share, MoreHorizontal, Image as ImageIcon, Rss, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ArtistPersona } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export type Chirp = {
  id: string;
  user: {
    name: string;
    handle: string;
    avatar: string;
  };
  content: string;
  likes: number;
  retweets: number;
  replies: number;
  timestamp: string;
};

interface ChirperAppProps {
  persona: ArtistPersona;
  followers: number;
  chirps: Chirp[];
  onNewChirp: (content: string) => void;
}

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
};

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const npcChirps: Chirp[] = [
    {
        id: "npc1",
        user: { name: 'Vex', handle: '@vex_audio', avatar: 'https://i.pravatar.cc/150?u=vex' },
        content: "Just dropped a new synthwave mix on Amplify. Go check it out! 🚀 #synthwave #newmusic",
        likes: 1234, retweets: 567, replies: 89,
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString()
    },
    {
        id: "npc2",
        user: { name: 'MusicNewsDaily', handle: '@musicnews', avatar: 'https://i.pravatar.cc/150?u=news' },
        content: "BREAKING: Luna announces world tour! Tickets go on sale Friday. Who's going? #luna #tour",
        likes: 5432, retweets: 2345, replies: 678,
        timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString()
    },
    {
        id: "npc3",
        user: { name: 'StageLeaker', handle: '@stageleaker', avatar: 'https://i.pravatar.cc/150?u=tmz' },
        content: "SPOTTED: DJ Riff and a mystery artist leaving a recording studio late last night. New collab on the way? 👀 #musicgossip",
        likes: 789, retweets: 102, replies: 45,
        timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString()
    },
    {
        id: "npc4",
        user: { name: 'ChartTrack', handle: '@charttrack', avatar: 'https://i.pravatar.cc/150?u=chart' },
        content: "This week's Top 10 on the Amplify 100: M83's 'Midnight City' holds strong at #1. Full chart updated on our site. #chartdata #music",
        likes: 3210, retweets: 1543, replies: 210,
        timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString()
    },
    {
        id: "npc5",
        user: { name: 'Amplify', handle: '@amplify', avatar: 'https://raw.githubusercontent.com/google/prompt-gallery/main/third_party/firebase/stagemaster/amplify-logo.png' },
        content: "The official #AmplifyCharts are in! A new artist just broke into the Top 10. Can you guess who? 👀 See the full chart in the app. #NewMusic #BreakingArtist",
        likes: 9876, retweets: 4321, replies: 1234,
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString()
    },
    {
        id: "npc6",
        user: { name: 'MusicNewsDaily', handle: '@musicnews', avatar: 'https://i.pravatar.cc/150?u=news' },
        content: "Industry sources suggest a major label is looking to sign a new indie act. Could it be you? #recorddeal #unsignedartist",
        likes: 1500, retweets: 300, replies: 120,
        timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString()
    }
];

const ArtistProfile = ({ persona, followers }: { persona: ArtistPersona, followers: number }) => {
    const artistImage = getPlaceholderImage('persona');
    return (
        <div>
            <div className="h-32 bg-gray-700 relative">
                {getPlaceholderImage('hero') && <img src={getPlaceholderImage('hero')?.imageUrl} className="w-full h-full object-cover" alt="Banner" />}
                <Avatar className="w-20 h-20 absolute -bottom-10 left-4 border-4 border-[#15202B]">
                    {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>

            <div className="p-4 mt-10">
                <div className="flex justify-end">
                    <Button variant="outline" className="rounded-full text-white border-white h-8 text-sm">Edit Profile</Button>
                </div>
                <h3 className="font-bold text-xl">{persona.name}</h3>
                <p className="text-gray-400 text-sm">@{persona.name.toLowerCase().replace(/\s/g, '')}</p>
                <p className="text-sm mt-2">My music journey. Welcome to the show. 🎵</p>
                <div className="flex gap-4 text-sm text-gray-400 mt-2">
                    <p><span className="font-bold text-white">{formatNumber(followers)}</span> Followers</p>
                    <p><span className="font-bold text-white">123</span> Following</p>
                </div>
            </div>
        </div>
    );
};

const ChirpFeed = ({ persona, chirps, onNewChirp }: { persona: ArtistPersona, chirps: Chirp[], onNewChirp: (content: string) => void }) => {
    const [newChirpContent, setNewChirpContent] = useState('');
    const artistImage = getPlaceholderImage('persona');
    
    const handleChirpSubmit = () => {
        if (newChirpContent.trim()) {
            onNewChirp(newChirpContent);
            setNewChirpContent('');
        }
    };

    return (
        <div>
            {/* Compose Chirp */}
            <div className="p-3 flex gap-3 border-b border-gray-700">
                <Avatar className="w-12 h-12">
                    {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                    <Textarea
                        placeholder="What's happening?"
                        className="bg-transparent border-0 text-lg placeholder-gray-500 focus-visible:ring-0 resize-none p-0"
                        value={newChirpContent}
                        onChange={(e) => setNewChirpContent(e.target.value)}
                    />
                    <Separator className="bg-gray-700 my-3" />
                    <div className="flex justify-between items-center">
                        <div className="flex gap-3 text-blue-400">
                            <ImageIcon className="w-5 h-5" />
                        </div>
                        <Button onClick={handleChirpSubmit} disabled={!newChirpContent.trim()} className="bg-blue-500 hover:bg-blue-600 rounded-full h-9 px-5">Chirp</Button>
                    </div>
                </div>
            </div>

            {/* Feed */}
            {chirps.map(chirp => (
                <div key={chirp.id} className="p-3 flex gap-3 border-b border-gray-700">
                    <Avatar className="w-12 h-12">
                        <AvatarImage src={chirp.user.avatar === 'persona' ? artistImage?.imageUrl : chirp.user.avatar} alt={chirp.user.name} />
                        <AvatarFallback>{chirp.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                        <div className="flex items-center gap-2">
                            <span className="font-bold">{chirp.user.name}</span>
                            <span className="text-gray-400 text-sm">{chirp.user.handle}</span>
                            <span className="text-gray-400 text-sm">· {formatDistanceToNow(new Date(chirp.timestamp), { addSuffix: false })}</span>
                            <MoreHorizontal className="w-4 h-4 ml-auto text-gray-400" />
                        </div>
                        <p className="whitespace-pre-wrap">{chirp.content}</p>
                        <div className="flex justify-between mt-3 text-gray-400 max-w-sm">
                            <Button variant="ghost" size="sm" className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> {chirp.replies}</Button>
                            <Button variant="ghost" size="sm" className="flex items-center gap-2"><Repeat className="w-4 h-4" /> {chirp.retweets}</Button>
                            <Button variant="ghost" size="sm" className="flex items-center gap-2"><Heart className="w-4 h-4" /> {chirp.likes}</Button>
                            <Button variant="ghost" size="icon" className="flex items-center gap-2"><Share className="w-4 h-4" /></Button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};


export default function ChirperApp({ persona, followers, chirps, onNewChirp }: ChirperAppProps) {
    const artistImage = getPlaceholderImage('persona');
    const allChirps = [...chirps, ...npcChirps].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <div className="w-full max-w-md mx-auto bg-[#15202B] text-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
            {/* Header */}
            <div className="p-3 flex items-center gap-4 border-b border-gray-700">
                <Avatar className="w-8 h-8">
                    {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="font-bold text-lg">Chirper</h2>
            </div>
            
            {/* Main Content */}
            <div className="flex-grow overflow-y-auto">
                <Tabs defaultValue="feed" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-[#15202B] rounded-none border-b border-gray-700">
                        <TabsTrigger value="feed"><Rss className="w-4 h-4 mr-2"/>Feed</TabsTrigger>
                        <TabsTrigger value="profile"><User className="w-4 h-4 mr-2"/>Profile</TabsTrigger>
                    </TabsList>
                    <TabsContent value="feed">
                        <ChirpFeed persona={persona} chirps={allChirps} onNewChirp={onNewChirp} />
                    </TabsContent>
                    <TabsContent value="profile">
                        <ArtistProfile persona={persona} followers={followers} />
                         <Separator className="bg-gray-700 my-2" />
                        <ChirpFeed persona={persona} chirps={chirps} onNewChirp={onNewChirp} />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}

    
    