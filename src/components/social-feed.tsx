
"use client";

import { Grid3x3, Heart, List, MessageCircle, Send, UserPlus, PlusSquare } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import type { ArtistPersona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState, memo } from 'react';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

export type SocialPost = {
  id: number;
  user: { name: string; avatar: string; };
  image?: {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  } | undefined;
  caption: string;
  likes: number;
  comments: { id: number; user: { name: string; avatar: string; }; text: string; }[];
};


interface SocialFeedProps {
  persona: ArtistPersona;
  followers: number;
  initialPosts?: SocialPost[];
  onNewPost: (caption: string) => void;
}

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

const npcPosts: SocialPost[] = [
    {
        id: 1,
        user: { name: 'Vex', avatar: 'https://i.pravatar.cc/150?u=vex' },
        image: getPlaceholderImage('studio-session'),
        caption: "In the lab, cooking up something special. New album 'Cybernetic Dreams' is gonna be a game-changer. 🤖",
        likes: 1204,
        comments: [
            { id: 1, user: { name: 'SynthwaveFan', avatar: 'https://i.pravatar.cc/150?u=musiclover' }, text: "Let's gooo! The world is ready." },
            { id: 2, user: { name: 'ProducerPro', avatar: 'https://i.pravatar.cc/150?u=superfan' }, text: "That mixing board looks insane. 🔥" },
        ],
    },
    {
        id: 2,
        user: { name: 'Luna', avatar: 'https://i.pravatar.cc/150?u=luna' },
        image: getPlaceholderImage('on-the-road'),
        caption: "Tour bus views. ✨ So grateful for every single one of you who comes out to sing with me. Next stop: The Garden!",
        likes: 3456,
        comments: [
            { id: 1, user: { name: 'StarlightDreamer', avatar: 'https://i.pravatar.cc/150?u=nycfan' }, text: "You were amazing last night! Cried during 'Starlight'." },
        ],
    },
    {
        id: 3,
        user: { name: 'DJ Riff', avatar: 'https://i.pravatar.cc/150?u=djriff' },
        image: getPlaceholderImage('new-merch'),
        caption: "Fresh threads just dropped. Rock the look. Link in bio.",
        likes: 893,
        comments: [
            { id: 1, user: { name: 'MerchCollector', avatar: 'https://i.pravatar.cc/150?u=merchcollector' }, text: "Just ordered the hoodie! So sick." },
        ],
    },
    {
        id: 4,
        user: { name: 'Amplify', avatar: 'https://raw.githubusercontent.com/google/prompt-gallery/main/third_party/firebase/stagemaster/amplify-logo.png' },
        image: { id: 'top-100-chart', description: 'Top 100 Global chart on Amplify', imageUrl: 'https://picsum.photos/seed/top100/600/600', imageHint: 'music chart' },
        caption: "Your weekly Top 100: Global is here. A new artist has taken the #1 spot from M83! 🔥 Check out the full chart only on Amplify.",
        likes: 15280,
        comments: [
            { id: 1, user: { name: 'MusicFan', avatar: 'https://i.pravatar.cc/150?u=fan1' }, text: "NO WAY! So deserved." },
            { id: 2, user: { name: 'ChartWatcher', avatar: 'https://i.pravatar.cc/150?u=fan2' }, text: "The charts are wild this week!" },
        ],
    },
];

const CreatePostDialog = ({ persona, onNewPost }: { persona: ArtistPersona, onNewPost: (caption: string) => void }) => {
    const [caption, setCaption] = useState('');
    const [open, setOpen] = useState(false);
    const artistImage = getPlaceholderImage('persona');

    const handlePost = () => {
        if (caption.trim()) {
            onNewPost(caption);
            setCaption('');
            setOpen(false);
        }
    };
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <PlusSquare />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a new post</DialogTitle>
                </DialogHeader>
                <div className="flex items-start gap-4 py-4">
                    <Avatar>
                        {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                        <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow space-y-2">
                        <Textarea 
                            placeholder="What's on your mind?"
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            className="h-24"
                        />
                        {/* In a real app, you'd add image upload functionality here */}
                        <Button onClick={handlePost} disabled={!caption.trim()}>Post</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};


const ArtistProfile = memo(function ArtistProfile({ persona, followers, posts }: { persona: ArtistPersona, followers: number, posts: SocialPost[] }) {
    const artistImage = getPlaceholderImage('persona');

    const formatFollowers = (num: number) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toLocaleString();
    };
    
    const userPosts = posts.filter(p => p.user.name === persona.name);

    return (
        <div className="p-4 space-y-4">
            <div className="flex items-center gap-4 md:gap-8">
                <Avatar className="w-20 h-20 md:w-24 md:h-24 border-4 border-primary">
                     {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                    <AvatarFallback className="text-3xl">{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex gap-4 md:gap-8 text-center text-sm md:text-base">
                    <div>
                        <p className="font-bold text-lg">{userPosts.length}</p>
                        <p className="text-muted-foreground">Posts</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">{formatFollowers(followers)}</p>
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
                {followers >= 10000 && <p className="text-xs text-green-400 pt-1">Monetization Active</p>}
            </div>
            <div className="flex gap-2">
                <Button className="flex-1" size="sm">Edit Profile</Button>
                <Button className="flex-1" variant="secondary" size="sm">Share Profile</Button>
            </div>
            <div className="grid grid-cols-3 gap-1 pt-4">
                {userPosts.map(post => (
                    (post.image || getPlaceholderImage('playlist-cover')) && (
                         <Image 
                            key={post.id}
                            src={post.image?.imageUrl || getPlaceholderImage('playlist-cover')?.imageUrl || ''}
                            alt={post.image?.description || 'Post image'}
                            data-ai-hint={post.image?.imageHint}
                            width={200}
                            height={200}
                            className="w-full aspect-square object-cover"
                        />
                    )
                ))}
            </div>
        </div>
    );
});

const Feed = memo(function Feed({ posts, persona }: { posts: SocialPost[], persona: ArtistPersona }) {
    return (
    <div className="space-y-4">
        {posts.map(post => {
           const postImage = post.user.name === persona.name 
                ? (post.image || getPlaceholderImage('playlist-cover'))
                : post.image;
           const userAvatar = post.user.name === persona.name
                ? getPlaceholderImage('persona')
                : { imageUrl: post.user.avatar };
           
           return (
             <Card key={post.id} className="rounded-none border-x-0">
                <CardHeader className="flex-row items-center gap-3 p-3">
                    <Avatar>
                        {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={post.user.name} />}
                        <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h4 className="font-bold">{post.user.name}</h4>
                </CardHeader>
                <CardContent className="p-0">
                    {postImage && (
                        <Image 
                            src={postImage.imageUrl}
                            alt={postImage.description}
                            data-ai-hint={postImage.imageHint}
                            width={600}
                            height={600}
                            className="w-full aspect-square object-cover"
                        />
                    )}
                </CardContent>
                <CardFooter className="flex-col items-start p-3 gap-2">
                    <div className="flex gap-3">
                        <Button variant="ghost" size="icon"><Heart className="w-6 h-6" /></Button>
                        <Button variant="ghost" size="icon"><MessageCircle className="w-6 h-6" /></Button>
                        <Button variant="ghost" size="icon"><Send className="w-6 h-6" /></Button>
                    </div>
                    <p className="font-bold text-sm">{post.likes.toLocaleString()} likes</p>
                    <p className="text-sm">
                        <span className="font-bold">{post.user.name}</span> {post.caption}
                    </p>
                    {post.comments.length > 0 && <p className="text-xs text-muted-foreground">View all {post.comments.length} comments</p>}
                </CardFooter>
             </Card>
            )
        })}
    </div>
)});


const SocialFeed = memo(function SocialFeed({ persona, followers, initialPosts = [], onNewPost }: SocialFeedProps) {
    const artistImage = getPlaceholderImage('persona');
    const [posts, setPosts] = useState<SocialPost[]>([...initialPosts, ...npcPosts]);

    return (
        <div className="max-w-2xl mx-auto bg-card rounded-lg h-full flex flex-col">
            {/* App Header */}
            <div className="bg-card p-3 rounded-t-lg flex items-center justify-between border-b">
                 <h2 className="text-lg font-bold font-headline">StageGram</h2>
                 <div className="flex items-center gap-2">
                    <CreatePostDialog persona={persona} onNewPost={onNewPost} />
                     <Avatar className="h-9 w-9">
                        {artistImage && <AvatarImage src={artistImage.imageUrl} alt={persona.name} />}
                        <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                 </div>
            </div>
            
            <Tabs defaultValue="feed" className="w-full flex-grow flex flex-col">
              <TabsList className="grid w-full grid-cols-2 rounded-none">
                <TabsTrigger value="feed"><List className="w-4 h-4 mr-2" />Feed</TabsTrigger>
                <TabsTrigger value="profile"><Grid3x3 className="w-4 h-4 mr-2" />Profile</TabsTrigger>
              </TabsList>
              <div className="flex-grow overflow-y-auto">
                <TabsContent value="feed">
                  <Feed posts={posts.sort((a,b) => b.id - a.id)} persona={persona} />
                </TabsContent>
                <TabsContent value="profile">
                  <ArtistProfile persona={persona} followers={followers} posts={posts} />
                </TabsContent>
              </div>
            </Tabs>

        </div>
    )
});

export default SocialFeed;

    