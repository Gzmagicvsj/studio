"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Heart, MessageSquare } from 'lucide-react';

export default function FanManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fanbase & Relationships</CardTitle>
        <CardDescription>Grow your fanbase and manage your social presence.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <Card className="bg-background">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Followers</CardTitle>
                <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>
           <Card className="bg-background">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Engagement</CardTitle>
                <Heart className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">87.5%</div>
                <p className="text-xs text-muted-foreground">Top 10% of artists</p>
            </CardContent>
          </Card>
           <Card className="bg-background">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Fan Mail</CardTitle>
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">92</div>
                <p className="text-xs text-muted-foreground">3 unread</p>
            </CardContent>
          </Card>
        </div>
         <div className="text-center">
            <h3 className="text-lg font-semibold text-muted-foreground">Full Fan Interaction Coming Soon!</h3>
            <p>Manage social media, reply to fans, and build relationships.</p>
        </div>
      </CardContent>
    </Card>
  );
}
