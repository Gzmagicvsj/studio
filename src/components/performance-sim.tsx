
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart4, Star, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from './ui/button';

interface PerformanceSimProps {
    onFinish: () => void;
}

export default function PerformanceSim({ onFinish }: PerformanceSimProps) {
  const [progress, setProgress] = useState(13);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Performance</CardTitle>
        <CardDescription>The show is on! Manage your energy and keep the crowd hyped.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <BarChart4 className="w-16 h-16 mx-auto text-primary" />
        <h3 className="text-lg font-semibold">Stage Presence Simulator</h3>
        <p className="text-sm text-muted-foreground">Interactive choices will appear here during the show.</p>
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
        <Button onClick={onFinish} className="mt-6">Finish Show</Button>
      </CardContent>
    </Card>
  );
}
