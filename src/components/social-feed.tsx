
"use client";

import { Grid3x3, Heart, MessageCircle, Send, UserPlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import type { ArtistPersona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface SocialFeedProps {
  persona: ArtistPersona;
}

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const posts = [
    {
        id: 1,
        user: { name: 'Fan123', avatar: 'https://i.pravatar.cc/150?u=fan123' },
        image: getPlaceholderImage('studio-session'),
        caption: "Can't wait for the new album! 🔥",
        likes: 1204,
        comments: [
            { id: 1, user: { name: 'MusicLover', avatar: 'https://i.pravatar.cc/150?u=musiclover' }, text: "Yesss! Take my money!" },
            { id: 2, user: { name: 'SuperFan', avatar: 'https://i.pravatar.cc/150?u=superfan' }, text: "I was at this show! It was epic!" },
        ],
    },
    {
        id: 2,
        user: { name: 'TourLife', avatar: 'https://i.pravatar.cc/150?u=tourlife' },
        image: getPlaceholderImage('on-the-road'),
        caption: "On the road again! See you tonight, NYC!",
        likes: 3456,
        comments: [
            { id: 1, user: { name: 'NYCFan', avatar: 'https://i.pravatar.cc/150?u=nycfan' }, text: "See you there! Front row!" },
        ],
    },
    {
        id: 3,
        user: { name: 'ArtistCentral', avatar: 'https://i.pravatar.cc/150?u=artistcentral' },
        image: getPlaceholderImage('new-merch'),
        caption: "New merch just dropped! Link in bio.",
        likes: 893,
        comments: [
            { id: 1, user: { name: 'MerchCollector', avatar: 'https://i.pravatar.cc/150?u=merchcollector' }, text: "Just ordered the hoodie! So sick." },
            { id: 2, user: { name: 'FashionFan', avatar: 'https://i.pravatar.cc/150?u=fashionfan' }, text: "Love the new designs!" },
        ],
    },
]

export default function SocialFeed({ persona }: SocialFeedProps) {
    const artistImage = getPlaceholderImage('persona');
    return (
        <div className="max-w-2xl mx-auto space-y-4 bg-card rounded-lg">
            {/* App Header */}
            <div className="bg-card p-3 rounded-t-lg flex items-center justify-between border-b">
                 <h2 className="text-lg font-bold font-headline">StageGram</h2>
                 <Avatar className="h-9 w-9">
                    {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
        
             {/* Profile Section */}
            <div className="p-4 space-y-4">
                <div className="flex items-center gap-4 md:gap-8">
                    <Avatar className="w-20 h-20 md:w-24 md:h-24 border-4 border-primary">
                         {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                        <AvatarFallback className="text-3xl">{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex gap-4 md:gap-8 text-center text-sm md:text-base">
                        <div>
                            <p className="font-bold text-lg">12</p>
                            <p className="text-muted-foreground">Posts</p>
                        </div>
                        <div>
                            <p className="font-bold text-lg">1.2M</p>
                            <p className="text-muted-foreground">Followers</p>
                        </div>
                        <div>
                            <p className="font-bold text-lg">150</p>
                            <p className="text-muted-foreground">Following</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold">{persona.name}</h3>
                    <p className="text-sm text-muted-foreground">{persona.genre} Artist</p>
                    <p className="text-sm pt-1">Building a dream, one song at a time. New single 'Midnight Drive' out now! 🚀</p>
                </div>
                <div className="flex gap-2">
                    <Button className="flex-1" size="sm">Edit Profile</Button>
                    <Button className="flex-1" variant="secondary" size="sm">Share Profile</Button>
                </div>
            </div>

            <Separator />
            
            {/* Feed */}
            <Tabs defaultValue="posts" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="posts"><Grid3x3 className="w-4 h-4 mr-2" /> Posts</TabsTrigger>
                    <TabsTrigger value="stories"><UserPlus className="w-4 h-4 mr-2" /> Fan Activity</TabsTrigger>
                </TabsList>
                <TabsContent value="posts">
                     <div className="grid grid-cols-3 gap-1 p-1">
                        {posts.map(post => (
                           post.image && (
                                <Image 
                                    key={post.id}
                                    src={post.image.imageUrl}
                                    alt={post.image.description}
                                    data-ai-hint={post.image.imageHint}
                                    width={200}
                                    height={200}
                                    className="w-full aspect-square object-cover"
                                />
                            )
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="stories">
                    <div className="p-4 text-center">
                        <p className="text-muted-foreground">Fan activity feed coming soon!</p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
