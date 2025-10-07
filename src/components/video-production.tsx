

"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Song, Video } from '@/lib/types';
import { Video as VideoIcon, Film } from 'lucide-react';

interface VideoProductionProps {
    releasedSongs: Song[];
    videos: Video[];
    onShootVideo: (songTitle: string) => void;
}

const createThumbnailUrl = (title: string) => {
    if (typeof title !== 'string') {
        title = '';
    }
    const cleanTitle = title.replace(/-/g, ' ');
    return `https://placehold.co/400x225/000000/FFFFFF/png?text=${encodeURIComponent(cleanTitle)}&font=lato`;
}

export default function VideoProduction({ releasedSongs, videos, onShootVideo }: VideoProductionProps) {
  const handleShoot = (songTitle: string) => {
    onShootVideo(songTitle);
  }

  const musicVideos = videos.filter(v => v.artistSong !== undefined);

  // Ensure unique songs to prevent key errors from upstream data issues
  const uniqueReleasedSongs = releasedSongs.filter((song, index, self) =>
    index === self.findIndex((s) => (
      s.id === song.id
    ))
  );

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
                {uniqueReleasedSongs.length > 0 ? (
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
                                {uniqueReleasedSongs.map((song) => (
                                    <TableRow key={`${song.id}-${song.title}`}>
                                        <TableCell className="font-medium">{song.title}</TableCell>
                                        <TableCell>{(song.streams || 0).toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Button 
                                                size="sm" 
                                                variant="outline"
                                                disabled={song.hasVideo}
                                                onClick={() => handleShoot(song.title)}
                                            >
                                                <Film className="w-4 h-4 mr-2" />
                                                {song.hasVideo ? 'Video Exists' : 'Shoot Video'}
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
        
        {musicVideos.length > 0 && (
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
                            {musicVideos.map((video) => (
                                <TableRow key={video.id}>
                                    <TableCell className="font-medium">{video.title}</TableCell>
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
