
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Plane, Play } from 'lucide-react';
import type { ArtistPersona, ArtistStatus } from '@/lib/types';
import { handleGenerateTourEvents } from '@/app/actions';
import PerformanceSim from './performance-sim';

interface TourManagerProps {
  persona: ArtistPersona;
  artistStatus: ArtistStatus;
}

type TourEvent = {
  eventName: string;
  venue: string;
  fanEngagementOpportunities: string[];
}

export default function TourManager({ persona, artistStatus }: TourManagerProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [tourEvents, setTourEvents] = useState<TourEvent[]>([]);
  const [performingEvent, setPerformingEvent] = useState<TourEvent | null>(null);

  const generateEvents = async () => {
    setIsLoading(true);
    setTourEvents([]);
    const result = await handleGenerateTourEvents({
      artistName: persona.name,
      artistGenre: persona.genre,
      artistPopularity: artistStatus,
    });

    if (result.error || !result.tourEvents) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not generate tour events.',
      });
    } else {
      setTourEvents(result.tourEvents);
    }
    setIsLoading(false);
  };
  
  if (performingEvent) {
    return <PerformanceSim onFinish={() => setPerformingEvent(null)} />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tour Manager</CardTitle>
        <CardDescription>Plan your next tour, from local gigs to worldwide arenas.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Button onClick={generateEvents} disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plane className="mr-2 h-4 w-4" />}
          Plan New Tour
        </Button>

        {tourEvents.length > 0 && (
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Venue</TableHead>
                  <TableHead>Fan Engagement</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tourEvents.map((event, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{event.eventName}</TableCell>
                    <TableCell>{event.venue}</TableCell>
                    <TableCell>
                      <ul className="list-disc pl-4">
                        {event.fanEngagementOpportunities.map((opp, i) => (
                          <li key={i}>{opp}</li>
                        ))}
                      </ul>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => setPerformingEvent(event)}>
                            <Play className="w-4 h-4 mr-2" />
                            Perform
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
  );
}
