

"use client";

import Image from 'next/image';
import { ThumbsUp, MessageCircle, ChevronDown, User, Search, Home, Clapperboard, ChevronLeft, MoreHorizontal, Music, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import type { ArtistPersona, Video, SyncRequest, RecordDeal } from '@/lib/types';
import { useState, memo, useMemo } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
};

const createThumbnailUrl = (title: string) => {
    if (typeof title !== 'string') {
        title = '';
    }
    const cleanTitle = title.replace(/-/g, ' ');
    return `https://placehold.co/400x225/000000/FFFFFF/png?text=${encodeURIComponent(cleanTitle)}&font=lato`;
}

const suggestedVideos: Omit<Video, 'artistSong'>[] = [
    { id: 101, title: "How to Write a Hit Song (In 10 Minutes)", channel: "MusicTheoryPro", views: 1200000, likes: 54000, thumbnail: createThumbnailUrl("How to Write a Hit Song"), comments: [], album: 'Tutorials' },
    { id: 102, title: "The Rise of Indie Pop: A Documentary", channel: "IndieVibes", views: 780000, likes: 32000, thumbnail: createThumbnailUrl("The Rise of Indie Pop"), comments: [], album: 'Documentaries' },
    { id: 103, title: "Live at The Grand Arena - Full Concert", channel: "Vex", views: 2500000, likes: 180000, thumbnail: createThumbnailUrl("Live at The Grand Arena"), comments: [], album: 'Neon Dystopia (Live)', licenses: 'Vex Records' },
    { id: 104, title: "Studio Session: Creating 'Neon Pulse'", channel: "Vex", views: 980000, likes: 75000, thumbnail: createThumbnailUrl("Studio Session: Neon Pulse"), comments: [], album: 'Neon Dystopia', licenses: 'Vex Records' },
    { id: 105, title: "My Top 5 Tips for Aspiring Artists", channel: "Luna", views: 500000, likes: 45000, thumbnail: createThumbnailUrl("Top 5 Artist Tips"), comments: [], album: 'Vlogs' },
];

const npcComments = [
    { user: "SynthwaveFan", text: "This is a masterpiece! The visuals are stunning." },
    { user: "ProducerPro", text: "The production quality on this is insane. What DAW are you using?" },
    { user: "StarlightDreamer", text: "Vex never misses! Every track is a banger." },
    { user: "MusicLover22", text: "Been waiting for this video to drop! So good!" },
    { user: "SuperFan01", text: "I have this on repeat! Can't get enough." },
    { user: "Critic'sCorner", text: "An interesting visual direction for the artist. Bold choice." },
    { user: "NewFan_Here", text: "Just discovered you through this song. Instant subscribe!" }
];

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const MusicLicenseInfo = ({ video, persona, currentDeal }: { video: Video, persona: ArtistPersona, currentDeal: RecordDeal | null }) => {
    const isUgc = !!video.artistSong && video.channel !== persona.name;
    const isInterview = video.channel === 'Amplify';
    const isOnTheRadar = video.channel === 'On The Radar';
    
    let songTitle = video.artistSong || video.title;
    let artistName = persona.name;
    let albumName = video.album || 'Single';
    let licenses = video.licenses;

    if (!licenses) {
        if (currentDeal) {
            licenses = `${currentDeal.name} (on behalf of ${persona.name}); ${currentDeal.name} Publishing`;
        } else {
            licenses = `${persona.name} Music Publishing`;
        }
    }
    
    if (isUgc) {
        artistName = persona.name;
        licenses = `${persona.name} (under license to ${video.channel})`;
    } else if (isInterview) {
        songTitle = `Interview with ${persona.name}`;
        artistName = 'Amplify';
        albumName = 'Amplify Presents';
        licenses = 'Amplify Studios';
    } else if (isOnTheRadar) {
        songTitle = `Live Performance by ${persona.name}`;
        artistName = 'On The Radar';
        albumName = 'On The Radar Sessions';
        licenses = 'On The Radar';
    } else if(video.channel !== persona.name) {
        // This is for suggested videos from other artists like Vex or Luna
        artistName = video.channel;
    }

    return (
        <div className="bg-[#181818] p-3 rounded-lg text-sm space-y-3">
             <div className="flex items-center gap-4">
                <Music className="w-6 h-6 text-zinc-400" />
                <h3 className="font-bold text-lg">Music in this video</h3>
            </div>
            <Separator className="bg-zinc-700" />
            <div className="space-y-4 text-xs">
                <div className="flex justify-between">
                    <span className="text-zinc-400">SONG</span>
                    <span className="text-blue-400 font-semibold">{songTitle}</span>
                </div>
                <Separator className="bg-zinc-700" />
                <div className="flex justify-between">
                    <span className="text-zinc-400">ARTIST</span>
                    <span className="text-blue-400 font-semibold">{artistName}</span>
                </div>
                 <Separator className="bg-zinc-700" />
                <div className="flex justify-between">
                    <span className="text-zinc-400">ALBUM</span>
                    <span className="text-blue-400 font-semibold">{albumName}</span>
                </div>
                 {licenses && (<>
                    <Separator className="bg-zinc-700" />
                    <div className="flex flex-col gap-2">
                        <span className="text-zinc-400">LICENSES</span>
                        <span className="text-blue-400 font-semibold text-right">{licenses}</span>
                    </div>
                </>)}
            </div>
        </div>
    )
}

const VideoPlayerView = memo(function VideoPlayerView({ video, persona, subscribers, allVideos, onVideoSelect, onBack, currentDeal }: { video: Video, persona: ArtistPersona, subscribers: number, allVideos: Video[], onVideoSelect: (video: Video) => void, onBack: () => void, currentDeal: RecordDeal | null }) {
    
    if (!video) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-4 text-center">
                <h2 className="text-xl font-bold">Video not found</h2>
                <p className="text-muted-foreground">This video may have been removed.</p>
                <Button onClick={onBack} variant="outline" className="mt-4"><ChevronLeft className="w-4 h-4 mr-2" />Back to Feed</Button>
            </div>
        );
    }
    
    const commentsForVideo = (video.comments && video.comments.length > 0) ? video.comments : npcComments.slice(0, Math.floor(Math.random() * 3) + 1);

    const otherVideos = allVideos.filter(v => v.id !== video.id).sort((a, b) => b.views - a.views);
    
    const videoTitle = video.title;

    const getChannelSubscribers = (channel: string) => {
        if (channel === persona.name) return subscribers;
        if (channel === 'Amplify') return 5000000;
        if (channel === 'On The Radar') return 2500000;
        if (channel === 'Vex') return 450000;
        if (channel === 'Luna') return 1200000;
        return 120000; // Generic subscriber count
    }
    
    const isPlayerChannel = video.channel === persona.name;
    const playerAvatar = getPlaceholderImage('persona');

    return (
        <div className="flex-grow overflow-y-auto bg-black">
            {/* Video Player */}
            <div className="relative aspect-video bg-zinc-900 flex items-center justify-center">
                <Image src={video.thumbnail} fill style={{objectFit:"cover"}} alt={video.title || 'Vidstream video'} />
                <div className="absolute inset-0 bg-black/20" />
                 <Button onClick={onBack} variant="ghost" size="icon" className="absolute top-2 left-2 bg-black/50 hover:bg-black/70 rounded-full z-10">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
            </div>

            <div className="p-3 space-y-4">
                <Accordion type="single" collapsible defaultValue="item-1">
                  <AccordionItem value="item-1" className="border-b-0">
                    <AccordionTrigger className="p-0 hover:no-underline [&[data-state=open]>svg]:text-white">
                        <h1 className="text-lg font-bold text-white leading-tight text-left">{videoTitle}</h1>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2">
                        <p className="text-sm text-zinc-400 font-semibold">{formatNumber(video.views)} views</p>
                        <p className="text-sm text-white mt-2">
                             {video.artistSong ? `Check out this awesome video by ${video.channel} featuring the song "${video.artistSong}"!` : (video.channel === 'Amplify' || video.channel === 'On The Radar') ? `Watch the full session with ${persona.name} now.` : `Official music video for "${video.title}" by ${video.channel}.`}
                            {video.artistSong && 'Listen now on Amplify!'}
                        </p>
                        <Separator className="bg-zinc-700 my-4" />
                        <MusicLicenseInfo video={video} persona={persona} currentDeal={currentDeal} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                {/* Channel & Actions */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                            {isPlayerChannel && playerAvatar ? (
                                <AvatarImage src={playerAvatar.imageUrl} alt={video.channel} />
                            ) : null}
                            <AvatarFallback>{video.channel.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-white">{video.channel}</p>
                            <p className="text-xs text-zinc-400">{formatNumber(getChannelSubscribers(video.channel))} subscribers</p>
                        </div>
                    </div>
                    <Button size="sm" className="bg-white text-black rounded-full px-4 text-sm h-8 hover:bg-zinc-200">Subscribe</Button>
                </div>
                <div className="flex items-center gap-2">
                    <Button className="bg-[#272727] rounded-full px-4 h-9 flex-shrink-0 flex-grow justify-center">
                        <ThumbsUp className="w-4 h-4 mr-2" /> {formatNumber(video.likes)}
                    </Button>
                     <Button className="bg-[#272727] rounded-full h-9 px-3 flex-shrink-0">
                        <MessageCircle className="w-4 h-4" />
                    </Button>
                </div>

                {/* Comments Section */}
                <div className="bg-[#181818] p-3 rounded-lg text-sm space-y-3">
                    <div className="flex justify-between items-center">
                        <h2 className="font-bold">Comments</h2>
                        <ChevronDown className="w-4 h-4 text-zinc-400"/>
                    </div>
                    {commentsForVideo.slice(0, 1).map((comment, index) => (
                        <div key={index} className="flex items-start gap-2">
                             <Avatar className="w-6 h-6">
                                <AvatarFallback>{comment.user.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="text-xs">
                                <span className="font-semibold text-zinc-400 mr-1">@{comment.user.toLowerCase()}</span>
                                <span>{comment.text}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <Separator className="bg-zinc-800" />
                
                {/* Suggested Videos */}
                <div className="space-y-2">
                    {otherVideos.map(item => (
                        <div key={item.id} className="flex gap-2 cursor-pointer" onClick={() => onVideoSelect(item)}>
                            <div className="w-40 flex-shrink-0">
                               <Image src={item.thumbnail} width={160} height={90} alt={item.title || 'VidStream video'} className="w-full h-auto rounded-lg object-cover aspect-video" />
                            </div>
                            <div className="flex-grow">
                                <h3 className="font-semibold text-sm line-clamp-2 text-white">{item.title}</h3>
                                <p className="text-xs text-zinc-400">{item.channel}</p>
                                <p className="text-xs text-zinc-400">{formatNumber(item.views)} views</p>
                            </div>
                            <MoreHorizontal className="w-5 h-5 text-zinc-400" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
});

const ChannelView = memo(function ChannelView({ persona, videos, followers, onVideoSelect, onBack }: { persona: ArtistPersona, videos: Video[], followers: number, onVideoSelect: (video: Video) => void, onBack: () => void }) {
    const artistImage = getPlaceholderImage('persona');
    const heroImage = getPlaceholderImage('hero');

    return (
        <div className="p-4 space-y-4 bg-[#181818] min-h-full">
            <div className="relative">
                <Button onClick={onBack} variant="ghost" size="icon" className="absolute top-0 left-0 bg-black/30 hover:bg-black/50 z-10">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
                {heroImage && <Image src={heroImage.imageUrl} width={400} height={100} className="w-full h-24 object-cover rounded-md" alt="Channel banner"/>}
            </div>
            
            <div className="flex flex-col items-center gap-2 -mt-12">
                <Avatar className="w-24 h-24 border-4 border-[#181818]">
                    {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback className="text-4xl">{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h1 className="text-2xl font-bold">{persona.name}</h1>
                <p className="text-sm text-zinc-400">@{persona.name.toLowerCase().replace(/\s/g, '')} • {formatNumber(followers)} subscribers • {videos.length} videos</p>
                <Button size="sm" className="bg-white text-black rounded-full px-4 hover:bg-zinc-200 mt-2">Subscribe</Button>
            </div>

            <Separator className="bg-zinc-700 my-4" />

            <h2 className="text-lg font-bold">Uploads</h2>
            <div className="space-y-3">
                {videos.length > 0 ? videos.map(item => (
                    <div key={item.id} className="flex gap-3 cursor-pointer" onClick={() => onVideoSelect(item)}>
                        <Image src={item.thumbnail} width={160} height={90} alt={item.title || 'Vidstream video'} className="w-40 h-auto rounded-lg object-cover aspect-video" />
                        <div>
                            <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
                            <p className="text-xs text-zinc-400">{formatNumber(item.views)} views</p>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-8 text-zinc-400">
                      <p>No videos uploaded yet.</p>
                      <p className="text-xs">Go to the "Video" tab to produce one!</p>
                    </div>
                )}
            </div>
        </div>
    )
});


const HomeView = memo(function HomeView({ allVideos, persona, onVideoSelect }: { allVideos: Video[], persona: ArtistPersona, onVideoSelect: (video: Video) => void }) {
    
    const getChannelAvatar = (channelName: string) => {
       if (channelName === persona.name) {
           const personaImage = getPlaceholderImage('persona');
           return personaImage ? personaImage.imageUrl : '';
       }
       return ''; // Return empty for NPCs, allowing fallback to work
    };

    return (
        <div className="p-3 space-y-4">
            {allVideos.length === 0 && (
                <div className="text-center py-16 text-zinc-400">
                    <h2 className="text-lg font-bold">Welcome to VidStream!</h2>
                    <p className="text-sm">Create and release a song, then shoot a music video to see it here.</p>
                </div>
            )}
             {allVideos.sort((a,b) => b.views - a.views).map(item => {
                const channelAvatarUrl = getChannelAvatar(item.channel);
                return (
                    <div key={item.id} className="cursor-pointer" onClick={() => onVideoSelect(item)}>
                        <Image src={item.thumbnail} width={400} height={225} alt={item.title || 'VidStream video'} className="w-full h-auto rounded-lg object-cover aspect-video" />
                        <div className="flex gap-3 mt-2">
                            <Avatar className="w-9 h-9">
                                {channelAvatarUrl && <AvatarImage src={channelAvatarUrl} alt={item.channel} />}
                                <AvatarFallback>{item.channel.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                 <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
                                <p className="text-xs text-zinc-400">{item.channel} • {formatNumber(item.views)} views</p>
                            </div>
                        </div>
                    </div>
                )
             })}
        </div>
    )
});


const VidStreamApp = memo(function VidStreamApp({ persona, videos, followers, allSyncRequests, currentDeal }: { persona: ArtistPersona, videos: Video[], followers: number, allSyncRequests: SyncRequest[], currentDeal: RecordDeal | null }) {
    const [currentView, setCurrentView] = useState<'home' | 'video' | 'channel'>('home');
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

    const allVideos = useMemo(() => {
        const userVideosWithThumbnails = videos.map(v => ({...v, thumbnail: v.thumbnail || createThumbnailUrl(v.title)}));

        const userGeneratedContent: Video[] = allSyncRequests
            .filter(req => req.status !== 'takedown')
            .map(req => ({
                id: req.id,
                title: req.video.title,
                channel: req.video.channel,
                views: Math.floor(req.potentialRoyalties * 25000), // Approximate views based on royalties
                likes: Math.floor(req.potentialRoyalties * 2500),
                thumbnail: createThumbnailUrl(req.video.title),
                comments: [],
                album: req.playerSong.title, // In UGC, the album is often just the song title
                licenses: `${persona.name} (under license to ${req.video.channel})`,
                artistSong: req.playerSong.title,
            }));
        
        const all = [...userVideosWithThumbnails, ...userGeneratedContent, ...suggestedVideos];
        // Remove duplicates by ID
        const uniqueVideos = Array.from(new Map(all.map(item => [item.id, item])).values());
        return uniqueVideos;
    }, [videos, allSyncRequests, persona.name]);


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
                const videoToPlay = allVideos.find(v => v.id === selectedVideo?.id) || null;
                if (!videoToPlay) {
                  return (
                    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
                        <h2 className="text-xl font-bold">Video not found</h2>
                        <p className="text-muted-foreground">This video may have been removed.</p>
                        <Button onClick={resetView} variant="outline" className="mt-4"><ChevronLeft className="w-4 h-4 mr-2" />Back to Feed</Button>
                    </div>
                  );
                }
                return <VideoPlayerView video={videoToPlay} persona={persona} subscribers={followers} allVideos={allVideos} onVideoSelect={handleVideoSelect} onBack={resetView} currentDeal={currentDeal} />;
            case 'channel':
                const userVideosOnly = allVideos.filter(v => v.channel === persona.name);
                return <ChannelView persona={persona} videos={userVideosOnly} followers={followers} onVideoSelect={handleVideoSelect} onBack={resetView} />;
            case 'home':
            default:
                return <HomeView allVideos={allVideos} persona={persona} onVideoSelect={handleVideoSelect} />;
        }
    }

    const userAvatarUrl = getPlaceholderImage('persona')?.imageUrl || '';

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
                        {userAvatarUrl && <AvatarImage src={userAvatarUrl} alt={persona.name} />}
                        <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs">You</span>
                </button>
            </div>
        </div>
    );
});

export default VidStreamApp;

    