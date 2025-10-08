

"use client";

import { Guitar, Map, Users, ListMusic, CalendarCheck, Building, Smartphone, Film, Home as HomeIcon, AppWindow, Video as VideoIcon, Twitter, Handshake, Podcast, MoreHorizontal, Shield, BadgeCheck, XCircle, FileAudio, Search, Music2, Headphones, Cloud, Disc, Mail, Star, Package, Megaphone, Briefcase, Award } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { ArtistPersona, GameEvent, Property, ArtistStatus, GameState, Video, Song, CollaborationArtist, Chirp, FeatureRequest, RecentActivity, SyncRequest, SampleRequest, InterviewRequest, OnTheRadarRequest, ReleaseProject, RecordDeal, MerchItem, Award as AwardType, RivalryEvent } from '@/lib/types';
import MusicCreation from './music-creation';
import TourManager from './tour-manager';
import FanManagement from './fan-management';
import { useState, useEffect, useCallback, memo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import PropertyMarket from './property-market';
import SocialFeed, { type SocialPost } from './social-feed';
import MusicDistribution from './music-distribution';
import AmplifyApp from './amplify-app';
import VidStreamApp from './vidstream-app';
import VideoProduction from './video-production';
import DashboardHeader from './dashboard-header';
import { Progress } from './ui/progress';
import Image from 'next/image';
import ChirperApp from './chirper-app';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from './ui/input';
import MusicPlatformApp from './music-platform-app';
import PerformanceSim from './performance-sim';
import UnreleasedManager from './unreleased-manager';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import RecordDeals from './record-deals';
import MarketingManager from './marketing-manager';
import MerchManager from './merch-manager';


interface ArtistDashboardProps {
  persona: ArtistPersona;
  initialState: GameState;
  onStateChange: (newState: GameState) => void;
}

const potentialEvents = [
    "A popular blog wants to write a review of your last song.",
    "You got a shoutout from a bigger artist on social media!",
    "A new producer wants to collaborate.",
    "A local radio station wants to interview you.",
    "You've been invited to perform at a small local festival.",
    "A brand wants to feature your song in an ad.",
];

const statusTiers = {
    'Unknown Artist':    { followers: 10,     streams: 50,     earnings: 100,  nextFollowerGoal: 1000, buzzModifier: 1 },
    'Local Act':         { followers: 100,    streams: 500,    earnings: 1000, nextFollowerGoal: 5000, buzzModifier: 2 },
    'Rising Star':       { followers: 1000,   streams: 5000,   earnings: 5000, nextFollowerGoal: 50000, buzzModifier: 3 },
    'Established Act':   { followers: 5000,  streams: 25000,  earnings: 10000, nextFollowerGoal: 250000, buzzModifier: 4 },
    'Mainstream Artist': { followers: 10000,  streams: 50000,  earnings: 25000, nextFollowerGoal: 1000000, buzzModifier: 5 },
    'Global Superstar':  { followers: 100000, streams: 500000, earnings: 100000, nextFollowerGoal: Infinity, buzzModifier: 7 },
};

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
}

const initialCollaborationArtists: Omit<CollaborationArtist, 'id' | 'avatar'>[] = [
    { id: 1, name: 'Vex', genre: 'Synthwave', status: 'Rising Star', cost: 2500, origin: 'USA' },
    { id: 2, name: 'Luna', genre: 'Dream Pop', status: 'Established Act', cost: 10000, origin: 'USA' },
    { id: 3, name: 'Blade', genre: 'UK Drill', status: 'Rising Star', cost: 7000, origin: 'UK' },
    { id: 4, name: 'Burna Boy', genre: 'Afro-Fusion', status: 'Global Superstar', cost: 200000, origin: 'Nigeria' },
    { id: 5, name: 'Stellara', genre: 'Cosmic Funk', status: 'Local Act', cost: 500, origin: 'USA' },
    { id: 6, name: 'DJ Riff', genre: 'Hip-Hop', status: 'Global Superstar', cost: 100000, origin: 'USA' },
    { id: 7, name: 'Zara Larsson', genre: 'Pop', status: 'Mainstream Artist', cost: 50000, origin: 'Sweden' },
    { id: 8, name: 'Jimin', genre: 'K-Pop', status: 'Global Superstar', cost: 250000, origin: 'South Korea' },
    { id: 9, name: 'J Balvin', genre: 'Reggaeton', status: 'Global Superstar', cost: 180000, origin: 'Colombia' },
    { id: 10, name: 'Tems', genre: 'Alt-R&B', status: 'Established Act', cost: 75000, origin: 'Nigeria' },
    { id: 11, name: 'Dave', genre: 'UK Hip-Hop', status: 'Established Act', cost: 90000, origin: 'UK' }
];

const genericComments = [
    "This is amazing!", "Can't wait for more!", "You're so talented!", "Love this vibe.", "Instant classic.", "On repeat!", "Best one yet!"
];

const npcVideoTemplates = [
    { title: "My Daily Vlog ft. {song}", channel: "Lifestyleguru" },
    { title: "Insane Gaming Montage ({song})", channel: "ProGamerz" },
    { title: "Trying the Latest TikTok Dance to {song}", channel: "DanceQueen" },
    { title: "Unboxing Tech with {song} in the background", channel: "TechReviews" },
];

const npcSongs: (Song & { artist: string })[] = [
  { id: 1001, title: 'Cybernetic Dreams', artist: 'Vex', genre: 'Synthwave', producer: 'Vex', duration: '3:45', streams: 15_234_567 },
  { id: 1002, title: 'Starlight', artist: 'Luna', genre: 'Dream Pop', producer: 'Stardust', duration: '4:10', streams: 25_876_123 },
  { id: 1003, title: 'Neon Pulse', artist: 'Vex', genre: 'Synthwave', producer: 'Vex', duration: '3:15', streams: 8_765_432 },
  { id: 1004, title: 'Ocean Deep', artist: 'Luna', genre: 'Dream Pop', producer: 'Stardust', duration: '5:02', streams: 18_098_765 },
  { id: 1005, title: 'Rogue AI', artist: 'Vex', genre: 'Synthwave', producer: 'Vex', duration: '2:55', streams: 5_123_456 },
  { id: 1006, title: 'Galactic Tide', artist: 'Stellara', genre: 'Cosmic Funk', producer: 'Cosmo', duration: '3:30', streams: 12_345_678 },
  { id: 1007, title: 'Sunset Drive', artist: 'Sunset Cruise', genre: 'Synthwave', producer: 'Horizon', duration: '4:05', streams: 22_987_654 },
  { id: 1008, title: 'Midnight City', artist: 'M83', genre: 'Synthpop', producer: 'M83', duration: '5:25', streams: 987_654_321},
];


const createThumbnailUrl = (title: string) => {
    const cleanTitle = title ? title.replace(/-/g, ' ') : '';
    return `https://placehold.co/400x225/000000/FFFFFF/png?text=${encodeURIComponent(cleanTitle)}&font=lato`;
}

const ArtistDashboard = memo(function ArtistDashboard({ persona, initialState, onStateChange }: ArtistDashboardProps) {
  const [gameState, setGameState] = useState<GameState>({...initialState, followers: initialState.followers || 0, monthlyListeners: initialState.monthlyListeners || 0, featureRequests: initialState.featureRequests || [], syncRequests: initialState.syncRequests || [], sampleRequests: initialState.sampleRequests || [], interviews: initialState.interviews || [], onTheRadarRequests: initialState.onTheRadarRequests || [], recordDeals: initialState.recordDeals || [], labelDeal: initialState.labelDeal || null, awards: initialState.awards || [], rivalries: initialState.rivalries || [], merch: initialState.merch || [] });
  const [collaborationArtists, setCollaborationArtists] = useState<CollaborationArtist[]>(initialCollaborationArtists.map(a => ({...a, avatar: a.name.charAt(0)})));
  const { toast } = useToast();
  const [currentApp, setCurrentApp] = useState<'home' | 'stagegram' | 'amplify' | 'vidstream' | 'chirper' | 'search' | 'amazonmusic' | 'youtubemusic' | 'soundcloud'>('home');
  
  useEffect(() => {
    onStateChange(gameState);
  }, [gameState, onStateChange]);

  const handleSongSaved = useCallback((song: Song) => {
    setGameState(prev => ({...prev, songs: [...prev.songs, song]}));
  }, []);

  const handleProjectCreated = useCallback((project: ReleaseProject) => {
    setGameState(prev => ({
        ...prev,
        unreleasedProjects: [...prev.unreleasedProjects, project],
    }));
  }, []);

  const handleUpdateProject = useCallback((updatedProject: ReleaseProject) => {
      setGameState(prev => {
          const songsToMove = updatedProject.songs;
          const newSongs = prev.songs.filter(s => !songsToMove.some(ums => ums.id === s.id));
          const newUnreleasedProjects = prev.unreleasedProjects.map(p => p.id === updatedProject.id ? updatedProject : p);

          return {
              ...prev,
              songs: newSongs,
              unreleasedProjects: newUnreleasedProjects,
          };
      });
  }, []);


  const handleShootVideo = useCallback((song: Song, director: string, budget: number, channel: string, cost: number) => {
    if (gameState.money < cost && !gameState.labelDeal) {
      toast({
        variant: "destructive",
        title: "Insufficient Funds",
        description: `You need $${cost.toLocaleString()} to produce this video.`,
      });
      return;
    }
    
    const distributorName = gameState.distributor || 'Live Life Distro';
    const publisherName = song.credits?.publisher || `${persona.name} Music Publishing`;

    const allProjects = [...gameState.unreleasedProjects, ...gameState.scheduledProjects];
    const parentProject = allProjects.find(p => p.songs.some(s => s.id === song.id));

    const newVideo: Video = {
      id: Date.now(),
      title: `${song.title} - Official Music Video`,
      channel: channel,
      views: 0,
      likes: 0,
      thumbnail: createThumbnailUrl(`${song.title} - Official Video`),
      comments: [],
      album: parentProject?.title || song.title,
      licenses: `${distributorName} (on behalf of ${persona.name}); ${publisherName}`,
      artistSong: song.title,
      director,
      budget,
    };
    
    setGameState(prev => ({
      ...prev,
      money: prev.labelDeal ? prev.money : prev.money - cost,
      videos: [...prev.videos, newVideo],
      releasedSongs: prev.releasedSongs.map(s => s.id === song.id ? { ...s, hasVideo: true } : s),
      recentActivity: [...(prev.recentActivity || []), { type: 'video', day: prev.currentDay, name: song.title }],
    }));

    setTimeout(() => {
      toast({
          title: "Video Production Started!",
          description: `The music video for "${song.title}" is now in production and will be released on ${channel}.`,
      });
    }, 0);
  }, [persona.name, toast, gameState]);

  const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

  const handleScheduleRelease = useCallback((project: ReleaseProject, releaseDay: number) => {
    const preOrderLink = `${slugify(persona.name)}.ink/${slugify(project.title)}`;
    const newScheduledProject = { ...project, releaseDay, preOrderLink };
    
    const newPost: SocialPost = {
        id: Date.now(),
        user: { name: persona.name, avatar: 'persona' },
        caption: `BIG NEWS! My new ${project.type} "${project.title}" is coming out on Day ${releaseDay}. Pre-save it now! Let's get this to #1! ${preOrderLink}`,
        likes: 0,
        comments: [],
    };

    setGameState(prev => {
      const songIdsInProject = project.songs.map(s => s.id);
      
      // Remove songs from the main unreleased pool if they are in this project
      const updatedUnreleasedSongs = prev.songs.filter(s => !songIdsInProject.includes(s.id));
      
      const updatedUnreleasedProjects = prev.unreleasedProjects.filter(p => p.id !== project.id);


      return {
        ...prev,
        songs: updatedUnreleasedSongs,
        scheduledProjects: [...prev.scheduledProjects, newScheduledProject],
        unreleasedProjects: updatedUnreleasedProjects,
        socialPosts: [newPost, ...prev.socialPosts]
      }
    });

    setTimeout(() => {
      toast({
        title: 'Project Scheduled!',
        description: `"${project.title}" is scheduled for release on Day ${releaseDay}. Pre-order link is live!`,
      });
    }, 0);
  }, [persona.name, toast]);

  const handleTakeDownSong = useCallback((songTitle: string) => {
    const songToTakeDown = gameState.releasedSongs.find(s => s.title === songTitle);
    if (!songToTakeDown) return;

    setGameState(prev => ({
        ...prev,
        releasedSongs: prev.releasedSongs.filter(s => s.title !== songTitle),
        songs: [...prev.songs, { ...songToTakeDown, streams: 0, hasVideo: false }],
        videos: prev.videos.filter(v => v.artistSong !== songTitle),
    }));

    setTimeout(() => {
      toast({
        title: 'Song Taken Down',
        description: `"${songTitle}" has been removed from streaming platforms.`,
      });
    }, 0);
  }, [gameState.releasedSongs, gameState.videos]);

  const handleNextDay = useCallback(() => {
    let toastsToShow: Parameters<typeof toast>[0][] = [];

    setGameState(prev => {
        let newGameState = {...prev};
        const newDay = newGameState.currentDay + 1;
        newGameState.currentDay = newDay;

        // --- Activity Boost Logic ---
        newGameState.recentActivity = (newGameState.recentActivity || []).filter(act => newDay - act.day <= 7);

        const activityBoost = newGameState.recentActivity.reduce((boost, act) => {
            if (act.type === 'marketing') return boost; // Marketing boost is song-specific
            const daysSince = newDay - act.day;
            const decay = 1 / (daysSince + 1);
            switch (act.type) {
                case 'release': return boost + (3.0 * decay);
                case 'video': return boost + (2.0 * decay);
                case 'feature': return boost + (1.5 * decay);
                case 'leak': return boost + (1.2 * decay);
                case 'sample': return boost + (1.8 * decay);
                case 'interview': return boost + (2.5 * decay);
                case 'on-the-radar': return boost + (3.5 * decay);
                case 'award_win': return boost + (5.0 * decay);
                case 'diss_track': return boost + (2.2 * decay);
                default: return boost;
            }
        }, 1);

        const multiplier = statusTiers[newGameState.artistStatus];
        const buzzMultiplier = 1 + (newGameState.buzz / 100);
        const royaltySplit = newGameState.labelDeal ? (100 - newGameState.labelDeal.royaltySplit) / 100 : 1;

        // --- Follower Growth ---
        const baseFollowers = Math.floor(Math.random() * multiplier.followers) + Math.floor(multiplier.followers / 10);
        const newFollowers = Math.floor(baseFollowers * activityBoost * buzzMultiplier);
        newGameState.followers += newFollowers;

        // --- Interview Completion ---
        newGameState.interviews = newGameState.interviews.map(interview => {
            if (interview.status === 'booked' && newDay >= interview.day) {
                const videoId = Date.now() + Math.random();
                const newInterviewVideo: Video = {
                    id: videoId,
                    title: `Amplify Presents: An Interview with ${persona.name}`,
                    channel: 'Amplify',
                    views: 0,
                    likes: 0,
                    thumbnail: createThumbnailUrl(`Interview: ${persona.name}`),
                    comments: [],
                };
                newGameState.videos = [...newGameState.videos, newInterviewVideo];
                newGameState.recentActivity = [...(newGameState.recentActivity || []), { type: 'interview', day: newDay, name: 'Amplify' }];
                
                toastsToShow.push({
                    title: 'Interview Published!',
                    description: `Your interview with Amplify is now live on VidStream.`,
                });
                
                return { ...interview, status: 'completed', videoId: videoId };
            }
            return interview;
        });

        // --- On The Radar Completion ---
        newGameState.onTheRadarRequests = (newGameState.onTheRadarRequests || []).map(request => {
            if (request.status === 'booked' && newDay >= request.day) {
                const videoId = Date.now() + Math.random();
                const newPerformanceVideo: Video = {
                    id: videoId,
                    title: `On The Radar Presents: ${persona.name} (Live Performance)`,
                    channel: 'On The Radar',
                    views: 0,
                    likes: 0,
                    thumbnail: createThumbnailUrl(`On The Radar: ${persona.name}`),
                    comments: [],
                };
                newGameState.videos = [...newGameState.videos, newPerformanceVideo];
                newGameState.recentActivity = [...(newGameState.recentActivity || []), { type: 'on-the-radar', day: newDay, name: 'On The Radar' }];
                
                toastsToShow.push({
                    title: 'On The Radar Performance Live!',
                    description: `Your live performance for On The Radar is now on VidStream.`,
                });
                
                return { ...request, status: 'completed', videoId: videoId };
            }
            return request;
        });


        // --- Release and Royalties Logic ---
        const projectsToReleaseToday = newGameState.scheduledProjects.filter(p => p.releaseDay === newDay);
        if (projectsToReleaseToday.length > 0) {
            projectsToReleaseToday.forEach(project => {
                toastsToShow.push({
                    title: "Project Released!",
                    description: `Your ${project.type} "${project.title}" is out!`,
                });

                const songsWithStreams = project.songs.map(song => ({ ...song, streams: 0 }));
                newGameState.releasedSongs = [...newGameState.releasedSongs, ...songsWithStreams];
                newGameState.recentActivity = [...(newGameState.recentActivity || []), { type: 'release', day: newDay, name: project.title }];
            });
            newGameState.scheduledProjects = newGameState.scheduledProjects.filter(p => p.releaseDay !== newDay);
        }

        let totalRoyaltiesFromSync = 0;
        newGameState.syncRequests.forEach(req => {
            if (req.status === 'approved') {
                totalRoyaltiesFromSync += req.potentialRoyalties * 0.1; // Earn 10% of potential daily
            }
        });
        
        let totalRoyaltiesFromSamples = 0;
        newGameState.sampleRequests.forEach(req => {
            if (req.status === 'cleared') {
                // Earn daily royalties from the royalty split
                const dailySampleRoyalties = (multiplier.streams * 0.001) * (req.offer.royaltySplit / 100);
                totalRoyaltiesFromSamples += dailySampleRoyalties;
            }
        });
        
        // --- Merch Sales ---
        let merchEarnings = 0;
        if (newGameState.merch && newGameState.merch.length > 0) {
            const merchSales = Math.floor((newGameState.followers / 1000) * (newGameState.buzz / 100) * (Math.random() * 0.5));
            if (merchSales > 0) {
                const randomMerchItem = newGameState.merch[Math.floor(Math.random() * newGameState.merch.length)];
                merchEarnings = randomMerchItem.price * merchSales;
                toastsToShow.push({
                    title: 'Merch Sale!',
                    description: `You sold ${merchSales} units of "${randomMerchItem.name}" and earned $${merchEarnings.toLocaleString()}!`,
                });
            }
        }
        newGameState.money += merchEarnings;


        newGameState.accumulatedRoyalties += totalRoyaltiesFromSync + totalRoyaltiesFromSamples;

        // Daily stream increases for released songs
        let totalDailyStreams = 0;
        newGameState.releasedSongs = newGameState.releasedSongs.map(song => {
            // Calculate song-specific marketing boost
            const marketingBoost = newGameState.recentActivity?.reduce((boost, act) => {
                if (act.type === 'marketing' && act.name === song.title) {
                    const daysSince = newDay - act.day;
                    const decay = 1 / (daysSince + 1);
                    return boost + (act.boostStrength * decay);
                }
                return boost;
            }, 1) || 1;

            const baseDailyStreams = Math.floor(Math.random() * multiplier.streams * 0.05) + (multiplier.streams * 0.02);
            const dailyStreams = Math.floor(baseDailyStreams * buzzMultiplier * activityBoost * marketingBoost * (song.hasVideo ? 1.5 : 1));
            totalDailyStreams += dailyStreams;
            const royaltyShare = dailyStreams * 0.005;
            newGameState.accumulatedRoyalties += royaltyShare;
            return {
                ...song,
                streams: (song.streams || 0) + dailyStreams,
            };
        });
        
        // --- Monthly Listeners (Rolling Average) ---
        if (newGameState.releasedSongs.length === 0) {
            newGameState.monthlyListeners = 0;
        } else {
            const listenerDecay = newGameState.monthlyListeners / 28; // ~monthly decay
            const newListeners = totalDailyStreams * 1.5; // New listeners from streams
            newGameState.monthlyListeners = Math.max(0, newGameState.monthlyListeners - listenerDecay + newListeners);
        }


        // Daily video views increase
        newGameState.videos = newGameState.videos.map(video => {
            const budgetMultiplier = video.budget ? 1 + (video.budget / 50000) : 1; // e.g. 50k budget = 2x views
            const directorMultiplier = video.director ? (video.director === 'A-List Director' ? 2.5 : (video.director === 'Hot Newcomer' ? 1.5 : 1)) : 1;
            const channelMultiplier = video.channel === 'VidStream Originals' ? 3 : 1;

            const baseDailyViews = Math.floor(Math.random() * multiplier.streams * 0.1) + (multiplier.streams * 0.05);
            const dailyViews = Math.floor(baseDailyViews * buzzMultiplier * activityBoost * budgetMultiplier * directorMultiplier * channelMultiplier);
            const dailyLikes = Math.floor(dailyViews * (Math.random() * 0.1 + 0.02)); // 2-12% like rate
            return {
                ...video,
                views: video.views + dailyViews,
                likes: video.likes + dailyLikes,
            }
        });

        // Month-end payout (every 28 days)
        if (newDay > 0 && newDay % 28 === 0) {
            const finalRoyalties = newGameState.accumulatedRoyalties * royaltySplit;
            newGameState.money += finalRoyalties;
            
            toastsToShow.push({
                title: "Payday!",
                description: `You received $${finalRoyalties.toLocaleString()} in royalties for the month. ${newGameState.labelDeal ? `(${newGameState.labelDeal.royaltySplit}% label cut)` : ''}`.trim(),
                className: "bg-green-500 text-white border-green-500",
            });
            newGameState.accumulatedRoyalties = 0;
        }

        // --- Status Upgrade ---
        const currentTier = statusTiers[newGameState.artistStatus];
        const nextStatusIndex = Object.keys(statusTiers).indexOf(newGameState.artistStatus) + 1;
        if (nextStatusIndex < Object.keys(statusTiers).length) {
            const nextStatusName = Object.keys(statusTiers)[nextStatusIndex] as ArtistStatus;
            if (newGameState.followers >= currentTier.nextFollowerGoal) {
                newGameState.artistStatus = nextStatusName;
                toastsToShow.push({
                    title: "Status Upgrade!",
                    description: `Congratulations! You are now a ${nextStatusName}!`,
                    className: "bg-green-500 text-white border-green-500",
                });
            }
        }
        
        // --- Song Leak Event ---
        if (newGameState.songs.filter(s => !s.leaked).length > 0 && Math.random() < 0.05) { // 5% chance of a leak
            const unreleasedSongs = newGameState.songs.filter(s => !s.leaked);
            const songToLeak = unreleasedSongs[Math.floor(Math.random() * unreleasedSongs.length)];
            
            newGameState.songs = newGameState.songs.map(s => s.title === songToLeak.title ? { ...s, leaked: true } : s);

            const leakEvent: GameEvent = {
                id: Date.now(),
                day: newDay,
                description: `Disaster! Your unreleased song "${songToLeak.title}" has been leaked online!`,
                status: 'new'
            };
            newGameState.events = [leakEvent, ...newGameState.events];
            newGameState.recentActivity = [...(newGameState.recentActivity || []), { type: 'leak', day: newDay, name: songToLeak.title }];
            toastsToShow.push({
                variant: 'destructive',
                title: 'Song Leaked!',
                description: `"${songToLeak.title}" has appeared on file-sharing sites.`,
            });
        }
        
        // --- Rivalry Event ---
        if (newGameState.artistStatus !== 'Unknown Artist' && Math.random() < 0.05) { // 5% chance of rivalry event
            const rival = collaborationArtists[Math.floor(Math.random() * collaborationArtists.length)];
            if (rival.name !== persona.name) {
                const newRivalry: RivalryEvent = {
                    id: Date.now(),
                    rivalName: rival.name,
                    description: `Your rival, ${rival.name}, just dropped a surprise single and it's climbing the charts fast!`,
                    status: 'active',
                };
                newGameState.rivalries = [newRivalry, ...newGameState.rivalries];
                newGameState.recentActivity = [...(newGameState.recentActivity || []), { type: 'diss_track', day: newDay, name: rival.name }];
                toastsToShow.push({
                    variant: 'destructive',
                    title: 'Rival Alert!',
                    description: `${rival.name} just dropped a new track! The competition is heating up.`,
                });
            }
        }
        
        // --- Amplify Awards ---
        if (newDay > 0 && newDay % 365 === 0) { // Annual awards
            const popularSongs = newGameState.releasedSongs.filter(s => (s.streams || 0) > 500000);
            if (popularSongs.length > 0) {
                const songToNominate = popularSongs[Math.floor(Math.random() * popularSongs.length)];
                const award: AwardType = {
                    id: Date.now(),
                    category: 'Song of the Year',
                    nominee: songToNominate.title,
                    isWinner: Math.random() > 0.5, // 50% chance of winning
                };
                newGameState.awards = [...newGameState.awards, award];
                toastsToShow.push({
                    title: 'Amplify Award Nomination!',
                    description: `Your song "${songToNominate.title}" has been nominated for Song of the Year!`,
                    className: "bg-yellow-500 text-white border-yellow-500",
                });
                if (award.isWinner) {
                    newGameState.recentActivity = [...(newGameState.recentActivity || []), { type: 'award_win', day: newDay, name: songToNominate.title }];
                    setTimeout(() => {
                        toastsToShow.push({
                            title: 'YOU WON!',
                            description: `"${songToNominate.title}" won Song of the Year at the Amplify Awards!`,
                            className: "bg-green-500 text-white border-green-500",
                        });
                    }, 1000);
                }
            }
        }


        // --- Random Events ---
        if (Math.random() > 0.7) {
            const randomEventDescription = potentialEvents[Math.floor(Math.random() * potentialEvents.length)];
            const newEvent: GameEvent = {
                id: Date.now(),
                day: newDay,
                description: randomEventDescription,
                status: 'new'
            };
            newGameState.events = [newEvent, ...newGameState.events];
        }

        // --- Random Feature Request ---
        if (Math.random() > 0.8 && collaborationArtists.length > 0) {
            const randomArtist = collaborationArtists[Math.floor(Math.random() * collaborationArtists.length)];
            const offer = Math.floor(Math.random() * statusTiers[randomArtist.status].earnings) + 500;
            const newRequest: FeatureRequest = {
                id: Date.now() + Math.random(),
                artist: { name: randomArtist.name, genre: randomArtist.genre, status: randomArtist.status, origin: randomArtist.origin },
                offer,
                message: "Hey, love your sound! Got a track that would be perfect with you on it.",
                status: 'new',
            };
            newGameState.featureRequests = [newRequest, ...newGameState.featureRequests];
        }

        // --- Random Sync Request (UGC) ---
        const popularSongs = newGameState.releasedSongs.filter(s => (s.streams || 0) > 10000);
        if (popularSongs.length > 0 && Math.random() < 0.15) { // 15% chance
            const songToUse = popularSongs[Math.floor(Math.random() * popularSongs.length)];
            const videoTemplate = npcVideoTemplates[Math.floor(Math.random() * npcVideoTemplates.length)];
            const videoId = Date.now() + Math.random();

            const newSyncRequest: SyncRequest = {
                id: videoId,
                day: newDay,
                video: {
                    id: videoId,
                    title: videoTemplate.title.replace('{song}', songToUse.title),
                    channel: videoTemplate.channel,
                    thumbnail: createThumbnailUrl(videoTemplate.title.replace('{song}', songToUse.title)),
                },
                playerSong: {
                    title: songToUse.title,
                },
                status: 'pending',
                potentialRoyalties: Math.floor(Math.random() * 50) + 10,
            };

            newGameState.syncRequests = [newSyncRequest, ...newGameState.syncRequests];
            toastsToShow.push({
                title: 'Your Music is Spreading!',
                description: `${newSyncRequest.video.channel} used "${songToUse.title}" in their new video.`,
            });
        }
        
        // --- Random Sample Request ---
        if (popularSongs.length > 0 && Math.random() < 0.1) { // 10% chance
            const songToSample = popularSongs[Math.floor(Math.random() * popularSongs.length)];
            const samplingArtist = collaborationArtists[Math.floor(Math.random() * collaborationArtists.length)];
            
            if(samplingArtist.name !== persona.name) {
                const newSampleRequest: SampleRequest = {
                    id: Date.now() + Math.random(),
                    day: newDay,
                    artist: { name: samplingArtist.name, genre: samplingArtist.genre, status: samplingArtist.status, origin: samplingArtist.origin },
                    playerSong: { title: songToSample.title },
                    newSongTitle: `New Track ft. Sample of ${songToSample.title}`,
                    status: 'pending',
                    offer: {
                        upfront: Math.floor(Math.random() * statusTiers[samplingArtist.status].earnings * 0.5) + 200,
                        royaltySplit: Math.floor(Math.random() * 15) + 5, // 5-20% royalty split
                    },
                };
                newGameState.sampleRequests = [newSampleRequest, ...newGameState.sampleRequests];
                 toastsToShow.push({
                    title: 'Sample Request!',
                    description: `${samplingArtist.name} wants to sample "${songToSample.title}"!`,
                });
            }
        }
        
        // --- Random Interview Invitation ---
        const hasPendingInterview = newGameState.interviews.some(i => i.status === 'new');
        if (!hasPendingInterview && newGameState.artistStatus !== 'Unknown Artist' && Math.random() < 0.1) { // 10% chance if not unknown
            const newInterviewRequest: InterviewRequest = {
                id: Date.now(),
                platform: 'Amplify',
                status: 'new',
                message: `Amplify wants to feature you in an exclusive interview! This is a huge opportunity.`
            };
            newGameState.interviews = [newInterviewRequest, ...newGameState.interviews];
            toastsToShow.push({
                title: 'Interview Request!',
                description: `Amplify wants to interview you! Check the Media Center.`,
            });
        }

        // --- Random On The Radar Invitation ---
        const hasPendingOnTheRadar = (newGameState.onTheRadarRequests || []).some(i => i.status === 'new');
        if (!hasPendingOnTheRadar && newGameState.artistStatus === 'Rising Star' && Math.random() < 0.15) { // 15% chance for rising stars
            const newOnTheRadarRequest: OnTheRadarRequest = {
                id: Date.now() + 1,
                platform: 'On The Radar',
                status: 'new',
                message: `You've been invited to perform for On The Radar! This is a big deal.`
            };
            newGameState.onTheRadarRequests = [newOnTheRadarRequest, ...newGameState.onTheRadarRequests];
            toastsToShow.push({
                title: 'On The Radar Invite!',
                description: `You've been invited to perform for On The Radar! Check the Media Center.`,
            });
        }


        // --- Buzz Fluctuation ---
        const buzzChange = (Math.random() - 0.45) * 5 * (activityBoost / 2);
        newGameState.buzz = Math.min(100, Math.max(0, newGameState.buzz + buzzChange));

        // --- Distributor Subscription Check ---
        if (newGameState.distributorSubscriptionEndDay && newDay >= newGameState.distributorSubscriptionEndDay) {
            toastsToShow.push({
                title: 'Distribution Expired',
                description: `Your partnership with ${newGameState.distributor} has ended. Please select a new partner.`,
                variant: 'destructive'
            });
            newGameState.distributor = undefined;
            newGameState.distributorSubscriptionEndDay = undefined;
        }

        return newGameState;
    });
    
    setTimeout(() => {
        toastsToShow.forEach(t => toast(t));
    }, 0);
  }, [collaborationArtists, toast, persona.name]);
  
  const handleEventResponse = useCallback((eventId: number, response: 'accepted' | 'declined') => {
    const event = gameState.events.find(e => e.id === eventId);
    if (!event) return;

    let moneyGained = 0;
    if (response === 'accepted') {
      const multiplier = statusTiers[gameState.artistStatus];
      moneyGained = Math.floor(Math.random() * multiplier.earnings * 2) + multiplier.earnings;
    }

    setGameState(prev => ({
        ...prev,
        events: prev.events.map(e => e.id === eventId ? { ...e, status: response } : e),
        money: prev.money + moneyGained,
    }));
  }, [gameState.events, gameState.artistStatus]);

  const handleFeatureRequestResponse = useCallback((requestId: number, response: 'accepted' | 'declined') => {
    const request = gameState.featureRequests.find(r => r.id === requestId);
    if (!request) return;

    let moneyGained = 0;
    let newActivity: RecentActivity | null = null;
    if (response === 'accepted') {
        moneyGained = request.offer;
        newActivity = { type: 'feature', day: gameState.currentDay, name: request.artist.name };
        
        setTimeout(() => {
            toast({
                title: 'Feature Accepted!',
                description: `You've agreed to feature on ${request.artist.name}'s track. You'll receive $${moneyGained.toLocaleString()}.`,
                className: "bg-green-500 text-white border-green-500",
            });
        }, 0);
    }

    setGameState(prev => ({
        ...prev,
        featureRequests: prev.featureRequests.map(r => r.id === requestId ? { ...r, status: response } : r),
        money: prev.money + moneyGained,
        recentActivity: response === 'accepted' && newActivity ? [...(prev.recentActivity || []), newActivity] : prev.recentActivity
    }));
  }, [gameState.featureRequests, gameState.currentDay, toast]);

    const handleSyncRequestResponse = useCallback((requestId: number, response: 'approved' | 'takedown') => {
        const request = gameState.syncRequests.find(r => r.id === requestId);
        if (!request) return;

        let toastTitle = '';
        let toastDescription = '';

        if (response === 'approved') {
            toastTitle = 'Usage Approved';
            toastDescription = `You will now earn royalties from "${request.video.title}".`;
        } else {
            toastTitle = 'Takedown Issued';
            toastDescription = `A takedown notice has been sent for "${request.video.title}".`;
        }

        setTimeout(() => {
            toast({ title: toastTitle, description: toastDescription });
        }, 0);

        setGameState(prev => ({
            ...prev,
            syncRequests: prev.syncRequests.map(r => r.id === requestId ? { ...r, status: response } : r),
        }));
  }, [gameState.syncRequests, toast]);

  const handleSampleRequestResponse = useCallback((requestId: number, response: 'cleared' | 'denied') => {
    const request = gameState.sampleRequests.find(r => r.id === requestId);
    if (!request) return;

    let moneyChange = 0;
    let activity: RecentActivity | null = null;
    let toastTitle = '';
    let toastDescription = '';

    if (response === 'cleared') {
        moneyChange = request.offer.upfront;
        activity = { type: 'sample', day: gameState.currentDay, name: request.artist.name };
        toastTitle = 'Sample Cleared!';
        toastDescription = `You cleared the sample for ${request.artist.name} and earned $${request.offer.upfront.toLocaleString()}! You'll also get ${request.offer.royaltySplit}% of their new song's royalties.`;
    } else {
        toastTitle = 'Sample Denied';
        toastDescription = `You denied the sample request from ${request.artist.name}.`;
    }

    setTimeout(() => {
        toast({ title: toastTitle, description: toastDescription });
    }, 0);

    setGameState(prev => ({
        ...prev,
        money: prev.money + moneyChange,
        sampleRequests: prev.sampleRequests.map(r => r.id === requestId ? { ...r, status: response } : r),
        recentActivity: activity ? [...(prev.recentActivity || []), activity] : prev.recentActivity,
    }));
}, [gameState.sampleRequests, gameState.currentDay, toast]);

  const handleBuyProperty = useCallback((property: Property) => {
    if (gameState.money >= property.price) {
        setGameState(prev => ({
            ...prev,
            money: prev.money - property.price,
            ownedProperties: [...prev.ownedProperties, property],
        }));
        setTimeout(() => {
            toast({
                title: "Property Purchased!",
                description: `Congratulations on your new ${property.name}!`,
            });
        }, 0);
    } else {
        setTimeout(() => {
            toast({
                variant: "destructive",
                title: "Insufficient Funds",
                description: `You can't afford the ${property.name}.`,
            });
        }, 0);
    }
  }, [gameState.money, toast]);

  const handleAddArtist = (artist: Omit<CollaborationArtist, 'id' | 'avatar'>) => {
    const newArtist: CollaborationArtist = {
      ...artist,
      id: Date.now(),
      avatar: artist.name.charAt(0)
    }
    setCollaborationArtists(prev => [...prev, newArtist]);
  };

  const handleNewChirp = (chirpContent: string) => {
    const newChirp: Chirp = {
      id: Date.now().toString(),
      user: {
        name: persona.name,
        handle: `@${persona.name.toLowerCase().replace(/\s/g, '')}`,
        avatar: 'persona'
      },
      content: chirpContent,
      likes: 0,
      retweets: 0,
      replies: 0,
      timestamp: new Date().toISOString(),
    };
    setGameState(prev => ({
      ...prev,
      chirps: [newChirp, ...prev.chirps],
    }));
  };

  const handleSetDistributor = useCallback((distributorName: string) => {
    setGameState(prev => ({ 
        ...prev, 
        distributor: distributorName,
        distributorSubscriptionEndDay: prev.currentDay + 28
    }));
  }, []);
  
  const handleCancelSubscription = useCallback(() => {
    toast({
        title: 'Partnership Ended',
        description: `Your partnership with ${gameState.distributor} has ended. Your music will remain available, but you'll need a new partner to release more.`,
    });
    setGameState(prev => ({
        ...prev,
        distributor: undefined,
        distributorSubscriptionEndDay: undefined,
    }));
  }, [toast, gameState.distributor]);

  const handleNewSocialPost = (caption: string) => {
    // Likes: 10-30% of followers, with randomness
    const likePercentage = (Math.random() * 0.2) + 0.1;
    const likes = Math.floor(gameState.followers * likePercentage);
    
    // Comments: 1-5% of likes
    const commentPercentage = (Math.random() * 0.04) + 0.01;
    const commentCount = Math.floor(likes * commentPercentage);
    const comments = Array.from({ length: commentCount }, (_, i) => ({
      id: Date.now() + i,
      user: { name: `Fan${Math.floor(Math.random() * 1000)}`, avatar: `F` },
      text: genericComments[Math.floor(Math.random() * genericComments.length)],
    }));

    const newPost: SocialPost = {
        id: Date.now(),
        user: { name: persona.name, avatar: 'persona' },
        caption: caption,
        likes: likes,
        comments: comments,
    };

    let moneyGained = 0;
    if (gameState.followers >= 10000) {
        const multiplier = statusTiers[gameState.artistStatus];
        moneyGained = Math.floor(Math.random() * multiplier.earnings * 0.1) + 50;
        setTimeout(() => {
            toast({
                title: "Post Monetized!",
                description: `You earned $${moneyGained.toLocaleString()} from your new StageGram post!`,
                className: "bg-green-500 text-white border-green-500",
            });
        }, 0);
    }

    setGameState(prev => ({
        ...prev,
        socialPosts: [newPost, ...prev.socialPosts],
        money: prev.money + moneyGained,
    }));
  };
  
  const handleMarketingCampaign = useCallback((songTitle: string, campaignType: string, cost: number, boostStrength: number) => {
    if (gameState.money < cost && !gameState.labelDeal) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: 'You cannot afford this marketing campaign.',
      });
      return;
    }

    setGameState(prev => ({
      ...prev,
      money: prev.labelDeal ? prev.money : prev.money - cost,
      buzz: Math.min(100, prev.buzz + (boostStrength * 2)),
      recentActivity: [...(prev.recentActivity || []), { type: 'marketing', day: prev.currentDay, name: songTitle, boostStrength, campaignType }],
    }));

    toast({
      title: 'Campaign Started!',
      description: `Your marketing campaign for "${songTitle}" is live!`,
    });
  }, [gameState.money, gameState.currentDay, toast, gameState.labelDeal]);
  
  const handleSignDeal = useCallback((deal: RecordDeal) => {
    if (gameState.labelDeal) {
        toast({
            variant: 'destructive',
            title: 'Already Signed',
            description: `You are already signed to ${gameState.labelDeal.name}.`,
        });
        return;
    }

    setGameState(prev => ({
        ...prev,
        money: prev.money + deal.advance,
        labelDeal: deal,
    }));
    
    toast({
        title: 'Deal Signed!',
        description: `You've signed with ${deal.name} and received an advance of $${deal.advance.toLocaleString()}!`,
        className: "bg-green-500 text-white border-green-500",
    });
  }, [gameState.labelDeal, toast]);

  const handleCreateMerch = useCallback((item: Omit<MerchItem, 'id' | 'sold'>) => {
    if (gameState.money < item.creationCost) {
        toast({
            variant: 'destructive',
            title: 'Insufficient Funds',
            description: `You need $${item.creationCost.toLocaleString()} to create this merch item.`,
        });
        return;
    }
    const newMerchItem: MerchItem = { ...item, id: Date.now(), sold: 0 };
    setGameState(prev => ({
        ...prev,
        money: prev.money - item.creationCost,
        merch: [...(prev.merch || []), newMerchItem],
    }));
    toast({
        title: 'Merch Created!',
        description: `Your "${item.name}" is now available for fans to buy!`,
    });
  }, [gameState.money, toast]);


    const handleInterviewRequestResponse = useCallback((requestId: number, response: 'accepted' | 'declined') => {
        const request = gameState.interviews.find(r => r.id === requestId);
        if (!request) return;

        if (response === 'accepted') {
            const bookedInterview: InterviewRequest = {
                ...request,
                status: 'booked',
                day: gameState.currentDay + 3, // Interview happens in 3 days
            };
            setGameState(prev => ({
                ...prev,
                interviews: prev.interviews.map(r => r.id === requestId ? bookedInterview : r),
            }));
            toast({
                title: 'Interview Accepted!',
                description: `You're scheduled to be interviewed by Amplify in 3 days. It will appear on VidStream after.`,
            });
        } else {
             setGameState(prev => ({
                ...prev,
                interviews: prev.interviews.map(r => r.id === requestId ? { ...r, status: 'declined' } : r),
            }));
             toast({
                title: 'Interview Declined',
                description: `You've declined the interview with Amplify.`,
                variant: 'destructive'
            });
        }
    }, [gameState.interviews, gameState.currentDay, toast]);

    const handleOnTheRadarRequestResponse = useCallback((requestId: number, response: 'accepted' | 'declined') => {
        const request = gameState.onTheRadarRequests.find(r => r.id === requestId);
        if (!request) return;

        if (response === 'accepted') {
            const bookedPerformance: OnTheRadarRequest = {
                ...request,
                status: 'booked',
                day: gameState.currentDay + 5, // Performance happens in 5 days
            };
            setGameState(prev => ({
                ...prev,
                onTheRadarRequests: prev.onTheRadarRequests.map(r => r.id === requestId ? bookedPerformance : r),
            }));
            toast({
                title: 'On The Radar Accepted!',
                description: `You're scheduled to perform for On The Radar in 5 days. It will appear on VidStream after.`,
            });
        } else {
             setGameState(prev => ({
                ...prev,
                onTheRadarRequests: prev.onTheRadarRequests.map(r => r.id === requestId ? { ...r, status: 'declined' } : r),
            }));
             toast({
                title: 'On The Radar Declined',
                description: `You've declined the performance for On The Radar.`,
                variant: 'destructive'
            });
        }
    }, [gameState.onTheRadarRequests, gameState.currentDay, toast]);

  const { songs, unreleasedProjects, releasedSongs, videos, interviews, onTheRadarRequests, currentDay, events, money, ownedProperties, followers, monthlyListeners, artistStatus, scheduledProjects, socialPosts, chirps, buzz, featureRequests, syncRequests, sampleRequests, distributor, distributorSubscriptionEndDay, recordDeals, labelDeal, awards, rivalries, merch } = gameState;
  const newEventCount = events.filter(e => e.status === 'new').length;
  const newFeatRequestCount = featureRequests.filter(r => r.status === 'new').length;
  const newSyncRequestCount = syncRequests.filter(r => r.status === 'pending').length;
  const newSampleRequestCount = sampleRequests.filter(r => r.status === 'pending').length;
  const newInterviewRequestCount = interviews.filter(r => r.status === 'new').length;
  const newOnTheRadarRequestCount = onTheRadarRequests.filter(r => r.status === 'new').length;
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    if (activeTab === 'phone') {
      setCurrentApp('home');
    }
  }, [activeTab]);

  const weekNumber = Math.floor((currentDay - 1) / 7) + 1;
  const dayName = daysOfWeek[(currentDay - 1) % 7];

  const allReleasedProjects = [...unreleasedProjects, ...scheduledProjects].filter(p => 
      p.songs.every(s => releasedSongs.some(rs => rs.id === s.id))
  );

  const MainDashboard = () => (
    <div className="p-4 space-y-4">
      {/* Fame and Cash */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-500/20 text-green-300 p-3 rounded-2xl flex items-center justify-between shadow-lg border border-green-500/50">
          <div>
            <p className="text-xs font-bold">FAME RATING</p>
            <p className="text-2xl font-bold">{artistStatus.charAt(0)}</p>
          </div>
        </div>
        <div className="bg-teal-500/20 text-teal-300 p-3 rounded-2xl flex items-center justify-center shadow-lg border border-teal-500/50">
          <p className="font-bold">MORE CASH?</p>
        </div>
      </div>
      {/* Buzz */}
      <div className="bg-accent/20 p-3 rounded-2xl shadow-lg border border-accent/50 space-y-1">
        <div className="flex justify-between items-center text-xs font-bold text-accent">
          <p>BUZZ</p>
          <p>{buzz.toFixed(0)}/100</p>
        </div>
        <Progress value={buzz} className="h-3 [&>div]:bg-gradient-to-r [&>div]:from-accent [&>div]:to-pink-500" />
      </div>
      {/* Net Worth & Feat Requests */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-pink-500/20 text-pink-300 p-3 rounded-2xl text-center shadow-lg border border-pink-500/50">
          <p className="text-2xl font-bold">{formatNumber(money + ownedProperties.reduce((acc, p) => acc + p.price, 0))}</p>
          <p className="text-xs font-bold">NET WORTH</p>
        </div>
        <div className="bg-purple-500/20 text-purple-300 p-3 rounded-2xl text-center shadow-lg border border-purple-500/50 cursor-pointer" onClick={() => setActiveTab('artists')}>
          <div className="relative">
            <p className="text-2xl font-bold">{newFeatRequestCount}</p>
            {newFeatRequestCount > 0 && <span className="absolute top-0 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span></span>}
          </div>
          <p className="text-xs font-bold">FEAT REQUESTS</p>
        </div>
      </div>

      {events.length > 0 && events[0].status === 'new' && (
        <Card className="bg-primary/20 border-primary/50 text-primary-foreground p-4 rounded-2xl shadow-lg">
          <CardHeader className="p-0 text-center">
            <CardTitle className="text-lg">New Event!</CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-2 text-center text-sm">
            <p>{events[0].description}</p>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-center items-end pt-4">
        <div className="w-full flex flex-col items-center gap-3">
          <Button className="w-4/5 bg-primary hover:bg-primary/80 rounded-full font-bold text-lg shadow-lg" onClick={() => setActiveTab('events')}>ACTIONS <Badge className="ml-2 bg-background text-foreground">{newEventCount}</Badge></Button>
          <Button className="w-4-5 bg-secondary hover:bg-secondary/80 rounded-full font-bold text-lg shadow-lg" onClick={() => setActiveTab('artists')}>ARTISTS</Button>
          <Button className="w-4/5 bg-secondary hover:bg-secondary/80 rounded-full font-bold text-lg shadow-lg" onClick={() => setActiveTab('unreleased')}>UNRELEASED</Button>
          <Button className="w-4/5 bg-secondary hover:bg-secondary/80 rounded-full font-bold text-lg shadow-lg" onClick={() => setActiveTab('video')}>VIDEO PRODUCTION</Button>
          <Button onClick={handleNextDay} className="w-4/5 bg-yellow-500 hover:bg-yellow-600 text-black rounded-full font-bold text-lg shadow-lg mt-2">
            NEXT DAY
          </Button>
        </div>
      </div>
    </div>
  );

  const MoreScreen = () => (
    <div className="p-4 space-y-4">
        <Card>
            <CardHeader>
                <CardTitle>More Options</CardTitle>
                <CardDescription>Access additional features and apps.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
                <Button onClick={() => setActiveTab('phone')} className="w-full justify-start">
                    <Smartphone className="mr-2 h-4 w-4" />
                    Apps
                </Button>
                 <Button onClick={() => setActiveTab('interviews')} className="w-full justify-start relative">
                    <Podcast className="mr-2 h-4 w-4" />
                    Media Center
                    {(newInterviewRequestCount + newOnTheRadarRequestCount) > 0 && <span className="absolute top-1 right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span></span>}
                </Button>
                <Button onClick={() => setActiveTab('rights')} className="w-full justify-start relative">
                    <Shield className="mr-2 h-4 w-4" />
                    Music Rights Management
                     {(newSyncRequestCount + newSampleRequestCount) > 0 && <span className="absolute top-1 right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span></span>}
                </Button>
                <Button onClick={() => setActiveTab('marketing')} className="w-full justify-start">
                    <Megaphone className="mr-2 h-4 w-4" />
                    Marketing
                </Button>
                <Button onClick={() => setActiveTab('record-deals')} className="w-full justify-start">
                    <Briefcase className="mr-2 h-4 w-4" />
                    Record Deals
                </Button>
                 <Button onClick={() => setActiveTab('awards')} className="w-full justify-start">
                    <Award className="mr-2 h-4 w-4" />
                    Awards & Rivalries
                </Button>
                 <Button onClick={() => setActiveTab('merch')} className="w-full justify-start">
                    <Package className="mr-2 h-4 w-4" />
                    Merchandise
                </Button>
            </CardContent>
        </Card>
    </div>
  );

  const SearchApp = () => (
    <div className="p-4 bg-background h-full text-foreground">
        <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="flex items-center gap-1">
                <span className="text-4xl font-bold text-blue-500">S</span>
                <span className="text-4xl font-bold text-red-500">t</span>
                <span className="text-4xl font-bold text-yellow-500">a</span>
                <span className="text-4xl font-bold text-blue-500">g</span>
                <span className="text-4xl font-bold text-green-500">e</span>
                <span className="text-4xl font-bold text-red-500">e</span>
            </div>
            <div className="w-full max-w-sm flex items-center border rounded-full px-3 shadow-md">
                <Search className="text-muted-foreground" />
                <Input className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0" placeholder={`Search for "${persona.name}"`} />
            </div>
            <Button>Search</Button>
        </div>
    </div>
  );

  const PhoneHomeScreen = () => (
    <div className="p-4 bg-black h-full">
        <div className="grid grid-cols-4 gap-y-6 gap-x-4">
            <button onClick={() => setCurrentApp('stagegram')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <AppWindow className="w-8 h-8" />
                </div>
                <span className="text-xs">StageGram</span>
            </button>
            <button onClick={() => setCurrentApp('amplify')} className="flex flex-col items-center gap-1 text-white">
                 <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center p-1">
                    <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png" width={56} height={56} alt="Amplify" />
                </div>
                <span className="text-xs">Amplify</span>
            </button>
            <button onClick={() => setCurrentApp('vidstream')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center">
                    <VideoIcon className="w-8 h-8" />
                </div>
                <span className="text-xs">VidStream</span>
            </button>
            <button onClick={() => setCurrentApp('chirper')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center">
                    <Twitter className="w-8 h-8" />
                </div>
                <span className="text-xs">Chirper</span>
            </button>
            <button onClick={() => setCurrentApp('search')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center">
                    <Search className="w-8 h-8 text-blue-500" />
                </div>
                <span className="text-xs">Search</span>
            </button>
            <button onClick={() => setCurrentApp('amazonmusic')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center">
                    <Headphones className="w-8 h-8 text-cyan-400" />
                </div>
                <span className="text-xs">Amazon Music</span>
            </button>
            <button onClick={() => setCurrentApp('youtubemusic')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center">
                    <Disc className="w-8 h-8 text-red-500" />
                </div>
                <span className="text-xs">YT Music</span>
            </button>
             <button onClick={() => setCurrentApp('soundcloud')} className="flex flex-col items-center gap-1 text-white">
                <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center">
                    <Cloud className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs">SoundCloud</span>
            </button>
        </div>
    </div>
  );


  const DashboardContent = () => {
    switch(activeTab) {
        case 'home':
            return <MainDashboard />;
        case 'create':
            return <MusicCreation persona={persona} onSongSaved={handleSongSaved} onProjectCreated={handleProjectCreated} />;
        case 'video':
            return <VideoProduction releasedSongs={releasedSongs} videos={videos} onShootVideo={handleShootVideo} money={money} persona={persona} currentDeal={labelDeal} />;
        case 'unreleased':
            return <UnreleasedManager 
                        unreleasedSongs={songs} 
                        unreleasedProjects={unreleasedProjects} 
                        onUpdateProject={handleUpdateProject} 
                    />;
        case 'distribution':
            return <MusicDistribution 
                unreleasedSongs={songs}
                unreleasedProjects={unreleasedProjects}
                releasedSongs={releasedSongs}
                scheduledProjects={scheduledProjects} 
                onScheduleRelease={handleScheduleRelease} 
                onTakeDownSong={handleTakeDownSong}
                currentDay={currentDay} 
                onSetDistributor={handleSetDistributor}
                distributor={distributor}
                distributorSubscriptionEndDay={distributorSubscriptionEndDay}
                onCancelSubscription={handleCancelSubscription}
                currentDeal={labelDeal}
             />;
        case 'events':
            return (
              <Card>
                <CardHeader><CardTitle>Career Events</CardTitle></CardHeader>
                <CardContent>
                  {events.filter(e => e.status === 'new').length > 0 ? events.filter(e => e.status === 'new').map((event) => (
                    <div key={event.id} className="mb-2 p-2 border rounded">
                      <p>{event.description}</p>
                      <div className="flex gap-2 mt-2">
                          <Button size="sm" onClick={() => handleEventResponse(event.id, 'accepted')}>Accept</Button>
                          <Button size="sm" variant="outline" onClick={() => handleEventResponse(event.id, 'declined')}>Decline</Button>
                      </div>
                    </div>
                  )) : <p className="text-muted-foreground">No new events.</p>}
                </CardContent>
              </Card>
            );
        case 'tour':
            return <TourManager persona={persona} artistStatus={artistStatus} />;
        case 'properties':
            return <PropertyMarket money={money} ownedProperties={ownedProperties} onBuyProperty={handleBuyProperty} />;
        case 'phone':
            const allSongs = [...releasedSongs.map(s => ({...s, artist: persona.name})), ...npcSongs];
            return (
                <div className="bg-black rounded-lg h-[700px] flex flex-col">
                    {currentApp === 'home' && <PhoneHomeScreen />}
                    {currentApp === 'stagegram' && <SocialFeed persona={persona} followers={followers} initialPosts={socialPosts} onNewPost={handleNewSocialPost} />}
                    {currentApp === 'amplify' && <AmplifyApp persona={persona} releasedSongs={releasedSongs} scheduledSongs={scheduledProjects} monthlyListeners={monthlyListeners} unreleasedProjects={unreleasedProjects} currentDay={currentDay} merch={merch} />}
                    {currentApp === 'vidstream' && <VidStreamApp persona={persona} videos={videos} followers={followers} allSyncRequests={syncRequests} currentDeal={labelDeal} />}
                    {currentApp === 'chirper' && <ChirperApp persona={persona} followers={followers} chirps={chirps} onNewChirp={handleNewChirp} />}
                    {currentApp === 'search' && <SearchApp />}
                    {currentApp === 'amazonmusic' && <MusicPlatformApp platform="Amazon Music" persona={persona} allSongs={allSongs} monthlyListeners={monthlyListeners} />}
                    {currentApp === 'youtubemusic' && <MusicPlatformApp platform="YouTube Music" persona={persona} allSongs={allSongs} monthlyListeners={monthlyListeners} />}
                    {currentApp === 'soundcloud' && <MusicPlatformApp platform="SoundCloud" persona={persona} allSongs={allSongs} monthlyListeners={monthlyListeners} />}
                </div>
            );
        case 'artists':
            return <FanManagement collaborationArtists={collaborationArtists} onAddArtist={handleAddArtist} featureRequests={featureRequests} onFeatureRequestResponse={handleFeatureRequestResponse} />;
        case 'interviews':
             const pendingInterviews = interviews.filter(i => i.status === 'new');
             const completedInterviews = interviews.filter(i => i.status === 'completed');
             const pendingOnTheRadar = onTheRadarRequests.filter(r => r.status === 'new');
             const completedOnTheRadar = onTheRadarRequests.filter(r => r.status === 'completed');
            return (
                <Card>
                    <CardHeader>
                        <CardTitle>Media Center</CardTitle>
                        <CardDescription>Manage your media appearances and special invitations.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Tabs defaultValue="interviews">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="interviews"><Podcast className="w-4 h-4 mr-2"/>Interviews <Badge variant="secondary" className="ml-2">{pendingInterviews.length}</Badge></TabsTrigger>
                                <TabsTrigger value="ontheradar"><Star className="w-4 h-4 mr-2"/>On The Radar <Badge variant="secondary" className="ml-2">{pendingOnTheRadar.length}</Badge></TabsTrigger>
                            </TabsList>
                            <TabsContent value="interviews" className="mt-4">
                                 <Card>
                                    <CardHeader>
                                        <CardTitle>Amplify Interviews</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {pendingInterviews.length > 0 ? pendingInterviews.map(request => (
                                            <Card key={request.id} className="p-4 mb-4">
                                                <div className="flex items-start gap-4">
                                                    <Avatar className="w-12 h-12">
                                                        <AvatarImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png" alt="Amplify" />
                                                        <AvatarFallback>A</AvatarFallback>
                                                    </Avatar>
                                                    <div className="flex-grow">
                                                        <h3 className="font-bold">Amplify Interview Request</h3>
                                                        <p className="text-sm my-2 p-2 bg-muted/50 rounded-md">"{request.message}"</p>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end gap-2 mt-2">
                                                    <Button size="sm" variant="outline" onClick={() => handleInterviewRequestResponse(request.id, 'declined')}>Decline</Button>
                                                    <Button size="sm" onClick={() => handleInterviewRequestResponse(request.id, 'accepted')}>Accept</Button>
                                                </div>
                                            </Card>
                                        )) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                <p>No incoming interview requests.</p>
                                                <p className="text-xs">Increase your buzz to get noticed!</p>
                                            </div>
                                        )}
                                        {completedInterviews.length > 0 && (
                                            <div>
                                                <h4 className="font-bold mb-2">Completed</h4>
                                                <Table>
                                                    <TableBody>
                                                        {completedInterviews.map(interview => (
                                                            <TableRow key={interview.id}>
                                                                <TableCell>{interview.platform}</TableCell>
                                                                <TableCell><Badge>Completed</Badge></TableCell>
                                                                <TableCell className="text-right">
                                                                    <Button variant="outline" size="sm" onClick={() => {
                                                                        const video = videos.find(v => v.id === interview.videoId);
                                                                        if (video) {
                                                                            setActiveTab('phone');
                                                                            setCurrentApp('vidstream');
                                                                        }
                                                                    }}>
                                                                        Watch on VidStream
                                                                    </Button>
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </div>
                                        )}
                                    </CardContent>
                                 </Card>
                            </TabsContent>
                            <TabsContent value="ontheradar" className="mt-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>On The Radar Performances</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {pendingOnTheRadar.length > 0 ? pendingOnTheRadar.map(request => (
                                            <Card key={request.id} className="p-4 mb-4">
                                                <div className="flex items-start gap-4">
                                                    <Avatar className="w-12 h-12 bg-red-500 flex items-center justify-center">
                                                        <Star className="text-white" />
                                                    </Avatar>
                                                    <div className="flex-grow">
                                                        <h3 className="font-bold">On The Radar Invite</h3>
                                                        <p className="text-sm my-2 p-2 bg-muted/50 rounded-md">"{request.message}"</p>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end gap-2 mt-2">
                                                    <Button size="sm" variant="outline" onClick={() => handleOnTheRadarRequestResponse(request.id, 'declined')}>Decline</Button>
                                                    <Button size="sm" onClick={() => handleOnTheRadarRequestResponse(request.id, 'accepted')}>Accept</Button>
                                                </div>
                                            </Card>
                                        )) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                <p>No invitations right now.</p>
                                                <p className="text-xs">Keep growing your fanbase to get noticed!</p>
                                            </div>
                                        )}
                                         {completedOnTheRadar.length > 0 && (
                                            <div>
                                                <h4 className="font-bold mb-2">Completed Performances</h4>
                                                <Table>
                                                    <TableBody>
                                                        {completedOnTheRadar.map(request => (
                                                            <TableRow key={request.id}>
                                                                <TableCell>{request.platform}</TableCell>
                                                                <TableCell><Badge>Completed</Badge></TableCell>
                                                                <TableCell className="text-right">
                                                                    <Button variant="outline" size="sm" onClick={() => {
                                                                        const video = videos.find(v => v.id === request.videoId);
                                                                        if (video) {
                                                                            setActiveTab('phone');
                                                                            setCurrentApp('vidstream');
                                                                        }
                                                                    }}>
                                                                        Watch on VidStream
                                                                    </Button>
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            );
        case 'rights':
             const pendingSyncRequests = syncRequests.filter(r => r.status === 'pending');
             const pendingSampleRequests = sampleRequests.filter(r => r.status === 'pending');
            return (
                <Card>
                    <CardHeader>
                        <CardTitle>Music Rights Management</CardTitle>
                        <CardDescription>Manage your publishing, mechanical, and performance rights. Review requests from other creators to use your music.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Tabs defaultValue="sync">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="sync">
                                    <VideoIcon className="w-4 h-4 mr-2" />
                                    Sync Requests
                                    {pendingSyncRequests.length > 0 && <Badge variant="secondary" className="ml-2">{pendingSyncRequests.length}</Badge>}
                                </TabsTrigger>
                                <TabsTrigger value="sample">
                                    <FileAudio className="w-4 h-4 mr-2" />
                                    Sample Requests
                                    {pendingSampleRequests.length > 0 && <Badge variant="secondary" className="ml-2">{pendingSampleRequests.length}</Badge>}
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="sync" className="mt-4 space-y-4">
                               {pendingSyncRequests.length > 0 ? pendingSyncRequests.map(request => (
                                   <Card key={request.id} className="p-4">
                                       <div className="flex items-start gap-4">
                                           <Image src={request.video.thumbnail} width={128} height={72} alt={request.video.title || ''} className="w-32 h-auto rounded-md object-cover aspect-video" />
                                           <div className="flex-grow">
                                               <p className="text-sm text-muted-foreground">New usage request from <span className="font-bold text-foreground">{request.video.channel}</span></p>
                                               <h3 className="font-bold text-lg leading-tight">"{request.video.title}"</h3>
                                               <p className="text-sm mt-1">Song used: <span className="font-semibold text-primary">{request.playerSong.title}</span></p>
                                               <p className="text-xs text-muted-foreground">Potential Daily Royalties: <span className="font-bold text-green-400">${request.potentialRoyalties.toFixed(2)}</span></p>
                                           </div>
                                       </div>
                                       <div className="flex justify-end gap-2 mt-4">
                                           <Button size="sm" variant="destructive" onClick={() => handleSyncRequestResponse(request.id, 'takedown')}><XCircle className="w-4 h-4 mr-2"/>Issue Takedown</Button>
                                           <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleSyncRequestResponse(request.id, 'approved')}><BadgeCheck className="w-4 h-4 mr-2"/>Approve & Earn</Button>
                                       </div>
                                   </Card>
                               )) : (
                                   <div className="text-center py-8 text-muted-foreground">
                                       <p>No pending sync requests.</p>
                                       <p className="text-xs">As your music gets more popular, other creators will want to use it in their videos!</p>
                                   </div>
                               )}
                            </TabsContent>
                             <TabsContent value="sample" className="mt-4 space-y-4">
                               {pendingSampleRequests.length > 0 ? pendingSampleRequests.map(request => (
                                   <Card key={request.id} className="p-4">
                                        <div className="flex items-start gap-4">
                                           <Avatar className="w-18 h-18 rounded-full">
                                                <AvatarFallback>{request.artist.name.charAt(0)}</AvatarFallback>
                                           </Avatar>
                                           <div className="flex-grow">
                                               <p className="text-sm text-muted-foreground">New sample request from <span className="font-bold text-foreground">{request.artist.name}</span></p>
                                               <h3 className="font-bold text-lg leading-tight">"{request.newSongTitle}"</h3>
                                               <p className="text-sm mt-1">Samples your song: <span className="font-semibold text-primary">{request.playerSong.title}</span></p>
                                                <div className="mt-2 text-xs space-y-1">
                                                    <p>Upfront Fee: <span className="font-bold text-green-400">${request.offer.upfront.toLocaleString()}</span></p>
                                                    <p>Royalty Split: <span className="font-bold text-green-400">{request.offer.royaltySplit}%</span></p>
                                                </div>
                                           </div>
                                       </div>
                                       <div className="flex justify-end gap-2 mt-4">
                                           <Button size="sm" variant="destructive" onClick={() => handleSampleRequestResponse(request.id, 'denied')}><XCircle className="w-4 h-4 mr-2"/>Deny & Takedown</Button>
                                           <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleSampleRequestResponse(request.id, 'cleared')}><BadgeCheck className="w-4 h-4 mr-2"/>Clear Sample & Earn</Button>
                                       </div>
                                   </Card>
                               )) : (
                                   <div className="text-center py-8 text-muted-foreground">
                                       <p>No pending sample requests.</p>
                                       <p className="text-xs">Your iconic sound will eventually inspire others to sample your work!</p>
                                   </div>
                               )}
                            </TabsContent>
                       </Tabs>
                    </CardContent>
                </Card>
            );
        case 'marketing':
            return <MarketingManager releasedSongs={releasedSongs} onMarketingCampaign={handleMarketingCampaign} currentDeal={labelDeal} />;
        case 'record-deals':
            return <RecordDeals onSignDeal={handleSignDeal} currentDeal={labelDeal} />;
        case 'awards':
            return (
                <Card>
                    <CardHeader><CardTitle>Awards & Rivalries</CardTitle></CardHeader>
                    <CardContent>
                        <h3 className="font-bold mb-2">Your Awards</h3>
                        {awards.length > 0 ? awards.map(a => <p key={a.id}>{a.isWinner ? '🏆' : '🏅'} {a.category}: {a.nominee}</p>) : <p>No awards yet.</p>}
                        <h3 className="font-bold mt-4 mb-2">Rivalries</h3>
                        {rivalries.length > 0 ? rivalries.map(r => <p key={r.id}>🔥 {r.description}</p>) : <p>No rivalries yet.</p>}
                    </CardContent>
                </Card>
            );
        case 'merch':
            return <MerchManager currentMerch={merch} onCreateMerch={handleCreateMerch} releasedProjects={allReleasedProjects} />;
        case 'more':
            return <MoreScreen />;
        default:
            return <MainDashboard />;
    }
  };

  const NavLink = ({ value, icon: Icon, children, notificationCount }: { value: string, icon: React.ElementType, children: React.ReactNode, notificationCount?: number }) => (
      <button 
        onClick={() => setActiveTab(value)}
        className={`flex flex-col items-center gap-1 text-xs p-2 rounded-lg relative ${activeTab === value ? 'text-primary' : 'text-muted-foreground'}`}
      >
        <Icon className="w-6 h-6" />
        {children}
        {notificationCount && notificationCount > 0 && <span className="absolute top-1 right-1 flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span></span>}
      </button>
  );

  return (
    <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full max-w-md mx-auto bg-background flex flex-col h-screen">
      <DashboardHeader currentDay={currentDay} money={money} />
      <main className="flex-grow overflow-y-auto pb-20">
        <DashboardContent />
      </main>
      <footer className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-card border-t border-border">
          <div className="flex justify-around items-center p-1">
              <NavLink value="home" icon={HomeIcon}>Home</NavLink>
              <NavLink value="create" icon={Guitar}>Create</NavLink>
              <NavLink value="unreleased" icon={Package}>Unreleased</NavLink>
              <NavLink value="distribution" icon={ListMusic}>Release</NavLink>
              <NavLink value="tour" icon={Map}>Tour</NavLink>
              <NavLink value="more" icon={MoreHorizontal} notificationCount={newSyncRequestCount + newSampleRequestCount + newInterviewRequestCount + newOnTheRadarRequestCount}>More</NavLink>
          </div>
      </footer>
    </Tabs>
  );
});
export default ArtistDashboard;

    