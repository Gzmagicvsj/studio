"use client";

import { Guitar, Map, BarChart4, Users } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ArtistPersona } from '@/lib/types';
import MusicCreation from './music-creation';
import TourManager from './tour-manager';
import PerformanceSim from './performance-sim';
import FanManagement from './fan-management';

interface ArtistDashboardProps {
  persona: ArtistPersona;
}

export default function ArtistDashboard({ persona }: ArtistDashboardProps) {
  return (
    <div className="space-y-8">
      <Card className="border-primary/20 shadow-lg shadow-primary/10">
        <CardHeader>
          <CardTitle className="font-headline text-4xl text-primary">{persona.name}</CardTitle>
          <CardDescription className="text-lg">{persona.genre} | {persona.popularity}</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">{persona.backstory}</p>
        </CardContent>
      </Card>

      <Tabs defaultValue="music" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-card border">
          <TabsTrigger value="music"><Guitar className="w-4 h-4 mr-2" />Music</TabsTrigger>
          <TabsTrigger value="tour"><Map className="w-4 h-4 mr-2" />Tour</TabsTrigger>
          <TabsTrigger value="performance"><BarChart4 className="w-4 h-4 mr-2" />Performance</TabsTrigger>
          <TabsTrigger value="fans"><Users className="w-4 h-4 mr-2" />Fans</TabsTrigger>
        </TabsList>
        <TabsContent value="music">
          <MusicCreation persona={persona} />
        </TabsContent>
        <TabsContent value="tour">
          <TourManager persona={persona} />
        </TabsContent>
        <TabsContent value="performance">
          <PerformanceSim />
        </TabsContent>
        <TabsContent value="fans">
            <FanManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
