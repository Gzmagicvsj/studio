
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Handshake, Mail, Music, UserPlus, PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { ArtistStatus } from '@/lib/types';

const initialCollaborationArtists = [
    { id: 1, name: 'Vex', genre: 'Synthwave', status: 'Rising Star', avatar: 'https://i.pravatar.cc/150?u=vex', cost: 2500, origin: 'USA' },
    { id: 2, name: 'Luna', genre: 'Dream Pop', status: 'Established Act', avatar: 'https://i.pravatar.cc/150?u=luna', cost: 10000, origin: 'USA' },
    { id: 3, name: 'Blade', genre: 'UK Drill', status: 'Rising Star', avatar: 'https://i.pravatar.cc/150?u=blade', cost: 7000, origin: 'UK' },
    { id: 4, name: 'Burna Boy', genre: 'Afro-Fusion', status: 'Global Superstar', avatar: 'https://i.pravatar.cc/150?u=burna', cost: 200000, origin: 'Nigeria' },
    { id: 5, name: 'Stellara', genre: 'Cosmic Funk', status: 'Local Act', avatar: 'https://i.pravatar.cc/150?u=stellara', cost: 500, origin: 'USA' },
    { id: 6, name: 'DJ Riff', genre: 'Hip-Hop', status: 'Global Superstar', avatar: 'https://i.pravatar.cc/150?u=djriff', cost: 100000, origin: 'USA' },
    { id: 7, name: 'Zara Larsson', genre: 'Pop', status: 'Mainstream Artist', avatar: 'https://i.pravatar.cc/150?u=zara', cost: 50000, origin: 'Sweden' },
    { id: 8, name: 'Jimin', genre: 'K-Pop', status: 'Global Superstar', avatar: 'https://i.pravatar.cc/150?u=jimin', cost: 250000, origin: 'South Korea' },
    { id: 9, name: 'J Balvin', genre: 'Reggaeton', status: 'Global Superstar', avatar: 'https://i.pravatar.cc/150?u=jbalvin', cost: 180000, origin: 'Colombia' },
    { id: 10, name: 'Tems', genre: 'Alt-R&B', status: 'Established Act', avatar: 'https://i.pravatar.cc/150?u=tems', cost: 75000, origin: 'Nigeria' },
    { id: 11, name: 'Dave', genre: 'UK Hip-Hop', status: 'Established Act', avatar: 'https://i.pravatar.cc/150?u=dave', cost: 90000, origin: 'UK' }
];


const featureRequests = [
    { id: 1, artist: 'MC Flow', genre: 'Lo-Fi Beats', offer: 750, message: "Hey, love your sound! I've got this chill track that I think your vocals would be perfect on. Let me know what you think." },
    { id: 2, artist: 'Indie Darling', genre: 'Indie Rock', offer: 1200, message: "Big fan of your work. I'm working on my debut album and would be honored to have you feature on a track." }
];

const artistStatuses: ArtistStatus[] = ['Unknown Artist', 'Local Act', 'Rising Star', 'Established Act', 'Mainstream Artist', 'Global Superstar'];

export default function FanManagement() {
  const { toast } = useToast();
  const [collaborationArtists, setCollaborationArtists] = useState(initialCollaborationArtists);

  // State for the sandbox form
  const [newName, setNewName] = useState('');
  const [newGenre, setNewGenre] = useState('');
  const [newStatus, setNewStatus] = useState<ArtistStatus>('Local Act');
  const [newCost, setNewCost] = useState('');
  const [newOrigin, setNewOrigin] = useState('');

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

  const handleAddArtist = () => {
    if (!newName || !newGenre || !newStatus || !newCost) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields to add a new artist.',
      });
      return;
    }

    const newArtist = {
      id: collaborationArtists.length + 10, // Create a semi-unique ID
      name: newName,
      genre: newGenre,
      status: newStatus,
      avatar: `https://i.pravatar.cc/150?u=${newName.replace(/\s/g, '')}`,
      cost: parseInt(newCost, 10),
      origin: newOrigin,
    };

    setCollaborationArtists(prev => [...prev, newArtist]);

    toast({
      title: 'Artist Added!',
      description: `${newName} is now available for collaboration.`,
    });

    // Reset form
    setNewName('');
    setNewGenre('');
    setNewStatus('Local Act');
    setNewCost('');
    setNewOrigin('');
  }

  return (
    <div className="space-y-4">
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
                                  <p className="text-sm text-muted-foreground flex items-center gap-2"><Music className="w-3 h-3" />{artist.genre} • {artist.origin}</p>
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
      
      <Card>
        <CardHeader>
          <CardTitle>Add Artist Sandbox</CardTitle>
          <CardDescription>Create new artists to collaborate with in your game.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="artist-name">Artist Name</Label>
                <Input id="artist-name" placeholder="e.g., Nova" value={newName} onChange={(e) => setNewName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="artist-genre">Genre</Label>
                <Input id="artist-genre" placeholder="e.g., Hyperpop" value={newGenre} onChange={(e) => setNewGenre(e.target.value)} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="artist-status">Status</Label>
                <Select onValueChange={(value: ArtistStatus) => setNewStatus(value)} value={newStatus}>
                    <SelectTrigger id="artist-status">
                        <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                        {artistStatuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="artist-cost">Feature Cost</Label>
                <Input id="artist-cost" type="number" placeholder="e.g., 1500" value={newCost} onChange={(e) => setNewCost(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="artist-origin">Origin Country</Label>
                <Input id="artist-origin" placeholder="e.g., USA" value={newOrigin} onChange={(e) => setNewOrigin(e.target.value)} />
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleAddArtist}>
                <PlusCircle className="w-4 h-4 mr-2" />
                Add Artist
              </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
