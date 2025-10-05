"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Handshake, Mail, Music, UserPlus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '@/hooks/use-toast';

const collaborationArtists = [
    { id: 1, name: 'Vex', genre: 'Synthwave', status: 'Rising Star', avatar: 'https://i.pravatar.cc/150?u=vex', cost: 2500 },
    { id: 2, name: 'Luna', genre: 'Dream Pop', status: 'Established Act', avatar: 'https://i.pravatar.cc/150?u=luna', cost: 10000 },
    { id: 3, name: 'Stellara', genre: 'Cosmic Funk', status: 'Local Act', avatar: 'https://i.pravatar.cc/150?u=stellara', cost: 500 },
    { id: 4, name: 'DJ Riff', genre: 'Hip-Hop', status: 'Global Superstar', avatar: 'https://i.pravatar.cc/150?u=djriff', cost: 100000 },
];

const featureRequests = [
    { id: 1, artist: 'MC Flow', genre: 'Lo-Fi Beats', offer: 750, message: "Hey, love your sound! I've got this chill track that I think your vocals would be perfect on. Let me know what you think." },
    { id: 2, artist: 'Indie Darling', genre: 'Indie Rock', offer: 1200, message: "Big fan of your work. I'm working on my debut album and would be honored to have you feature on a track." }
];

export default function FanManagement() {
  const { toast } = useToast();

  const handleRequestFeature = (artistName: string) => {
    toast({
        title: 'Feature Requested!',
        description: `Your request to feature ${artistName} has been sent.`,
    });
  }

  const handleAcceptRequest = (artistName: string, offer: number) => {
    toast({
        title: 'Feature Accepted!',
        description: `You've agreed to feature on ${artistName}'s track. You'll receive $${offer.toLocaleString()}.`,
        className: "bg-green-500 text-white border-green-500",
    });
    // Here you would typically update game state, remove the request, and add money.
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Artist Collaborations</CardTitle>
        <CardDescription>Feature other artists on your tracks or accept their requests to feature on theirs.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <Tabs defaultValue="find">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="find"><UserPlus className="w-4 h-4 mr-2"/>Find Artists</TabsTrigger>
                <TabsTrigger value="requests"><Mail className="w-4 h-4 mr-2"/>Feature Requests <Badge className="ml-2">{featureRequests.length}</Badge></TabsTrigger>
            </TabsList>
            <TabsContent value="find" className="mt-4">
                <div className="space-y-4">
                    {collaborationArtists.map(artist => (
                        <Card key={artist.id} className="flex items-center p-4 gap-4">
                            <Avatar className="w-12 h-12">
                                <AvatarImage src={artist.avatar} alt={artist.name} />
                                <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow">
                                <h3 className="font-bold">{artist.name} <Badge variant="secondary" className="ml-2">{artist.status}</Badge></h3>
                                <p className="text-sm text-muted-foreground flex items-center gap-2"><Music className="w-3 h-3" />{artist.genre}</p>
                            </div>
                            <div className="text-right">
                                <Button onClick={() => handleRequestFeature(artist.name)}>
                                    <Handshake className="w-4 h-4 mr-2" />
                                    Request Feature
                                </Button>
                                <p className="text-xs text-muted-foreground mt-1">Cost: ${artist.cost.toLocaleString()}</p>
                            </div>
                        </Card>
                    ))}
                </div>
            </TabsContent>
            <TabsContent value="requests" className="mt-4">
                 <div className="space-y-4">
                    {featureRequests.length > 0 ? featureRequests.map(request => (
                        <Card key={request.id} className="p-4">
                            <div className="flex items-start gap-4">
                                <Avatar className="w-12 h-12">
                                    <AvatarImage src={`https://i.pravatar.cc/150?u=${request.artist.replace(' ','')}`} alt={request.artist} />
                                    <AvatarFallback>{request.artist.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-grow">
                                    <h3 className="font-bold">{request.artist}</h3>
                                    <p className="text-sm text-muted-foreground">{request.genre}</p>
                                    <p className="text-sm my-2 p-2 bg-muted/50 rounded-md">"{request.message}"</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <p className="font-bold text-green-400">+${request.offer.toLocaleString()}</p>
                                    <p className="text-xs text-muted-foreground">Offer</p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-2">
                                <Button size="sm" variant="outline">Decline</Button>
                                <Button size="sm" onClick={() => handleAcceptRequest(request.artist, request.offer)}>Accept</Button>
                            </div>
                        </Card>
                    )) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No incoming feature requests right now.</p>
                            <p className="text-xs">Keep building your buzz to attract more artists!</p>
                        </div>
                    )}
                </div>
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
