"use client";

import { Heart, MessageCircle, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import type { ArtistPersona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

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
        <div className="max-w-2xl mx-auto space-y-4">
            {/* App Header */}
            <div className="bg-card p-3 rounded-t-lg flex items-center justify-between border-b">
                 <h2 className="text-lg font-bold font-headline">StageGram</h2>
                 <Avatar className="h-9 w-9">
                    {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
        
            {/* Stories */}
            <div className="px-3">
                <div className="flex space-x-4 overflow-x-auto pb-3">
                    {['You', 'Fan1', 'ProducerX', 'Influencer', 'LabelExec'].map(story => (
                        <div key={story} className="flex flex-col items-center space-y-1">
                             <Avatar className="h-16 w-16 border-2 border-primary">
                                <AvatarImage src={`https://i.pravatar.cc/150?u=${story}`} alt={story} />
                                <AvatarFallback>{story.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-xs">{story}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />
            
            {/* Feed */}
            <div className="space-y-6 p-1 md:p-0">
                {posts.map(post => (
                    <Card key={post.id} className="rounded-lg overflow-hidden">
                        <CardHeader className="flex flex-row items-center gap-3 p-3">
                            <Avatar>
                                <AvatarImage src={post.user.avatar} alt={post.user.name} />
                                <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="font-semibold">{post.user.name}</div>
                        </CardHeader>
                        
                        {post.image && (
                            <Image 
                                src={post.image.imageUrl}
                                alt={post.image.description}
                                data-ai-hint={post.image.imageHint}
                                width={600}
                                height={600}
                                className="w-full h-auto object-cover"
                            />
                        )}

                        <CardContent className="p-3 space-y-2">
                             <div className="flex items-center gap-3">
                                <Button variant="ghost" size="icon"><Heart className="w-6 h-6" /></Button>
                                <Button variant="ghost" size="icon"><MessageCircle className="w-6 h-6" /></Button>
                                <Button variant="ghost" size="icon"><Send className="w-6 h-6" /></Button>
                            </div>
                            <p className="font-semibold text-sm">{post.likes.toLocaleString()} likes</p>
                            <p className="text-sm">
                                <span className="font-semibold mr-2">{post.user.name}</span>
                                {post.caption}
                            </p>
                             <div className="space-y-1 pt-2">
                                {post.comments.map(comment => (
                                    <div key={comment.id} className="text-sm flex gap-2">
                                        <p>
                                            <span className="font-semibold mr-2">{comment.user.name}</span>
                                            {comment.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-muted-foreground text-xs uppercase pt-2">View all comments</p>
                        </CardContent>

                        <CardFooter className="p-3 border-t">
                            <div className="flex items-center gap-2 w-full">
                                <Avatar className="h-8 w-8">
                                     {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <Input placeholder="Add a comment..." className="bg-transparent border-none text-sm focus-visible:ring-0 focus-visible:ring-offset-0"/>
                                <Button variant="ghost" size="sm">Post</Button>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}

    