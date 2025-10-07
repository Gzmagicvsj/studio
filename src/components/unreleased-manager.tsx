
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import type { Song, ReleaseProject } from '@/lib/types';
import { ArrowRight, Package, PlusCircle, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from './ui/checkbox';
import { ScrollArea } from './ui/scroll-area';

interface UnreleasedManagerProps {
    unreleasedSongs: Song[];
    unreleasedProjects: ReleaseProject[];
    onUpdateProject: (updatedProject: ReleaseProject) => void;
}

export default function UnreleasedManager({ unreleasedSongs, unreleasedProjects, onUpdateProject }: UnreleasedManagerProps) {
    const [selectedProject, setSelectedProject] = useState<ReleaseProject | null>(null);
    const [selectedSongs, setSelectedSongs] = useState<number[]>([]);
    const { toast } = useToast();

    const handleSelectProject = (project: ReleaseProject) => {
        setSelectedProject(project);
        // Pre-select songs that are already in the project
        setSelectedSongs(project.songs.map(s => s.id));
    };

    const handleToggleSong = (songId: number) => {
        setSelectedSongs(prev =>
            prev.includes(songId)
                ? prev.filter(id => id !== songId)
                : [...prev, songId]
        );
    };

    const handleSaveChanges = () => {
        if (!selectedProject) return;

        const songsToAdd = unreleasedSongs.filter(s => selectedSongs.includes(s.id));
        const updatedProject: ReleaseProject = {
            ...selectedProject,
            songs: songsToAdd,
        };
        
        onUpdateProject(updatedProject);

        toast({
            title: "Project Updated!",
            description: `Tracklist for "${updatedProject.title}" has been saved.`,
        });
        
        setSelectedProject(null);
        setSelectedSongs([]);
    };

    if (!selectedProject) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Unreleased Projects</CardTitle>
                    <CardDescription>Select a project to edit its tracklist.</CardDescription>
                </CardHeader>
                <CardContent>
                    {unreleasedProjects.length > 0 ? (
                        <div className="space-y-2">
                            {unreleasedProjects.map(project => (
                                <Card key={project.id} className="p-4 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-semibold">{project.title}</h3>
                                        <p className="text-sm text-muted-foreground">{project.type} • {project.songs.length} tracks</p>
                                    </div>
                                    <Button size="sm" onClick={() => handleSelectProject(project)}>
                                        Edit Tracklist <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No unreleased projects found.</p>
                            <p className="text-xs">Go to the "Create" tab to start a new album, EP, or mixtape.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Editing: {selectedProject.title}</CardTitle>
                <CardDescription>Select unreleased songs to add to this {selectedProject.type}.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <div>
                    <h3 className="font-semibold mb-2">Available Unreleased Songs</h3>
                    <ScrollArea className="h-72 border rounded-md p-2">
                        {unreleasedSongs.length > 0 ? (
                            unreleasedSongs.map(song => (
                                <div key={song.id} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted/50">
                                    <Checkbox
                                        id={`song-${song.id}`}
                                        checked={selectedSongs.includes(song.id)}
                                        onCheckedChange={() => handleToggleSong(song.id)}
                                    />
                                    <label
                                        htmlFor={`song-${song.id}`}
                                        className="text-sm font-medium leading-none"
                                    >
                                        {song.title}
                                    </label>
                                </div>
                            ))
                        ) : (
                             <p className="text-center text-sm text-muted-foreground p-4">No unreleased songs available.</p>
                        )}
                    </ScrollArea>
                </div>
                 <div>
                    <h3 className="font-semibold mb-2">Tracklist</h3>
                    <ScrollArea className="h-72 border rounded-md p-2">
                        {selectedSongs.length > 0 ? (
                             unreleasedSongs
                                .filter(s => selectedSongs.includes(s.id))
                                .map((song, index) => (
                                    <div key={song.id} className="flex items-center p-2 rounded-md">
                                        <span className="text-sm text-muted-foreground w-6">{index + 1}.</span>
                                        <p className="text-sm font-medium">{song.title}</p>
                                    </div>
                                ))
                        ) : (
                            <p className="text-center text-sm text-muted-foreground p-4">Select songs from the left to build your tracklist.</p>
                        )}
                    </ScrollArea>
                </div>
                <div className="md:col-span-2 flex justify-between">
                     <Button variant="outline" onClick={() => { setSelectedProject(null); setSelectedSongs([]); }}>Back to Projects</Button>
                     <Button onClick={handleSaveChanges}><Save className="w-4 h-4 mr-2" /> Save Changes</Button>
                </div>
            </CardContent>
        </Card>
    );
}
