"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart4, Star, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function PerformanceSim() {
  const [progress, setProgress] = useState(13);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Simulator</CardTitle>
        <CardDescription>Manage your setlists, stage presence, and interact with the crowd.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <BarChart4 className="w-16 h-16 mx-auto text-muted-foreground" />
        <h3 className="text-lg font-semibold text-muted-foreground">Feature Under Development</h3>
        <p>Get ready to rock the stage! This feature is coming soon.</p>
        <div className="w-full max-w-md mx-auto pt-4">
            <div className="flex justify-between items-center mb-2 text-sm">
                <span className="flex items-center gap-2"><Star className="w-4 h-4 text-yellow-400"/> Show Energy</span>
                <span>{progress}%</span>
            </div>
            <Progress value={progress} className="w-full" />
             <div className="flex justify-between items-center mt-4 mb-2 text-sm">
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-blue-400"/> Crowd Hype</span>
                <span>{100-progress+10}%</span>
            </div>
             <Progress value={100-progress+10} className="w-full [&>div]:bg-blue-400" />
        </div>
      </CardContent>
    </Card>
  );
}
