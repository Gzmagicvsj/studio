
"use client";

import Image from 'next/image';
import { ThumbsUp, ThumbsDown, Share, Download, MessageCircle, ChevronDown, User, Search, Home, Video as VideoIcon, Music, Play, Clapperboard, ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import type { ArtistPersona, Video } from '@/lib/types';
import { useState, memo } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
};

const suggestedVideos: Video[] = [
    { id: 1, songTitle: "How to Write a Hit Song (In 10 Minutes)", channel: "MusicTheoryPro", views: 1200000, likes: 54000, thumbnail: "https://picsum.photos/seed/vid1/320/180", comments: [] },
    { id: 2, songTitle: "The Rise of Indie Pop: A Documentary", channel: "IndieVibes", views: 780000, likes: 32000, thumbnail: "https://picsum.photos/seed/vid2/320/180", comments: [] },
    { id: 3, songTitle: "Live at The Grand Arena - Full Concert", channel: "Vex", views: 2500000, likes: 180000, thumbnail: "https://picsum.photos/seed/vid3/320/180", comments: [] },
    { id: 4, songTitle: "Studio Session: Creating 'Neon Pulse'", channel: "Vex", views: 980000, likes: 75000, thumbnail: "https://picsum.photos/seed/vid4/320/180", comments: [] },
    { id: 5, songTitle: "My Top 5 Tips for Aspiring Artists", channel: "Luna", views: 500000, likes: 45000, thumbnail: "https://picsum.photos/seed/vid5/320/180", comments: [] },
];

const npcComments = [
    { user: "SynthwaveFan", text: "This is a masterpiece! The visuals are stunning." },
    { user: "ProducerPro", text: "The production quality on this is insane. What DAW are you using?" },
    { user: "StarlightDreamer", text: "Vex never misses! Every track is a banger." },
];

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const VideoPlayerView = memo(function VideoPlayerView({ video, persona, subscribers, onBack }: { video: Video, persona: ArtistPersona, subscribers: number, onBack: () => void }) {
    if (!video) {
        return (
            <div className="flex items-center justify-center h-full">
                <p>Video not found.</p>
                <Button onClick={onBack} variant="ghost" className="absolute top-2 left-2"><ChevronLeft className="w-5 h-5 mr-2" />Back</Button>
            </div>
        );
    }
    
    const music = {
        song: video.songTitle,
        artist: video.channel,
        licensedTo: `Amplify Music (on behalf of ${video.channel}); UMG Publishing, and 2 Music Rights Societies`,
        licenseId: 'HRA987213012'
    };
    
    const isUserVideo = video.channel === persona.name;
    
    return (
        <div className="flex-grow overflow-y-auto">
            <div className="relative aspect-video bg-black flex items-center justify-center">
                <Image src={video.thumbnail} fill style={{objectFit:"cover"}} alt="Video thumbnail" />
                <div className="absolute inset-0 bg-black/30" />
                 <Button onClick={onBack} variant="ghost" size="icon" className="absolute top-2 left-2 bg-black/30 hover:bg-black/50">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
            </div>

            <div className="p-3 space-y-3">
                <h1 className="text-xl font-bold">{video.songTitle} - Official Music Video</h1>
                <p className="text-xs text-zinc-400">{formatNumber(video.views)} views</p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={isUserVideo ? getPlaceholderImage('persona')?.imageUrl : `https://i.pravatar.cc/150?u=${video.channel}`} alt={video.channel} />
                            <AvatarFallback>{video.channel.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{video.channel}</p>
                            <p className="text-xs text-zinc-400">{formatNumber(isUserVideo ? subscribers : 1200000)} subscribers</p>
                        </div>
                    </div>
                    <Button size="sm" className="bg-white text-black rounded-full px-4 hover:bg-zinc-200">Subscribe</Button>
                </div>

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

                <div className="bg-[#272727] p-3 rounded-lg text-sm space-y-3">
                    <p>The official music video for '{video.songTitle}'.</p>
                     <Separator className="bg-zinc-600" />
                        <div>
                            <h3 className="font-bold flex items-center gap-2"><Music className="w-4 h-4" /> Music in this video</h3>
                            <div className="text-xs text-zinc-400 pl-6 pt-1">
                                <p><span className="font-semibold text-zinc-300">Song:</span> {music.song}</p>
                                <p><span className="font-semibold text-zinc-300">Artist:</span> {music.artist}</p>
                                <p><span className="font-semibold text-zinc-300">Licensed to:</span> {music.licensedTo}</p>
                                <p><span className="font-semibold text-zinc-300">VidStream song ID:</span> {music.licenseId}</p>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    );
});

const ChannelView = memo(function ChannelView({ persona, videos, followers, onVideoSelect, onBack }: { persona: ArtistPersona, videos: Video[], followers: number, onVideoSelect: (video: Video) => void, onBack: () => void }) {
    const artistImage = getPlaceholderImage('persona');

    return (
        <div className="p-4 space-y-4">
            <Button onClick={onBack} variant="ghost" className="absolute top-2 left-2"><ChevronLeft className="w-5 h-5 mr-2" />Back</Button>
            <div className="pt-12">
                <div className="flex flex-col items-center gap-2">
                    <Avatar className="w-24 h-24 border-4 border-primary">
                        {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                        <AvatarFallback className="text-4xl">{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h1 className="text-2xl font-bold">{persona.name}</h1>
                    <p className="text-sm text-zinc-400">@_{persona.name.toLowerCase().replace(' ','')} • {formatNumber(followers)} subscribers • {videos.length} videos</p>
                    <Button size="sm" className="bg-white text-black rounded-full px-4 hover:bg-zinc-200 mt-2">Subscribe</Button>
                </div>
            </div>

            <Separator className="bg-zinc-700 my-4" />

            <h2 className="text-lg font-bold">Uploads</h2>
            <div className="space-y-2">
                {videos.map(item => (
                    <div key={item.songTitle} className="flex gap-3 cursor-pointer" onClick={() => onVideoSelect(item)}>
                        <Image src={item.thumbnail} width={160} height={90} alt={item.songTitle} className="w-40 h-auto rounded-lg" />
                        <div>
                            <h3 className="font-semibold text-sm line-clamp-2">{item.songTitle} - Official Music Video</h3>
                            <p className="text-xs text-zinc-400">{formatNumber(item.views)} views</p>
                        </div>
                    </div>
                ))}
                 {videos.length === 0 && <p className="text-center text-zinc-400 py-8">No videos uploaded yet. Go to the "Video" tab to produce one!</p>}
            </div>
        </div>
    )
});


const HomeView = memo(function HomeView({ persona, userVideos, onVideoSelect, onChannelSelect }: { persona: ArtistPersona, userVideos: Video[], onVideoSelect: (video: Video) => void, onChannelSelect: () => void }) {
    const allVideos = [...userVideos, ...suggestedVideos];
    
    return (
        <div className="p-3 space-y-3">
             <div className="space-y-2">
                {allVideos.sort((a,b) => b.views - a.views).map(item => (
                    <div key={item.id} className="cursor-pointer" onClick={() => onVideoSelect(item)}>
                        <Image src={item.thumbnail} width={400} height={225} alt={item.songTitle} className="w-full h-auto rounded-lg" />
                        <div className="flex gap-3 mt-2">
                            <Avatar className="w-9 h-9">
                                <AvatarImage src={item.channel === persona.name ? getPlaceholderImage('persona')?.imageUrl : `https://i.pravatar.cc/150?u=${item.channel}`} alt={item.channel} />
                                <AvatarFallback>{item.channel.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="font-semibold text-sm line-clamp-2">{item.songTitle}{item.channel === persona.name ? ' - Official Music Video' : ''}</h3>
                                <p className="text-xs text-zinc-400">{item.channel} • {formatNumber(item.views)} views</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
});


export default function VidStreamApp({ persona, videos, followers }: { persona: ArtistPersona, videos: Video[], followers: number }) {
    const [currentView, setCurrentView] = useState<'home' | 'video' | 'channel'>('home');
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

    const handleVideoSelect = (video: Video) => {
        setSelectedVideo(video);
        setCurrentView('video');
    };

    const handleChannelSelect = () => {
        setCurrentView('channel');
    }

    const resetView = () => {
        setCurrentView('home');
        setSelectedVideo(null);
    }
    
    const renderContent = () => {
        switch(currentView) {
            case 'video':
                return selectedVideo && <VideoPlayerView video={selectedVideo} persona={persona} subscribers={followers} onBack={resetView} />;
            case 'channel':
                return <ChannelView persona={persona} videos={videos} followers={followers} onVideoSelect={handleVideoSelect} onBack={resetView} />;
            case 'home':
            default:
                return <HomeView persona={persona} userVideos={videos} onVideoSelect={handleVideoSelect} onChannelSelect={handleChannelSelect} />;
        }
    }


    return (
        <div className="w-full max-w-md mx-auto bg-black text-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[700px]">
            <div className="flex-grow overflow-y-auto">
                {renderContent()}
            </div>

            {/* Bottom Navigation */}
            <div className="bg-black p-2 flex justify-around items-center border-t border-zinc-800">
                <button onClick={resetView} className="flex flex-col items-center gap-1 text-white">
                    <Home className="w-6 h-6" />
                    <span className="text-xs">Home</span>
                </button>
                <button className="flex flex-col items-center text-zinc-400 gap-1">
                    <Clapperboard className="w-6 h-6" />
                    <span className="text-xs">Shorts</span>
                </button>
                 <button onClick={handleChannelSelect} className="flex flex-col items-center text-zinc-400 gap-1">
                    <Avatar className="w-6 h-6">
                        <AvatarImage src={getPlaceholderImage('persona')?.imageUrl} alt={persona.name} />
                        <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs">You</span>
                </button>
            </div>
        </div>
    );
}

    
