"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadCloud } from 'lucide-react';

export default function MusicDistribution() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Music Distribution</CardTitle>
        <CardDescription>Manage your releases and distribute your music to streaming platforms.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <UploadCloud className="w-16 h-16 mx-auto text-muted-foreground" />
        <h3 className="text-lg font-semibold text-muted-foreground">Feature Under Development</h3>
        <p>Choose distribution channels, plan marketing campaigns, and watch your royalties grow. Coming soon!</p>
      </CardContent>
    </Card>
  );
}

    