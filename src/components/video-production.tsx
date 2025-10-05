"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Song, Video } from '@/lib/types';
import { Video as VideoIcon, Film } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VideoProductionProps {
  releasedSongs: Song[];
  videos: Video[];
  onShootVideo: (songTitle: string) => void;
}

export default function VideoProduction({ releasedSongs, videos, onShootVideo }: VideoProductionProps) {
  const { toast } = useToast();

  const hasVideo = (songTitle: string) => {
    return videos.some(v => v.songTitle === songTitle);
  }

  const handleShoot = (songTitle: string) => {
    onShootVideo(songTitle);
    toast({
        title: "Video Shoot Complete!",
        description: `The music video for "${songTitle}" is now on VidStream.`,
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Video Production Studio</CardTitle>
        <CardDescription>Create music videos for your released songs to boost their reach.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Shoot a Music Video</CardTitle>
                <CardDescription>Select a released song to create a video for.</CardDescription>
            </CardHeader>
            <CardContent>
                {releasedSongs.length > 0 ? (
                     <div className="border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Streams</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {releasedSongs.map((song) => (
                                    <TableRow key={song.title}>
                                        <TableCell className="font-medium">{song.title}</TableCell>
                                        <TableCell>{(song.streams || 0).toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Button 
                                                size="sm" 
                                                variant="outline"
                                                disabled={hasVideo(song.title)}
                                                onClick={() => handleShoot(song.title)}
                                            >
                                                <Film className="w-4 h-4 mr-2" />
                                                {hasVideo(song.title) ? 'Video Exists' : 'Shoot Video'}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        <p>You have no released songs to make a video for.</p>
                    </div>
                )}
            </CardContent>
        </Card>
        
        {videos.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Your Music Videos</CardTitle>
              <CardDescription>Your official music videos on VidStream.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Video Title</TableHead>
                                <TableHead>Views</TableHead>
                                <TableHead>Likes</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {videos.map((video) => (
                                <TableRow key={video.songTitle}>
                                    <TableCell className="font-medium">{video.songTitle} - Official Video</TableCell>
                                    <TableCell>{video.views.toLocaleString()}</TableCell>
                                    <TableCell>{video.likes.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
